import { useEffect } from 'react';
import { ArrowRight, Check, Phone, X } from 'lucide-react';
import { BUSINESS, type ServiceItem } from '../data/business';
import { SafeImage } from './SafeImage';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceModal({ service, onClose, onBookService }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#292B28]/55 p-0 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] bg-[#FAF7F2] shadow-boutique"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Uždaryti paslaugos aprašymą"
          className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF7F2]/92 text-[#292B28] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#F1E8DA] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image */}
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1E8DA]">
          <SafeImage
            src={service.image}
            alt={service.imageAlt}
            className={`h-full w-full object-cover ${service.imagePosition ?? 'object-center'}`}
          />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-9">
          <div className="mb-2 flex items-center gap-2 text-[0.78rem] font-medium text-[#849481]">
            <span className="tabular-nums">{service.index}</span>
            <span aria-hidden="true">·</span>
            <span>{service.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Iliustracinė nuotrauka</span>
          </div>

          <h3
            id="service-modal-title"
            className="font-serif text-[2rem] sm:text-[2.35rem] leading-[1.12] font-medium text-[#292B28]"
          >
            {service.title}
          </h3>

          <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#292B28]/80">
            {service.fullDescription}
          </p>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 border-t border-[#292B28]/10 pt-6">
            <div>
              <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#34483D]">
                Tinkami kailio tipai
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-[1.55] text-[#292B28]/78">
                {service.suitableCoats.map((coat) => (
                  <li key={coat} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 stroke-[2] text-[#849481]"
                      aria-hidden="true"
                    />
                    <span>{coat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#34483D]">
                Ką apima procedūra
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-[1.55] text-[#292B28]/78">
                {service.includes.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 stroke-[2] text-[#849481]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-6 rounded-2xl bg-[#F1E8DA]/75 px-4 py-3.5 text-sm leading-[1.6] text-[#292B28]/78">
            {service.note}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onBookService(service.title)}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#34483D] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#293A30] cursor-pointer"
            >
              <span>Registruotis šiai paslaugai</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#34483D]/25 px-6 py-3 text-sm font-medium text-[#34483D] transition-colors hover:bg-[#F1E8DA]/70 tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
