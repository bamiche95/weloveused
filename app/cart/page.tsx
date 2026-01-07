'use client';

import { useCart } from "@/app/context/CartContext";
import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import { BASE_URL } from "@/app/config";

export default function CartPage() {
  const { cart, removeItemFromCart, increaseQtyInCart, decreaseQtyInCart, totalCount } = useCart();
  const [mounted, setMounted] = useState(false);
  const [subTotal, setSubTotal] = useState(0);
  const [shippingTotal, setShippingTotal] = useState(0);

  // Mark component as mounted to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Calculate totals whenever cart changes
  useEffect(() => {
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    const rawShipping = cart.reduce(
      (acc, item) => acc + Number(item.postage || 0) * item.quantity,
      0
    );

    const shipping = itemCount > 1 ? rawShipping * 0.8 : rawShipping;
    const itemsTotal = cart.reduce((acc, item) => acc + Number(item.price) * item.quantity, 0);

    setShippingTotal(shipping);
    setSubTotal(itemsTotal + shipping);
  }, [cart]);

  if (!mounted) return null; // avoid SSR rendering dynamic cart

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600">Add some items and they’ll appear here.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart ({totalCount} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.productId} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-4">
                {item.mediaUrl && (
                  <img
                    src={item.mediaUrl.startsWith("http") ? item.mediaUrl : `${BASE_URL}${item.mediaUrl}`}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                )}
                <div>
                  <h2 className="font-semibold text-lg">{item.name}</h2>
                  <p className="text-gray-500">£{Number(item.price).toFixed(2)}</p>
                  <p className="text-xs text-gray-500">Postage: £{Number(item.postage || 0).toFixed(2)}</p>
                </div>
              </div>

              {/* Quantity controls */}
              <div className="flex items-center gap-2">
                <button onClick={() => decreaseQtyInCart(item.productId)} className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200 transition">−</button>
                <span className="px-3 py-1">{item.quantity}</span>
                <button onClick={() => increaseQtyInCart(item.productId)} className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200 transition">+</button>
              </div>

              {/* Remove button */}
              <button onClick={() => removeItemFromCart(item.productId)} className="p-2 text-red-500 hover:text-red-700 transition">
                <Trash2 />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
          <h2 className="text-xl font-semibold">Order Summary</h2>
          <div className="flex justify-between">
            <span>Items ({totalCount})</span>
            <span>£{(subTotal - shippingTotal).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>£{shippingTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total</span>
            <span>£{subTotal.toFixed(2)}</span>
          </div>
          <button onClick={() => window.location.href = '/checkout'} className="w-full text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition" style={{ backgroundColor: '#e44d1fff' }}>
            Proceed to Checkout
          </button>
          <button onClick={() => (window.location.href = "/products")} className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
