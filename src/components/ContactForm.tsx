import { useRef, useState, type FormEvent } from 'react';
import { CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from 'lucide-react';
import { person } from '../content';
import {
  mailtoLink,
  readEmailJsConfig,
  sendContact,
  validateContact,
  type ContactFields,
  type FieldErrors,
} from '../lib/contact';

const config = readEmailJsConfig(import.meta.env);
const empty: ContactFields = { name: '', email: '', subject: '', message: '' };

type Status = 'idle' | 'sending' | 'sent' | 'handed-over' | 'failed';

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
  { name: 'message', label: 'Message', type: 'textarea', autoComplete: 'off' },
] as const;

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const update = (name: keyof ContactFields, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (status !== 'sending') setStatus('idle');
    // Clear an error as soon as it is fixed, but never add one while typing.
    if (errors[name]) setErrors({ ...errors, [name]: validateContact(next)[name] });
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    // Hidden from people; only bots fill it in.
    if (new FormData(event.currentTarget).get('website')) return;

    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = fields.find((field) => found[field.name]);
    if (firstInvalid) {
      setStatus('idle');
      form.current?.querySelector<HTMLElement>(`#contact-${firstInvalid.name}`)?.focus();
      return;
    }

    if (!config) {
      window.location.href = mailtoLink(values);
      setStatus('handed-over');
      return;
    }

    setStatus('sending');
    try {
      await sendContact(values, config);
      setValues(empty);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="rounded-2xl bg-surface p-5 text-ink shadow-2xl sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const id = `contact-${field.name}`;
          const error = errors[field.name];
          const shared = {
            id,
            name: field.name,
            required: true,
            value: values[field.name],
            autoComplete: field.autoComplete,
            'aria-invalid': Boolean(error),
            'aria-describedby': error ? `${id}-error` : undefined,
            className: 'input',
          };
          return (
            <div key={field.name} className={field.name === 'subject' || field.name === 'message' ? 'sm:col-span-2' : ''}>
              <label htmlFor={id} className="mb-1.5 block font-semibold">
                {field.label}
              </label>
              {field.type === 'textarea' ? (
                <textarea {...shared} rows={5} onChange={(event) => update(field.name, event.target.value)} />
              ) : (
                <input {...shared} type={field.type} onChange={(event) => update(field.name, event.target.value)} />
              )}
              {error && (
                <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] font-medium text-danger">
                  <CircleAlert aria-hidden className="h-4 w-4 shrink-0" />
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" disabled={status === 'sending'} className="btn btn-primary mt-6 w-full disabled:opacity-70 sm:w-auto">
        {status === 'sending' ? (
          <LoaderCircle aria-hidden className="h-4 w-4 motion-safe:animate-spin" />
        ) : config ? (
          <Send aria-hidden className="h-4 w-4" />
        ) : (
          <Mail aria-hidden className="h-4 w-4" />
        )}
        {status === 'sending' ? 'Sending' : config ? 'Send message' : 'Write in your email app'}
      </button>
      {!config && <p className="mt-3 text-[0.9375rem] text-muted">Opens your email app with this message filled in.</p>}

      <div role="status" className="text-[0.9375rem]">
        {status === 'sent' && (
          <p className="mt-4 flex gap-2 font-medium text-success">
            <CircleCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0" />
            Message sent. Thank you, I’ll reply to the address you gave.
          </p>
        )}
        {status === 'handed-over' && (
          <p className="mt-4 flex gap-2">
            <Mail aria-hidden className="mt-0.5 h-5 w-5 shrink-0" />
            <span>
              Your email app should be open with the message ready to send. If nothing opened, write to{' '}
              <a href={`mailto:${person.email}`} className="link break-all">
                {person.email}
              </a>
              .
            </span>
          </p>
        )}
        {status === 'failed' && (
          <p className="mt-4 flex gap-2 text-danger">
            <CircleAlert aria-hidden className="mt-0.5 h-5 w-5 shrink-0" />
            <span>
              The message didn’t go through, and nothing you typed was lost. Try again, or{' '}
              <a href={mailtoLink(values)} className="link">
                send it from your email app
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
