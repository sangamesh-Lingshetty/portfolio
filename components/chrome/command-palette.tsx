"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

import { commands, paletteCopy, wishToast, type Command } from "@/content/commands";
import { profile } from "@/content/profile";
import { navigateWithTransition } from "@/components/ui/transition-link";
import { toggleCalm } from "@/lib/calm";
import { copyText, makeAWish, OPEN_PALETTE, showToast } from "@/lib/events";
import { fuzzyMatch } from "@/lib/fuzzy";
import { moonPhase } from "@/lib/moon";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * ⌘K / Ctrl+K quick actions. Fuzzy-filters label, hint and group; arrows move,
 * Enter runs, Esc closes. Focus is trapped in the dialog and returned on close.
 */
export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const openRef = useRef(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const shown = useMemo(
    () => commands.filter((c) => fuzzyMatch(query, `${c.label} ${c.hint ?? ""} ${c.group}`)),
    [query],
  );
  const active = shown.length ? Math.min(sel, shown.length - 1) : -1;

  const openPalette = useCallback(() => {
    if (openRef.current) return;
    openRef.current = true;
    lastFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setSel(0);
    setOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    const back = lastFocus.current;
    requestAnimationFrame(() => back?.focus?.({ preventScroll: true }));
  }, []);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) closePalette();
        else openPalette();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE, openPalette);
    // Lets tests (and anything else) know the lazily loaded palette is listening.
    document.documentElement.dataset.palette = "ready";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE, openPalette);
    };
  }, [openPalette, closePalette]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open || active < 0) return;
    document.getElementById(`cmd-${shown[active].id}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, shown]);

  const go = (href: string) => {
    const url = new URL(href, window.location.href);
    if (url.pathname === pathname) {
      const target = url.hash ? document.getElementById(url.hash.slice(1)) : null;
      window.history.pushState(null, "", url.hash || url.pathname);
      if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      else window.scrollTo({ top: 0 });
    } else {
      navigateWithTransition(router, href);
    }
  };

  const run = (c: Command) => {
    closePalette();
    switch (c.kind) {
      case "navigate":
        go(c.href);
        break;
      case "external":
        window.open(c.href, "_blank", "noopener,noreferrer");
        break;
      case "mailto":
        window.location.assign(c.href);
        break;
      case "copy-email":
        void copyText(profile.email).then((ok) => showToast({ text: ok ? c.toast : profile.email }));
        break;
      case "copy-text":
        void copyText(c.text).then((ok) =>
          showToast({ text: ok ? c.toast : "Copy failed. Try /resume.md instead" }),
        );
        break;
      case "toggle-calm":
        showToast({ text: toggleCalm() ? c.toastOn : c.toastOff });
        break;
      case "toggle-blueprint": {
        const on = document.documentElement.classList.toggle("blueprint");
        showToast({ text: on ? c.toastOn : c.toastOff, ms: 3200 });
        break;
      }
      case "wish": {
        const phase = moonPhase();
        makeAWish(wishToast(phase.name, Math.round(phase.illumination * 100)));
        break;
      }
    }
  };

  /** Index of the option under a pointer event, from its data-i attribute. */
  const optionIndex = (target: EventTarget) => {
    const el = (target as Element).closest?.<HTMLElement>("[data-i]");
    return el ? Number(el.dataset.i) : -1;
  };

  const onListClick = (e: MouseEvent<HTMLDivElement>) => {
    const i = optionIndex(e.target);
    if (i >= 0 && shown[i]) run(shown[i]);
  };

  const onListMove = (e: MouseEvent<HTMLDivElement>) => {
    const i = optionIndex(e.target);
    if (i >= 0 && i !== active) setSel(i);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closePalette();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (shown.length) setSel((active + 1) % shown.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (shown.length) setSel((active - 1 + shown.length) % shown.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0) run(shown[active]);
    } else if (e.key === "Tab") {
      // Focus trap: the input is the only focusable element.
      e.preventDefault();
      inputRef.current?.focus();
    }
  };

  if (!open) return null;

  const groups: { name: string; items: { c: Command; i: number }[] }[] = [];
  shown.forEach((c, i) => {
    const last = groups[groups.length - 1];
    if (last && last.name === c.group) last.items.push({ c, i });
    else groups.push({ name: c.group, items: [{ c, i }] });
  });

  return (
    <div
      className="cmdk"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closePalette();
      }}
    >
      <div className="cbox" role="dialog" aria-modal="true" aria-label={paletteCopy.label} onKeyDown={onKeyDown}>
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmd-list"
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `cmd-${shown[active].id}` : undefined}
          aria-label={paletteCopy.inputLabel}
          placeholder={paletteCopy.placeholder}
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSel(0);
          }}
        />
        <div
          className="clist"
          id="cmd-list"
          role="listbox"
          aria-label={paletteCopy.label}
          onClick={onListClick}
          onMouseMove={onListMove}
        >
          {shown.length === 0 ? (
            <div className="cempty" role="presentation">
              {paletteCopy.empty}
            </div>
          ) : (
            groups.map((g) => (
              <div role="group" aria-labelledby={`cmd-g-${g.name}`} key={g.name}>
                <div className="cgrp" id={`cmd-g-${g.name}`}>
                  {g.name}
                </div>
                {g.items.map(({ c, i }) => (
                  <div
                    key={c.id}
                    id={`cmd-${c.id}`}
                    role="option"
                    aria-selected={i === active}
                    className={`citem${i === active ? " act" : ""}`}
                    data-i={i}
                  >
                    <span className="ci" aria-hidden="true">
                      {c.icon}
                    </span>
                    {c.label}
                    {c.hint ? <small>{c.hint}</small> : null}
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
        <div className="cfoot" aria-hidden="true">
          {paletteCopy.footerHints.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
