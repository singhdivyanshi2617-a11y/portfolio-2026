import { CONTACT_INFO } from '../data/portfolio';
import { BehanceIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="border-t border-[#292522]/15 bg-[#F4EBDD]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center sm:px-10 lg:px-12">
        <div className="space-y-1">
          <p className="text-sm text-[#292522]">
            Designed with curiosity by Divyanshi Singh.
          </p>
          <p className="text-xs text-[#5D5650]">
            © 2026 Divyanshi Singh. All Rights Reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={CONTACT_INFO.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Divyanshi Singh on Behance"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#292522]/20 text-[#292522] transition-colors duration-200 hover:border-[#641E24] hover:bg-[#641E24] hover:text-[#F4EBDD]"
          >
            <BehanceIcon className="h-4 w-4" />
          </a>
          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Divyanshi Singh on LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#292522]/20 text-[#292522] transition-colors duration-200 hover:border-[#641E24] hover:bg-[#641E24] hover:text-[#F4EBDD]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
