const API_BASE_URL = "http://localhost:3000";
const TRANSFORM_ENDPOINT = `${API_BASE_URL}/api/transform`;

const ACTIONS = {
  summarize_exec: "Resumo Executivo",
  friendly_tone: "Tom Mais Amigavel",
  extract_bullets: "Extrair Balas/Topicos",
};

const elements = {
  sourceText: document.querySelector("#source-text"),
  resultText: document.querySelector("#result-text"),
  feedback: document.querySelector("#studio-feedback"),
  actionButtons: [...document.querySelectorAll(".action-button")],
  copyButton: document.querySelector("#copy-button"),
};

const state = {
  isLoading: false,
  feedbackTimeoutId: null,
};

function setLoadingState(isLoading) {
  state.isLoading = isLoading;

  elements.actionButtons.forEach((button) => {
    button.disabled = isLoading;
  });

  elements.copyButton.disabled = isLoading;
}

function clearFeedback() {
  if (state.feedbackTimeoutId) {
    window.clearTimeout(state.feedbackTimeoutId);
    state.feedbackTimeoutId = null;
  }

  elements.feedback.textContent = "";
  elements.feedback.classList.add("is-hidden");
  elements.feedback.classList.remove("is-info", "is-success", "is-error");
}

function showFeedback(message, type = "info", timeoutMs = 3200) {
  if (state.feedbackTimeoutId) {
    window.clearTimeout(state.feedbackTimeoutId);
    state.feedbackTimeoutId = null;
  }

  elements.feedback.textContent = message;
  elements.feedback.classList.remove("is-hidden", "is-info", "is-success", "is-error");
  elements.feedback.classList.add(`is-${type}`);

  if (timeoutMs > 0) {
    state.feedbackTimeoutId = window.setTimeout(() => {
      clearFeedback();
    }, timeoutMs);
  }
}

function validateTextInput() {
  const text = elements.sourceText.value.trim();

  if (!text) {
    showFeedback("Digite um texto antes de acionar a IA.", "error", 3800);
    elements.sourceText.focus();
    return null;
  }

  if (text.length > 8000) {
    showFeedback("Texto muito grande. Limite de 8000 caracteres.", "error", 4200);
    return null;
  }

  return text;
}

async function transformText(action) {
  if (!ACTIONS[action]) {
    showFeedback("Acao invalida no cliente.", "error", 3600);
    return;
  }

  const text = validateTextInput();

  if (!text) {
    return;
  }

  setLoadingState(true);
  showFeedback(`Processando: ${ACTIONS[action]}...`, "info", 0);

  try {
    const response = await fetch(TRANSFORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ action, text }),
    });

    let payload = null;

    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    if (!response.ok) {
      const errorMessage = payload?.error || "Falha ao processar requisicao.";
      showFeedback(errorMessage, "error", 4500);
      return;
    }

    const output = payload?.output || "";

    if (!output.trim()) {
      showFeedback("A IA retornou resposta vazia.", "error", 4200);
      return;
    }

    elements.resultText.value = output;

    // Se o backend informar o modelo usado, exibimos no feedback.
    // Isso facilita QA quando fallback de modelos estiver ativo.
    const modelInfo = payload?.model ? ` (modelo: ${payload.model})` : "";

    if (payload?.warning) {
      // Quando existe warning (ex.: quota 429 com fallback local),
      // mostramos feedback de info para nao mascarar a condicao real.
      showFeedback(`${payload.warning}${modelInfo}.`, "info", 5200);
      return;
    }

    showFeedback(`Transformacao concluida: ${ACTIONS[action]}${modelInfo}.`, "success", 2600);
  } catch {
    showFeedback(
      "Nao foi possivel conectar ao backend. Verifique se o servidor esta rodando na porta 3000.",
      "error",
      5200
    );
  } finally {
    setLoadingState(false);
  }
}

async function copyResultToClipboard() {
  const content = elements.resultText.value.trim();

  if (!content) {
    showFeedback("Nada para copiar ainda.", "info", 2200);
    return;
  }

  try {
    await navigator.clipboard.writeText(content);
    showFeedback("Resultado copiado para a area de transferencia.", "success", 2200);
  } catch {
    showFeedback("Falha ao copiar. Copie manualmente o texto do resultado.", "error", 3200);
  }
}

elements.actionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    transformText(action);
  });
});

elements.copyButton.addEventListener("click", copyResultToClipboard);
