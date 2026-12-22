/** The app's own link scheme (`scheme` in the mobile app's app.json). */
const APP_SCHEME = "sffappmobile";

/**
 * Store pages for the SFF app. The app isn't published yet: while a link is
 * empty, its button says "Coming soon". Paste the link in when it goes live.
 */
export const SFF_APP_STORE_URL = "";
export const SFF_PLAY_STORE_URL = "";

/** The activation token from the email, or null when the link was cut short. */
export function activationToken(token: string | string[] | undefined) {
  return typeof token === "string" && /^[A-Za-z0-9_-]{16,256}$/.test(token)
    ? token
    : null;
}

export const activationAppUrl = (token: string) =>
  `${APP_SCHEME}://activate?token=${token}`;
