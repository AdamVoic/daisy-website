import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Info, Phone, RotateCcw } from 'lucide-react';
import { BUSINESS, DOG_SIZES, type DogSize } from '../data/business';
import { useReveal } from '../hooks/useReveal';

interface BookingSectionProps {
  preselectedService: string;
}

interface BookingFormState {
  ownerName: string;
  phone: string;
  petName: string;
  breed: string;
  size: DogSize;
  service: string;
  preferredDate: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

const INITIAL_STATE: BookingFormState = {
  ownerName: '',
  phone: '',
  petName: '',
  breed: '',
  size: 'Mažas',
  service: BUSINESS.allOfferedServices[0],
  preferredDate: '',
  notes: '',
};

/**
 * Registracijos užklausos sekcija.
 * Kadangi tai statinė svetainės versija, forma sugeneruoja aiškią užklausos santrauką,
 * kurią galima nusikopijuoti ir perduoti salonui telefonu.
 * Ateityje `handleSubmit` galima lengvai sujungti su serverio API arba el. pašto paslauga.
 */
export function BookingSection({ preselectedService }: BookingSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);
  const [form, setForm] = useState<BookingFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [summaryText, setSummaryText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    // Match against allOfferedServices or map modal title gracefully
    const matched =
      BUSINESS.allOfferedServices.find(
        (s) => s.toLowerCase() === preselectedService.toLowerCase()
      ) ?? preselectedService;
    setForm((prev) => ({ ...prev, service: matched }));
    setSummaryText(null);
  }, [preselectedService]);

  const serviceOptions = Array.from(
    new Set([
      ...BUSINESS.allOfferedServices,
      'Maudymas ir džiovinimas',
      'Kailio iššukavimas',
      'Nukailinimas ir pešimas',
    ])
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.ownerName.trim()) {
      next.ownerName = 'Įrašykite savo vardą.';
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, '');
    if (!form.phone.trim()) {
      next.phone = 'Įrašykite telefono numerį.';
    } else if (cleanPhone.length < 8) {
      next.phone = 'Patikrinkite telefono numerį (pvz., +370 6XX XXXXX).';
    }
    if (!form.petName.trim()) {
      next.petName = 'Įrašykite augintinio vardą.';
    }
    if (!form.breed.trim()) {
      next.breed = 'Nurodykite šuns veislę arba pažymėkite, kad mišrūnas.';
    }
    if (!form.service.trim()) {
      next.service = 'Pasirinkite norimą paslaugą.';
    }
    return next;
  };

  const buildSummary = (data: BookingFormState) => {
    const lines = [
      `Registracijos užklausa – ${BUSINESS.name}`,
      `Šeimininko vardas: ${data.ownerName.trim()}`,
      `Telefono numeris: ${data.phone.trim()}`,
      `Augintinio vardas: ${data.petName.trim()}`,
      `Šuns veislė: ${data.breed.trim()}`,
      `Šuns dydis: ${data.size}`,
      `Norima paslauga: ${data.service}`,
      `Pageidaujama data: ${data.preferredDate ? data.preferredDate : 'Dar nesuderinta'}`,
    ];
    if (data.notes.trim()) {
      lines.push(`Papildoma informacija: ${data.notes.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const generated = buildSummary(form);
    setSummaryText(generated);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 3200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  const inputBaseClass = (hasError?: boolean) =>
    `w-full min-h-[48px] rounded-2xl border bg-[#FAF7F2] px-4 py-3 text-[0.95rem] text-[#292B28] placeholder:text-[#292B28]/42 transition-colors focus:border-[#34483D] focus:outline-none ${
      hasError ? 'border-[#9B3B2E]' : 'border-[#292B28]/14'
    }`;

  return (
    <section
      id="registracija"
      ref={ref}
      className="bg-[#E5E9E3] py-20 sm:py-24 lg:py-28 border-y border-[#849481]/22"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          className={`grid gap-12 lg:grid-cols-12 lg:gap-16 items-start reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left intro column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#34483D]/75">
              Vizito užklausa
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-medium text-[#292B28]">
              Registruokite augintinį vizitui
            </h2>
            <p className="mt-5 text-[0.98rem] leading-[1.7] text-[#292B28]/78">
              Užpildykite užklausą arba paskambinkite mums dėl patogaus vizito laiko.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#34483D]/14 pt-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#34483D]/70">
                  Greičiausias būdas susitarti
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-2 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#34483D] px-6 py-3 text-sm font-medium text-[#FAF7F2] tabular-nums transition-colors hover:bg-[#293A30]"
                >
                  <Phone className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>

              <div className="flex items-start gap-3 text-sm leading-[1.6] text-[#292B28]/74">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.8] text-[#34483D]"
                  aria-hidden="true"
                />
                <p>
                  Užpildyta forma automatiškai neišsiunčiama ir nepatvirtina rezervacijos. Ji
                  paruošia tvarkingą užklausos santrauką, kurią galite nusikopijuoti prieš
                  skambindami – tikslų laiką visada patvirtina salonas.
                </p>
              </div>
            </div>
          </div>

          {/* Right form or generated summary card */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-[#FAF7F2] p-6 sm:p-9 lg:p-10 shadow-boutique border border-[#292B28]/6">
              {!summaryText ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="ownerName"
                        className="mb-1.5 block text-sm font-medium text-[#292B28]"
                      >
                        Jūsų vardas <span className="text-[#9B3B2E]">*</span>
                      </label>
                      <input
                        id="ownerName"
                        name="ownerName"
                        type="text"
                        autoComplete="name"
                        placeholder="Pvz., Laura"
                        value={form.ownerName}
                        onChange={(e) => {
                          setForm({ ...form, ownerName: e.target.value });
                          if (errors.ownerName) setErrors({ ...errors, ownerName: undefined });
                        }}
                        aria-invalid={Boolean(errors.ownerName)}
                        aria-describedby={errors.ownerName ? 'ownerName-error' : undefined}
                        className={inputBaseClass(Boolean(errors.ownerName))}
                      />
                      {errors.ownerName && (
                        <p id="ownerName-error" className="mt-1.5 text-xs font-medium text-[#9B3B2E]">
                          {errors.ownerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-[#292B28]"
                      >
                        Telefono numeris <span className="text-[#9B3B2E]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+370 6XX XXXXX"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`${inputBaseClass(Boolean(errors.phone))} tabular-nums`}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-xs font-medium text-[#9B3B2E]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="petName"
                        className="mb-1.5 block text-sm font-medium text-[#292B28]"
                      >
                        Augintinio vardas <span className="text-[#9B3B2E]">*</span>
                      </label>
                      <input
                        id="petName"
                        name="petName"
                        type="text"
                        placeholder="Pvz., Rika"
                        value={form.petName}
                        onChange={(e) => {
                          setForm({ ...form, petName: e.target.value });
                          if (errors.petName) setErrors({ ...errors, petName: undefined });
                        }}
                        aria-invalid={Boolean(errors.petName)}
                        aria-describedby={errors.petName ? 'petName-error' : undefined}
                        className={inputBaseClass(Boolean(errors.petName))}
                      />
                      {errors.petName && (
                        <p id="petName-error" className="mt-1.5 text-xs font-medium text-[#9B3B2E]">
                          {errors.petName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="breed"
                        className="mb-1.5 block text-sm font-medium text-[#292B28]"
                      >
                        Šuns veislė <span className="text-[#9B3B2E]">*</span>
                      </label>
                      <input
                        id="breed"
                        name="breed"
                        type="text"
                        placeholder="Pvz., Pudelis, mišrūnas"
                        value={form.breed}
                        onChange={(e) => {
                          setForm({ ...form, breed: e.target.value });
                          if (errors.breed) setErrors({ ...errors, breed: undefined });
                        }}
                        aria-invalid={Boolean(errors.breed)}
                        aria-describedby={errors.breed ? 'breed-error' : undefined}
                        className={inputBaseClass(Boolean(errors.breed))}
                      />
                      {errors.breed && (
                        <p id="breed-error" className="mt-1.5 text-xs font-medium text-[#9B3B2E]">
                          {errors.breed}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Dog size selector */}
                  <div>
                    <span className="mb-2 block text-sm font-medium text-[#292B28]">
                      Šuns dydis <span className="text-[#9B3B2E]">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Šuns dydis"
                      className="grid grid-cols-3 gap-2.5"
                    >
                      {DOG_SIZES.map((size) => {
                        const active = form.size === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setForm({ ...form, size })}
                            className={`min-h-[46px] rounded-2xl border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                              active
                                ? 'border-[#34483D] bg-[#34483D] text-[#FAF7F2]'
                                : 'border-[#292B28]/14 bg-[#FAF7F2] text-[#292B28]/80 hover:border-[#849481]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-sm font-medium text-[#292B28]"
                      >
                        Norima paslauga <span className="text-[#9B3B2E]">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className={inputBaseClass(Boolean(errors.service))}
                      >
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="mb-1.5 block text-sm font-medium text-[#292B28]"
                      >
                        Pageidaujama vizito data
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        className={`${inputBaseClass(false)} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-1.5 block text-sm font-medium text-[#292B28]"
                    >
                      Papildoma informacija
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="Galite paminėti kailio būklę, jautrumą, ar tai pirmasis vizitas..."
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className={`${inputBaseClass(false)} resize-y min-h-[104px]`}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#34483D] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#293A30] cursor-pointer"
                    >
                      Paruošti užklausos santrauką
                    </button>
                    <p className="mt-3 text-center text-xs text-[#292B28]/58">
                      Pažymėti laukai (*) yra privalomi. Pateikus paruošiamas tekstas perdavimui
                      salonui.
                    </p>
                  </div>
                </form>
              ) : (
                <div className="space-y-6" aria-live="polite">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#849481]">
                      Paruošta santrauka
                    </p>
                    <h3 className="mt-1.5 font-serif text-[1.95rem] leading-tight font-medium text-[#292B28]">
                      Jūsų užklausa paruošta perdavimui
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-[#292B28]/78">
                      Atkreipiame dėmesį: ši užklausa dar neišsiųsta ir vizitas dar nepatvirtintas.
                      Nusikopijuokite tekstą ir susisiekite su salonu telefonu{' '}
                      <a
                        href={BUSINESS.phoneHref}
                        className="font-semibold text-[#34483D] underline underline-offset-2 tabular-nums"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                      , kad suderintumėte ir patvirtintumėte laiką.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap break-words rounded-2xl border border-[#292B28]/10 bg-[#F1E8DA]/65 p-5 font-sans text-sm leading-[1.7] text-[#292B28]">
                    {summaryText}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#34483D] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#293A30] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Nukopijuota</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Kopijuoti užklausą</span>
                        </>
                      )}
                    </button>

                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#34483D]/30 bg-[#FAF7F2] px-6 py-3 text-sm font-medium text-[#34483D] transition-colors hover:bg-[#F1E8DA] tabular-nums"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Skambinti salonui</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSummaryText(null);
                      setCopied(false);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#292B28]/70 transition-colors hover:text-[#34483D] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Redaguoti užklausos duomenis</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
