import { Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { CV_PDF, person } from '../content';
import { ContactForm } from './ContactForm';
import { CopyButton } from './CopyButton';

const rowClass = 'flex min-h-11 items-center gap-3 font-medium';
const linkClass = `${rowClass} underline decoration-white/30 underline-offset-4 hover:decoration-mark`;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="field py-20 text-white md:py-28">
      <div className="shell grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id="contact-title" className="text-section font-bold">
            Hiring? Let’s talk.
          </h2>
          <p className="mt-4 max-w-md text-lede text-white/85">
            I’m open to junior frontend and full stack roles, and to projects where I can help.
          </p>

          <ul className="mt-8 space-y-1 text-lg">
            <li className="flex flex-wrap items-center gap-x-2">
              <a href={`mailto:${person.email}`} className={`${linkClass} break-all`}>
                <Mail aria-hidden className="h-5 w-5 shrink-0" />
                {person.email}
              </a>
              <CopyButton text={person.email} label="Copy" />
            </li>
            <li>
              <a href={person.linkedin} className={linkClass}>
                <Linkedin aria-hidden className="h-5 w-5 shrink-0" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={person.github} className={linkClass}>
                <Github aria-hidden className="h-5 w-5 shrink-0" />
                GitHub
              </a>
            </li>
            <li>
              <a href={`tel:${person.phone.replaceAll(' ', '')}`} className={linkClass}>
                <Phone aria-hidden className="h-5 w-5 shrink-0" />
                {person.phone}
              </a>
            </li>
            <li className={rowClass}>
              <MapPin aria-hidden className="h-5 w-5 shrink-0" />
              {person.location}
            </li>
          </ul>

          <a href={CV_PDF} download className="btn btn-primary mt-7">
            <Download aria-hidden className="h-4 w-4" />
            Download resume
          </a>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
