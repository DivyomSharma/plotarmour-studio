import { Link } from "react-router-dom";
import { ArrowRight, Linkedin } from "lucide-react";
import { FOUNDERS_OFFICE } from "@/content/studio";

const initialsOf = (name: string) =>
  name
    .split(" ")
    .map((p) => p.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

export function FoundersOfficeHome() {
  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-32" aria-labelledby="founders-heading">
      <div className="container-wide">
        <div className="max-w-3xl">
          <h2
            id="founders-heading"
            className="font-display text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink"
          >
            Built on vision. Sustained by trust.
          </h2>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-subtle">
            A founder-led company supported by a trusted founding and executive team: the Founders' Office.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDERS_OFFICE.map((person, i) => (
            <li key={person.name} className={i % 2 === 1 ? "lg:mt-12" : ""}>
              <article className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-surface-1 p-6">
                {/* Portrait slot: initials until real photographs are supplied. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 grid place-items-center font-display text-[9rem] font-semibold leading-none tracking-[-0.06em] text-ink/[0.07] transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  style={{ background: "radial-gradient(90% 60% at 30% 0%, rgba(250,250,250,0.08), transparent 70%)" }}
                >
                  {initialsOf(person.name)}
                </span>
                <div className="relative">
                  <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink">{person.name}</h3>
                  <p className="mt-1 text-sm text-subtle">{person.title}</p>
                  {person.linkedin ? (
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${person.name} on LinkedIn (opens in a new tab)`}
                      className="mt-5 inline-flex min-h-11 items-center gap-2 rounded text-sm text-ink/80 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink after:absolute after:inset-0 after:content-['']"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      LinkedIn
                    </a>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>

        <Link to="/team" className="mt-12 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline">
          Meet the full team
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
