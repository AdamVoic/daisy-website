import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useReveal } from '../hooks/useReveal';

export function ContactSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);

  return (
    <section
      id="kontaktai"
      ref={ref}
      className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28 border-t border-[#292B28]/8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          className={`grid gap-12 lg:grid-cols-12 lg:gap-14 items-stretch reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left info column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#849481]">
                Kur mus rasti
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#292B28]">
                Kontaktai
              </h2>
              <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#292B28]/75">
                Lauksime jūsų ir jūsų augintinio mūsų jaukioje studijoje Kaune. Prieš atvykdami
                paskambinkite arba susitarkite dėl vizito laiko.
              </p>

              <div className="mt-8 space-y-6 border-t border-[#292B28]/10 pt-7">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1E8DA] text-[#34483D]">
                    <MapPin className="h-4.5 w-4.5 stroke-[1.7]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#849481]">
                      Adresas
                    </p>
                    <p className="mt-1 font-serif text-[1.4rem] leading-snug text-[#292B28]">
                      {BUSINESS.name}
                    </p>
                    <p className="text-[0.96rem] text-[#292B28]/80">{BUSINESS.address}</p>
                    <p className="text-sm text-[#292B28]/58 tabular-nums">
                      Pašto kodas: {BUSINESS.postalCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1E8DA] text-[#34483D]">
                    <Phone className="h-4.5 w-4.5 stroke-[1.7]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#849481]">
                      Telefonas
                    </p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="mt-1 inline-block font-serif text-[1.5rem] leading-snug text-[#34483D] tabular-nums transition-colors hover:text-[#292B28]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1E8DA] text-[#34483D]">
                    <Clock className="h-4.5 w-4.5 stroke-[1.7]" aria-hidden="true" />
                  </div>
                  <div className="w-full max-w-xs">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#849481]">
                      Darbo laikas
                    </p>
                    <dl className="mt-2 space-y-2 text-[0.95rem]">
                      {BUSINESS.openingHours.map((item) => (
                        <div
                          key={item.shortDays}
                          className="flex items-center justify-between gap-4 border-b border-[#292B28]/8 pb-1.5 last:border-b-0"
                        >
                          <dt className="text-[#292B28]/78">{item.shortDays}</dt>
                          <dd
                            className={`tabular-nums font-medium ${
                              item.isClosed ? 'text-[#292B28]/55' : 'text-[#292B28]'
                            }`}
                          >
                            {item.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#34483D] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#293A30]"
              >
                <Phone className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                <span>Skambinti</span>
              </a>

              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#34483D]/28 bg-[#FAF7F2] px-6 py-3 text-sm font-medium text-[#34483D] transition-colors hover:bg-[#F1E8DA]"
              >
                <Navigation className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                <span>Gauti maršrutą</span>
              </a>
            </div>
          </div>

          {/* Right lightweight styled map preview card (zero external API keys required) */}
          <div className="lg:col-span-7 flex">
            <a
              href={BUSINESS.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Atidaryti maršrutą Google žemėlapiuose į ${BUSINESS.fullAddress}`}
              className="group relative flex min-h-[360px] lg:min-h-full w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#292B28]/10 bg-[#EDEAE2] p-7 sm:p-9 shadow-boutique transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Subtle minimalist cartographic vector lines */}
              <svg
                viewBox="0 0 760 520"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              >
                <rect width="760" height="520" fill="#ECE7DC" />
                {/* Soft park shapes */}
                <path
                  d="M0 30C120 20 180 110 140 200C105 275 40 265 0 290V30Z"
                  fill="#DDE4D9"
                />
                <path
                  d="M570 310C635 280 715 310 760 365V520H505C510 430 515 335 570 310Z"
                  fill="#DDE4D9"
                />
                {/* Minor street grid */}
                <path d="M-20 130L780 95" stroke="#FAF7F2" strokeWidth="10" />
                <path d="M-20 270L780 230" stroke="#FAF7F2" strokeWidth="14" />
                <path d="M-20 390L780 355" stroke="#FAF7F2" strokeWidth="9" />
                <path d="M180 -20L215 540" stroke="#FAF7F2" strokeWidth="11" />
                <path d="M365 -20L395 540" stroke="#FAF7F2" strokeWidth="15" />
                <path d="M545 -20L580 540" stroke="#FAF7F2" strokeWidth="10" />
                <path d="M70 480L480 40" stroke="#FAF7F2" strokeWidth="8" opacity="0.7" />
                {/* Subtle accent avenue */}
                <path d="M-20 270L780 230" stroke="#C6A777" strokeWidth="1.5" strokeOpacity="0.45" />
                <path d="M365 -20L395 540" stroke="#C6A777" strokeWidth="1.5" strokeOpacity="0.45" />
                {/* Block outlines */}
                <rect
                  x="238"
                  y="145"
                  width="112"
                  height="88"
                  rx="8"
                  fill="#E4DED2"
                  stroke="#D3CCBE"
                />
                <rect
                  x="418"
                  y="130"
                  width="108"
                  height="86"
                  rx="8"
                  fill="#E4DED2"
                  stroke="#D3CCBE"
                />
                <rect
                  x="250"
                  y="285"
                  width="106"
                  height="72"
                  rx="8"
                  fill="#E4DED2"
                  stroke="#D3CCBE"
                />
                <rect
                  x="420"
                  y="272"
                  width="102"
                  height="78"
                  rx="8"
                  fill="#E4DED2"
                  stroke="#D3CCBE"
                />
              </svg>

              {/* Top location tag */}
              <div className="relative flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2]/92 px-4 py-2 text-xs font-semibold text-[#34483D] backdrop-blur-sm shadow-sm">
                  <MapPin className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                  <span>Kaunas · Gričiupis</span>
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F2]/92 text-[#34483D] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ExternalLink className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                </span>
              </div>

              {/* Center pin marker */}
              <div className="relative my-8 flex flex-col items-center justify-center">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#34483D]/14">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#34483D] text-[#FAF7F2] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <MapPin className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
                  </div>
                </div>
                <span className="mt-2.5 rounded-full bg-[#FAF7F2]/95 px-4 py-1.5 font-serif text-lg font-medium text-[#292B28] shadow-sm">
                  {BUSINESS.name}
                </span>
              </div>

              {/* Bottom address bar */}
              <div className="relative flex flex-col gap-3 rounded-2xl bg-[#FAF7F2]/94 p-4 sm:flex-row sm:items-center sm:justify-between backdrop-blur-sm border border-[#292B28]/8">
                <div>
                  <p className="text-sm font-semibold text-[#292B28]">{BUSINESS.fullAddress}</p>
                  <p className="text-xs text-[#292B28]/65">
                    Spustelėkite, kad atidarytumėte tikslią vietą Google žemėlapiuose
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#34483D] whitespace-nowrap shrink-0">
                  <span>Atidaryti žemėlapį</span>
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
