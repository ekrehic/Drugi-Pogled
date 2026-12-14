// Exercise the component's actual submit handler with isolated form and Ads mocks.
const assert = require('assert');
const fs = require('fs');
const source = fs.readFileSync('src/components/forms/ContactForm.vue', 'utf8');
assert.match(source, /<form[^>]*method="post"[^>]*@submit="trackSubmissionAttempt"/);
assert.doesNotMatch(source, /@submit\.prevent|preventDefault\(/);
const method = source.match(/  trackSubmissionAttempt\(event = new Event\('submit'\)\) \{[\s\S]*?\n  \}\n/);
assert.ok(method, 'submit handler is present');
class HTMLFormElement {
  constructor(valid = true) { this.valid = valid; }
  checkValidity() { return this.valid; }
}
let tracked = 0, throwTracking = false;
const tracker = () => { if (throwTracking) throw Error('blocked'); return () => tracked++; };
const handler = new Function('HTMLFormElement', 'createContactSubmissionAttemptTracker', `return ({ ${method[0]} }).trackSubmissionAttempt`)(HTMLFormElement, tracker);
const component = { trackedSubmitEvents: new WeakSet(), isFormInvalid: false };
const event = valid => ({ currentTarget: new HTMLFormElement(valid) });
const valid = event(true);
handler.call(component, valid); handler.call(component, valid); assert.equal(tracked, 1);
handler.call(component, event(true)); assert.equal(tracked, 2); // separate attempt
component.isFormInvalid = true; handler.call(component, event(true)); assert.equal(tracked, 2);
component.isFormInvalid = false; handler.call(component, event(false)); assert.equal(tracked, 2); // native invalid email
throwTracking = true; assert.doesNotThrow(() => handler.call(component, event(true))); assert.equal(tracked, 2);
console.log('Contact submit handler mock checks passed.');
