// Shared submit handler for the Netlify lead forms (Book a demo, Request the deck).
// Shows the thank-you panel only when Netlify accepted the entry; on any failure the
// form stays on screen with the visitor's values and an error message.
export function makeSubmit(component) {
  return async (e) => {
    e.preventDefault();
    if (component.state.sending) return; // one request at a time (no duplicate leads)
    const form = e.target;
    component.setState({ sending: true, error: false });
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      component.setState({ sent: true, sending: false });
    } catch (err) {
      component.setState({ error: true, sending: false });
    }
  };
}

// Moves keyboard and screen-reader focus to the result panel when it appears.
export const focusOnMount = (node) => { if (node) node.focus(); };
