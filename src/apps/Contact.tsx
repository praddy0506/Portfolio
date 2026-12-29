import { useRef, useState } from 'react';
import { PROFILE, WEB3FORMS_KEY } from '../os/data';

// Phones reliably have a mail app; many laptops don't, so Gmail comes first there.
const PREFERS_MAIL_APP = window.matchMedia('(pointer: coarse)').matches;

type Via = 'gmail' | 'app';

type Direct = 'idle' | 'sending' | 'done' | 'failed';

type Errors = { name?: string; email?: string; message?: string };

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Via | null>(null);
  const [direct, setDirect] = useState<Direct>('idle');
  const botRef = useRef<HTMLInputElement>(null);
  const [msgCopied, setMsgCopied] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = 'A name helps Pradeep say hello properly.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = 'That email looks off.';
    if (message.trim().length < 10) e.message = 'Give it at least a sentence (10+ chars).';
    return e;
  };

  const fullMessage = () => `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;

  const subjectText = () => `Hello from ${name.trim()} — via Pradeepkumar Portfolio`;

  // Sends through Web3Forms, without leaving the site.
  const sendDirect = async () => {
    if (direct === 'sending') return;
    const e = validate();
    setErrors(e);
    setSent(null);
    if (Object.keys(e).length > 0) {
      setDirect('idle');
      return;
    }
    setDirect('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: subjectText(),
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck: botRef.current?.checked ?? false,
        }),
        signal: AbortSignal.timeout(15000),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error('Message was not accepted');
      setDirect('done');
      setMessage('');
    } catch {
      // Keep the message so the visitor can retry or use another way.
      setDirect('failed');
    }
  };

  const send = (via: Via) => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      setSent(null);
      return;
    }
    const subject = encodeURIComponent(subjectText());
    const body = encodeURIComponent(fullMessage());
    if (via === 'gmail') {
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${subject}&body=${body}`,
        '_blank',
        'noopener,noreferrer',
      );
    } else {
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    }
    setMsgCopied(false);
    setSent(via);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${PROFILE.email}\n\n${fullMessage()}`);
      setMsgCopied(true);
    } catch {
      setMsgCopied(false);
    }
  };

  const primary: Via = PREFERS_MAIL_APP ? 'app' : 'gmail';
  const secondary: Via = PREFERS_MAIL_APP ? 'gmail' : 'app';
  const hasDirect = WEB3FORMS_KEY !== '';
  const showLinks = !hasDirect || direct === 'failed';
  const sendLabel = { gmail: 'Send with Gmail', app: 'Send with mail app' };

  return (
    <>
      <div className="app-content">
        <h2>Contact</h2>
        <p style={{ fontSize: 13, color: '#333' }}>
          Pradeep reads everything that isn't spam. {hasDirect
            ? 'Send a message below (delivered by Web3Forms)'
            : 'The form below opens a ready-to-send email'}{' '}
          — or grab the address directly:
        </p>
        <p style={{ fontSize: 14 }}>
          <button className="btn95" style={{ minHeight: 28, padding: '2px 10px', fontSize: 12 }} onClick={copyEmail}>
            {copied ? 'Copied!' : `Copy ${PROFILE.email}`}
          </button>
        </p>
        <hr className="app-hr" />
        <form onSubmit={(ev) => { ev.preventDefault(); if (hasDirect) void sendDirect(); else send(primary); }} noValidate>
          <div className="form-row">
            <label htmlFor="ct-name">Your name</label>
            <input
              id="ct-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className="err">{errors.name}</span>}
          </div>
          <div className="form-row">
            <label htmlFor="ct-email">Your email</label>
            <input
              id="ct-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="err">{errors.email}</span>}
          </div>
          <div className="form-row">
            <label htmlFor="ct-msg">Message</label>
            <textarea
              id="ct-msg"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-invalid={!!errors.message}
            />
            {errors.message && <span className="err">{errors.message}</span>}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {/* Hidden trap: only spam bots tick this. */}
            <input ref={botRef} type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} />
            {hasDirect && (
              <button type="submit" className="btn95 primary" disabled={direct === 'sending'}>
                {direct === 'sending' ? 'Sending…' : direct === 'failed' ? 'Try again' : 'Send message'}
              </button>
            )}
            {showLinks && (
              <>
                <button
                  type={hasDirect ? 'button' : 'submit'}
                  className={hasDirect ? 'btn95' : 'btn95 primary'}
                  onClick={hasDirect ? () => send(primary) : undefined}
                >
                  {sendLabel[primary]}
                </button>
                <button type="button" className="btn95" onClick={() => send(secondary)}>
                  {sendLabel[secondary]}
                </button>
              </>
            )}
            <button type="button" className="btn95" onClick={() => { setName(''); setEmail(''); setMessage(''); setErrors({}); setSent(null); setDirect('idle'); }} disabled={direct === 'sending'}>
              Reset
            </button>
          </div>
          {direct === 'done' && (
            <p role="status" style={{ fontSize: 13, color: '#006000', marginTop: 10 }}>
              Message sent. Thank you! Pradeep will reply to {email.trim()}.
            </p>
          )}
          {direct === 'failed' && !sent && (
            <p role="alert" style={{ fontSize: 13, color: '#a00000', marginTop: 10 }}>
              Your message didn't go through. Try again, or send it by email with the other buttons.
            </p>
          )}
          {sent && (
            <div role="status" style={{ fontSize: 13, marginTop: 10 }}>
              <p style={{ color: '#006000' }}>
                Almost there: press Send in {sent === 'gmail' ? 'the Gmail tab' : 'your mail app'} to
                deliver your message. Nothing opened? Try the other button, or copy the message.
              </p>
              <button type="button" className="btn95" style={{ minHeight: 28, fontSize: 12 }} onClick={copyMessage}>
                {msgCopied ? 'Message copied!' : 'Copy message'}
              </button>
            </div>
          )}
        </form>
      </div>
      <div className="statusbar">
        <div className="sb-cell">Response time: usually &lt; 24h</div>
        <div className="sb-cell" style={{ flex: '0 1 auto' }}>
          {PROFILE.email}
        </div>
      </div>
    </>
  );
}
