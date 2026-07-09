/* Shared client-side utilities for the SYNOVO-GEN / AIL bioinformatics platform.
 *
 * These helpers were previously copy-pasted (with small variations) across
 * index3.html, protein.html and welcome.html. They are consolidated here so
 * every page shares a single implementation.
 *
 * The i18n helpers read page-level globals (`currentLanguage`, `translations`)
 * that each page still defines, and call an optional `onLanguageChange` hook
 * if the page provides one.
 */

/**
 * Show a dismissible Bootstrap alert.
 *
 * @param {string} message   Message text (may contain HTML).
 * @param {string} [type]    One of success | warning | error | danger | info.
 * @param {string} [elementId] When provided, render into an existing element
 *   (used by inline form alerts) instead of injecting a floating alert.
 */
function showAlert(message, type = 'info', elementId = null) {
    const typeMap = {
        success: 'alert-success',
        warning: 'alert-warning',
        error: 'alert-danger',
        danger: 'alert-danger',
        info: 'alert-info',
    };
    const alertClass = typeMap[type] || `alert-${type}`;

    if (elementId) {
        const target = document.getElementById(elementId);
        if (target) {
            target.textContent = message;
            target.className = `alert ${alertClass}`;
            target.style.display = 'block';
        }
        return;
    }

    const host = document.querySelector('.main-container')
        || document.querySelector('.welcome-container')
        || document.querySelector('.container')
        || document.body;

    const template = document.createElement('div');
    template.innerHTML =
        `<div class="alert ${alertClass} alert-dismissible fade show" role="alert">`
        + `${message}`
        + `<button type="button" class="btn-close" data-bs-dismiss="alert"></button>`
        + `</div>`;
    const alertEl = template.firstElementChild;

    host.insertAdjacentElement('afterbegin', alertEl);

    setTimeout(() => {
        if (alertEl && alertEl.parentNode) {
            alertEl.remove();
        }
    }, 5000);
}

/** Apply the current language's translations to elements by id. */
function applyTranslations() {
    if (typeof translations === 'undefined') return;
    const lang = translations[currentLanguage];
    if (!lang) return;
    for (const [key, value] of Object.entries(lang)) {
        const element = document.getElementById(key);
        if (!element) continue;
        // Values containing markup are injected as HTML, everything else as text.
        if (typeof value === 'string' && value.includes('<a')) {
            element.innerHTML = value;
        } else {
            element.textContent = value;
        }
    }
}

/** Toggle between Farsi and English and re-apply translations. */
function toggleLanguage() {
    currentLanguage = currentLanguage === 'fa' ? 'en' : 'fa';
    document.body.dir = currentLanguage === 'fa' ? 'rtl' : 'ltr';

    const langText = document.getElementById('langText');
    if (langText) {
        langText.textContent = currentLanguage === 'fa' ? 'EN' : 'FA';
    }

    applyTranslations();

    // Optional page-specific hook (e.g. refreshing logged-in user info).
    if (typeof onLanguageChange === 'function') {
        onLanguageChange();
    }
}
