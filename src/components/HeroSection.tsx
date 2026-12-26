import { ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS, HERO_MEDIA } from '../data/business';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="pradzia"
      className="relative overflow-hidden bg-[#FAF7F2] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      {/* Subtle botanical organic tint behind hero portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#E5E9E3]/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* Left editorial column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="mb-5 flex items-center gap-3 text-[0.75rem] font-semibold tracking-[0.16em] text-[#849481]">
              <span className="inline-block h-[1px] w-7 bg-[#C6A777]" aria-hidden="true" />
              <span className="uppercase">{BUSINESS.tagline}</span>
            </div>

            <h1 className="font-serif text-[clamp(2.65rem,5vw,4.5rem)] leading-[1.04] font-medium tracking-[-0.015em] text-[#292B28]">
              Gražus kailis.{' '}
              <span className="block italic font-normal text-[#34483D]">
                Laimingas augintinis.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.72] text-[#292B28]/78 sm:text-[1.08rem]">
              Daisy šunų kirpykloje rūpinamės jūsų augintinio kailiu, higiena ir komfortu.
              Atraskite profesionalią priežiūrą jaukioje aplinkoje Kaune.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#registracija"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#34483D] px-8 py-3.5 text-sm font-medium text-[#FAF7F2] whitespace-nowrap transition-colors duration-200 hover:bg-[#293A30]"
              >
                <span>Registruotis vizitui</span>
                <ArrowRight className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
              </a>

              <a
                href="#paslaugos"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#292B28]/20 bg-transparent px-7 py-3.5 text-sm font-medium text-[#292B28] whitespace-nowrap transition-colors duration-200 hover:border-[#34483D] hover:bg-[#F1E8DA]/70"
              >
                Peržiūrėti paslaugas
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-[#292B28]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#292B28]/72">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 stroke-[1.7] text-[#849481]" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </span>
              <span className="hidden sm:inline text-[#C6A777]" aria-hidden="true">
                ·
              </span>
              <a
                href={BUSINESS.phoneHref}
                className="font-medium text-[#34483D] tabular-nums transition-colors hover:text-[#292B28]"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right portrait column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto max-w-[460px] lg:max-w-[500px]">
              {/* Offset delicate champagne frame accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 translate-x-3 translate-y-3 rounded-[2.25rem] border border-[#C6A777]/45"
              />

              <figure className="relative overflow-hidden rounded-[2rem] bg-[#F1E8DA] shadow-boutique">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <SafeImage
                    src={HERO_MEDIA.image}
                    alt={HERO_MEDIA.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="absolute bottom-3.5 right-4 rounded-full bg-[#FAF7F2]/85 px-3 py-1 text-[0.7rem] font-medium text-[#292B28]/70 backdrop-blur-sm">
                  {HERO_MEDIA.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
