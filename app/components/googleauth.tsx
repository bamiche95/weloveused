'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BASE_URL } from "../config";

declare global {
  interface Window {
    google?: any;
  }
}

export default function GoogleLogin() {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.google && window.google.accounts) {
        clearInterval(interval);
        setLoaded(true);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    window.google.accounts.id.initialize({
      client_id: "615403525796-3aebfpaa4gkes3ja4umel2iuu60q0cgp.apps.googleusercontent.com",
      callback: handleGoogleResponse,
    });

    window.google.accounts.id.renderButton(
      document.getElementById("googleSignIn")!,
      { theme: "outline", size: "large", width: "100%" }
    );
  }, [loaded]);

  const handleGoogleResponse = async (response: any) => {
    try {
      const res = await fetch(`${BASE_URL}auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential }),
      });

      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        router.push(data.role === "admin" ? "/dashboard" : "/");
      } else {
        alert(data.error || "Google login failed");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return <div id="googleSignIn" className="mt-4 w-full"></div>;
}
