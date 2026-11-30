"use strict";

const languageButtons = document.querySelectorAll("[data-language]");
const textElements = document.querySelectorAll("[data-copy]");
const alternativeText = document.querySelectorAll("[data-alt]");
const accessibleLabels = document.querySelectorAll("[data-aria]");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("site-nav");
const dialog = document.getElementById("slide-dialog");
const slideTitle = document.getElementById("slide-title");
const slideImage = document.getElementById("slide-image");
const form = document.getElementById("activity-form");
const fields = [...form.querySelectorAll("select, input")];
const errorMessage = document.getElementById("form-error");
const feedback = document.getElementById("feedback");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackItems = document.getElementById("feedback-items");

let currentLanguage = "en";
let activePreview = null;

function setMenu(open) {
  navigation.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => setMenu(!navigation.classList.contains("is-open")));
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

function updatePreviewLabels() {
  if (!activePreview) return;
  const label = translations[currentLanguage][activePreview.dataset.preview];
  slideTitle.textContent = label;
  slideImage.alt = label;
}

for (const button of document.querySelectorAll("[data-preview]")) {
  button.addEventListener("click", () => {
    activePreview = button;
    updatePreviewLabels();
    slideImage.src = button.querySelector("img").src;
    dialog.showModal();
  });
}
dialog.addEventListener("close", () => {
  activePreview = null;
});

function renderFeedback() {
  const copy = translations[currentLanguage];
  const { route, document: documentChoice, duration, cost } = form.elements;
  const packingCorrect = documentChoice.value === "packing";
  const durationCorrect = duration.valueAsNumber === 16;
  const costCorrect = cost.valueAsNumber === 2300;

  feedbackTitle.textContent = packingCorrect && durationCorrect && costCorrect
    ? copy.feedbackCorrectTitle
    : copy.feedbackReviewTitle;

  const routeMessage = route.value === "caspian" ? copy.feedbackCaspian : copy.feedbackLand;
  const checks = [
    { text: routeMessage },
    { text: copy.feedbackPacking, correct: packingCorrect },
    { text: copy.feedbackDuration, correct: durationCorrect },
    { text: copy.feedbackCost, correct: costCorrect },
  ];
  const items = checks.map(({ text, correct }) => {
    const item = document.createElement("li");
    if (correct === undefined) {
      item.textContent = text;
      return item;
    }
    const status = document.createElement("strong");
    status.textContent = correct ? copy.answerCorrect : copy.answerReview;
    item.dataset.result = correct ? "correct" : "review";
    item.append(status, " ", text);
    return item;
  });

  feedbackItems.replaceChildren(...items);
}

form.addEventListener("input", () => {
  feedback.hidden = true;
  errorMessage.hidden = true;
  fields.forEach((field) => field.removeAttribute("aria-invalid"));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalidFields = fields.filter((field) => !field.validity.valid);
  errorMessage.hidden = invalidFields.length === 0;
  if (invalidFields.length > 0) {
    feedback.hidden = true;
    invalidFields.forEach((field) => field.setAttribute("aria-invalid", "true"));
    invalidFields[0].focus();
    return;
  }

  renderFeedback();
  feedback.hidden = false;
  feedback.focus();
});

function changeLanguage(language) {
  const copy = translations[language];
  if (!copy) return;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = copy.siteTitle;
  document.querySelector('meta[name="description"]').content = copy.siteDescription;
  document.querySelector('meta[property="og:title"]').content = copy.siteTitle;
  document.querySelector('meta[property="og:description"]').content = copy.siteDescription;

  textElements.forEach((element) => { element.textContent = copy[element.dataset.copy]; });
  alternativeText.forEach((element) => { element.alt = copy[element.dataset.alt]; });
  accessibleLabels.forEach((element) => { element.setAttribute("aria-label", copy[element.dataset.aria]); });
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });

  if (!feedback.hidden) renderFeedback();
  updatePreviewLabels();
}

let savedLanguage = null;
try {
  savedLanguage = localStorage.getItem("logivoyra-language");
} catch {
  // The English default also works when browser storage is restricted.
}
changeLanguage(Object.hasOwn(translations, savedLanguage) ? savedLanguage : "en");

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const { language } = button.dataset;
    changeLanguage(language);
    try {
      localStorage.setItem("logivoyra-language", language);
    } catch {
      // The selected language stays active for the current page.
    }
  });
});
