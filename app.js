"use strict";

const languageButtons = document.querySelectorAll("[data-language]");
const textElements = document.querySelectorAll("[data-copy]");
const alternativeText = document.querySelectorAll("[data-alt]");
const accessibleLabels = document.querySelectorAll("[data-aria]");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("site-nav");
const dialog = document.getElementById("photo-dialog");
const photoTitle = document.getElementById("photo-title");
const photoImage = document.getElementById("photo-image");
const confirmationLink = document.getElementById("confirmation-file");

let activePhoto = null;
let currentLanguage = "en";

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

function updatePhotoLabels() {
  if (!activePhoto) return;
  const caption = translations[currentLanguage][activePhoto.dataset.photo];
  photoTitle.textContent = caption;
  photoImage.alt = caption;
}

for (const button of document.querySelectorAll("[data-photo]")) {
  button.addEventListener("click", () => {
    activePhoto = button;
    updatePhotoLabels();
    photoImage.src = button.querySelector("img").src;
    dialog.showModal();
  });
}
dialog.addEventListener("close", () => {
  activePhoto = null;
});

if (confirmationFile.trim()) {
  confirmationLink.href = confirmationFile.trim();
  confirmationLink.hidden = false;
  document.getElementById("confirmation-pending").hidden = true;
}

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
  updatePhotoLabels();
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
