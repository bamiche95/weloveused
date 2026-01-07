"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");

    const payload = JSON.parse(atob(token.split(".")[1]));
    if (payload.role !== "admin") return router.push("/");

    setUser({ name: payload.name || "Admin", role: payload.role });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      {user && <p>Welcome, {user.name}!</p>}

      {/* Admin controls go here, e.g., add products, categories */}
    </div>
  );
}
