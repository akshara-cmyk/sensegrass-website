'use client';
// "Join our newsletter" in the footer, as on version 1 of the website: the email goes to the site's form
// receiver (POST /api/subscribe-email, server/api.mjs), which saves it in the Sensegrass database's
// "subscribeemails" collection with source "website_footer", exactly as before.
import React from 'react';

export default function Newsletter({ c }) {
  const [email, setEmail] = React.useState('');
  const [state, setState] = React.useState({ sending: false, status: '', text: '' });

  async function submit(e) {
    e.preventDefault();
    if (state.sending) return;
    const value = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(value)) { setState({ sending: false, status: 'error', text: c.invalid }); return; }
    setState({ sending: true, status: '', text: '' });
    try {
      const trap = e.target.elements['company-website']?.value || '';
      const res = await fetch('/api/subscribe-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: value, source: 'website_footer', 'company-website': trap }),
      });
      let data = {};
      try { data = await res.json(); } catch { data = {}; }
      if (res.ok && data.success) { setEmail(''); setState({ sending: false, status: 'success', text: c.success }); }
      else if (res.status === 409) setState({ sending: false, status: 'success', text: c.already });
      else if (res.status === 400) setState({ sending: false, status: 'error', text: data.error || c.invalid });
      else setState({ sending: false, status: 'error', text: c.failed });
    } catch {
      setState({ sending: false, status: 'error', text: c.failed });
    }
  }

  return (
    <form className="sg-news" onSubmit={submit} noValidate>
      <h2 className="sg-news-h">{c.title}</h2>
      <p className="sg-news-p">{c.text}</p>
      <div className="sg-news-row">
        <label className="sg-news-sr" htmlFor="sg-news-email">{c.label}</label>
        <input id="sg-news-email" type="email" name="email" autoComplete="email" required placeholder={c.placeholder}
          value={email} onChange={(e) => setEmail(e.target.value)} disabled={state.sending}
          aria-invalid={state.status === 'error' ? 'true' : undefined} aria-describedby="sg-news-msg" />
        <button type="submit" disabled={state.sending}>{state.sending ? c.sending : c.button}</button>
      </div>
      {/* spam trap: hidden from people, bots fill it in */}
      <input className="sg-news-trap" type="text" name="company-website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p id="sg-news-msg" className={'sg-news-msg' + (state.status ? ' is-' + state.status : '')} role="status" aria-live="polite">{state.text}</p>
    </form>
  );
}
