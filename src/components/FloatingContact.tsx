import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Mail, MessageCircle, X } from "lucide-react";
import { whatsappLink } from "@/content/contact";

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
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
    <path d="M17.6 6.32A8.86 8.86 0 0 0 11.94 4C7.03 4 3.03 8 3.03 12.91c0 1.61.42 3.18 1.23 4.56L3 21.5l4.14-1.23a8.9 8.9 0 0 0 4.79 1.39h.01c4.91 0 8.91-4 8.91-8.91 0-2.38-.93-4.62-2.62-6.3l-.63.63.63-.63ZM11.94 20.15a7.4 7.4 0 0 1-3.77-1.03l-.27-.16-2.8.83.83-2.72-.18-.28a7.39 7.39 0 0 1-1.13-3.94c0-4.09 3.33-7.42 7.43-7.42a7.4 7.4 0 0 1 5.25 2.18 7.36 7.36 0 0 1 2.17 5.24c0 4.1-3.33 7.3-7.53 7.3Zm4.07-5.5c-.22-.11-1.32-.65-1.53-.73-.2-.08-.36-.11-.51.11-.15.22-.58.73-.72.88-.13.15-.26.16-.48.05-.22-.11-.94-.35-1.79-1.1-.66-.59-1.11-1.32-1.24-1.54-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.4.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.4-.06-.11-.51-1.23-.7-1.69-.18-.44-.37-.38-.51-.39h-.44c-.15 0-.4.06-.61.28-.21.22-.8.78-.8 1.9s.82 2.21.94 2.36c.11.15 1.6 2.45 3.89 3.43.54.24.97.38 1.3.48.55.17 1.05.15 1.45.09.44-.07 1.32-.54 1.51-1.06.19-.52.19-.97.13-1.06-.05-.1-.2-.16-.42-.27Z" />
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
    href: whatsappLink("Hi PlotArmour, I would like to discuss a project."),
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
      data-open={open}
      className="plotarmour-floating-contact fixed bottom-5 right-5 z-50 sm:bottom-8 sm:right-8"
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
        <span className="relative flex h-6 w-6 items-center justify-center">
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={open ? "close" : "message"}
              initial={{ opacity: 0, scale: 0.6, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 45 }}
              transition={spring}
              className="absolute inset-0 flex items-center justify-center"
            >
              {open ? (
                <X className="h-6 w-6" strokeWidth={2} />
              ) : (
                <MessageCircle className="h-6 w-6" strokeWidth={2} />
              )}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>
    </div>
  );
}
