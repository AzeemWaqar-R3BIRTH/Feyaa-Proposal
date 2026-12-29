import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { CoBrandLockup } from './SeamlessLogos';

interface TopBarProps {
  onDownloadPdf: () => void;
}

const NAV_ITEMS = [
  { href: '#chapter-01', label: 'Opportunity' },
  { href: '#chapter-02', label: 'Audit' },
  { href: '#chapter-03', label: 'Competitors' },
  { href: '#chapter-04', label: 'Architecture' },
  { href: '#chapter-07', label: 'Investment' },
];

export const TopBar: React.FC<TopBarProps> = ({ onDownloadPdf }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FBF8F6]/95 backdrop-blur-md border-b border-[#1C1514]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Seamless Co-Branded Wordmark */}
        <a
          href="#chapter-01"
          aria-label="Feyáa and Rex Media Proposal Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B54F4D]"
        >
          <CoBrandLockup tone="on-light" size="sm" />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Proposal sections" className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#645654]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#1C1514] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C1514] hover:bg-[#322625] text-[#FBF8F6] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#1C1514]/15 text-[#1C1514] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile proposal sections"
          className="lg:hidden border-t border-[#1C1514]/10 bg-[#FBF8F6] px-5 py-4 flex flex-col gap-3"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-medium text-[#1C1514] hover:text-[#B54F4D] border-b border-[#1C1514]/5 last:border-none"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
