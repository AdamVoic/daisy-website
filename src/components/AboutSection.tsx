import { Feather, Heart, Home, Scissors } from 'lucide-react';
import { ABOUT_MEDIA, WHY_CHOOSE_ITEMS } from '../data/business';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

const iconMap = {
  heart: Heart,
  feather: Feather,
  scissors: Scissors,
  home: Home,
} as const;

export function AboutSection() {
  const { ref: aboutRef, isVisible: aboutVisible } = useReveal<HTMLDivElement>(0.1);
  const { ref: whyRef, isVisible: whyVisible } = useReveal<HTMLDivElement>(0.1);

  return (
    <section id="apie-mus" className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial split */}
        <div
          ref={aboutRef}
          className={`grid items-center gap-12 lg:grid-cols-12 lg:gap-16 reveal ${
            aboutVisible ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative">
              <figure className="overflow-hidden rounded-[2rem] bg-[#F1E8DA] shadow-boutique">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeImage
                    src={ABOUT_MEDIA.image}
                    alt={ABOUT_MEDIA.alt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </figure>
              <p className="mt-3 text-[0.78rem] text-[#292B28]/58">
                {ABOUT_MEDIA.caption} · Iliustracinė nuotrauka
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#849481]">
              Mūsų požiūris
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-medium text-[#292B28]">
              Apie Daisy
            </h2>

            <div className="mt-6 space-y-4 text-[0.98rem] leading-[1.75] text-[#292B28]/78">
              <p>
                Daisy šunų kirpykloje tikime, kad gera kailio priežiūra prasideda nuo ramybės ir
                nuoširdaus dėmesio kiekvienam augintiniui. Vizitus planuojame taip, kad šuniui
                nereikėtų skubėti, o procedūros vyktų švelniai ir užtikrintai.
              </p>
              <p>
                Prieš kiekvieną darbą išklausome šeimininką, įvertiname kailio struktūrą bei odos
                būklę ir parenkame augintiniui tinkamiausią priežiūrą – nesvarbu, ar tai pilnas
                šunų kirpimas, maudymas, higieninis sutvarkymas, ar reguliarus iššukavimas.
              </p>
              <p>
                Mums svarbiausia, kad šuo namo grįžtų švarus, patogiai jaučiantis savo kailį, o
                jūs visuomet žinotumėte, kaip paprastai palaikyti rezultatą tarp vizitų.
              </p>
            </div>

            <div className="hairline-champagne my-8" aria-hidden="true" />

            <p className="font-serif text-[1.35rem] italic leading-[1.4] text-[#34483D]">
              „Kiekvienas šuo vertas ramaus vizito, švelnaus prisilietimo ir priežiūros, pritaikytos būtent jam.“
            </p>
          </div>
        </div>

        {/* Why choose Daisy — 4 refined cards */}
        <div
          ref={whyRef}
          className={`mt-20 sm:mt-24 pt-16 border-t border-[#292B28]/10 reveal ${
            whyVisible ? 'is-visible' : ''
          }`}
        >
          <div className="mb-10 max-w-xl">
            <p className="mb-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#849481]">
              Kodėl šeimininkai renkasi mus
            </p>
            <h3 className="font-serif text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-medium text-[#292B28]">
              Rūpestis, kurį jaučia augintinis
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <div
                  key={item.id}
                  className="rounded-3xl border border-[#292B28]/8 bg-[#F1E8DA]/45 p-7 transition-colors duration-200 hover:bg-[#F1E8DA]/80"
                >
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#849481]/35 bg-[#FAF7F2] text-[#34483D]">
                    <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <h4 className="font-serif text-[1.45rem] leading-[1.2] font-medium text-[#292B28]">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-[0.92rem] leading-[1.65] text-[#292B28]/74">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
