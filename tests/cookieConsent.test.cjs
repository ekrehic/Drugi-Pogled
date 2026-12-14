// Isolated consent records; no browser or network access.
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const source = fs.readFileSync('src/services/cookieConsent.js', 'utf8')
  .replace("import Vue from 'vue';", '')
  .replace('export const cookieConsent', 'const cookieConsent') + '\nthis.cookieConsent = cookieConsent;';
const key = 'drugi-pogled-cookie-consent';
function load(saved) {
  let stored = saved;
  const window = {
    localStorage: {
      getItem: () => stored || null,
      setItem: (name, value) => { assert.equal(name, key); stored = value; },
    },
    addEventListener: () => {},
  };
  const context = { window, Vue: { observable: value => value }, Date, JSON, Number, Math, setTimeout: () => 1, clearTimeout: () => {} };
  vm.runInNewContext(source, context);
  return { consent: context.cookieConsent, saved: () => stored };
}
const timestamp = new Date().toISOString();
for (const choice of ['accepted', 'rejected']) {
  const old = load(JSON.stringify({ choice, timestamp, version: 1 }));
  assert.equal(old.consent.getChoice(), null);
  assert.equal(old.consent.state.bannerOpen, true);
  const current = load(JSON.stringify({ choice, timestamp, version: 2 }));
  assert.equal(current.consent.getChoice(), choice);
  assert.equal(current.consent.state.bannerOpen, false);
}
const firstVisit = load(null);
firstVisit.consent.choose('accepted');
assert.equal(JSON.parse(firstVisit.saved()).version, 2);
assert.equal(load(firstVisit.saved()).consent.getChoice(), 'accepted');
console.log('Consent version checks passed.');
