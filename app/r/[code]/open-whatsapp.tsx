"use client";
import { useEffect } from "react";

type Props = { appUrl: string; webUrl: string };

/**
 * Opens the chat as soon as the page loads. On a phone it asks for the app, so
 * the page with the buttons is still there if nothing happens. A computer goes
 * to wa.me, which offers WhatsApp Web.
 */
export function OpenWhatsApp({ appUrl, webUrl }: Props) {
  useEffect(() => {
    // An iPad calls itself a Mac, but has a touch screen.
    const isPhoneOrTablet =
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    if (isPhoneOrTablet) window.location.href = appUrl;
    else window.location.assign(webUrl);
  }, [appUrl, webUrl]);

  return null;
}
