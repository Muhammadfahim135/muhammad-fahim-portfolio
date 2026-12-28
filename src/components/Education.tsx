import { certificates, education, type Certificate } from '../content';
import { certificateImages } from './certificateImages';
import { Section } from './Section';

export function Education({ onOpenCertificate }: { onOpenCertificate: (id: Certificate['id']) => void }) {
  return (
    <Section id="education" title="Education and certificates">
      <h3 className="text-title font-bold">{education.degree}</h3>
      <p className="mt-2 text-lg">{education.school}</p>
      <p className="mt-1 text-lg text-muted">
        {education.graduation}, CGPA {education.cgpa}
      </p>

      <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {Object.values(certificates).map((certificate) => {
          const image = certificateImages[certificate.id];
          return (
            <li key={certificate.id}>
              <button
                type="button"
                onClick={() => onOpenCertificate(certificate.id)}
                className="group block w-full text-left"
              >
                <span className="block overflow-hidden rounded-xl border border-ink/15">
                  <img
                    src={image.small}
                    srcSet={`${image.small} 640w, ${image.large} 1400w`}
                    sizes="(min-width: 1024px) 370px, (min-width: 640px) 45vw, 90vw"
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    alt=""
                    className="aspect-[1400/990] h-auto w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-4 block text-lg font-bold tracking-tight group-hover:text-petrol">
                  {certificate.title}
                </span>
                <span className="block text-muted">
                  {certificate.issuer}, {certificate.award}
                </span>
                <span className="block text-muted">
                  {certificate.date}
                  {certificate.credentialId && `. ID ${certificate.credentialId}`}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
