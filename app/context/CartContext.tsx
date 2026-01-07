'use client';
import { createContext, useContext, useState, useEffect } from "react";
import { BASE_URL } from "@/app/config";

export interface CartItem {
  productId: number;
  name: string;
  price: string;
  quantity: number;
  mediaUrl?: string;
  size?: string;
  postage?: number;
}

interface CartContextType {
  cart: CartItem[];
  totalCount: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  removeItemFromCart: (id: number) => void;
  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;
  clearCart: () => void;
  loadCartFromDB: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load guest cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem("guest_cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  // Sync guest cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("guest_cart", JSON.stringify(cart));
  }, [cart]);

const addItem = (item: CartItem) => {
  setCart((prev) => {
    const existing = prev.find((i) => i.productId === item.productId);
    if (existing) {
      return prev.map((i) =>
        i.productId === item.productId
          ? { 
              ...i, 
              quantity: i.quantity + item.quantity,
              postage: item.postage ?? i.postage
            }
          : i
      );
    }
    return [...prev, item];
  });
};


  const loadCartFromDB = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch(`${BASE_URL}api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch cart from DB");

      const data: { cart: Array<{
        product_id: number;
        name: string;
        price: string;
        quantity: number;
        mediaUrl?: string;
        postage?: number;
      }> } = await res.json();

      setCart(data.cart.map((item) => ({
        productId: item.product_id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        mediaUrl: item.mediaUrl,
          postage: item.postage ?? 0, // <-- include postage

      })));
     
    } catch (err) {
      console.error(err);
    }
  };

  const removeItem = (id: number) => setCart((prev) => prev.filter((i) => i.productId !== id));
  const increaseQty = (id: number) =>
    setCart((prev) =>
      prev.map((i) => (i.productId === id ? { ...i, quantity: i.quantity + 1 } : i))
    );
  const decreaseQty = (id: number) =>
    setCart((prev) =>
      prev.map((i) =>
        i.productId === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i
      )
    );
  const clearCart = () => setCart([]);

  const totalCount = cart.reduce((acc, i) => acc + i.quantity, 0);

  // Remove item and sync with backend if user is logged in
  const removeItemFromCart = async (productId: number) => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const res = await fetch(`${BASE_URL}api/cart/remove`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ productId }),
        });

        if (!res.ok) throw new Error("Failed to remove item from cart");
      } catch (err) {
        console.error(err);
        alert("Error removing item from cart");
        return;
      }
    }

    // Update local state / localStorage
    removeItem(productId);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        totalCount,
        addItem,
        removeItem,
        removeItemFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        loadCartFromDB
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");

  // Remove item and sync with DB if logged in
  const removeItemFromCart = async (productId: number) => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const res = await fetch(`${BASE_URL}api/cart/remove`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ productId }),
        });
        if (!res.ok) throw new Error("Failed to remove item from cart");
      } catch (err) {
        console.error(err);
        alert("Error removing item from cart");
        return;
      }
    }

    context.removeItem(productId);
  };

  // Update quantity in DB if logged in
  const updateQtyInDB = async (productId: number, quantity: number) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch(`${BASE_URL}api/cart/update`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, quantity }),
      });
      if (!res.ok) throw new Error("Failed to update quantity in cart");
    } catch (err) {
      console.error(err);
      alert("Error updating cart quantity");
    }
  };

  // Increase quantity locally and sync with DB
const increaseQtyInCart = async (productId: number) => {
  const item = context.cart.find(i => i.productId === productId);
  if (!item) return;

  const newQty = item.quantity + 1;
  context.increaseQty(productId); // update local state
  await updateQtyInDB(productId, newQty); // sync with backend
};

const decreaseQtyInCart = async (productId: number) => {
  const item = context.cart.find(i => i.productId === productId);
  if (!item) return;

  const newQty = Math.max(1, item.quantity - 1);
  context.decreaseQty(productId); // update local state
  await updateQtyInDB(productId, newQty); // sync with backend
};

  return {
    ...context,
    removeItemFromCart,
    increaseQtyInCart,
    decreaseQtyInCart,
  };
};

