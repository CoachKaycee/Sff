import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { coolvetica } from "@/app/fonts";
import { Button } from "@/components/ui/button";
import {
  isReferralCode,
  referralChat,
  WHATSAPP_APP_STORE_URL,
  WHATSAPP_PLAY_STORE_URL,
} from "@/lib/referral-chat";
import { OpenWhatsApp } from "./open-whatsapp";

type Props = { params: { code: string } };

const title = "Learn French with Speak French Fast Academy";
const description =
  "Chat with us on WhatsApp to get started with your friend's referral code.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  robots: { index: false },
};

export default function ReferralPage({ params: { code } }: Props) {
  if (!isReferralCode(code)) notFound();
  const { appUrl, webUrl } = referralChat(code);

  return (
    <section className="w-full bg-background-secondary">
      <OpenWhatsApp appUrl={appUrl} webUrl={webUrl} />
      <div className="container px-4 py-12 md:py-24">
        <div className="mx-auto flex max-w-[480px] flex-col items-center text-center">
          <h1 className={coolvetica.className + " text-3xl md:text-5xl text-text"}>
            Opening WhatsApp…
          </h1>
          <p className="mt-3 text-md md:text-lg text-text-gray">
            If nothing happens, tap the button below to chat with us. Your
            friend&apos;s referral code is already in the message.
          </p>

          <Button asChild size="lg" className="mt-8 w-full px-6">
            <a href={webUrl}>
              Open WhatsApp
              <Image
                src="/assets/icons/whatsapp-new.svg"
                width={18}
                height={18}
                alt=""
                className="ml-2"
              />
            </a>
          </Button>

          <p className="mt-6 text-md text-text-gray">
            Referral code: <strong className="text-text">{code}</strong>
          </p>

          <div className="mt-8 w-full border-t border-border pt-8">
            <p className="text-md text-text-gray">
              Don&apos;t have WhatsApp? Install it, then come back to this page.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button asChild variant="outline" className="h-12">
                <a href={WHATSAPP_APP_STORE_URL} target="_blank" rel="noreferrer">
                  App Store
                </a>
              </Button>
              <Button asChild variant="outline" className="h-12">
                <a href={WHATSAPP_PLAY_STORE_URL} target="_blank" rel="noreferrer">
                  Google Play
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
