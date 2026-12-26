import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/business';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);

  return (
    <section
      id="paslaugos"
      ref={ref}
      className="bg-[#F1E8DA]/50 py-20 sm:py-24 lg:py-28 border-y border-[#292B28]/8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-12 sm:mb-16 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#849481]">
              Priežiūros meniu
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-medium text-[#292B28]">
              Paslaugos jūsų augintiniui
            </h2>
          </div>
          <p className="max-w-md text-[0.98rem] leading-[1.68] text-[#292B28]/74">
            Kiekvienam augintiniui parenkame jo kailiui ir poreikiams tinkamą priežiūrą.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              style={{ transitionDelay: `${Math.min(idx * 55, 280)}ms` }}
              className={`group flex h-full flex-col overflow-hidden rounded-3xl bg-[#FAF7F2] shadow-card border border-[#292B28]/6 transition-all duration-300 hover:-translate-y-1 hover:shadow-boutique reveal ${
                isVisible ? 'is-visible' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F1E8DA] text-left cursor-pointer"
                aria-label={`Peržiūrėti paslaugą: ${service.title}`}
              >
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    service.imagePosition ?? 'object-center'
                  }`}
                />
              </button>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-2 text-[0.78rem] font-medium text-[#849481]">
                  <span className="tabular-nums">{service.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.categoryLabel}</span>
                </div>

                <h3 className="font-serif text-[1.7rem] leading-[1.18] font-medium text-[#292B28]">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-[0.94rem] leading-[1.65] text-[#292B28]/74">
                  {service.shortDescription}
                </p>

                <div className="mt-6 pt-4 border-t border-[#292B28]/8">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#34483D] transition-colors hover:text-[#292B28] cursor-pointer"
                  >
                    <span>Plačiau</span>
                    <ArrowUpRight
                      className="h-4 w-4 stroke-[1.8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-[0.82rem] text-[#292B28]/60">
          Kaina ir vizito trukmė aptariamos individualiai pagal šuns dydį, kailio būklę ir
          pasirinktas procedūras. Nuotraukos yra iliustracinės.
        </p>
      </div>
    </section>
  );
}
