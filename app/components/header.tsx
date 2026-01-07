"use client";
import { useState, useEffect, useRef } from "react";
import { Search, Bell, Mail, User, LogOut, LayoutDashboard, ShoppingBag, Settings, ShoppingCart, Headphones } from "lucide-react";
import CartDrawer from "./cartDrawer";
import { useCart } from "@/app/context/CartContext";
import { BASE_URL } from "@/app/config";
import Link from "next/link";
import MegaMenu from "./navigationList";
export default function Header() {
  const { totalCount } = useCart();
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchFocus, setSearchFocus] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<{ products: any[]; categories: any[] }>({ products: [], categories: [] });
  const [showDropdown, setShowDropdown] = useState(false);
  const [logoUrl, setLogoUrl] = useState("");

  // Fetch search results
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setResults({ products: [], categories: [] });
      return;
    }

    const delayDebounce = setTimeout(async () => {
      try {
        const res = await fetch(`${BASE_URL}api/search?q=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        setResults(data);
        setShowDropdown(true);
      } catch (err) {
        console.error(err);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  // Parse token to get user info
useEffect(() => {
  // Always fetch logo
  const fetchlogo = async () => {
    try {
      const res = await fetch(`${BASE_URL}api/site-logo`);
      const data = await res.json();
      setLogoUrl(data.logoUrl);
    } catch (err) {
      console.error("Error fetching logo:", err);
    }
  };
  fetchlogo();

  // Only fetch user if logged in
  const token = localStorage.getItem("token");
  if (!token) return;

  fetch(`${BASE_URL}api/user/me`, {
    headers: { Authorization: `Bearer ${token}` },
  })
    .then(res => res.json())
    .then(user => setUser({ name: user.firstname + " " + user.lastname, role: user.role }))
    .catch(console.error);
}, []);


  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  const logoImageUrl = logoUrl?.startsWith("http") ? logoUrl : `${BASE_URL}${logoUrl}`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 py-3">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="inline-block">
                <img src={logoImageUrl} alt="Site Logo" width={160} height={40} className="h-10 w-auto" />
              </a>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl hidden sm:block">
              <div className={`relative transition-all duration-200 ${searchFocus ? "ring-2 ring-blue-500" : "ring-1 ring-gray-300"}`}>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocus(true)}
                  onBlur={() => setSearchFocus(false)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />

                {showDropdown && (results.products?.length > 0 || results.categories?.length > 0) && (
                  <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-lg mt-2 z-50 max-h-80 overflow-y-auto border border-gray-200">
                    {results.categories.length > 0 && (
                      <div className="px-4 py-3 border-b border-gray-200">
                        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Categories</p>
                        {results.categories.map(cat => (
                          <a
                            key={cat.id}
                            href={`/category/${cat.id}`}
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded transition-colors"
                          >
                            {cat.name}
                          </a>
                        ))}
                      </div>
                    )}

                    {results.products?.length > 0 && (
                      <div className="px-4 py-3">
                        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Products</p>
                        {results.products.map(prod => (
                          <a
                            key={prod.id}
                            href={`/product/${prod.id}`}
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded transition-colors"
                          >
                            <span className="font-medium">{prod.name}</span>
                            <span className="text-gray-500 ml-2">£{prod.price}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Notifications */}
              <Link href="/contact">
                <button  className="relative p-2 rounded-md hover:bg-gray-100 transition-colors text-gray-800">
                  <Headphones className="w-5 h-5" />
                  <span className="absolute top-1 right-1 inline-flex w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                </button>
              </Link>
              {/* Contact */}
            

              {/* Profile Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="p-2 rounded-md hover:bg-gray-100 transition-colors text-gray-800"
                >
                  <User className="w-5 h-5" />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    {user ? (
                      <>
                        {/* User Info */}
                        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                          <p className="text-xs font-semibold text-gray-500 uppercase">Welcome back</p>
                          <p className="text-sm font-medium text-gray-900 mt-1">{user.name}</p>
                        </div>

                        {/* Menu Items */}
                        <div className="py-2">
                          <a
                            href="/profile"
                            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                          >
                            <User className="w-4 h-4" />
                            Profile
                          </a>
                    
                          <a
                            href="/profile"
                            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                          >
                            <Settings className="w-4 h-4" />
                            Settings
                          </a>
                          {user.role === "admin" && (
                            <a
                              href="/dashboard"
                              className="flex items-center gap-3 px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 transition-colors border-t border-gray-200"
                            >
                              <LayoutDashboard className="w-4 h-4" />
                              Admin Dashboard
                            </a>
                          )}
                        </div>

                        {/* Logout */}
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-200"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <a
                          href="/login"
                          className="block px-4 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors text-center"
                        >
                          Login
                        </a>
                        <a
                          href="/register"
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-center border-t border-gray-200"
                        >
                          Create Account
                        </a>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
              <div className="relative">
                <button
                  onClick={() => setCartOpen(true)}
                  className="p-2 rounded-md hover:bg-gray-100 transition-colors text-gray-800"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {totalCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full">
                      {totalCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
      <MegaMenu />
      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}