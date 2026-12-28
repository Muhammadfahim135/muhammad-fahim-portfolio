import { person } from '../content.ts';

export interface ContactFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type FieldErrors = Partial<Record<keyof ContactFields, string>>;

export function validateContact(fields: ContactFields): FieldErrors {
  const errors: FieldErrors = {};
  if (fields.name.trim().length < 2) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) {
    errors.email = 'Enter an email address like name@example.com.';
  }
  if (fields.subject.trim().length < 3) errors.subject = 'Enter a subject.';
  if (fields.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.';
  return errors;
}

export function mailtoLink(fields: ContactFields): string {
  const body = `${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`;
  return `mailto:${person.email}?subject=${encodeURIComponent(fields.subject.trim())}&body=${encodeURIComponent(body)}`;
}

export interface EmailJsConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

/** Null until all three keys are set; the form then hands over to the visitor's email app. */
export function readEmailJsConfig(env: Record<string, unknown>): EmailJsConfig | null {
  const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = env;
  if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) return null;
  return {
    serviceId: String(VITE_EMAILJS_SERVICE_ID),
    templateId: String(VITE_EMAILJS_TEMPLATE_ID),
    publicKey: String(VITE_EMAILJS_PUBLIC_KEY),
  };
}

export async function sendContact(fields: ContactFields, config: EmailJsConfig): Promise<void> {
  const { default: emailjs } = await import('@emailjs/browser');
  await emailjs.send(
    config.serviceId,
    config.templateId,
    {
      from_name: fields.name.trim(),
      from_email: fields.email.trim(),
      reply_to: fields.email.trim(),
      subject: fields.subject.trim(),
      message: fields.message.trim(),
      to_name: person.name,
    },
    { publicKey: config.publicKey },
  );
}
