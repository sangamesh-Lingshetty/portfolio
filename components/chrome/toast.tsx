"use client";

import { Fragment, useEffect, useRef, useState } from "react";

import { TOAST, type ToastDetail } from "@/lib/events";

/** Bottom-centre toast for palette feedback and the first-visit ⌘K hint. */
export default function Toast() {
  const [detail, setDetail] = useState<ToastDetail | null>(null);
  const [show, setShow] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    const onToast = (e: Event) => {
      const d = (e as CustomEvent<ToastDetail>).detail;
      setDetail(d);
      setShow(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setShow(false), d.ms ?? 2400);
    };
    window.addEventListener(TOAST, onToast);
    return () => {
      window.removeEventListener(TOAST, onToast);
      window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className={`toast${show ? " show" : ""}`} role="status" aria-live="polite">
      {detail ? (
        <>
          {detail.text}
          {detail.keys?.map((k, i) => (
            <Fragment key={i}>
              {i === 0 ? " " : ""}
              <kbd>{k}</kbd>
            </Fragment>
          ))}
          {detail.after ? ` ${detail.after}` : ""}
        </>
      ) : null}
    </div>
  );
}
