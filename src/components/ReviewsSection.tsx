import { ExternalLink, MessageSquareQuote } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useReveal } from '../hooks/useReveal';

/**
 * Klientų atsiliepimų sekcija – paruošta tikriems, patvirtintiems atsiliepimams.
 * Kol jų nėra, rodoma tiesioginė nuoroda į Google Maps paiešką.
 */
export function ReviewsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  return (
    <section ref={ref} className="bg-[#FAF7F2] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <div
          className={`rounded-[2rem] border border-[#C6A777]/35 bg-[#F1E8DA]/45 px-6 py-12 text-center sm:px-12 sm:py-16 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A777]/45 bg-[#FAF7F2] text-[#34483D]">
            <MessageSquareQuote className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
          </div>

          <p className="mb-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#849481]">
            Tikros patirtys
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] font-medium text-[#292B28]">
            Klientų atsiliepimai
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[0.96rem] leading-[1.7] text-[#292B28]/74">
            Šioje skiltyje netrukus bus talpinami tikri klientų atsiliepimai. Norėdami peržiūrėti
            viešai prieinamus įspūdžius apie „{BUSINESS.name}“ Kaune, apsilankykite Google
            žemėlapiuose.
          </p>

          <div className="mt-8">
            <a
              href={BUSINESS.mapsReviewsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#34483D] bg-[#FAF7F2] px-7 py-3 text-sm font-medium text-[#34483D] transition-colors duration-200 hover:bg-[#34483D] hover:text-[#FAF7F2]"
            >
              <span>Peržiūrėti Google atsiliepimus</span>
              <ExternalLink className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
