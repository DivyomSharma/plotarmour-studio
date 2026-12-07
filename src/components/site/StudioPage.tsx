import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { Footer } from "../Footer";
import { Seo } from "../Seo";

interface StudioPageProps {
  title: string;
  description: string;
  path: string;
  robots?: string;
  type?: "website" | "article";
  /** Page-level JSON-LD; must describe only what the page visibly shows. */
  schema?: Record<string, unknown>;
  breadcrumb?: { label: string; href: string }[];
  children: ReactNode;
}

/** Shared public-page shell: header + SEO + optional breadcrumb + main + footer. */
export function StudioPage({ title, description, path, robots, type, schema, breadcrumb, children }: StudioPageProps) {
  return (
    <div className="min-h-screen bg-surface-0 text-ink">
      <Seo title={title} description={description} path={path} robots={robots} type={type} schema={schema} />
      <SiteHeader />
      <main id="main" className="pt-24 md:pt-28">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="container-wide">
            <ol className="flex flex-wrap items-center gap-1.5 py-4 font-mono text-[11px] text-subtle">
              {breadcrumb.map((crumb, i) => (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
                  <Link to={crumb.href} className="transition-colors duration-fast hover:text-ink">
                    {crumb.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {children}
      </main>
      <Footer />
    </div>
  );
}
