// =========================================================
// CLIMA DASHBOARD (Open-Meteo)
// ---------------------------------------------------------
// Este arquivo demonstra 4 conceitos fundamentais:
// 1) Estado da interface (state)
// 2) Assincronicidade com async/await
// 3) Consumo de API publica com fetch
// 4) Persistencia local com localStorage + JSON
// =========================================================

// Chave unica para salvar o historico no localStorage.
// Pense nela como o "nome da gaveta" no navegador.
const HISTORY_STORAGE_KEY = "clima-dashboard-history-v1";

// Limite do MVP: guardaremos apenas as 5 ultimas cidades.
const MAX_HISTORY_ITEMS = 5;

// Timeout padrao para requisicoes HTTP.
// Objetivo didatico: evitar loading infinito em conexoes ruins.
const REQUEST_TIMEOUT_MS = 10000;

// Lista de campos que esperamos receber em weatherData.current.
// Se algum campo sumir, detectamos cedo e mostramos erro amigavel.
const REQUIRED_CURRENT_FIELDS = [
  "temperature_2m",
  "weather_code",
  "wind_speed_10m",
  "time",
];

// Estado principal da aplicacao.
// O estado guarda informacao em memoria enquanto a pagina esta aberta.
const state = {
  history: [],

  // Controle de concorrencia:
  // cada busca recebe um id incremental.
  // Se uma resposta antiga chegar depois de uma nova, ignoramos a antiga.
  activeRequestId: 0,

  // Estado de carregamento da interface.
  isLoading: false,
};

// Mapeamento de weather codes da Open-Meteo para texto amigavel em portugues.
// Referencia: documentacao oficial da Open-Meteo (weather_code).
const WEATHER_CODE_MAP = {
  0: "Ceu limpo",
  1: "Predominantemente limpo",
  2: "Parcialmente nublado",
  3: "Nublado",
  45: "Nevoeiro",
  48: "Nevoeiro com geada",
  51: "Garoa fraca",
  53: "Garoa moderada",
  55: "Garoa intensa",
  56: "Garoa congelante fraca",
  57: "Garoa congelante intensa",
  61: "Chuva fraca",
  63: "Chuva moderada",
  65: "Chuva intensa",
  66: "Chuva congelante fraca",
  67: "Chuva congelante intensa",
  71: "Neve fraca",
  73: "Neve moderada",
  75: "Neve intensa",
  77: "Graos de neve",
  80: "Pancadas de chuva fracas",
  81: "Pancadas de chuva moderadas",
  82: "Pancadas de chuva violentas",
  85: "Pancadas de neve fracas",
  86: "Pancadas de neve fortes",
  95: "Trovoadas",
  96: "Trovoadas com granizo fraco",
  99: "Trovoadas com granizo forte",
};

// Centralizamos as referencias da DOM em um unico objeto.
// Isso deixa o codigo mais limpo e evita querySelector repetido.
const elements = {
  form: document.querySelector("#search-form"),
  submitButton: document.querySelector("#search-form button[type=\"submit\"]"),
  input: document.querySelector("#city-input"),
  resultCard: document.querySelector("#result-card"),
  statusMessage: document.querySelector("#status-message"),
  weatherContent: document.querySelector("#weather-content"),
  cityName: document.querySelector("#city-name"),
  regionName: document.querySelector("#region-name"),
  temperature: document.querySelector("#temperature"),
  weatherDescription: document.querySelector("#weather-description"),
  windSpeed: document.querySelector("#wind-speed"),
  timezone: document.querySelector("#timezone"),
  updatedAt: document.querySelector("#updated-at"),
  historyList: document.querySelector("#history-list"),
  clearHistory: document.querySelector("#clear-history"),
};

// ---------- Funcoes de UI (estado visual) ----------

function setStatusMessage(message, statusType = "idle") {
  elements.statusMessage.textContent = message;

  // Controlamos classes para aplicar cores diferentes por estado.
  elements.statusMessage.classList.toggle("is-loading", statusType === "loading");
  elements.statusMessage.classList.toggle("is-error", statusType === "error");
}

function setLoadingState(isLoading) {
  // Guardamos no estado para futuras regras de UX.
  state.isLoading = isLoading;

  // Desabilitamos o botao para evitar multi-cliques durante a mesma requisicao.
  // Isso reduz chamadas duplicadas e deixa o fluxo mais previsivel.
  if (elements.submitButton) {
    elements.submitButton.disabled = isLoading;
  }

  // Atributo aria-busy comunica para tecnologias assistivas
  // que este bloco esta em processamento.
  if (elements.resultCard) {
    elements.resultCard.setAttribute("aria-busy", String(isLoading));
  }
}

function hideWeatherContent() {
  elements.weatherContent.classList.add("is-hidden");
}

function showWeatherContent() {
  elements.weatherContent.classList.remove("is-hidden");
}

function formatUpdatedDate(date) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}

function getWeatherDescriptionByCode(code) {
  return WEATHER_CODE_MAP[code] || "Condicao climatica nao mapeada";
}

function renderWeather(data) {
  const {
    city,
    region,
    country,
    temperature,
    weatherCode,
    windSpeed,
    timezone,
    updatedAt,
  } = data;

  elements.cityName.textContent = city;
  elements.regionName.textContent = `${region}, ${country}`;
  elements.temperature.textContent = `${Math.round(temperature)}°C`;
  elements.weatherDescription.textContent = getWeatherDescriptionByCode(weatherCode);
  elements.windSpeed.textContent = String(Math.round(windSpeed));
  elements.timezone.textContent = timezone;
  elements.updatedAt.textContent = formatUpdatedDate(updatedAt);
}

// ---------- Funcao utilitaria de rede ----------

async function fetchJsonWithTimeout(url, timeoutMs = REQUEST_TIMEOUT_MS) {
  // AbortController permite cancelar fetch manualmente.
  // Aqui usamos para encerrar requisicoes que ultrapassarem timeout.
  const controller = new AbortController();

  // Timer que dispara abort() apos timeoutMs.
  const timeoutId = window.setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    return response;
  } finally {
    // Sempre limpamos o timer para evitar vazamento de recursos.
    window.clearTimeout(timeoutId);
  }
}

// ---------- Funcoes de localStorage (historico) ----------

function saveHistory() {
  // localStorage so armazena TEXTO.
  // Por isso usamos JSON.stringify para converter array -> string JSON.
  const serializedHistory = JSON.stringify(state.history);

  // Gravamos na "gaveta" HISTORY_STORAGE_KEY.
  localStorage.setItem(HISTORY_STORAGE_KEY, serializedHistory);
}

function loadHistory() {
  try {
    // Le a string salva no navegador.
    const savedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);

    // Se houver string, convertemos de volta com JSON.parse.
    // Sem isso, teriamos apenas texto, nao um array real de JS.
    const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];

    // Camada simples de seguranca para garantir formato esperado.
    if (Array.isArray(parsedHistory)) {
      state.history = parsedHistory.filter(
        (item) => typeof item === "string" && item.trim().length > 0
      );
    }
  } catch {
    // Se JSON.parse falhar por dado invalido/corrompido,
    // fazemos fallback seguro para array vazio.
    state.history = [];
  }
}

function addToHistory(cityName) {
  // Normalizacao didatica:
  // 1) remove espacos nas pontas
  // 2) reduz espacos duplos no meio
  const normalized = cityName.trim().replace(/\s+/g, " ");

  if (!normalized) {
    return;
  }

  // Remove duplicata (comparacao case-insensitive) para manter historico limpo.
  state.history = state.history.filter(
    (item) => item.toLowerCase() !== normalized.toLowerCase()
  );

  // Insere no inicio (cidade mais recente em primeiro lugar).
  state.history.unshift(normalized);

  // Mantem apenas os 5 itens mais recentes.
  state.history = state.history.slice(0, MAX_HISTORY_ITEMS);

  // Sempre que o estado muda, persistimos + renderizamos.
  saveHistory();
  renderHistory();
}

function clearHistory() {
  state.history = [];
  saveHistory();
  renderHistory();
}

function renderHistory() {
  elements.historyList.innerHTML = "";

  if (state.history.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-history";
    emptyMessage.textContent = "Sem pesquisas recentes por enquanto.";
    elements.historyList.appendChild(emptyMessage);
    elements.clearHistory.disabled = true;
    return;
  }

  elements.clearHistory.disabled = false;

  state.history.forEach((city) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "history-chip";
    chip.textContent = city;
    chip.setAttribute("aria-label", `Buscar novamente: ${city}`);
    chip.dataset.city = city;
    elements.historyList.appendChild(chip);
  });
}

// ---------- Funcoes de API (Open-Meteo) ----------

async function fetchCoordinatesByCity(cityName) {
  // Etapa 1: Geocoding -> transformar nome da cidade em latitude/longitude.
  const geocodingUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
  geocodingUrl.searchParams.set("name", cityName);
  geocodingUrl.searchParams.set("count", "1");
  geocodingUrl.searchParams.set("language", "pt");
  geocodingUrl.searchParams.set("format", "json");

  const geocodingResponse = await fetchJsonWithTimeout(geocodingUrl);

  if (!geocodingResponse.ok) {
    throw new Error("Falha ao consultar geocoding da cidade.");
  }

  const geocodingData = await geocodingResponse.json();

  if (!geocodingData.results || geocodingData.results.length === 0) {
    throw new Error("Cidade nao encontrada. Verifique o nome digitado.");
  }

  const bestMatch = geocodingData.results[0];

  return {
    city: bestMatch.name,
    region: bestMatch.admin1 || "Regiao nao informada",
    country: bestMatch.country || "Pais nao informado",
    latitude: bestMatch.latitude,
    longitude: bestMatch.longitude,
  };
}

async function fetchCurrentWeather(latitude, longitude) {
  // Etapa 2: Forecast -> com lat/lon em maos, buscamos clima atual.
  const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
  weatherUrl.searchParams.set("latitude", String(latitude));
  weatherUrl.searchParams.set("longitude", String(longitude));
  weatherUrl.searchParams.set(
    "current",
    // IMPORTANTE:
    // O endpoint "current" da Open-Meteo NAO aceita "time" na lista de variaveis.
    // Quando enviamos "time" aqui, a API retorna HTTP 400 (erro de requisicao invalida).
    // O campo de horario ja vem naturalmente dentro de weatherData.current.time.
    // Por isso pedimos apenas variaveis meteorologicas validas.
    "temperature_2m,weather_code,wind_speed_10m"
  );
  weatherUrl.searchParams.set("timezone", "auto");

  const weatherResponse = await fetchJsonWithTimeout(weatherUrl);

  if (!weatherResponse.ok) {
    throw new Error("Falha ao consultar clima atual.");
  }

  const weatherData = await weatherResponse.json();

  if (!weatherData.current) {
    throw new Error("Resposta de clima sem bloco 'current'.");
  }

  // Validacao defensiva:
  // se a API mudar contrato e remover algum campo esperado,
  // avisamos com mensagem explicita para facilitar depuracao.
  const missingFields = REQUIRED_CURRENT_FIELDS.filter(
    (fieldName) => typeof weatherData.current[fieldName] === "undefined"
  );

  if (missingFields.length > 0) {
    throw new Error(
      `Resposta de clima incompleta. Campos ausentes: ${missingFields.join(", ")}.`
    );
  }

  return {
    temperature: weatherData.current.temperature_2m,
    weatherCode: weatherData.current.weather_code,
    windSpeed: weatherData.current.wind_speed_10m,
    timezone: weatherData.timezone,
    updatedAt: new Date(weatherData.current.time),
  };
}

// ---------- Fluxo principal de busca ----------

async function handleCitySearch(rawCityName) {
  const cityName = rawCityName.trim().replace(/\s+/g, " ");

  if (!cityName) {
    setStatusMessage("Digite uma cidade valida para iniciar a busca.", "error");
    hideWeatherContent();
    elements.input.focus();
    return;
  }

  // Cada nova busca "toma posse" da interface com um id unico.
  // Se buscas antigas terminarem depois, ignoramos seus resultados.
  const requestId = state.activeRequestId + 1;
  state.activeRequestId = requestId;

  try {
    setLoadingState(true);
    setStatusMessage("Buscando informacoes atmosfericas...", "loading");
    hideWeatherContent();

    // 1) Busca coordenadas da cidade.
    const location = await fetchCoordinatesByCity(cityName);

    // Se outra busca mais nova ja comecou, encerramos silenciosamente.
    if (requestId !== state.activeRequestId) {
      return;
    }

    // 2) Busca clima atual usando coordenadas obtidas.
    const weather = await fetchCurrentWeather(location.latitude, location.longitude);

    // Mesma protecao contra resposta fora de ordem.
    if (requestId !== state.activeRequestId) {
      return;
    }

    // 3) Junta os dados para renderizar em tela.
    renderWeather({ ...location, ...weather });
    showWeatherContent();
    setStatusMessage("Dados atualizados com sucesso.");

    // 4) Atualiza historico local apos sucesso.
    addToHistory(location.city);
  } catch (error) {
    // Se a requisicao excedeu timeout e foi abortada,
    // mostramos uma mensagem orientando nova tentativa.
    if (error instanceof DOMException && error.name === "AbortError") {
      setStatusMessage(
        "A busca demorou demais. Verifique sua conexao e tente novamente.",
        "error"
      );
      hideWeatherContent();
      return;
    }

    setStatusMessage(error.message || "Erro inesperado ao buscar clima.", "error");
    hideWeatherContent();
  } finally {
    // Somente a busca "dona" atual pode liberar o estado de loading.
    if (requestId === state.activeRequestId) {
      setLoadingState(false);
    }
  }
}

// ---------- Eventos ----------

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  handleCitySearch(elements.input.value);
});

elements.historyList.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const chip = target.closest(".history-chip");

  if (!chip) {
    return;
  }

  const city = chip.dataset.city;

  if (!city) {
    return;
  }

  // UX: ao clicar no historico, preenchemos o input para reforcar visualmente a acao.
  elements.input.value = city;
  handleCitySearch(city);
});

elements.clearHistory.addEventListener("click", clearHistory);

// ---------- Inicializacao ----------

// Na inicializacao carregamos historico do localStorage -> memoria -> UI.
loadHistory();
renderHistory();
