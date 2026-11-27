"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { copyText } from "@/lib/events";

/** "Copy email address" (shimmer) with a polite live status line under the buttons. */
export function ContactActions({
  email,
  label,
  done,
  fallback,
  children,
}: {
  email: string;
  label: string;
  done: string;
  fallback: string;
  children: ReactNode;
}) {
  const [status, setStatus] = useState("");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    setStatus((await copyText(email)) ? done : fallback);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 2600);
  };

  return (
    <>
      <div className="acts" style={{ marginTop: 0 }}>
        <button className="btn shine" type="button" onClick={onCopy} data-magnetic="">
          {label}
        </button>
        {children}
      </div>
      <span className="copied" aria-live="polite">
        {status}
      </span>
    </>
  );
}
