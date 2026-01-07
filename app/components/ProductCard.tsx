// ========== PRODUCT CARD ==========
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BASE_URL } from "../config";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    mediaUrl?: string;
    categories?: string[];
    media?: { id: number; url: string; type: string }[];
    url: string;
  };
  index?: number;
  link?: boolean;
  href?: string;
}

export default function ProductCard({ product, index = 0, link = true, href }: ProductCardProps) {
  const image =
    product.mediaUrl ||
    (product.media && product.media.length > 0 ? product.media[0].url : "") ||
    "";

  const cardContent = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group cursor-pointer"
    >
      {/* Product Image */}
      <div className="relative w-full h-40 overflow-hidden bg-gray-100">
        <img
          src={image.startsWith("http") ? image : `${BASE_URL}${image}`}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="font-semibold text-sm text-gray-900 line-clamp-2">{product.name}</h3>

        {product.categories && product.categories.length > 0 && (
          <p className="text-xs text-gray-500 mt-1 line-clamp-1" style={{color: '#ff8d6b'}}>
            {product.categories.join(", ")}
          </p>
        )}

        <p className="font-bold text-base text-gray-900 mt-2">£{product.price}</p>
      </div>
    </motion.div>
  );

  if (link) {
    return (
      <Link href={href || `/product/${product.id}`} passHref>
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}