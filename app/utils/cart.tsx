// utils/cart.ts
export interface GuestCartItem {
  productId: number;
  name: string;
  price: string;
  quantity: number;
  size?: string;
  postage?: number;
  mediaUrl?: string;
}

export function getGuestCart(): GuestCartItem[] {
  if (typeof window === "undefined") return [];
  const cart = localStorage.getItem("guest_cart");
  return cart ? JSON.parse(cart) : [];
}

export function saveGuestCart(cart: GuestCartItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem("guest_cart", JSON.stringify(cart));
}

export function addToGuestCart(item: GuestCartItem) {
  const cart = getGuestCart();
  const existing = cart.find(i => i.productId === item.productId && i.size === item.size);

  if (existing) {
    existing.quantity += item.quantity;
  } else {
    cart.push(item);
  }

  saveGuestCart(cart);
}
