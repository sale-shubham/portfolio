"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { emailLink } from "@/data/profile";
import { copyEmail, openEmail } from "@/lib/actions";

/** Email link that opens the Gmail app on phones, and Gmail web compose elsewhere. */
export function EmailLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href={emailLink()}
      target="_blank"
      rel="noreferrer"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        openEmail();
      }}
    >
      {children}
    </a>
  );
}

export function CopyEmailButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    if (!(await copyEmail())) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
