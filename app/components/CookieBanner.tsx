"use client";

import { useState, useEffect } from "react";

interface Props {
  setAllowTracking?: (value: boolean) => void;
}

export default function CookieBanner({ setAllowTracking }: Props) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) setShow(true);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie_consent", "accepted");
    setAllowTracking?.(true); // enable GA without reload
    setShow(false);
  };

  const declineCookies = () => {
    localStorage.setItem("cookie_consent", "declined");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 z-50">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-sm">
          We use cookies to improve your experience and analyze traffic.
        </p>
        <div className="flex gap-2">
          <button
            onClick={acceptCookies}
            className="bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Accept
          </button>
          <button
            onClick={declineCookies}
            className="border border-white text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white hover:text-gray-900 transition-colors"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}
