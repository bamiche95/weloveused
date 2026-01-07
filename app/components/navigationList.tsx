// ========== MEGA MENU ==========
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BASE_URL } from "../config";
import Link from "next/link";
import { Menu, X } from 'lucide-react'

interface NavItem {
  id: number;
  name: string;
  children: NavItem[];
}

export default function MegaMenu() {
  const [items, setItems] = useState<NavItem[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    fetch(`${BASE_URL}api/navigation`)
      .then((res) => res.json())
      .then((data) => setItems(data.items))
      .catch((err) => console.error("Navigation load error", err));
  }, []);

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 justify-center flex-1">
            {items.map((category) => (
              <div
                key={category.id}
                className="relative"
                onMouseEnter={() => setHovered(category.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <Link
                  href={`/products?category=${category.id}`}
                  className="text-sm font-medium text-gray-700 hover:text-gray-900 transition py-3.5"
                >
                  {category.name}
                </Link>

                {/* Mega menu */}
                <AnimatePresence>
                  {hovered === category.id && category.children.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full mt-0 w-[550px] bg-white shadow-lg border border-gray-200 rounded-lg p-6 grid grid-cols-3 gap-4 z-10"
                    >
                      {category.children.map((sub) => (
                        <div key={sub.id} className="space-y-2">
                          <Link
                            href={`/products?category=${sub.id}`}
                            className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition"
                          >
                            {sub.name}
                          </Link>

                          {sub.children.length > 0 && (
                            <ul className="text-xs text-gray-600 space-y-1">
                              {sub.children.map((child) => (
                                <li key={child.id}>
                                  <Link
                                    href={`/products?category=${child.id}`}
                                    className="hover:text-gray-900 transition"
                                  >
                                    {child.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              className="p-2 text-gray-800 hover:bg-gray-100 rounded-lg transition"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25 }}
              className="fixed inset-y-0 right-0 w-64 bg-white z-50 overflow-y-auto"
            >
              <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-900">Menu</h2>
                <button
                  className="p-1 text-gray-600 hover:bg-gray-100 rounded transition"
                  onClick={() => setMobileOpen(false)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ul className="p-4 space-y-1">
                {items.map((cat) => (
                  <li key={cat.id}>
                    <div className="flex justify-between items-center">
                      <Link
                        href={`/products?category=${cat.id}`}
                        className="text-sm font-medium text-gray-800 flex-1 py-2"
                        onClick={() => setMobileOpen(false)}
                      >
                        {cat.name}
                      </Link>
                      {cat.children.length > 0 && (
                        <button
                          className="text-gray-500 px-2 py-2 text-sm"
                          onClick={() =>
                            setExpanded(expanded === cat.id ? null : cat.id)
                          }
                        >
                          {expanded === cat.id ? "−" : "+"}
                        </button>
                      )}
                    </div>

                    {cat.children.length > 0 && expanded === cat.id && (
                      <ul className="pl-4 space-y-0.5">
                        {cat.children.map((sub) => (
                          <li key={sub.id}>
                            <Link
                              href={`/products?category=${sub.id}`}
                              className="text-xs text-gray-700 py-1.5 block"
                              onClick={() => setMobileOpen(false)}
                            >
                              {sub.name}
                            </Link>

                            {sub.children.length > 0 && (
                              <ul className="pl-3 space-y-0.5">
                                {sub.children.map((child) => (
                                  <li key={child.id}>
                                    <Link
                                      href={`/products?category=${child.id}`}
                                      className="text-xs text-gray-600 py-1 block hover:text-gray-900"
                                      onClick={() => setMobileOpen(false)}
                                    >
                                      {child.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
