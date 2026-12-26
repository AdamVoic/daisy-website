import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/business';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="duk"
      ref={ref}
      className="bg-[#F1E8DA]/45 py-20 sm:py-24 lg:py-28 border-t border-[#292B28]/8"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <div className={`mb-12 text-center reveal ${isVisible ? 'is-visible' : ''}`}>
          <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#849481]">
            Naudinga žinoti
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.12] font-medium text-[#292B28]">
            Dažniausiai užduodami klausimai
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[0.96rem] leading-[1.68] text-[#292B28]/72">
            Svarbiausia informacija, padedanti ramiai pasiruošti jūsų augintinio vizitui.
          </p>
        </div>

        <div
          className={`divide-y divide-[#292B28]/12 border-y border-[#292B28]/12 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const triggerId = `${item.id}-trigger`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="flex w-full min-h-[64px] items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#34483D] cursor-pointer"
                  >
                    <span className="font-serif text-[1.35rem] sm:text-[1.5rem] leading-[1.28] font-medium text-[#292B28]">
                      {item.question}
                    </span>
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#34483D]/20 text-[#34483D]"
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="pb-6 pr-10 text-[0.96rem] leading-[1.72] text-[#292B28]/78"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
