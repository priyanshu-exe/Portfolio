import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: profile.name,
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: profile.name,
    description: profile.description,
    url: "/",
    siteName: profile.name,
    type: "website",
    images: [{ url: profile.photo, alt: profile.name }],
  },
  twitter: {
    card: "summary",
    title: profile.name,
    description: profile.description,
    creator: "@priyanshudaas",
    images: [profile.photo],
  },
};

export const viewport: Viewport = { themeColor: "#0f0f11" };

const themeInit = `(function(){var t=null;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:ital,wght@0,400..700;1,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <canvas id="tiles" aria-hidden="true" />
        {children}
        <div className="float" aria-hidden="true">
          <img alt="" />
        </div>
        <div className="lightbox" role="dialog" aria-label="Image">
          <img alt="" />
        </div>
        <Script src="/site.js" strategy="afterInteractive" />
        <Script src="/bg.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
