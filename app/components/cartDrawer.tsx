"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { BASE_URL } from "@/app/config";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const {
    cart,
    removeItemFromCart,
    increaseQtyInCart,
    decreaseQtyInCart,
  } = useCart();

  const itemsTotal = cart.reduce(
    (acc, item) => acc + Number(item.price || 0) * item.quantity,
    0
  );
  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const rawShipping = cart.reduce(
    (acc, item) => acc + Number(item.postage || 0) * item.quantity,
    0
  );
  const shippingTotal = itemCount > 1 ? rawShipping * 0.8 : rawShipping;
  const total = itemsTotal + shippingTotal;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/40 z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="absolute right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-gray-900" />
                <h2 className="font-bold text-lg text-gray-900">Shopping Cart</h2>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-lg transition"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full py-12">
                  <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
                  <p className="text-gray-500 text-center">Your cart is empty</p>
                  <p className="text-gray-400 text-xs text-center mt-1">Add items to get started</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <motion.div
                      key={item.productId}
                      layout
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <img
                        src={`${BASE_URL}${item.mediaUrl}` || "/placeholder.png"}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg bg-gray-200 flex-shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-gray-900 truncate">{item.name}</p>
                        <p className="text-blue-600 font-semibold text-sm mt-1">£{item.price}</p>
                        <p className="text-xs text-gray-500">
                          Postage: £{Number(item.postage || 0).toFixed(2)}
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1 mt-2 bg-white border border-gray-200 rounded-lg w-fit">
                          <button
                            onClick={() => decreaseQtyInCart(item.productId)}
                            className="px-2 py-1 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition text-sm font-medium"
                          >
                            −
                          </button>
                          <span className="px-2 py-1 text-sm font-medium text-gray-900 min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => increaseQtyInCart(item.productId)}
                            className="px-2 py-1 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition text-sm font-medium"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeItemFromCart(item.productId)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-gray-200 bg-white p-4 sm:p-6 space-y-3">
                <div className="space-y-2 pb-3 border-b border-gray-200">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span>£{shippingTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal ({itemCount} items)</span>
                    <span>£{total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gray-900">£{total.toFixed(2)}</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => (window.location.href = "/checkout")}
                  className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition font-medium text-sm"
                >
                  Proceed to Checkout
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={onClose}
                  className="w-full bg-gray-100 text-gray-900 py-2.5 rounded-lg hover:bg-gray-200 transition font-medium text-sm"
                >
                  Continue Shopping
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
