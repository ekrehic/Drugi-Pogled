import Vue from 'vue';

const STORAGE_KEY = 'drugi-pogled-cookie-consent';
const CONSENT_VERSION = 2;
const VALIDITY_MONTHS = 6;
const MAX_TIMEOUT = 2147483647;

// Six calendar months, clamped to the last day of the destination month.
function expiresAt(date) {
  const expiry = new Date(date.getTime());
  const day = expiry.getUTCDate();
  expiry.setUTCDate(1);
  expiry.setUTCMonth(expiry.getUTCMonth() + VALIDITY_MONTHS);
  const lastDay = new Date(Date.UTC(expiry.getUTCFullYear(), expiry.getUTCMonth() + 1, 0)).getUTCDate();
  expiry.setUTCDate(Math.min(day, lastDay));
  return expiry.getTime();
}

function readRecord() {
  try {
    const record = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (!record || (record.choice !== 'accepted' && record.choice !== 'rejected') ||
        record.version !== CONSENT_VERSION || typeof record.timestamp !== 'string') return null;
    const timestamp = new Date(record.timestamp).getTime();
    if (!Number.isFinite(timestamp) || timestamp > Date.now() || expiresAt(new Date(timestamp)) <= Date.now()) return null;
    return record;
  } catch (_) {
    return null;
  }
}

let record = readRecord();
let expiryTimer;
const state = Vue.observable({ choice: record ? record.choice : null, bannerOpen: !record });
const listeners = [];

function notify() {
  listeners.slice().forEach(listener => listener(state.choice));
}

function checkExpiry() {
  clearTimeout(expiryTimer);
  if (!record) return;
  const remaining = expiresAt(new Date(record.timestamp)) - Date.now();
  if (remaining <= 0) {
    record = null;
    state.choice = null;
    state.bannerOpen = true;
    notify();
  } else {
    expiryTimer = setTimeout(checkExpiry, Math.min(remaining, MAX_TIMEOUT));
  }
}
checkExpiry();

// Future optional services can read the state and subscribe to changes here.
export const cookieConsent = {
  state,
  getChoice() {
    checkExpiry();
    return state.choice;
  },
  subscribe(listener) {
    listeners.push(listener);
    return () => {
      const index = listeners.indexOf(listener);
      if (index !== -1) listeners.splice(index, 1);
    };
  },
  choose(choice) {
    if (choice !== 'accepted' && choice !== 'rejected') return;
    record = { choice, timestamp: new Date().toISOString(), version: CONSENT_VERSION };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch (_) {
      // Keep the choice for this page visit when storage is unavailable.
    }
    state.choice = choice;
    state.bannerOpen = false;
    checkExpiry();
    notify();
  },
  open() {
    state.bannerOpen = true;
  },
};

window.addEventListener('storage', event => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  record = readRecord();
  state.choice = record ? record.choice : null;
  state.bannerOpen = !record;
  checkExpiry();
  notify();
});
