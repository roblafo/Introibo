import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/inter/wght.css";
import "./globals.css";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: { default: "Introíbo: learn the Latin of the Mass", template: "%s | Introíbo" },
  description:
    "Learn Church Latin from the Traditional Latin Mass: grammar, pronunciation, responses and prayers, word by word.",
};

export const viewport: Viewport = { themeColor: "#faf7f0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="mt-24 border-t border-hairline pb-24 md:pb-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-5 pt-8 text-sm text-faded">
            <p lang="la" className="latin text-lg">
              Ad Deum, qui lætíficat iuventútem meam.
            </p>
            <p>
              <Link href="/about" className="link">
                Pronunciation key, sources and artwork
              </Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
