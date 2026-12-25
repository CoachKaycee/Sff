/** Customer Service on WhatsApp: country code first, digits only. */
const WHATSAPP_NUMBER = "2349110281904";

export const WHATSAPP_APP_STORE_URL =
  "https://apps.apple.com/app/whatsapp-messenger/id310633997";
export const WHATSAPP_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.whatsapp";

export const isReferralCode = (code: string) => /^[A-Za-z0-9-]{3,50}$/.test(code);

/**
 * Links that open the Customer Service chat with the enquiry and the referral
 * code filled in. The backend holds the same text and number
 * (referral-share.helper.ts), so change both together.
 */
export function referralChat(code: string) {
  const text = encodeURIComponent(
    `Hello! I would like to learn more about Speak French Fast Academy and how to enroll.\n\nMy referral code is: ${code}.`
  );
  return {
    /** Works everywhere; WhatsApp's own page opens when the app can't. */
    webUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
    /** Opens the app only, so our page stays on screen when it isn't installed. */
    appUrl: `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${text}`,
  };
}
