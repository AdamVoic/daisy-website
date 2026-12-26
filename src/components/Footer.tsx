import { BUSINESS, NAV_LINKS } from '../data/business';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#293A30] text-[#FAF7F2] pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a href="#pradzia" aria-label={`${BUSINESS.name} – pradžia`} className="inline-flex">
              <BrandLogo variant="light" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-[1.7] text-[#FAF7F2]/75">
              {BUSINESS.name} – jauki šunų grožio studija Kaune. Individualus dėmesys, švelni
              kailio priežiūra ir rami aplinka jūsų augintiniui.
            </p>
            <div className="mt-5 space-y-1.5 text-sm text-[#FAF7F2]/85">
              <p>{BUSINESS.fullAddress}</p>
              <p>
                <a
                  href={BUSINESS.phoneHref}
                  className="tabular-nums underline-offset-4 hover:underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A777]">
              Navigacija
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/78">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#FAF7F2]">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#registracija" className="transition-colors hover:text-[#FAF7F2]">
                  Registruotis
                </a>
              </li>
            </ul>
          </div>

          {/* Opening hours column */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A777]">
              Darbo laikas
            </h3>
            <dl className="mt-4 space-y-2.5 text-sm">
              {BUSINESS.openingHours.map((item) => (
                <div
                  key={item.shortDays}
                  className="flex items-center justify-between gap-4 border-b border-[#FAF7F2]/12 pb-2"
                >
                  <dt className="text-[#FAF7F2]/75">{item.days}</dt>
                  <dd
                    className={`tabular-nums whitespace-nowrap ${
                      item.isClosed ? 'text-[#FAF7F2]/55' : 'text-[#FAF7F2]'
                    }`}
                  >
                    {item.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#FAF7F2]/12 pt-6 text-xs text-[#FAF7F2]/58 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {BUSINESS.name}. Visos teisės saugomos.
          </p>
          <p>Svetainėje naudojamos nuotraukos yra iliustracinės.</p>
        </div>
      </div>
    </footer>
  );
}
