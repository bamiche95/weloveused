'use client';

import { useState, useEffect } from "react";
import { BASE_URL } from "@/app/config";

interface ReviewFormProps {
  productId: number;
  onSuccess?: () => void;
}

export default function ReviewForm({ productId, onSuccess }: ReviewFormProps) {
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleSubmit = async () => {
    if (!rating) {
      alert("Please select a rating");
      return;
    }

    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to submit a review");
        return;
      }

      const res = await fetch(`${BASE_URL}api/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, rating, comment }),
      });

      if (!res.ok) throw new Error("Failed to submit review");

      alert("Review submitted successfully");
      setRating(5);
      setComment("");
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      alert("Error submitting review");
    } finally {
      setSubmitting(false);
    }
  };

  // Show login message if user is not logged in
  if (!isLoggedIn) {
    return (
      <div className="mt-8 p-4 border rounded-lg bg-gray-50 text-center text-gray-700">
        Please <a href="/login" className="text-blue-600 underline">log in</a> to leave a review.
      </div>
    );
  }

  return (
    <div className="mt-8 p-4 border rounded-lg bg-gray-50">
      <h4 className="font-semibold mb-2">Leave a Review</h4>
      <div className="flex items-center gap-2 mb-2">
        <label>Rating:</label>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setRating(n)}
            className={`px-2 py-1 rounded ${n <= rating ? "bg-yellow-400 text-white" : "bg-gray-200"}`}
          >
            {n}⭐
          </button>
        ))}
      </div>
      <textarea
        className="w-full p-2 border rounded mb-2"
        placeholder="Write your review..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {submitting ? "Submitting..." : "Submit Review"}
      </button>
    </div>
  );
}
