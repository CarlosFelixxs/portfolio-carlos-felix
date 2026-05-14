// =========================================================
// KANBAN BOARD (Projeto #2)
// ---------------------------------------------------------
// Estrutura didatica do fluxo:
// Estado (memoria) -> Storage (localStorage) -> Render (DOM)
// =========================================================

// Chave unica para salvar o quadro no navegador.
// Funciona como o nome da "gaveta" no localStorage.
const STORAGE_KEY = "kanban-board-v1";

// Ordem oficial das colunas. Importante para fallback de mover por setas.
const STATUS_ORDER = ["todo", "doing", "done"];

// Mapa de label para facilitar mensagens e acessibilidade.
const STATUS_LABEL = {
  todo: "A Fazer",
  doing: "Em Progresso",
  done: "Concluido",
};

// Estado em memoria da aplicacao.
const state = {
  tasks: [],
  activeDragTaskId: null,

  // Timer de auto-limpeza do feedback visual.
  feedbackTimeoutId: null,

  // Flag da sessao de drag para identificar se houve drop valido.
  dragDroppedInValidTarget: false,
};

// Referencias da tela centralizadas para evitar querySelector repetido.
const elements = {
  board: document.querySelector("#kanban-board"),
  feedback: document.querySelector("#board-feedback"),
  form: document.querySelector("#task-form"),
  input: document.querySelector("#task-input"),
  cardTemplate: document.querySelector("#task-card-template"),
  listsByStatus: {
    todo: document.querySelector('.task-list[data-status="todo"]'),
    doing: document.querySelector('.task-list[data-status="doing"]'),
    done: document.querySelector('.task-list[data-status="done"]'),
  },
  countByStatus: {
    todo: document.querySelector("#count-todo"),
    doing: document.querySelector("#count-doing"),
    done: document.querySelector("#count-done"),
  },
};

// ---------- Feedback de UX ----------

function clearFeedback() {
  if (!elements.feedback) {
    return;
  }

  elements.feedback.textContent = "";
  elements.feedback.classList.add("is-hidden");
  elements.feedback.classList.remove("is-info", "is-success", "is-error");
  elements.feedback.setAttribute("aria-live", "polite");

  if (state.feedbackTimeoutId) {
    window.clearTimeout(state.feedbackTimeoutId);
    state.feedbackTimeoutId = null;
  }
}

function showFeedback(message, type = "info", timeoutMs = 2800) {
  if (!elements.feedback) {
    return;
  }

  if (state.feedbackTimeoutId) {
    window.clearTimeout(state.feedbackTimeoutId);
    state.feedbackTimeoutId = null;
  }

  elements.feedback.textContent = message;
  elements.feedback.classList.remove("is-hidden", "is-info", "is-success", "is-error");
  elements.feedback.classList.add(`is-${type}`);

  // Erro usa announcer mais urgente para tecnologias assistivas.
  elements.feedback.setAttribute("aria-live", type === "error" ? "assertive" : "polite");

  if (timeoutMs > 0) {
    state.feedbackTimeoutId = window.setTimeout(() => {
      clearFeedback();
    }, timeoutMs);
  }
}

function setInputError(active) {
  if (!elements.input) {
    return;
  }

  elements.input.classList.toggle("has-error", active);
}

// ---------- Utilitarios de modelo ----------

function normalizeTitle(rawTitle) {
  return rawTitle.trim().replace(/\s+/g, " ");
}

function generateTaskId() {
  // Preferimos randomUUID quando disponivel.
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  // Fallback simples para navegadores antigos.
  return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function isValidStatus(status) {
  return STATUS_ORDER.includes(status);
}

function isValidTask(task) {
  return (
    task &&
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    task.title.trim().length > 0 &&
    isValidStatus(task.status) &&
    typeof task.createdAt === "string"
  );
}

function createTask(title) {
  return {
    id: generateTaskId(),
    title,
    status: "todo",
    createdAt: new Date().toISOString(),
  };
}

function getTaskById(taskId) {
  return state.tasks.find((task) => task.id === taskId);
}

function formatCreatedAt(isoDate) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(isoDate));
}

// ---------- Storage (persistencia) ----------

function saveTasks() {
  // localStorage so aceita texto.
  // JSON.stringify converte array de objetos -> string JSON.
  const serializedTasks = JSON.stringify(state.tasks);

  try {
    localStorage.setItem(STORAGE_KEY, serializedTasks);
    return true;
  } catch {
    // Exemplo de cenario real: quota excedida ou storage bloqueado.
    // Retornamos false para a camada de estado decidir rollback da acao.
    showFeedback(
      "Nao foi possivel salvar as alteracoes no navegador. Verifique armazenamento/disponibilidade.",
      "error",
      5200
    );
    return false;
  }
}

function loadTasks() {
  try {
    // getItem devolve string (ou null).
    const saved = localStorage.getItem(STORAGE_KEY);

    // JSON.parse reconverte string JSON -> array/objeto JavaScript.
    const parsed = saved ? JSON.parse(saved) : [];

    if (Array.isArray(parsed)) {
      state.tasks = parsed.filter(isValidTask);
      return;
    }

    // Se o formato salvo nao for array, usamos fallback seguro.
    state.tasks = [];
    showFeedback("Os dados salvos estavam em formato invalido e foram resetados.", "error", 5200);
  } catch {
    // Se storage estiver corrompido, mantemos app funcional.
    state.tasks = [];
    showFeedback("Falha ao ler dados salvos. O quadro iniciou vazio para seguranca.", "error", 5200);
  }
}

// ---------- Mutacoes de estado ----------

function addTask(rawTitle) {
  const title = normalizeTitle(rawTitle);

  // Regra de negocio: nao permitimos card vazio.
  if (!title) {
    setInputError(true);
    showFeedback("Digite um titulo valido. Apenas espacos nao sao permitidos.", "error", 3800);
    elements.input.focus();
    return;
  }

  setInputError(false);

  // Unshift coloca a tarefa nova no topo da coluna "A Fazer".
  const newTask = createTask(title);
  state.tasks.unshift(newTask);

  // Se persistencia falhar, desfazemos alteracao para manter consistencia.
  if (!saveTasks()) {
    state.tasks = state.tasks.filter((task) => task.id !== newTask.id);
    return;
  }

  render();
  showFeedback(`Tarefa "${title}" criada em ${STATUS_LABEL.todo}.`, "success", 2200);
  elements.form.reset();
  elements.input.focus();
}

function deleteTask(taskId) {
  const taskToDelete = getTaskById(taskId);

  if (!taskToDelete) {
    showFeedback("Nao foi possivel excluir: tarefa nao encontrada.", "error", 3600);
    return;
  }

  const previousTasks = [...state.tasks];
  state.tasks = state.tasks.filter((task) => task.id !== taskId);

  if (!saveTasks()) {
    state.tasks = previousTasks;
    return;
  }

  render();
  showFeedback(`Tarefa "${taskToDelete.title}" excluida.`, "info", 2200);
}

function moveTaskToStatus(taskId, nextStatus) {
  if (!isValidStatus(nextStatus)) {
    return "invalid-status";
  }

  const task = getTaskById(taskId);

  if (!task) {
    return "not-found";
  }

  // Se cair na mesma coluna, nao alteramos estado.
  if (task.status === nextStatus) {
    return "same-status";
  }

  const previousStatus = task.status;
  task.status = nextStatus;

  if (!saveTasks()) {
    // Rollback para evitar inconsistencia memoria x persistencia.
    task.status = previousStatus;
    return "save-failed";
  }

  render();
  return "moved";
}

function moveTaskByArrow(taskId, direction) {
  const task = getTaskById(taskId);

  if (!task) {
    return;
  }

  const currentIndex = STATUS_ORDER.indexOf(task.status);
  const nextIndex = currentIndex + direction;

  if (nextIndex < 0 || nextIndex >= STATUS_ORDER.length) {
    showFeedback("A tarefa ja esta no limite dessa direcao.", "info", 2200);
    return;
  }

  const moveResult = moveTaskToStatus(taskId, STATUS_ORDER[nextIndex]);

  if (moveResult === "moved") {
    showFeedback(
      `Tarefa movida para ${STATUS_LABEL[STATUS_ORDER[nextIndex]]}.`,
      "success",
      2200
    );
  }
}

// ---------- Render ----------

function clearAllLists() {
  STATUS_ORDER.forEach((status) => {
    const list = elements.listsByStatus[status];

    if (list) {
      list.innerHTML = "";
    }
  });
}

function updateColumnCounters() {
  STATUS_ORDER.forEach((status) => {
    const count = state.tasks.filter((task) => task.status === status).length;
    const counterElement = elements.countByStatus[status];

    if (counterElement) {
      counterElement.textContent = String(count);
    }

    // Classe is-empty para mostrar placeholder visual da coluna vazia.
    const list = elements.listsByStatus[status];

    if (list) {
      list.classList.toggle("is-empty", count === 0);
    }
  });
}

function createCardElement(task) {
  const fragment = elements.cardTemplate.content.cloneNode(true);
  const card = fragment.querySelector(".kanban-card");
  const title = fragment.querySelector(".card-title");
  const meta = fragment.querySelector(".card-meta");
  const deleteButton = fragment.querySelector(".delete-button");
  const moveLeftButton = fragment.querySelector(".move-left");
  const moveRightButton = fragment.querySelector(".move-right");

  card.dataset.taskId = task.id;
  card.setAttribute("aria-label", `${task.title}. Coluna ${STATUS_LABEL[task.status]}.`);

  title.textContent = task.title;
  meta.textContent = `Criado em ${formatCreatedAt(task.createdAt)}`;
  deleteButton.setAttribute("aria-label", `Excluir tarefa ${task.title}`);

  // Se o card estiver na primeira coluna, esquerda fica desabilitada.
  // Se estiver na ultima, direita fica desabilitada.
  const currentIndex = STATUS_ORDER.indexOf(task.status);
  moveLeftButton.disabled = currentIndex === 0;
  moveRightButton.disabled = currentIndex === STATUS_ORDER.length - 1;

  return fragment;
}

function render() {
  clearAllLists();

  state.tasks.forEach((task) => {
    const list = elements.listsByStatus[task.status];

    if (!list) {
      return;
    }

    list.appendChild(createCardElement(task));
  });

  updateColumnCounters();
}

// ---------- Drag and Drop nativo ----------

function removeAllDragOverStyles() {
  Object.values(elements.listsByStatus).forEach((list) => {
    if (list) {
      list.classList.remove("drag-over");
    }
  });
}

function handleDragStart(event) {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const card = target.closest(".kanban-card");

  if (!card) {
    return;
  }

  const taskId = card.dataset.taskId;

  if (!taskId) {
    return;
  }

  state.activeDragTaskId = taskId;
  state.dragDroppedInValidTarget = false;
  card.classList.add("is-dragging");

  // dataTransfer e o canal oficial do HTML5 DnD para passar dados no arraste.
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", taskId);
  }
}

function handleDragEnd(event) {
  const target = event.target;

  if (target instanceof HTMLElement) {
    const card = target.closest(".kanban-card");

    if (card) {
      card.classList.remove("is-dragging");
    }
  }

  state.activeDragTaskId = null;
  removeAllDragOverStyles();

  // Se o usuario soltou fora de area valida, informamos sem alterar estado.
  if (!state.dragDroppedInValidTarget) {
    showFeedback(
      "Arraste cancelado: solte a tarefa dentro de uma coluna valida para mover.",
      "info",
      2600
    );
  }

  state.dragDroppedInValidTarget = false;
}

function handleDragOver(event) {
  // Sem preventDefault no dragover, o drop nao e permitido.
  event.preventDefault();

  const list = event.currentTarget;

  if (list instanceof HTMLElement) {
    list.classList.add("drag-over");
  }

  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "move";
  }
}

function handleDragLeave(event) {
  const list = event.currentTarget;

  if (!(list instanceof HTMLElement)) {
    return;
  }

  const related = event.relatedTarget;

  // Se o ponteiro ainda esta dentro da propria lista, nao removemos destaque.
  if (related instanceof Node && list.contains(related)) {
    return;
  }

  list.classList.remove("drag-over");
}

function handleDrop(event) {
  // Sem preventDefault aqui, alguns navegadores ignoram o drop customizado.
  event.preventDefault();

  const list = event.currentTarget;

  if (!(list instanceof HTMLElement)) {
    return;
  }

  const nextStatus = list.dataset.status;

  if (!nextStatus) {
    showFeedback("Coluna de destino invalida.", "error", 3200);
    return;
  }

  // Tentamos pegar o id do dataTransfer.
  // Se nao vier (casos especificos), usamos o id ativo no estado como fallback.
  const transferredId = event.dataTransfer?.getData("text/plain") || "";
  const taskId = transferredId || state.activeDragTaskId;

  if (!taskId) {
    showFeedback("Nao foi possivel identificar a tarefa arrastada.", "error", 3200);
    return;
  }

  const moveResult = moveTaskToStatus(taskId, nextStatus);

  if (moveResult === "moved" || moveResult === "same-status") {
    // Marcamos como drop valido mesmo sem mudanca real de status,
    // pois o usuario soltou sobre uma coluna aceita.
    state.dragDroppedInValidTarget = true;
  }

  if (moveResult === "moved") {
    showFeedback(`Tarefa movida para ${STATUS_LABEL[nextStatus]}.`, "success", 2200);
  }

  removeAllDragOverStyles();
}

// ---------- Eventos gerais ----------

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(elements.input.value);
});

// Feedback instantaneo: ao digitar algo valido apos erro,
// removemos destaque vermelho para indicar recuperacao.
elements.input.addEventListener("input", () => {
  const hasValidText = normalizeTitle(elements.input.value).length > 0;

  if (hasValidText) {
    setInputError(false);
  }
});

// Delegacao: um listener para todo o board facilita manutencao.
elements.board.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const card = target.closest(".kanban-card");

  if (!card) {
    return;
  }

  const taskId = card.dataset.taskId;

  if (!taskId) {
    return;
  }

  if (target.closest(".delete-button")) {
    deleteTask(taskId);
  }

  if (target.closest(".move-left")) {
    moveTaskByArrow(taskId, -1);
  }

  if (target.closest(".move-right")) {
    moveTaskByArrow(taskId, 1);
  }
});

// Acessibilidade de teclado: com foco no card,
// setas esquerda/direita movem entre colunas, Delete remove tarefa.
elements.board.addEventListener("keydown", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const card = target.closest(".kanban-card");

  if (!card) {
    return;
  }

  const taskId = card.dataset.taskId;

  if (!taskId) {
    return;
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveTaskByArrow(taskId, -1);
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    moveTaskByArrow(taskId, 1);
  }

  if (event.key === "Delete" || event.key === "Backspace") {
    event.preventDefault();
    deleteTask(taskId);
  }
});

// Eventos de arraste no board (delegacao para inicio/fim do drag).
elements.board.addEventListener("dragstart", handleDragStart);
elements.board.addEventListener("dragend", handleDragEnd);

// Eventos de drop em cada coluna/lista.
Object.values(elements.listsByStatus).forEach((list) => {
  if (!list) {
    return;
  }

  list.addEventListener("dragover", handleDragOver);
  list.addEventListener("dragleave", handleDragLeave);
  list.addEventListener("drop", handleDrop);
});

// ---------- Inicializacao ----------

loadTasks();
render();
