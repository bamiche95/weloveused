"use client";
import Link from "next/link";
import { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-4 flex flex-col">
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
        <nav className="flex flex-col gap-3">
          <Link href="/dashboard/products" className="p-2 hover:bg-gray-700 rounded">Products</Link>
          <Link href="/dashboard/orders" className="p-2 hover:bg-gray-700 rounded">Orders</Link>
          <Link href="/dashboard/categories" className="p-2 hover:bg-gray-700 rounded">Product Categories</Link>
          <Link href="/dashboard/condition" className="p-2 hover:bg-gray-700 rounded">Product condition</Link>
          <Link href="/dashboard/colours" className="p-2 hover:bg-gray-700 rounded">Product colour</Link>
          <Link href="/dashboard/materials" className="p-2 hover:bg-gray-700 rounded">Product material</Link>
          <Link href="/dashboard/size" className="p-2 hover:bg-gray-700 rounded">Product size</Link>
          <Link href="/dashboard/media" className="p-2 hover:bg-gray-700 rounded">Product Images</Link>
          <Link href="/dashboard/Email" className="p-2 hover:bg-gray-700 rounded">Email Templates</Link>






        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 bg-gray-100 p-6">
        {children}
      </main>
    </div>
  );
}
