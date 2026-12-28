import { useEffect, useRef } from 'react';
import { FileText, X } from 'lucide-react';
import { certificates, type Certificate } from '../content';
import { certificateImages } from './certificateImages';

interface Props {
  id: Certificate['id'] | null;
  onClose: () => void;
}

/** Native <dialog>: the browser handles focus, Escape and making the page behind inert. */
export function CertificateDialog({ id, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const certificate = id && certificates[id];
  const image = id && certificateImages[id];

  useEffect(() => {
    const dialog = ref.current;
    if (id && dialog && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = id ? 'hidden' : '';
  }, [id]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="certificate-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && ref.current?.close()}
      className="m-auto w-[min(60rem,calc(100vw-2rem))] max-w-none rounded-2xl bg-surface p-0 text-ink"
    >
      {certificate && image && (
        <div className="p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="certificate-title" className="text-xl font-bold tracking-tight">
                {certificate.issuer}: {certificate.award}
              </h2>
              <p className="mt-0.5 text-muted">
                {certificate.title}, {certificate.date}
              </p>
            </div>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="icon-btn -mr-2 -mt-2">
              <X aria-hidden className="h-6 w-6" />
            </button>
          </div>
          <img
            src={image.large}
            srcSet={`${image.small} 640w, ${image.large} 1400w`}
            sizes="(min-width: 1000px) 912px, 92vw"
            width={image.width}
            height={image.height}
            alt={`${certificate.award} certificate from ${certificate.issuer}, presented to Muhammad Fahim`}
            className="mx-auto mt-4 h-auto max-h-[68dvh] w-auto max-w-full rounded-lg"
          />
          <a href={certificate.pdf} className="btn btn-outline mt-4">
            <FileText aria-hidden className="h-4 w-4" />
            Open the PDF
          </a>
        </div>
      )}
    </dialog>
  );
}
