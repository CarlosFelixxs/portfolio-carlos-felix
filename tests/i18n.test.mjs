import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  defaultLanguage,
  normalizeLanguage,
  supportedLanguages,
  translations,
} from "../i18n.mjs";

describe("portfolio i18n data", () => {
  it("defaults to Portuguese and supports English", () => {
    assert.equal(defaultLanguage, "pt");
    assert.deepEqual(supportedLanguages, ["pt", "en"]);
  });

  it("falls back to Portuguese for unsupported languages", () => {
    assert.equal(normalizeLanguage("en"), "en");
    assert.equal(normalizeLanguage("pt"), "pt");
    assert.equal(normalizeLanguage("fr"), "pt");
    assert.equal(normalizeLanguage(undefined), "pt");
  });

  it("keeps required contact actions translated", () => {
    assert.equal(translations.pt["contact.linkedin"], "Abrir LinkedIn");
    assert.equal(translations.pt["contact.whatsapp"], "Chamar no WhatsApp");
    assert.equal(translations.en["contact.linkedin"], "Open LinkedIn");
    assert.equal(translations.en["contact.whatsapp"], "Message on WhatsApp");
  });

  it("has matching translation keys for both languages", () => {
    assert.deepEqual(
      Object.keys(translations.en).sort(),
      Object.keys(translations.pt).sort()
    );
  });
});
