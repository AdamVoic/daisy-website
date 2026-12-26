import { PROCESS_STEPS } from '../data/business';
import { useReveal } from '../hooks/useReveal';

export function ProcessSection() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.12);

  return (
    <section
      ref={ref}
      aria-labelledby="process-heading"
      className="bg-[#34483D] py-20 sm:py-24 lg:py-28 text-[#FAF7F2]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-14 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#C6A777]">
              Aiški ir rami eiga
            </p>
            <h2
              id="process-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-medium text-[#FAF7F2]"
            >
              Kaip vyksta vizitas?
            </h2>
          </div>
          <p className="max-w-md text-[0.95rem] leading-[1.68] text-[#FAF7F2]/76">
            Nuo pirmo skambučio iki tvarkingo kailio – paprasti ir aiškūs žingsniai be skubėjimo.
          </p>
        </div>

        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {PROCESS_STEPS.map((step, idx) => (
            <li
              key={step.number}
              style={{ transitionDelay: `${idx * 70}ms` }}
              className={`relative border-t border-[#FAF7F2]/22 pt-7 reveal ${
                isVisible ? 'is-visible' : ''
              }`}
            >
              <span className="font-serif text-[2.4rem] leading-none font-normal text-[#C6A777] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-[1.6rem] leading-[1.2] font-medium text-[#FAF7F2]">
                {step.title}
              </h3>
              <p className="mt-3 text-[0.92rem] leading-[1.68] text-[#FAF7F2]/78">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
