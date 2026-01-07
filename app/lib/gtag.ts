// app/lib/gtag.ts
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

// Helper to safely call gtag only if consent given
function safeGtag(eventName: string, data: any) {
  if (!GA_ID) return;
  if (typeof window === "undefined") return;

  const consent = localStorage.getItem("cookie_consent");
  if (consent !== "accepted") return; // ❌ Respect GDPR: do not fire GA if not accepted

  // If GA hasn't loaded yet, queue events
  if (!window.gtagLoaded || typeof window.gtag !== "function") {
    window.__gtagQueue = window.__gtagQueue || [];
    window.__gtagQueue.push({ eventName, data });
    return;
  }

  // TS-safe call
  if (window.gtag) {
    window.gtag(eventName, data);
  }
}

// Flush queued events once GA is loaded
if (typeof window !== "undefined") {
  const interval = setInterval(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (window.gtagLoaded && window.__gtagQueue?.length && consent === "accepted") {
      window.__gtagQueue.forEach(({ eventName, data }) => {
        if (window.gtag) window.gtag(eventName, data);
      });
      window.__gtagQueue = [];
      clearInterval(interval);
    }
  }, 200);
}

// Standard GA pageview
export const pageview = (url: string) =>
  safeGtag("page_view", { page_path: url });

// Ecommerce events
export const viewItem = (product: any) =>
  safeGtag("view_item", {
    currency: "GBP",
    value: Number(product.price),
    items: [
      {
        item_id: product.id,
        item_name: product.name,
        price: Number(product.price),
      },
    ],
  });

export const addToCartEvent = (item: any) =>
  safeGtag("add_to_cart", {
    currency: "GBP",
    value: Number(item.price),
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        price: Number(item.price),
        quantity: item.quantity,
      },
    ],
  });

export const purchaseEvent = (order: any) =>
  safeGtag("purchase", {
    transaction_id: order.id,
    currency: "GBP",
    value: Number(order.total),
    items: order.items.map((i: any) => ({
      item_id: i.id,
      item_name: i.name,
      price: Number(i.price),
      quantity: i.quantity,
    })),
  });
