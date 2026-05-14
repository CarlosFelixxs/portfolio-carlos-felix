// Identificador unico da aplicacao dentro do localStorage.
// Tudo que salvarmos sera gravado nessa "gaveta" do navegador.
const STORAGE_KEY = "pulse-tasks-v1";

const state = {
  tasks: [],
  filter: "all",
};

const elements = {
  form: document.querySelector("#task-form"),
  input: document.querySelector("#task-input"),
  list: document.querySelector("#task-list"),
  summary: document.querySelector("#task-summary"),
  emptyState: document.querySelector("#empty-state"),
  clearCompleted: document.querySelector("#clear-completed"),
  template: document.querySelector("#task-item-template"),
  filterButtons: [...document.querySelectorAll(".filter-button")],
};

function loadTasks() {
  try {
    // 1) Le o valor salvo no navegador.
    // localStorage sempre retorna string (ou null se nao existir nada salvo).
    const saved = localStorage.getItem(STORAGE_KEY);

    // 2) Converte a string JSON de volta para objeto/array JavaScript.
    // Se ainda nao existir nada salvo, usamos array vazio como padrao.
    const parsed = saved ? JSON.parse(saved) : [];

    // 3) Garantimos que so dados validos entram no estado da aplicacao.
    // Isso protege a interface caso o storage tenha sido alterado manualmente.
    if (Array.isArray(parsed)) {
      state.tasks = parsed.filter(isValidTask);
    }
  } catch {
    // 4) Se o JSON estiver corrompido/invalido, evitamos quebrar a app.
    // Fazemos fallback seguro para lista vazia.
    state.tasks = [];
  }
}

function saveTasks() {
  // 1) JSON.stringify transforma objetos/arrays JS em texto JSON.
  // localStorage so aceita texto, por isso essa etapa eh obrigatoria.
  const serializedTasks = JSON.stringify(state.tasks);

  // 2) Grava o texto JSON no navegador usando a chave da aplicacao.
  // Assim os dados continuam disponiveis apos recarregar a pagina.
  localStorage.setItem(STORAGE_KEY, serializedTasks);
}

function isValidTask(task) {
  return (
    task &&
    typeof task.id === "string" &&
    typeof task.text === "string" &&
    typeof task.completed === "boolean"
  );
}

function createTask(text) {
  return {
    id: crypto.randomUUID(),
    text,
    completed: false,
  };
}

function getFilteredTasks() {
  if (state.filter === "active") {
    return state.tasks.filter((task) => !task.completed);
  }

  if (state.filter === "completed") {
    return state.tasks.filter((task) => task.completed);
  }

  return state.tasks;
}

function updateSummary() {
  const pendingCount = state.tasks.filter((task) => !task.completed).length;
  const label = pendingCount === 1 ? "tarefa pendente" : "tarefas pendentes";
  elements.summary.textContent = `${pendingCount} ${label}`;
}

function updateFilters() {
  elements.filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === state.filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function updateEmptyState(visibleTasks) {
  elements.emptyState.classList.toggle("is-hidden", visibleTasks.length > 0);
}

function updateClearCompletedButton() {
  const hasCompleted = state.tasks.some((task) => task.completed);
  elements.clearCompleted.disabled = !hasCompleted;
}

function render() {
  const visibleTasks = getFilteredTasks();

  elements.list.innerHTML = "";

  visibleTasks.forEach((task) => {
    const fragment = elements.template.content.cloneNode(true);
    const item = fragment.querySelector(".task-item");
    const toggleButton = fragment.querySelector(".toggle-button");
    const text = fragment.querySelector(".task-text");
    const deleteButton = fragment.querySelector(".delete-button");

    item.dataset.id = task.id;
    item.classList.toggle("is-completed", task.completed);
    toggleButton.setAttribute(
      "aria-label",
      task.completed ? "Marcar como pendente" : "Marcar como concluida"
    );
    toggleButton.setAttribute("aria-pressed", String(task.completed));
    text.textContent = task.text;
    deleteButton.setAttribute("aria-label", `Remover tarefa ${task.text}`);

    elements.list.appendChild(fragment);
  });

  updateSummary();
  updateFilters();
  updateEmptyState(visibleTasks);
  updateClearCompletedButton();
}

function addTask(rawText) {
  const text = rawText.trim().replace(/\s+/g, " ");

  if (!text) {
    elements.input.focus();
    return;
  }

  state.tasks.unshift(createTask(text));

  // Persistencia: sempre que adicionamos uma tarefa,
  // gravamos o novo estado no localStorage.
  saveTasks();
  render();
  elements.form.reset();
  elements.input.focus();
}

function toggleTask(taskId) {
  state.tasks = state.tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    return { ...task, completed: !task.completed };
  });

  // Persistencia: sempre que alteramos o status da tarefa,
  // atualizamos o armazenamento do navegador.
  saveTasks();
  render();
}

function removeTask(taskId) {
  const item = elements.list.querySelector(`[data-id="${CSS.escape(taskId)}"]`);

  if (!item) {
    state.tasks = state.tasks.filter((task) => task.id !== taskId);

    // Persistencia: apos remover tarefa sem animacao,
    // salvamos imediatamente o estado atualizado.
    saveTasks();
    render();
    return;
  }

  item.classList.add("is-leaving");

  window.setTimeout(() => {
    state.tasks = state.tasks.filter((task) => task.id !== taskId);

    // Persistencia: apos a animacao de saida,
    // removemos da memoria e salvamos no localStorage.
    saveTasks();
    render();
  }, 180);
}

function clearCompletedTasks() {
  state.tasks = state.tasks.filter((task) => !task.completed);

  // Persistencia: limpar concluidas tambem muda o estado,
  // entao precisamos salvar novamente.
  saveTasks();
  render();
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(elements.input.value);
});

elements.filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    render();
  });
});

elements.list.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const item = target.closest(".task-item");

  if (!item) {
    return;
  }

  const taskId = item.dataset.id;

  if (!taskId) {
    return;
  }

  if (target.closest(".toggle-button")) {
    toggleTask(taskId);
  }

  if (target.closest(".delete-button")) {
    removeTask(taskId);
  }
});

elements.clearCompleted.addEventListener("click", clearCompletedTasks);

// Ao iniciar a aplicacao:
// 1) Carregamos do localStorage para memoria (state.tasks).
// 2) Renderizamos a interface com base nesses dados restaurados.
loadTasks();
render();
