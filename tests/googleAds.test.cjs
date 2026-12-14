// Isolated mocks only: no browser, network requests, or Google account events.
const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const source = fs.readFileSync('src/services/googleAds.js', 'utf8');
assert.match(source, /const GOOGLE_ADS_ENABLED = true;/);

function setup({ enabled = true, choice = null } = {}) {
  const scripts = [], cookies = [], handlers = [];
  let reloads = 0;
  const consent = {
    getChoice: () => choice,
    subscribe: fn => handlers.push(fn),
  };
  const document = {
    head: { appendChild: script => scripts.push(script) },
    createElement: () => ({ dataset: {}, remove() { this.removed = true; } }),
    set cookie(value) { cookies.push(value); },
  };
  const window = { location: { hostname: 'www.example.com', pathname: '/kontakt', origin: 'https://www.example.com', reload: () => reloads++ } };
  const context = { window, document, cookieConsent: consent, Date, encodeURIComponent };
  const code = source.replace("import { cookieConsent } from './cookieConsent';", '')
    .replace('const GOOGLE_ADS_ENABLED = true;', `const GOOGLE_ADS_ENABLED = ${enabled};`)
    .replace(/export function /g, 'function ') + '\nthis.api = { initializeGoogleAds, createContactSubmissionAttemptTracker };';
  vm.runInNewContext(code, context);
  const choose = next => { choice = next; handlers.forEach(fn => fn(next)); };
  return { ...context.api, scripts, cookies, window, choose, reloads: () => reloads, commands: () => (window.dataLayer || []).map(args => Array.from(args)) };
}

for (const choice of [null, 'rejected', 'accepted']) {
  const t = setup({ enabled: false, choice }); t.initializeGoogleAds(); t.choose('accepted'); t.createContactSubmissionAttemptTracker()();
  assert.equal(t.scripts.length, 0); assert.equal(t.commands().length, 0);
}
for (const choice of [null, 'rejected']) {
  const t = setup({ choice }); t.initializeGoogleAds();
  t.createContactSubmissionAttemptTracker()();
  assert.equal(t.scripts.length, 0); assert.equal(t.commands().length, 0);
}
{
  const t = setup({ choice: 'accepted' }); t.initializeGoogleAds(); t.initializeGoogleAds(); t.choose('accepted');
  assert.equal(t.scripts.length, 1);
  const cmds = t.commands();
  assert.equal(cmds[0][0], 'consent'); assert.equal(cmds[0][1], 'default');
  assert.deepEqual(JSON.parse(JSON.stringify(cmds[0][2])), { ad_storage:'denied', analytics_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' });
  assert.equal(cmds[1][1], 'update'); assert.equal(cmds[1][2].ad_storage, 'granted'); assert.equal(cmds[1][2].ad_user_data, 'denied');
  assert.equal(cmds[2][0], 'js'); assert.equal(cmds[3][0], 'config');
  const config = cmds[3][2]; assert.equal(config.allow_ad_personalization_signals, false); assert.equal(config.restricted_data_processing, true);
  t.scripts[0].onload();
  const success = t.createContactSubmissionAttemptTracker(); success(); success();
  const second = t.createContactSubmissionAttemptTracker(); second();
  const events = t.commands().filter(c => c[0] === 'event'); assert.equal(events.length, 2);
  assert.deepEqual(JSON.parse(JSON.stringify(events[0][2])), {send_to:'AW-16461670643/cP5ACICI3rcdEPPRxKk9'});
  const unsent = t.createContactSubmissionAttemptTracker(); void unsent; // callbacks are never replayed
  assert.equal(t.commands().filter(c => c[0] === 'event').length, 2);
  t.choose('rejected'); assert.equal(t.reloads(), 1); assert.ok(t.cookies.length); assert.equal(t.commands().at(-1)[1], 'update');
  t.createContactSubmissionAttemptTracker()(); assert.equal(t.commands().filter(c => c[0] === 'event').length, 2);
}
{
  const t = setup(); t.initializeGoogleAds();
  const beforeConsent = t.createContactSubmissionAttemptTracker(); t.choose('accepted'); t.scripts[0].onload(); beforeConsent();
  assert.equal(t.commands().filter(c => c[0] === 'event').length, 0);
}
{
  const t = setup({choice:'accepted'}); t.initializeGoogleAds(); const callback = t.scripts[0].onload; const conversion = t.createContactSubmissionAttemptTracker();
  t.choose('rejected'); assert.equal(t.reloads(), 1); assert.equal(t.commands().length, 0); assert.equal(t.scripts[0].removed, true);
  conversion(); assert.equal(t.commands().length, 0); void callback;
}
{
  const t = setup({choice:'accepted'}); t.initializeGoogleAds(); t.scripts[0].onerror(); t.createContactSubmissionAttemptTracker()();
  assert.equal(t.scripts[0].removed, true); assert.equal(t.commands().filter(c => c[0] === 'event').length, 0);
}
console.log('Google Ads mock checks passed.');
