import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onTriggerOwnerLogin?: () => void;
}

export function Footer({ onTriggerOwnerLogin }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-[#E4E4E7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-[#71717A]">
          <button
            type="button"
            onClick={onTriggerOwnerLogin}
            className="text-left text-xs text-[#71717A] hover:text-[#52525B] transition-colors cursor-default select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            © 2026 <span className="font-editorial text-sm font-semibold text-[#09090B]">{PROFILE.fullName}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#52525B]">
          <a href="#gioi-thieu" className="hover:text-[#09090B] transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-[#09090B] transition-colors">
            Projects
          </a>
          <a href="#reading-notes" className="hover:text-[#09090B] transition-colors">
            Reading Notes
          </a>
          <a href="#hanh-trinh" className="hover:text-[#09090B] transition-colors">
            Education
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-[#09090B] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
