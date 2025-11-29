async function loadLanguage(lang) {
    const res = await fetch(`/locales/${lang}.json`);
    const translations = await res.json();

    document.getElementById("title").textContent = translations.title;
    document.getElementById("message").textContent = translations.message;
    document.getElementById("idioma").textContent = translations.idioma;
}

document.addEventListener("DOMContentLoaded", () => {
    const langSelector = document.getElementById("lang");

    loadLanguage("es"); // default

    langSelector.addEventListener("change", () => {
        loadLanguage(langSelector.value);
    });
});
