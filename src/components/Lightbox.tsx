import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Flower2, X } from 'lucide-react';
import { type GalleryItem } from '../data/business';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;
  const item = items[activeIndex];
  if (!item) return null;

  const handlePrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#1F231E]/95 text-[#FAF7F2] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Galerijos peržiūra"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const diff = touchStartX.current - endX;
        if (Math.abs(diff) > 48) {
          if (diff > 0) handleNext();
          else handlePrev();
        }
        touchStartX.current = null;
      }}
    >
      {/* Top toolbar */}
      <div
        className="flex items-center justify-between px-5 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-sm text-[#FAF7F2]/75 tabular-nums">
          {activeIndex + 1} / {items.length}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Uždaryti peržiūrą"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF7F2]/20 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/12 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Center media + prev/next controls */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 sm:px-16 pb-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Ankstesnė nuotrauka"
          className="hidden sm:inline-flex absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-[#FAF7F2]/20 bg-[#1F231E]/60 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/15 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {item.kind === 'photo' && item.image ? (
          <figure className="flex max-h-full max-w-4xl flex-col items-center">
            <SafeImage
              src={item.image}
              alt={item.imageAlt ?? item.title}
              loading="eager"
              className="max-h-[68vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
          </figure>
        ) : (
          <div
            className={`flex w-full max-w-xl flex-col justify-between rounded-3xl p-10 sm:p-12 shadow-2xl ${
              item.editorialVariant === 'forest'
                ? 'bg-[#34483D] text-[#FAF7F2]'
                : 'bg-[#F1E8DA] text-[#292B28]'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <span
                className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                  item.editorialVariant === 'forest' ? 'text-[#C6A777]' : 'text-[#849481]'
                }`}
              >
                {item.breedOrLabel}
              </span>
              <Flower2 className="h-5 w-5 stroke-[1.4]" aria-hidden="true" />
            </div>
            <p className="font-serif text-[1.9rem] sm:text-[2.2rem] italic leading-[1.3]">
              „{item.editorialQuote}“
            </p>
            <p className="mt-6 pt-5 border-t border-current/15 text-sm opacity-75">
              {item.editorialSub}
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={handleNext}
          aria-label="Kita nuotrauka"
          className="hidden sm:inline-flex absolute right-6 h-12 w-12 items-center justify-center rounded-full border border-[#FAF7F2]/20 bg-[#1F231E]/60 text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/15 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Bottom caption + mobile prev/next */}
      <div className="px-5 pb-6 pt-2 text-center sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="font-serif text-xl sm:text-2xl text-[#FAF7F2]">{item.title}</p>
        <p className="mx-auto mt-1 max-w-xl text-sm text-[#FAF7F2]/72">
          {item.caption}
          {item.isIllustrative ? ' · Iliustracinė nuotrauka.' : ''}
        </p>

        <div className="mt-4 flex items-center justify-center gap-4 sm:hidden">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex h-11 min-w-[110px] items-center justify-center gap-1 rounded-full border border-[#FAF7F2]/22 text-sm text-[#FAF7F2]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Atgal</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex h-11 min-w-[110px] items-center justify-center gap-1 rounded-full border border-[#FAF7F2]/22 text-sm text-[#FAF7F2]"
          >
            <span>Pirmyn</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
