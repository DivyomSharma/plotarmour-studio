import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const MAIN_SITE_URL = 'https://theplotarmour.xyz';

const navLinks = [
  { label: 'Pipeline', href: '/#pipeline' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Ventures', href: '/#ventures' },
  { label: 'Blueprints', href: '/#blueprints' },
  { label: 'Experiments', href: '/#experiments' },
  { label: 'Research', href: '/research' },
  { label: 'Blueprints Spec', href: '/blueprints' },
  { label: 'Team', href: '/team' },
  { label: 'Interns', href: '/intern' },
];

export function StudioHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-studio pt-5">
        <div className="flex items-center justify-between rounded-full border border-white/[0.08] bg-black/60 px-3 py-3 backdrop-blur-xl md:px-4">
          <Link
            to="/"
            className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-5 py-2.5 text-sm font-semibold tracking-tight text-white transition-colors duration-300 hover:border-white/[0.14]"
          >
            PlotArmour Studio
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isAnchor = link.href.startsWith('/#');
              return isAnchor ? (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-xs uppercase tracking-wider font-semibold text-[#86868b] transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className="rounded-full px-3.5 py-2 text-xs uppercase tracking-wider font-semibold text-[#86868b] transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={MAIN_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] px-4 py-2 text-xs uppercase tracking-wider font-semibold text-white transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.06]"
            >
              Ecosystem
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </nav>

          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div className="mt-2 rounded-2xl border border-white/[0.08] bg-black/95 p-4 lg:hidden space-y-2">
            {navLinks.map((link) => {
              const isAnchor = link.href.startsWith('/#');
              return isAnchor ? (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-4 py-2 text-sm uppercase tracking-wider font-semibold text-[#86868b] hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-4 py-2 text-sm uppercase tracking-wider font-semibold text-[#86868b] hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={MAIN_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-white/[0.1] px-4 py-2.5 text-sm uppercase tracking-wider font-semibold text-white hover:bg-white/[0.06]"
            >
              <span>Ecosystem</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
