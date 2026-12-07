import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CLIENT_WORK = [
  {
    title: "VEDA for Carxen",
    category: "Manufacturing software",
    summary: "Workers update jobs on their phones. Inspectors record proof at quality checks. Managers see how jobs move from production to dispatch.",
    image: "/images/work-veda.webp",
    height: 828,
    href: "/work/veda",
    cta: "See the factory workflow",
    contact: "/contact?type=software",
    ask: "Show us one workflow",
  },
  {
    title: "PRO1ST Audio",
    category: "Storefront and dealer portal",
    summary: "Buyers browse and configure professional audio equipment online. Dealers apply through a dedicated portal.",
    image: "/images/work-pro1st.webp",
    height: 740,
    href: "/work/pro1st",
    cta: "See the storefront",
    contact: "/contact?type=website",
    ask: "Discuss a website or portal",
  },
] as const;

export function SelectedWorkHome() {
  return (
    <section className="border-t border-[var(--hairline)] py-12 md:py-16" aria-labelledby="selected-work-heading">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mono-label">Delivered client work</p>
            <h2 id="selected-work-heading" className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-ink">See what we built.</h2>
          </div>
          <Link to="/work" className="inline-flex min-h-11 items-center gap-1.5 text-sm text-subtle hover:text-ink">
            View all work <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {CLIENT_WORK.map((item) => (
            <article key={item.href} className="overflow-hidden rounded-lg border border-[var(--hairline)] bg-surface-1">
              <div className="aspect-[16/8] overflow-hidden border-b border-[var(--hairline)] bg-surface-0">
                <img
                  src={item.image}
                  srcSet={`${item.image.replace(".webp", "-480.webp")} 480w, ${item.image.replace(".webp", "-800.webp")} 800w, ${item.image} 1600w`}
                  sizes="(min-width: 1440px) 660px, (min-width: 768px) 46vw, calc(100vw - 42px)"
                  width={1600}
                  height={item.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-5 md:p-7">
                <p className="mono-label">{item.category}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-subtle">{item.summary}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                  <Link to={item.href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4">
                    {item.cta} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Link to={item.contact} className="inline-flex min-h-11 items-center text-sm text-subtle hover:text-ink">{item.ask}</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
