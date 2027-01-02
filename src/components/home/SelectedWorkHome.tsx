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
    <section className="border-t border-[var(--hairline)] py-16 md:py-24" aria-labelledby="selected-work-heading">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mono-label">Delivered client work</p>
            <h2 id="selected-work-heading" className="mt-3 font-display text-[clamp(2.3rem,5.5vw,4.5rem)] font-semibold tracking-[-0.03em] text-ink">From plans to real work.</h2>
          </div>
          <Link to="/work" className="inline-flex min-h-11 items-center gap-1.5 text-sm text-subtle hover:text-ink">
            View all work <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {CLIENT_WORK.map((item, i) => (
            <article key={item.href} className="grid items-center gap-7 py-8 first:pt-8 last:pb-8 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,.72fr)] lg:gap-12 lg:py-12">
              <div className={`aspect-[16/9] overflow-hidden bg-surface-1 ${i % 2 ? "lg:order-2" : ""}`}>
                <img
                  src={item.image}
                  srcSet={`${item.image.replace(".webp", "-480.webp")} 480w, ${item.image.replace(".webp", "-800.webp")} 800w, ${item.image} 1600w`}
                  sizes="(min-width: 1440px) 800px, (min-width: 1024px) 57vw, calc(100vw - 42px)"
                  width={1600}
                  height={item.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 hover:scale-[1.025]"
                />
              </div>
              <div className="min-w-0 px-0 sm:px-3 lg:px-0">
                <p className="mono-label">0{i+1} / {item.category}</p>
                <h3 className="mt-4 font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-tight tracking-[-.05em] text-ink">{item.title}</h3>
                <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-subtle">{item.summary}</p>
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
