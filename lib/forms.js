// Shared submit handler for the lead forms (Book a demo, Request the deck). Entries go to the site's form
// receiver (/api/consult-form, see server/api.mjs), which saves them in the Sensegrass database like
// version 1 of the website did. The thank-you panel shows only when the entry was saved; on any failure
// the form stays on screen with the visitor's values and an error message.
export function makeSubmit(component) {
  return async (e) => {
    e.preventDefault();
    if (component.state.sending) return; // one request at a time (no duplicate leads)
    const form = e.target;
    component.setState({ sending: true, error: false, errorText: '' });
    try {
      const data = Object.fromEntries(new FormData(form));
      data.form = form.getAttribute('name');
      const res = await fetch('/api/consult-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        // Messages the visitor can act on (e.g. "already submitted in the last 24 hours") are shown as they are.
        let text = '';
        if (res.status === 400 || res.status === 429) { try { text = (await res.json()).error || ''; } catch { text = ''; } }
        component.setState({ error: true, errorText: text, sending: false });
        return;
      }
      component.setState({ sent: true, sending: false });
    } catch (err) {
      component.setState({ error: true, errorText: '', sending: false });
    }
  };
}

// Moves keyboard and screen-reader focus to the result panel when it appears.
export const focusOnMount = (node) => { if (node) node.focus(); };
