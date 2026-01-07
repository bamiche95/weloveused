"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import CookieBanner from "./CookieBanner";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [allowTracking, setAllowTracking] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");

    if (consent === "accepted") {
      setAllowTracking(true);
    }
    // No GA loading if "declined" or null
  }, []);

  return (
    <>
      {/* 🌟 Conditional Google Analytics */}
      {allowTracking && process.env.NEXT_PUBLIC_GA_ID && (
        <>
          {/* GA4 script */}
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            strategy="afterInteractive"
            onLoad={() => {
              window.gtagLoaded = true;
            }}
          />

          {/* GA4 config */}
          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                page_path: window.location.pathname,
              });
              window.gtagLoaded = true;
            `}
          </Script>
        </>
      )}

      {children}
      <CookieBanner setAllowTracking={setAllowTracking} />
    </>
  );
}
