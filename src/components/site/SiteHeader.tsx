import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X, ChevronDown, Search } from "lucide-react";
import { NAV_GROUPS } from "@/content/navigation";
import { STUDIO } from "@/content/studio";
import { SearchDialog } from "@/components/search/SearchDialog";
import { MERCH_URL } from "@/content/figures";

/** Live local clock chip — H:MMam/pm + short date, updates every second (PRD §15). */
function ClockChip() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const hours24 = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const suffix = hours24 >= 12 ? "pm" : "am";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const date = now.toLocaleDateString(undefined, { day: "2-digit", month: "short" });

  return (
    <div
      className="hidden h-10 items-center gap-2 rounded-md border border-[var(--hairline)] bg-black/60 px-3 font-mono text-[11px] text-subtle backdrop-blur-xl lg:inline-flex"
      aria-hidden="true"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
      <span className="tabular-nums text-ink">
        {hours12}:{minutes}
        {suffix}
      </span>
      <span className="text-subtle">{date}</span>
    </div>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global ⌘/Ctrl+K opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close mega-menu on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={`border-b transition-colors duration-standard ${
          scrolled
            ? "border-[var(--hairline)] bg-surface-0/95 md:bg-surface-0/80 md:backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-wide">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-standard ${
              scrolled ? "h-[64px]" : "h-[76px]"
            }`}
            onMouseLeave={() => setOpenGroup(null)}
          >
            {/* Mark */}
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2.5"
              aria-label="PlotArmour home"
            >
              <img src="/logo-mark.png" alt="" aria-hidden="true" className="h-6 w-auto" />
              <span className="hidden font-display text-[15px] font-semibold tracking-[-0.01em] text-ink sm:inline">
                PlotArmour
              </span>
            </Link>

            {/* Desktop nav groups */}
            <nav className="hidden items-center lg:flex" aria-label="Primary">
              {NAV_GROUPS.map((group) => {
                const isOpen = openGroup === group.id;
                return (
                  <div
                    key={group.id}
                    className="relative"
                    onMouseEnter={() => setOpenGroup(group.id)}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`nav-panel-${group.id}`}
                      onClick={() => setOpenGroup(isOpen ? null : group.id)}
                      onFocus={() => setOpenGroup(group.id)}
                      className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm transition-colors duration-fast ${
                        isOpen ? "text-ink" : "text-subtle hover:text-ink"
                      }`}
                    >
                      {group.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-fast ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`nav-panel-${group.id}`}
                        className="absolute left-0 top-full w-[420px] pt-2"
                      >
                        <div className="surface-panel overflow-hidden p-2 shadow-2xl shadow-black/60">
                          <p className="px-3 pb-2 pt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                            {group.intro}
                          </p>
                          <ul>
                            {group.items.map((item) => (
                              <li key={item.href}>
                                <Link
                                  to={item.href}
                                  onClick={() => setOpenGroup(null)}
                                  className="group flex items-start justify-between gap-3 rounded-md px-3 py-2.5 transition-colors duration-fast hover:bg-surface-2"
                                >
                                  <span className="min-w-0">
                                    <span className="flex items-center gap-2">
                                      <span className="text-sm font-medium text-ink">{item.label}</span>
                                      {item.status && (
                                        <span className="rounded-sm bg-engineering/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-engineering">
                                          {item.status}
                                        </span>
                                      )}
                                    </span>
                                    <span className="mt-0.5 block text-[13px] leading-snug text-subtle">
                                      {item.blurb}
                                    </span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right cluster */}
            <div className="flex items-center gap-2.5">
              <a href={MERCH_URL} target="_blank" rel="noopener noreferrer" className="hidden min-h-11 items-center px-2 text-sm text-subtle transition-colors duration-fast hover:text-ink xl:inline-flex">Merch <ArrowUpRight className="ml-1 h-3.5 w-3.5" /></a>
              <button
                type="button"
                aria-label="Search"
                onClick={() => setSearchOpen(true)}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--hairline-strong)] px-2.5 text-subtle transition-colors duration-fast hover:text-ink lg:pl-3 lg:pr-2"
              >
                <Search className="h-4 w-4" />
                <span className="hidden text-sm lg:inline">Search</span>
                <kbd className="hidden rounded-sm border border-[var(--hairline)] bg-surface-1 px-1.5 py-0.5 font-mono text-[10px] text-subtle lg:inline">
                  ⌘K
                </kbd>
              </button>
              <ClockChip />
              <Link
                to="/contact"
                className="hidden studio-button studio-button-primary sm:inline-flex"
              >
                Start a project
              </Link>
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-md border border-[var(--hairline-strong)] text-ink lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {mobileOpen && <MobileNav onClose={() => setMobileOpen(false)} onSearch={() => setSearchOpen(true)} />}
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}

/** Full-height focus-trapped mobile dialog with accordion groups (PRD §14.1). */
function MobileNav({ onClose, onSearch }: { onClose: () => void; onSearch: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [expanded, setExpanded] = useState<string | null>(NAV_GROUPS[0].id);

  useEffect(() => {
    triggerRef.current = document.activeElement as HTMLElement;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>("button, a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const focusables = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col bg-surface-0 lg:hidden"
    >
      <div className="flex h-[76px] items-center justify-between border-b border-[var(--hairline)] px-5">
        <span className="flex items-center gap-2.5">
          <img src="/logo-mark.png" alt="" aria-hidden="true" className="h-6 w-auto" />
          <span className="font-display text-[15px] font-semibold text-ink">PlotArmour</span>
        </span>
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="grid h-10 w-10 place-items-center rounded-md border border-[var(--hairline-strong)] text-ink"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        <button
          type="button"
          onClick={() => {
            onClose();
            onSearch();
          }}
          className="mb-4 flex w-full items-center gap-2.5 rounded-md border border-[var(--hairline-strong)] px-4 py-3 text-left text-sm text-subtle"
        >
          <Search className="h-4 w-4" />
          Search the Studio
        </button>
        {NAV_GROUPS.map((group) => {
          const open = expanded === group.id;
          return (
            <div key={group.id} className="border-b border-[var(--hairline)]">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setExpanded(open ? null : group.id)}
                className="flex w-full items-center justify-between py-4 text-left"
              >
                <span className="text-base font-medium text-ink">{group.label}</span>
                <ChevronDown className={`h-4 w-4 text-subtle transition-transform duration-fast ${open ? "rotate-180" : ""}`} />
              </button>
              {open && (
                <ul className="pb-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        onClick={onClose}
                        className="flex items-center justify-between gap-3 rounded-md px-3 py-3 hover:bg-surface-1"
                      >
                        <span className="text-[15px] text-ink">{item.label}</span>
                        {item.status && (
                          <span className="rounded-sm bg-engineering/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-engineering">
                            {item.status}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <div className="border-t border-[var(--hairline)] p-5">
        <Link to="/contact" onClick={onClose} className="studio-button studio-button-primary is-block w-full">
          Start a project
        </Link>
        <a
          href={MERCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="studio-button studio-button-ghost is-block mt-2 w-full"
        >
          Visit PlotArmour Merch <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
