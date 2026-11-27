import type { ReactNode } from "react";

import { TransitionLink } from "./transition-link";

/**
 * White pill with a cyan→violet light sweep (Magic UI shimmer-button, restyled
 * to the reference). `ghost` renders the outlined pill instead.
 */
export function ShimmerLink({
  href,
  children,
  ghost,
  className = "",
  newTab,
}: {
  href: string;
  children: ReactNode;
  ghost?: boolean;
  className?: string;
  newTab?: boolean;
}) {
  const cls = `btn${ghost ? "" : " shine"} ${className}`.trim();
  const magnetic = ghost ? undefined : "";
  if (href.startsWith("/")) {
    return (
      <TransitionLink href={href} className={cls} data-magnetic={magnetic}>
        {children}
      </TransitionLink>
    );
  }
  return (
    <a
      href={href}
      className={cls}
      data-magnetic={magnetic}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
