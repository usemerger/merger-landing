'use client';

import { useEffect, useRef, useState } from 'react';
import { sendEnterpriseInquiry } from '../../lib/api';

const sizes = ['1-10', '11-50', '51-200', '201-1000', '1001+'];
const messages = {
  name: 'Enter your name.',
  email: 'Enter a valid work email address.',
  company: 'Enter your company name.',
  teamSize: 'Choose your team size.',
  needs: 'Keep your message within 1,500 characters.',
};

function validate(data) {
  const errors = {};
  if (!data.name || data.name.length > 100) errors.name = messages.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 254) errors.email = messages.email;
  if (!data.company || data.company.length > 150) errors.company = messages.company;
  if (!sizes.includes(data.teamSize)) errors.teamSize = messages.teamSize;
  if (data.needs.length > 1500) errors.needs = messages.needs;
  return errors;
}

export default function InquiryForm({ preview = false }) {
  const [errors, setErrors] = useState({});
  const [failure, setFailure] = useState('');
  const [status, setStatus] = useState('idle');
  const pending = status === 'sending';
  const busy = useRef(false);
  const lastAttempt = useRef(null);
  const form = useRef(null);
  const confirmation = useRef(null);

  const focusError = useRef(null);
  useEffect(() => {
    if (!focusError.current) return;
    form.current?.elements.namedItem(focusError.current)?.focus();
    focusError.current = null;
  }, [errors]);

  useEffect(() => {
    if (status === 'sent') confirmation.current?.focus();
  }, [status]);

  async function submit(event) {
    event.preventDefault();
    if (busy.current) return;
    const entries = new FormData(event.currentTarget);
    const fields = Object.fromEntries(Array.from(entries, ([key, value]) => [key, value.trim()]));
    const invalid = validate(fields);
    focusError.current = Object.keys(invalid)[0];
    setErrors(invalid);
    setFailure('');
    if (Object.keys(invalid).length) return;

    busy.current = true;
    setStatus('sending');
    try {
      // Ambiguous network failures must retry the same provider request.
      // Keep this only in component memory and discard it on acceptance.
      const fingerprint = JSON.stringify(fields);
      if (lastAttempt.current?.fingerprint !== fingerprint) {
        lastAttempt.current = { fingerprint, requestId: crypto.randomUUID() };
      }
      const result = await sendEnterpriseInquiry({ ...fields, requestId: lastAttempt.current.requestId });
      if (result?.accepted !== true) throw new Error('Unconfirmed delivery');
      lastAttempt.current = null;
      setStatus('sent');
    } catch (error) {
      const field = error.body?.field;
      if (error.status === 422 && Object.hasOwn(messages, field)) {
        focusError.current = field;
        setErrors({ [field]: messages[field] });
      } else {
        setFailure(error.status === 429
          ? 'Too many attempts. Please wait a few minutes before trying again.'
          : 'We couldn’t confirm your inquiry was sent. Try again or email hello@usemerger.com.');
      }
      setStatus('idle');
    } finally {
      busy.current = false;
    }
  }

  function props(name) {
    return {
      name, id: 'sales-' + name, required: name !== 'needs',
      'aria-invalid': !!errors[name],
      'aria-describedby': errors[name] ? name + '-error' : undefined,
      onChange: () => {
        if (errors[name]) setErrors(previous => {
          const next = { ...previous };
          delete next[name];
          return next;
        });
      },
    };
  }

  function hint(name) {
    return errors[name] && <span className="sales-error" id={name + '-error'}>{errors[name]}</span>;
  }

  if (status === 'sent') return <div className="sales-confirmation" role="status">
    <svg aria-hidden="true" width="42" height="42" fill="none" viewBox="0 0 42 42" stroke="currentColor" strokeWidth="1.6">
      <circle cx="21" cy="21" r="19" /><path d="m12 21 6 6 12-13" />
    </svg>
    <h2 ref={confirmation} tabIndex={-1}>{preview ? 'Test inquiry accepted' : 'Inquiry sent'}</h2>
    <p>{preview ? 'The local test inbox accepted this inquiry. No email was sent to Merger.' : 'Thank you for reaching out. Our sales team will reply to your work email.'}</p>
    <a href="/#enterprise">Back to pricing <span aria-hidden="true">↗</span></a>
  </div>;

  return <form ref={form} method="post" action="/api/enterprise/inquiries" noValidate onSubmit={submit} aria-label="Enterprise inquiry">
    <fieldset disabled={pending}>
      <div>
        <label htmlFor="sales-name">Name</label>
        <input {...props('name')} autoComplete="name" maxLength={100} />
        {hint('name')}
      </div>
      <div>
        <label htmlFor="sales-email">Work email</label>
        <input {...props('email')} type="email" autoComplete="email" maxLength={254} spellCheck={false} />
        {hint('email')}
      </div>
      <div>
        <label htmlFor="sales-company">Company</label>
        <input {...props('company')} autoComplete="organization" maxLength={150} />
        {hint('company')}
      </div>
      <div>
        <label htmlFor="sales-teamSize">Team size</label>
        <select {...props('teamSize')} defaultValue="">
          <option disabled value="">Select team size</option>
          {sizes.map(size => <option key={size} value={size}>{size.replace('-', '–')}</option>)}
        </select>
        {hint('teamSize')}
      </div>
      <div>
        <label htmlFor="sales-needs">What does your team need? <span>Optional</span></label>
        <textarea {...props('needs')} rows={3} maxLength={1500} placeholder="How do you work together on deals today?" />
        {hint('needs')}
      </div>
      <input className="sales-trap" type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" />
    </fieldset>
    {failure && <p className="sales-error" role="alert">{failure}</p>}
    <div className="sales-progress" role="status">{pending ? 'Sending inquiry…' : ''}</div>
    <button type="submit" disabled={pending}>
      {pending ? 'Sending…' : failure ? 'Try again' : 'Send inquiry'}
      {!pending && <span aria-hidden="true">↗</span>}
    </button>
    <p className="sales-privacy">We’ll use these details to respond to your inquiry. <a href="/privacy">Privacy policy</a></p>
  </form>;
}
