import { useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import type { Landmark, LandmarkId } from '../data/sapaData';
import { ResilientImage } from './ResilientImage';

interface LandmarkModalProps {
  landmark: Landmark | null;
  onClose: () => void;
  onStartQuizForLandmark: (id: LandmarkId) => void;
}

export function LandmarkModal({
  landmark,
  onClose,
  onStartQuizForLandmark,
}: LandmarkModalProps) {
  useEffect(() => {
    if (!landmark) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [landmark, onClose]);

  if (!landmark) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="landmark-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#151b18]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#dce1db] rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#dce1db]">
          <span className="text-xs font-medium text-[#4b5750]">
            {landmark.kicker}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#4b5750] hover:text-[#151b18] hover:bg-[#f6f7f5] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-[16/10] w-full bg-[#e9ede8] overflow-hidden">
          <ResilientImage
            src={landmark.image}
            alt={landmark.name}
            fallbackTitle={landmark.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-serif italic text-[#4b5750] mb-4">
              {landmark.imageCaption}
            </p>
            <h3
              id="landmark-modal-title"
              className="font-serif text-3xl font-semibold text-[#151b18]"
            >
              {landmark.name}
            </h3>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#dce1db] text-sm">
            <div>
              <dt className="text-xs text-[#4b5750] mb-0.5">Độ cao</dt>
              <dd className="font-mono font-medium text-[#151b18] tabular-nums">
                {landmark.elevation}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#4b5750] mb-0.5">Vị trí</dt>
              <dd className="font-medium text-[#151b18]">{landmark.yearOrDistance}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#4b5750] mb-0.5">Mùa đẹp nhất</dt>
              <dd className="font-medium text-[#151b18]">{landmark.bestSeason}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#4b5750] mb-0.5">Tọa độ</dt>
              <dd className="font-mono text-xs text-[#151b18] tabular-nums pt-0.5">
                {landmark.coordinates}
              </dd>
            </div>
          </dl>

          <div className="space-y-4 text-[15px] leading-relaxed text-[#2d3631]">
            {landmark.description.map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'first-letter:float-left first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:pr-3 first-letter:pt-1 first-letter:font-semibold first-letter:text-[#1c3d5a]'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-2">
            <h4 className="font-serif text-lg font-semibold text-[#151b18] mb-3">
              Điểm nhấn trải nghiệm
            </h4>
            <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#2d3631]">
              {landmark.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#1b5e3c] shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-md bg-[#f6f7f5] border border-[#dce1db] text-sm text-[#2d3631]">
            <span className="font-semibold text-[#151b18]">Mẹo nhỏ khi ghé thăm: </span>
            {landmark.tip}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#dce1db]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#4b5750] hover:text-[#151b18] transition-colors"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={() => onStartQuizForLandmark(landmark.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1c3d5a] hover:bg-[#142d44] rounded-md transition-colors whitespace-nowrap"
            >
              Làm trắc nghiệm về {landmark.name}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
