import { Calendar, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

/**
 * Kompaktiška apatinė mobilioji juosta (aukštis 56px + safe area).
 * Kartu su 56px mobiliąja antrašte neviršija 15% ekrano aukščio.
 */
export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden border-t border-[#292B28]/12 bg-[#FAF7F2]/95 backdrop-blur-md pb-safe">
      <div className="grid h-14 grid-cols-2 divide-x divide-[#292B28]/10">
        <a
          href={BUSINESS.phoneHref}
          className="flex min-h-[44px] items-center justify-center gap-2 text-sm font-semibold text-[#34483D] active:bg-[#F1E8DA]"
        >
          <Phone className="h-4 w-4 stroke-[1.9]" aria-hidden="true" />
          <span>Skambinti</span>
        </a>
        <a
          href="#registracija"
          className="flex min-h-[44px] items-center justify-center gap-2 bg-[#34483D] text-sm font-semibold text-[#FAF7F2] active:bg-[#293A30]"
        >
          <Calendar className="h-4 w-4 stroke-[1.9]" aria-hidden="true" />
          <span>Registruotis</span>
        </a>
      </div>
    </div>
  );
}
