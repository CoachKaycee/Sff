import type { Metadata } from "next";
import { coolvetica } from "@/app/fonts";
import { Button } from "@/components/ui/button";
import {
  activationAppUrl,
  activationToken,
  SFF_APP_STORE_URL,
  SFF_PLAY_STORE_URL,
} from "@/lib/sff-app";
import { OpenApp } from "./open-app";

type Props = { searchParams: { token?: string | string[] } };

export const metadata: Metadata = {
  title: "Activate your account | Speak French Fast Academy",
  description: "Open the SFF app to activate your account.",
  robots: { index: false },
  // The address holds the student's activation token: never pass it on.
  referrer: "no-referrer",
};

const isPublished = Boolean(SFF_APP_STORE_URL || SFF_PLAY_STORE_URL);

function StoreButton({ name, url }: { name: string; url: string }) {
  if (!url) {
    return (
      <div className="flex h-14 flex-col items-center justify-center rounded-md border border-border bg-muted text-text-gray">
        <span className="text-md font-medium leading-tight">{name}</span>
        <span className="text-sm leading-tight">Coming soon</span>
      </div>
    );
  }
  return (
    <Button asChild variant="outline" className="h-14">
      <a href={url} target="_blank" rel="noreferrer">
        {name}
      </a>
    </Button>
  );
}

export default function ActivatePage({ searchParams }: Props) {
  const token = activationToken(searchParams.token);
  const appUrl = token ? activationAppUrl(token) : null;

  return (
    <section className="w-full bg-background-secondary">
      {appUrl ? <OpenApp appUrl={appUrl} /> : null}
      <div className="container px-4 py-12 md:py-24">
        <div className="mx-auto flex max-w-[480px] flex-col items-center text-center">
          <h1 className={coolvetica.className + " text-3xl md:text-5xl text-text"}>
            Activate your account
          </h1>
          <p className="mt-3 text-md md:text-lg text-text-gray">
            {appUrl
              ? "Open this page on the phone that has the SFF app, then tap the button below."
              : "This link is incomplete. Go back to your activation email and tap the button there again."}
          </p>

          {appUrl ? (
            <Button asChild size="lg" className="mt-8 w-full px-6">
              <a href={appUrl}>Open the SFF app</a>
            </Button>
          ) : null}

          <p className="mt-6 text-md text-text-gray">
            You can also enter the activation code from your email in the app.
          </p>

          <div className="mt-8 w-full border-t border-border pt-8">
            <p className="text-md text-text-gray">
              {isPublished
                ? "Don't have the app yet? Install it, then come back to this page."
                : "Don't have the app yet? It's coming soon to the App Store and Google Play."}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <StoreButton name="App Store" url={SFF_APP_STORE_URL} />
              <StoreButton name="Google Play" url={SFF_PLAY_STORE_URL} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
