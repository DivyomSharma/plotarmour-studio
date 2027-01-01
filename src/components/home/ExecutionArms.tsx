import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

interface Arm {
  id: string;
  name: string;
  line: string;
  image: string;
  alt: string;
  href: string;
  cta: string;
  items: string[];
}

const ARMS: Arm[] = [
  {
    id: "store",
    name: "Apparel & Merch",
    line: "Made to represent something.",
    image: "/images/arm-store.webp",
    alt: "A folded black t-shirt and hoodie on a graphite plinth with a blank hang tag",
    href: "/store",
    cta: "Explore apparel & merch",
    items: ["Streetwear and apparel", "Institutional and bulk merchandise", "Corporate gifting", "Production and fulfilment"],
  },
  {
    id: "studio",
    name: "Technology",
    line: "Research. Design. Engineer. Launch.",
    image: "/images/arm-studio.webp",
    alt: "A designer's desk with a laptop showing a wireframe, swatch cards and a pencil",
    href: "/services",
    cta: "Explore technology",
    items: ["Brand strategy and identity", "Digital experiences", "Software engineering", "AI and interactive technology"],
  },
  {
    id: "commerce",
    name: "Managed Stores",
    line: "A collection with a home of its own.",
    image: "/images/store-hero.webp",
    alt: "",
    href: "/launch-a-store",
    cta: "Plan your store",
    items: ["Artist merchandise drops", "Community preorders", "Independent brands", "Store operations and fulfilment"],
  },
];

export function ExecutionArms() {
  return (
    <section className="border-t border-[var(--hairline)] py-20 md:py-32" aria-labelledby="arms-heading">
      <div className="container-wide">
        <div className="max-w-3xl">
          <h2
            id="arms-heading"
            className="font-display text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-ink"
          >
            Advisory, technology, apparel and commerce.
          </h2>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-subtle">
            Start with the work you need today. Keystone brings business advisory and managed operations into the same conversation as technology, apparel and commerce.
          </p>
          <Link to="/ventures/keystone" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline underline-offset-4">Explore Keystone advisory <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link>
          <a href="https://keystone.plotarmour.in/" className="mt-5 ml-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline underline-offset-4">Visit the Keystone site <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {ARMS.map((arm) => (
            <Link
              key={arm.id}
              to={arm.href}
              data-arm={arm.id}
              className="group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-lg border border-[var(--hairline-strong)] bg-surface-1 p-7 md:min-h-[34rem] md:p-9"
            >
              <img
                src={arm.image}
                alt={arm.alt}
                width={1400}
                height={933}
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-black/5" />

              <h3 className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                {arm.name}
              </h3>
              <p className="mt-3 text-lg text-ink/80">{arm.line}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {arm.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[13px] text-ink/90 backdrop-blur-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink">
                {arm.cta}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
