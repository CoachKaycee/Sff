"use client";
import { useEffect } from "react";

/**
 * Tries the app as soon as the page loads, on Android only. An iPhone with the
 * app opens it from the email and never gets here; without it, trying would
 * only show Safari's "address is invalid" error over the page.
 */
export function OpenApp({ appUrl }: { appUrl: string }) {
  useEffect(() => {
    if (/Android/i.test(navigator.userAgent)) window.location.href = appUrl;
  }, [appUrl]);

  return null;
}
