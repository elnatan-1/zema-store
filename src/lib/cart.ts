
import { products, getProductStock } from "./products";

export type CartItem = {
  productId: string;
  quantity: number;
  size?: string;
};

const CART_STORAGE_KEY = "zema-shopping-cart";

export function getCartItems(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);

    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("zema-cart-updated"));
}

export function addToCart(
  productId: string,
  quantity: number,
  selectedSize?: string
): CartItem[] {
  const product = products.find((item) => item.id === productId);

  if (!product) throw new Error("Product not found.");

  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error("Please select a valid quantity.");
  }

  if (product.sizes.length > 0 && !selectedSize) {
    throw new Error("Please select a size.");
  }

  const availableStock = getProductStock(product, selectedSize);

  if (availableStock < 1) {
    throw new Error("This product is currently unavailable.");
  }

  const items = getCartItems();

  const existingIndex = items.findIndex(
    (item) =>
      item.productId === productId &&
      item.size === selectedSize
  );

  const existingQuantity =
    existingIndex >= 0 ? items[existingIndex].quantity : 0;

  if (existingQuantity + quantity > availableStock) {
    throw new Error(`Only ${availableStock} available for this selection.`);
  }

  if (existingIndex >= 0) {
    items[existingIndex].quantity += quantity;
  } else {
    items.push({
      productId,
      quantity,
      ...(selectedSize ? { size: selectedSize } : {}),
    });
  }

  saveCart(items);
  return items;
}

export function updateCartQuantity(
  productId: string,
  selectedSize: string | undefined,
  quantity: number
): CartItem[] {
  const items = getCartItems();

  const index = items.findIndex(
    (item) =>
      item.productId === productId &&
      item.size === selectedSize
  );

  if (index === -1) return items;

  if (quantity <= 0) {
    items.splice(index, 1);
    saveCart(items);
    return items;
  }

  const product = products.find((item) => item.id === productId);

  if (!product) throw new Error("Product not found.");

  const availableStock = getProductStock(product, selectedSize);

  if (quantity > availableStock) {
    throw new Error(`Only ${availableStock} available for this selection.`);
  }

  items[index].quantity = quantity;

  saveCart(items);
  return items;
}

export function removeFromCart(
  productId: string,
  selectedSize?: string
): CartItem[] {
  const items = getCartItems().filter(
    (item) =>
      !(
        item.productId === productId &&
        item.size === selectedSize
      )
  );

  saveCart(items);
  return items;
}

export function clearCart(): void {
  saveCart([]);
}
