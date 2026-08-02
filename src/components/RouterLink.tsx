import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";

/**
 * Drop-in replacement for `next/link` in this Vite + React Router SPA.
 * `next/link` references `process` and crashes at runtime here. This maps the
 * `href` API onto react-router's `to`, and falls back to a plain anchor for
 * external, mailto, tel, and hash targets.
 */
interface RouterLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  children?: ReactNode;
}

const RouterLink = forwardRef<HTMLAnchorElement, RouterLinkProps>(
  ({ href, children, ...rest }, ref) => {
    const isExternal =
      /^(https?:)?\/\//.test(href) ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#");

    if (isExternal) {
      return (
        <a ref={ref} href={href} {...rest}>
          {children}
        </a>
      );
    }

    return (
      <Link ref={ref} to={href} {...rest}>
        {children}
      </Link>
    );
  }
);

RouterLink.displayName = "RouterLink";

export default RouterLink;
