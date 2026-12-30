/**
 * Handcrafted geometric SVG motifs inspired by Sa Pa landscapes,
 * H'Mong indigo brocade patterns, and regional cuisine.
 */

export function SapaMotifIcon({
  id,
  className = 'w-12 h-12',
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case 'fansipan':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 50L26 18L36 33L43 24L56 50H8Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <path d="M26 18V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M26 8L35 11.5L26 15" fill="currentColor" />
          <path d="M10 42C15 39 20 39 24 41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <path d="M40 39C45 36.5 50 37 55 39.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'church':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 7V15M28 11H36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M25 27L32 14L39 27V52H25V27Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <path d="M14 52V37L25 31M50 52V37L39 31" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10 52H54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M29 52V44C29 42.3 30.3 41 32 41C33.7 41 35 42.3 35 44V52" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="32" cy="31" r="3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'catcat':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 14H36C36 22 28 24 28 32C28 38 30 44 30 50"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M22 14C22 24 18 28 18 38C18 44 19 48 19 50"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M42 20L52 28V50H36V30"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.08"
          />
          <path d="M10 52C16 49 24 54 32 51C40 48 48 53 54 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 22H18M44 16L48 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case 'terrace':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M8 22C20 18 34 25 56 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 31C22 26 36 34 56 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 40C24 34 38 43 56 35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 49C26 42 40 52 56 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="48" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" opacity="0.75" />
        </svg>
      );
    case 'brocade':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="12" width="40" height="40" rx="2" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.05" />
          <path d="M32 16L48 32L32 48L16 32L32 16Z" stroke="currentColor" strokeWidth="2" />
          <path d="M32 23L41 32L32 41L23 32L32 23Z" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.14" />
          <circle cx="32" cy="32" r="2.5" fill="currentColor" />
          <path d="M12 32H16M48 32H52M32 12V16M32 48V52" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'thangco':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M14 28H50L47 43C46 47 42 50 37 50H27C22 50 18 47 17 43L14 28Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.09" />
          <path d="M10 28H54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 28C14 24 11 23 11 23M50 28C50 24 53 23 53 23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 22C24 18 26 17 26 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <path d="M32 21C32 17 34 15 34 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <path d="M40 22C40 18 42 17 42 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'comlam':
    case 'bamboo-rice':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M16 44L40 14L50 22L26 52L16 44Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="currentColor" fillOpacity="0.08" />
          <path d="M24 34L34 42M32 24L42 32" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M14 48C16 45 20 44 23 47C26 50 22 54 18 53C15 52 12 51 14 48Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M46 14C50 11 54 12 54 12C54 12 53 16 50 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'roasted-pork':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 42H52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 42L24 49M46 42L40 49" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="32" cy="30" rx="16" ry="9" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.09" />
          <path d="M24 23L27 37M32 21V39M40 23L37 37" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <path d="M25 16C25 13 27 12 27 10M33 15C33 12 35 11 35 9M41 16C41 13 43 12 43 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'rhododendron':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 20C36 14 44 16 42 24C49 23 52 31 45 35C50 40 45 47 38 44C36 51 28 51 26 44C19 47 14 40 19 35C12 31 15 23 22 24C20 16 28 14 32 20Z" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.1" strokeLinejoin="round" />
          <circle cx="32" cy="33" r="4" fill="currentColor" />
        </svg>
      );
  }
}

export function BrocadeDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-[#c5ccc3] ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-current opacity-70" />
      <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
        <path d="M10 1L14 5L10 9L6 5L10 1Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M0 5H4M16 5H20" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <div className="h-px flex-1 bg-current opacity-70" />
    </div>
  );
}
