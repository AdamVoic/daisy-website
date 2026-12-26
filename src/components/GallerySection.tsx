import { Flower2, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/business';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);

  return (
    <section id="galerija" ref={ref} className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-12 sm:mb-14 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#849481]">
              Įkvėpimas ir kailio tekstūros
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-medium text-[#292B28]">
              Daisy darbų galerija
            </h2>
          </div>
          <p className="max-w-md text-[0.92rem] leading-[1.65] text-[#292B28]/70">
            Žemiau pateikti vaizdai yra iliustraciniai, skirti parodyti priežiūros estetiką ir
            įvairių veislių kailio tipus. Galerija paruošta lengvam pakeitimui tikromis salono
            nuotraukomis.
          </p>
        </div>

        {/* Balanced CSS columns masonry layout (8 items) */}
        <div
          className={`columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-boutique cursor-pointer"
              aria-label={`Atidaryti galerijos elementą: ${item.title}`}
            >
              {item.kind === 'photo' && item.image ? (
                <div className={`relative w-full overflow-hidden bg-[#F1E8DA] ${item.aspectClass}`}>
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Subtle hover scrim */}
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#292B28]/78 via-[#292B28]/20 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[0.74rem] font-medium text-[#FAF7F2]/82">
                          {item.breedOrLabel} · Iliustracinė
                        </p>
                        <p className="mt-1 font-serif text-[1.35rem] leading-tight text-[#FAF7F2]">
                          {item.title}
                        </p>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#292B28]">
                        <Maximize2 className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className={`flex w-full flex-col justify-between p-8 sm:p-9 ${item.aspectClass} ${
                    item.editorialVariant === 'forest'
                      ? 'bg-[#34483D] text-[#FAF7F2]'
                      : 'border border-[#C6A777]/35 bg-[#F1E8DA]/75 text-[#292B28]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[0.74rem] font-semibold uppercase tracking-[0.14em] ${
                        item.editorialVariant === 'forest' ? 'text-[#C6A777]' : 'text-[#849481]'
                      }`}
                    >
                      {item.breedOrLabel}
                    </span>
                    <Flower2
                      className={`h-5 w-5 stroke-[1.35] ${
                        item.editorialVariant === 'forest' ? 'text-[#C6A777]' : 'text-[#849481]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="my-4">
                    <p className="font-serif text-[1.55rem] sm:text-[1.7rem] leading-[1.28] italic">
                      „{item.editorialQuote}“
                    </p>
                  </div>

                  <div
                    className={`border-t pt-4 text-xs ${
                      item.editorialVariant === 'forest'
                        ? 'border-[#FAF7F2]/18 text-[#FAF7F2]/75'
                        : 'border-[#292B28]/10 text-[#292B28]/65'
                    }`}
                  >
                    {item.editorialSub}
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
