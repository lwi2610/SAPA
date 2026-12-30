import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#dia-danh', label: 'Địa danh' },
  { href: '#lich-su', label: 'Lịch sử' },
  { href: '#am-thuc', label: 'Ẩm thực' },
  { href: '#tro-choi', label: 'Trò chơi' },
  { href: '#trac-nghiem', label: 'Trắc nghiệm' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#f6f7f5]/95 backdrop-blur-md border-b border-[#dce1db]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#151b18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c3d5a]"
        >
          Sa Pa Ký Sự
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4b5750]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#151b18] border-b border-transparent hover:border-[#1c3d5a] pb-0.5 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#trac-nghiem"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#1c3d5a] hover:bg-[#142d44] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c3d5a]"
          >
            Chơi trắc nghiệm
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#dce1db] text-[#151b18] hover:bg-white transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#dce1db] bg-white px-5 py-4">
          <nav aria-label="Menu di động" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-2 text-sm font-medium text-[#151b18] hover:bg-[#f6f7f5] rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#trac-nghiem"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#1c3d5a] rounded-md"
            >
              Chơi trắc nghiệm
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
