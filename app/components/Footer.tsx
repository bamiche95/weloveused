"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin,} from 'lucide-react';
import { BASE_URL } from '../config';
import { FaFacebookF, FaLinkedin, FaXTwitter   } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
interface NavItem {
  id: number;
  name: string;
  children: NavItem[];
}

const Footer = () => {
  const [categories, setCategories] = useState<NavItem[]>([]);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    fetch(`${BASE_URL}api/navigation`)
      .then((res) => res.json())
      .then((data) => setCategories(data.items || []))
      .catch((err) => console.error("Navigation load error", err));
  }, []);

  return (
    <footer className="bg-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-4">About Us</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Discover unique vintage treasures, carefully curated and authenticated. Shop pre-loved items with stories to tell.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition">
                <FaFacebookF  className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition">
                <FaXTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition">
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-4">Categories</h3>
            <ul className="space-y-2">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="text-sm text-gray-600 hover:text-gray-900 transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-sm text-gray-600 hover:text-gray-900 transition">Contact Us</Link></li>
            
            
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-4">Get In Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">support@weloveused.co.uk</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">+44 (0) 793270306 | 0121 792 1966</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600">Birmingham, UK</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 pt-8">
          {/* Legal Links */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
            <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
              <Link href="/privacy-policy" className="text-xs text-gray-600 hover:text-gray-900 transition">
                Privacy Policy
              </Link>
              <span className="text-gray-300">•</span>
              <Link href="/tos" className="text-xs text-gray-600 hover:text-gray-900 transition">
                Terms of Service
              </Link>
              <span className="text-gray-300">•</span>
             
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-xs text-gray-500">
              &copy; {currentYear} WeLoveUsed. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;