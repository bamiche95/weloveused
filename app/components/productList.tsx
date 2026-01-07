"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BASE_URL } from "../config";
import ProductCard from "./ProductCard";

interface Product {
  id: number;
  name: string;
  price: string;
  categories: string[];
  media: { id: number; url: string; type: string }[];
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch(`${BASE_URL}api/productList`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">
          Latest Products
        </h2>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((p: any, i: number, ) => {
         

            return (
              
               <ProductCard key={p.id} product={p} index={i} />
            );
          })}
        </div>
      </div>
    </section>
  );
}
