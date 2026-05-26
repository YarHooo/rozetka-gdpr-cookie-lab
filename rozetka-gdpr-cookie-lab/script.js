const cookiePopup = document.getElementById("cookiePopup");
const cookieOverlay = document.getElementById("cookieOverlay");
const settingsPanel = document.getElementById("settingsPanel");

const acceptAllBtn = document.getElementById("acceptAllBtn");
const rejectAllBtn = document.getElementById("rejectAllBtn");
const customizeBtn = document.getElementById("customizeBtn");
const saveChoiceBtn = document.getElementById("saveChoiceBtn");
const openSettingsBtn = document.getElementById("openSettingsBtn");

const analyticsCookies = document.getElementById("analyticsCookies");
const marketingCookies = document.getElementById("marketingCookies");
const personalizationCookies = document.getElementById("personalizationCookies");

const CONSENT_KEY = "rozetka_gdpr_cookie_consent";

function showPopup() {
  cookiePopup.classList.remove("hidden");
  cookieOverlay.classList.remove("hidden");
}

function hidePopup() {
  cookiePopup.classList.add("hidden");
  cookieOverlay.classList.add("hidden");
}

function saveConsent(consent) {
  const consentData = {
    necessary: true,
    analytics: consent.analytics,
    marketing: consent.marketing,
    personalization: consent.personalization,
    savedAt: new Date().toISOString()
  };

  localStorage.setItem(CONSENT_KEY, JSON.stringify(consentData));
  applyConsent(consentData);
  hidePopup();
}

function applyConsent(consent) {
  console.log("GDPR consent:", consent);

  if (consent.analytics) {
    console.log("Analytics cookies enabled");
  }

  if (consent.marketing) {
    console.log("Marketing cookies enabled");
  }

  if (consent.personalization) {
    console.log("Personalization cookies enabled");
  }
}

function openCustomSettings() {
  settingsPanel.classList.remove("hidden");
  saveChoiceBtn.classList.remove("hidden");
  customizeBtn.classList.add("hidden");
}

function loadConsent() {
  const savedConsent = localStorage.getItem(CONSENT_KEY);

  if (!savedConsent) {
    showPopup();
    return;
  }

  const consent = JSON.parse(savedConsent);
  analyticsCookies.checked = consent.analytics;
  marketingCookies.checked = consent.marketing;
  personalizationCookies.checked = consent.personalization;
  applyConsent(consent);
}

acceptAllBtn.addEventListener("click", () => {
  saveConsent({
    analytics: true,
    marketing: true,
    personalization: true
  });
});

rejectAllBtn.addEventListener("click", () => {
  saveConsent({
    analytics: false,
    marketing: false,
    personalization: false
  });
});

customizeBtn.addEventListener("click", openCustomSettings);

saveChoiceBtn.addEventListener("click", () => {
  saveConsent({
    analytics: analyticsCookies.checked,
    marketing: marketingCookies.checked,
    personalization: personalizationCookies.checked
  });
});

openSettingsBtn.addEventListener("click", () => {
  const savedConsent = localStorage.getItem(CONSENT_KEY);

  if (savedConsent) {
    const consent = JSON.parse(savedConsent);
    analyticsCookies.checked = consent.analytics;
    marketingCookies.checked = consent.marketing;
    personalizationCookies.checked = consent.personalization;
  }

  openCustomSettings();
  showPopup();
});

loadConsent();
