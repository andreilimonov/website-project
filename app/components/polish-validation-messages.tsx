"use client";

import { useEffect } from "react";
import { useLocale } from "../locale";

type ValidatableField = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function getPolishMessage(field: ValidatableField) {
  const validity = field.validity;
  if (validity.valueMissing) {
    return field instanceof HTMLSelectElement
      ? "Wybierz jedną z dostępnych opcji."
      : "To pole jest wymagane.";
  }
  if (validity.typeMismatch && field instanceof HTMLInputElement && field.type === "email") {
    return "Wpisz prawidłowy adres e-mail.";
  }
  if (validity.typeMismatch && field instanceof HTMLInputElement && field.type === "url") {
    return "Wpisz prawidłowy adres strony.";
  }
  if (validity.patternMismatch) return "Wpisz wartość zgodną z wymaganym formatem.";
  if (validity.tooShort) return `Wpisz co najmniej ${"minLength" in field ? field.minLength : 0} znaków.`;
  if (validity.tooLong) return `Wpisz nie więcej niż ${"maxLength" in field ? field.maxLength : 0} znaków.`;
  if (validity.rangeUnderflow) return `Wpisz wartość nie mniejszą niż ${field instanceof HTMLInputElement ? field.min : "dozwolona"}.`;
  if (validity.rangeOverflow) return `Wpisz wartość nie większą niż ${field instanceof HTMLInputElement ? field.max : "dozwolona"}.`;
  if (validity.stepMismatch || validity.badInput) return "Wpisz prawidłową wartość.";
  return "Sprawdź wpisane dane.";
}

export function PolishValidationMessages() {
  const { t } = useLocale();
  useEffect(() => {
    function handleInvalid(event: Event) {
      const field = event.target;
      if (
        field instanceof HTMLInputElement ||
        field instanceof HTMLSelectElement ||
        field instanceof HTMLTextAreaElement
      ) {
        field.setCustomValidity(t(getPolishMessage(field)));
      }
    }

    function clearCustomMessage(event: Event) {
      const field = event.target;
      if (
        field instanceof HTMLInputElement ||
        field instanceof HTMLSelectElement ||
        field instanceof HTMLTextAreaElement
      ) {
        field.setCustomValidity("");
      }
    }

    document.addEventListener("invalid", handleInvalid, true);
    document.addEventListener("input", clearCustomMessage, true);
    document.addEventListener("change", clearCustomMessage, true);
    return () => {
      document.removeEventListener("invalid", handleInvalid, true);
      document.removeEventListener("input", clearCustomMessage, true);
      document.removeEventListener("change", clearCustomMessage, true);
    };
  }, [t]);

  return null;
}
