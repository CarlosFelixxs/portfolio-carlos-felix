import { defaultLanguage, normalizeLanguage, translations } from "./i18n.mjs";

const clock = document.querySelector("#live-clock");
const metaDescription = document.querySelector("#meta-description");
const languageButtons = document.querySelectorAll("[data-lang-option]");
const translatableElements = document.querySelectorAll("[data-i18n]");

function getStoredLanguage() {
  try {
    return window.localStorage.getItem("portfolio-language");
  } catch {
    return null;
  }
}

function storeLanguage(language) {
  try {
    window.localStorage.setItem("portfolio-language", language);
  } catch {
    // Language persistence is optional; the switch still works without it.
  }
}

function applyLanguage(language) {
  const activeLanguage = normalizeLanguage(language);
  const activeTranslations = translations[activeLanguage];

  document.documentElement.lang = activeLanguage === "pt" ? "pt-BR" : "en";
  document.title = activeTranslations["meta.title"];

  if (metaDescription) {
    metaDescription.setAttribute("content", activeTranslations["meta.description"]);
  }

  translatableElements.forEach((element) => {
    const translationKey = element.dataset.i18n;
    const translation = activeTranslations[translationKey];

    if (translation) {
      element.textContent = translation;
    }
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.langOption === activeLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (clock) {
    clock.dataset.prefix = activeTranslations["clock.prefix"];
  }

  storeLanguage(activeLanguage);
  updateClock();
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.langOption);
  });
});

function updateClock() {
  if (!clock) {
    return;
  }

  const time = new Date().toLocaleTimeString("en-GB", {
    timeZone: "America/Sao_Paulo",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  clock.textContent = `${clock.dataset.prefix || "BR"} ${time}`;
}

applyLanguage(getStoredLanguage() || defaultLanguage);
window.setInterval(updateClock, 1000);

const revealTargets = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}
