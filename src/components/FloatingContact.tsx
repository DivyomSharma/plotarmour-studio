import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, Plus } from "lucide-react";

interface ContactLink {
  label: string;
  href: string;
  icon: JSX.Element;
}

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
    <path
      d="M12 3a8.5 8.5 0 0 0-7.35 12.75L3 21l5.4-1.6A8.5 8.5 0 1 0 12 3Z"
      strokeLinejoin="round"
    />
    <path
      d="M8.6 8.4c.2-.5.4-.5.6-.5h.5c.15 0 .35 0 .5.4.2.5.65 1.7.7 1.8.05.15.1.3 0 .5-.1.2-.15.3-.3.45l-.4.45c-.15.15-.3.3-.15.6.15.3.7 1.2 1.5 1.9 1 .9 1.8 1.2 2.1 1.35.3.15.5.1.65-.1.2-.2.7-.85.9-1.15.2-.3.4-.25.65-.15.3.1 1.7.8 2 1 .3.15.5.2.55.35.1.15.1.85-.2 1.65-.3.8-1.65 1.5-2.3 1.6-.6.1-1.35.15-2.15-.15-.5-.15-1.15-.4-2-.75-3.5-1.5-5.75-5.15-5.9-5.4-.15-.25-1.25-1.65-1.25-3.15 0-1.5.8-2.2 1.05-2.5Z"
    />
  </svg>
);

const links: ContactLink[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/plotarmourstudio",
    icon: <InstagramIcon />,
  },
  {
    label: "WhatsApp Community",
    href: "https://chat.whatsapp.com/FvCBlmDJBzoHOs7oimqSCu",
    icon: <WhatsAppIcon />,
  },
  {
    label: "Message Us",
    href: "https://wa.me/8744069597",
    icon: <WhatsAppIcon />,
  },
  {
    label: "Email Us",
    href: "mailto:team@plotarmour.in",
    icon: <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} />,
  },
];

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const spring = prefersReducedMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.7 };

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="fixed bottom-5 right-5 z-50 sm:bottom-8 sm:right-8"
    >
      <AnimatePresence>
        {open && (
          <motion.ul
            role="menu"
            aria-label="Contact PlotArmour Studio"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.14 } }}
            transition={{ staggerChildren: 0.045, delayChildren: 0.02 }}
            className="absolute bottom-[calc(100%+0.75rem)] right-0 flex flex-col items-end gap-2"
          >
            {links.map((link, index) => (
              <motion.li
                key={link.label}
                role="none"
                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ ...spring, delay: prefersReducedMotion ? 0 : index * 0.03 }}
              >
                <a
                  role="menuitem"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-full border border-[var(--hairline-strong)] bg-surface-1/90 py-2 pl-4 pr-2 text-sm font-medium text-ink shadow-[0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-md transition-colors hover:border-white/22 hover:bg-surface-2"
                >
                  <span className="whitespace-nowrap">{link.label}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] bg-surface-0 text-ink transition-colors group-hover:border-white/22">
                    {link.icon}
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={open ? "Close contact menu" : "Contact us"}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-ink text-surface-0 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform duration-[var(--motion-fast)] ease-[var(--ease-out)] hover:scale-105 active:scale-95"
      >
        <motion.span
          animate={{ rotate: open ? 135 : 0 }}
          transition={spring}
          className="flex items-center justify-center"
        >
          <Plus className="h-6 w-6" strokeWidth={2} />
        </motion.span>
      </button>
    </div>
  );
}
