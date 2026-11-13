import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const BELIEFS = [
  { title: "Ideas deserve execution.", body: "A promising idea becomes meaningful only when someone takes responsibility for bringing it into reality." },
  { title: "Build before you overcomplicate.", body: "We learn through creation, test assumptions and improve through real experience." },
  { title: "Design and technology belong together.", body: "A great product should be useful, understandable, thoughtfully designed and technically sound." },
  { title: "Trust is fundamental.", body: "Businesses and teams are built through long-term relationships, reliability and mutual respect." },
  { title: "Stay curious.", body: "We explore new industries, technologies and opportunities without assuming everything fits one category." },
  { title: "Take ownership.", body: "We value people who think independently, communicate honestly and take responsibility for their contribution." },
  { title: "Build for the long term.", body: "The aim is not just to complete projects but to develop capabilities, products and businesses that last." },
];

export function BeliefLedger() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-32" aria-labelledby="beliefs-heading">
      <div className="container-wide">
        <h2
          id="beliefs-heading"
          className="max-w-3xl font-display text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink"
        >
          What we believe, and why we build.
        </h2>

        <ol className="mt-14 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {BELIEFS.map((b, i) => {
            const on = i === active;
            return (
              <li
                key={b.title}
                data-index={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                onMouseEnter={() => setActive(i)}
                className="grid gap-4 py-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:items-center md:gap-12 md:py-12"
              >
                <h3
                  className={`font-display text-[clamp(1.8rem,4.2vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] transition-colors duration-300 ${
                    on ? "text-ink" : "text-ink/25"
                  }`}
                >
                  {b.title}
                </h3>
                <p
                  className={`max-w-[46ch] text-lg leading-relaxed text-subtle transition-opacity duration-300 md:opacity-0 ${
                    on ? "md:opacity-100" : ""
                  }`}
                >
                  {b.body}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-20 flex flex-col items-start gap-8 md:mt-28">
          <p className="font-display text-[clamp(2.6rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-ink">
            One vision.
            <br />
            Many builds.
          </p>
          <Link to="/contact" className="studio-button studio-button-primary">
            Tell us what you're building
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
