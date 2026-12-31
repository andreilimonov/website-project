export type CartItem = {
  slug: string;
  size: string;
  grind: string;
  quantity: number;
};

export const CART_STORAGE_KEY = "ferragosto-cart";
export const CART_CHANGE_EVENT = "ferragosto-cart-change";

export function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((item): item is CartItem =>
      typeof item?.slug === "string" && typeof item?.size === "string" &&
      typeof item?.grind === "string" && Number.isInteger(item?.quantity) && item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent<CartItem[]>(CART_CHANGE_EVENT, { detail: items }));
}
