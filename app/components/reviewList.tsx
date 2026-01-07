'use client';

import { useEffect, useState } from "react";
import { BASE_URL } from "@/app/config";
import { Star } from "lucide-react";

interface Review {
  id: number;
  rating: number;
  comment?: string;
  created_at: string;
  customerName: string;
}

interface ReviewsListProps {
  productId: number;
}
interface ReviewsListProps {
  reviews: Review[];
  loading: boolean;
}

export default function ReviewsList({ reviews, loading }: ReviewsListProps) {
  if (loading) return <p>Loading reviews...</p>;
  if (reviews.length === 0) return <p>No reviews yet. Be the first!</p>;

  return (
    <div className="mt-8 space-y-6">
      {reviews.map((r) => (
        <div key={r.id} className="p-4 border rounded-lg bg-gray-50">
          <div className="flex items-center gap-2 mb-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < r.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
              />
            ))}
            <span className="text-sm text-gray-600 ml-2">{r.customerName}</span>
          </div>
          {r.comment && <p className="text-gray-700 text-sm">{r.comment}</p>}
          <p className="text-xs text-gray-400 mt-1">{new Date(r.created_at).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}
