"use client";

import { emailLink, mailtoLink, profile } from "@/data/profile";

const NAV_OFFSET = 72;

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = target.getBoundingClientRect().top + window.scrollY - (id === "top" ? 0 : NAV_OFFSET);
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  // Move keyboard focus with the scroll so screen reader and Tab users land in the section.
  target.focus({ preventScroll: true });
  history.replaceState(null, "", `#${id}`);
}

export async function copyEmail(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(profile.email);
    return true;
  } catch {
    return false;
  }
}

export function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

/**
 * Opens a compose window to Shubham. On phones the Gmail web page is a poor
 * experience, so try the Gmail app first and fall back to a web or default mail
 * app. On desktop, open Gmail web compose in a new tab.
 */
export function openEmail(subject?: string, body?: string) {
  const ua = navigator.userAgent;
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);

  if (isAndroid) {
    const query: string[] = [];
    if (subject) query.push(`subject=${encodeURIComponent(subject)}`);
    if (body) query.push(`body=${encodeURIComponent(body)}`);
    const qs = query.length ? `?${query.join("&")}` : "";
    const fallback = encodeURIComponent(emailLink(subject, body));
    window.location.href = `intent:${profile.email}${qs}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${fallback};end`;
    return;
  }

  if (isIOS) {
    const params = new URLSearchParams({ to: profile.email });
    if (subject) params.set("subject", subject);
    if (body) params.set("body", body);
    const cleanup = () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", cleanup);
      window.removeEventListener("pagehide", cleanup);
    };
    // If the Gmail app opened, the page is hidden and the timer is cleared.
    const timer = window.setTimeout(() => {
      cleanup();
      if (document.visibilityState === "visible") window.location.href = mailtoLink(subject, body);
    }, 1500);
    document.addEventListener("visibilitychange", cleanup);
    window.addEventListener("pagehide", cleanup);
    window.location.href = `googlegmail://co?${params.toString().replace(/\+/g, "%20")}`;
    return;
  }

  openExternal(emailLink(subject, body));
}
