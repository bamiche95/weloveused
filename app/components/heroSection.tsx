"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-gradient-to-b from-amber-50 to-white overflow-hidden">

      {/* Background Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.05),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE — TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Discover Unique&nbsp;
            <span className="bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
              Vintage Treasures
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-400 md:w-4/5">
            Shop pre-loved clothing, antiques, collectibles and rare items —
            each with a story to tell. Curated, authenticated, and sustainably sourced.
          </p>

          <div className="mt-8 flex gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="/shop"
              className="px-6 py-3  text-white rounded-xl shadow hover:bg-amber-700 transition"
              style={{backgroundColor: '#e76942ff'}}
            >
              Browse Items
            </motion.a>

        
          </div>
        </motion.div>

        {/* RIGHT SIDE — IMAGES + ANIMATION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative w-full h-full flex justify-center"
        >
          {/* Main hero image */}
          <motion.img
            src="/images/jug.jpg"
            alt="Vintage Collection"
            className="w-80 md:w-[380px] rounded-xl shadow-xl object-cover"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          />

          {/* Floating small image top-left */}
          <motion.img
            src="/images/clocks.jpg"
            alt="Vintage Item"
            className="absolute -top-6 -left-10 w-32 md:w-40 rounded-xl shadow-lg object-cover"
            initial={{ opacity: 0, x: -50, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          />

          {/* Floating small image bottom-right */}
          <motion.img
            src="/images/clock.jpg"
            alt="Vintage Item"
            className="absolute bottom-0 -right-10 w-32 md:w-40 rounded-xl shadow-lg object-cover"
            initial={{ opacity: 0, x: 50, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          />
        </motion.div>
      </div>

    </section>
  );
}
