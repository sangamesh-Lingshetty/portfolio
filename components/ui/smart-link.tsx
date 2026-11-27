import type { ReactNode } from "react";

import { TransitionLink } from "./transition-link";

type Props = {
  href: string;
  className?: string;
  children: ReactNode;
  /** Open in a new tab (external links in evidence cards, palette). */
  newTab?: boolean;
  "aria-label"?: string;
};

/**
 * One link for every target: internal routes get next/link with a view
 * transition; external and mailto links render a plain <a>.
 */
export function SmartLink({ href, className, children, newTab, ...rest }: Props) {
  const internal = href.startsWith("/");
  if (internal) {
    return (
      <TransitionLink href={href} className={className} aria-label={rest["aria-label"]}>
        {children}
      </TransitionLink>
    );
  }
  return (
    <a
      href={href}
      className={className}
      aria-label={rest["aria-label"]}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
