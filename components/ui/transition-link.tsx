"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ComponentProps, type MouseEvent } from "react";

import { prefersReducedMotion } from "@/lib/motion";

/**
 * Route changes between home and project pages run inside the View Transitions
 * API where it exists (fade out, then fade in and lift 10px over 0.6s). Other
 * browsers fall back to the `.view` CSS entrance on the new page.
 */

let resolvePending: (() => void) | null = null;

type Router = ReturnType<typeof useRouter>;

type StartViewTransition = (cb: () => Promise<void>) => { finished: Promise<void> };

/** Without the View Transitions API, the new page plays the CSS `.view` entrance instead. */
const markCssFallback = () => document.documentElement.classList.add("routed");

export function navigateWithTransition(router: Router, href: string): void {
  const start = (document as Document & { startViewTransition?: StartViewTransition })
    .startViewTransition;
  if (!start || prefersReducedMotion()) {
    markCssFallback();
    router.push(href);
    return;
  }
  const root = document.documentElement;
  root.classList.add("vt");
  const transition = start.call(
    document,
    () =>
      new Promise<void>((resolve) => {
        resolvePending = resolve;
        router.push(href);
        // Never hold the old snapshot for long, even if the route is slow.
        window.setTimeout(resolve, 1200);
      }),
  );
  transition.finished.finally(() => root.classList.remove("vt"));
}

/** Mount once (in the root layout): releases the pending transition when the new route commits. */
export function useViewTransitionCommit(): void {
  const pathname = usePathname();
  useEffect(() => {
    resolvePending?.();
    resolvePending = null;
  }, [pathname]);
}

/** Whether `href` points at a different page of this site (not just a hash on the current one). */
export function isCrossPage(href: string, pathname: string): boolean {
  const url = new URL(href, window.location.href);
  return url.origin === window.location.origin && url.pathname !== pathname;
}

type Props = ComponentProps<typeof Link> & { href: string };

/** next/link with a view transition for cross-page navigation. Same-page hashes scroll natively. */
export function TransitionLink({ href, onClick, ...rest }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (rest.target && rest.target !== "_self") return;
    if (!isCrossPage(href, pathname)) return;
    const hasApi = "startViewTransition" in document && !prefersReducedMotion();
    if (!hasApi) {
      markCssFallback();
      return;
    }
    e.preventDefault();
    navigateWithTransition(router, href);
  };

  return <Link href={href} onClick={handleClick} {...rest} />;
}
