
export type ProductSize = {
  label: string;
  stock: number;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  stock: number;
  sizes: ProductSize[];
};

export const products: Product[] = [
  {
    id: "01",
    name: "The Modern Essential",
    category: "Women's Wear",
    price: 2850,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=90",
    description:
      "A contemporary wardrobe essential designed around simplicity, confidence, and personal expression. An illustrative product for the ZEMA demo.",
    stock: 0,
    sizes: [
      { label: "S", stock: 2 },
      { label: "M", stock: 3 },
      { label: "L", stock: 1 },
    ],
  },
  {
    id: "02",
    name: "Everyday Elegance",
    category: "Men's Wear",
    price: 3200,
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1200&q=90",
    description:
      "A refined everyday style that combines contemporary design with effortless versatility. An illustrative product for the ZEMA demo.",
    stock: 3,
    sizes: [],
  },
  {
    id: "03",
    name: "The Signature Bag",
    category: "Accessories",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&q=90",
    description:
      "A statement accessory designed to complement everyday looks and add a distinctive finishing touch. An illustrative product for the ZEMA demo.",
    stock: 2,
    sizes: [],
  },
  {
    id: "04",
    name: "Timeless Collection",
    category: "Women's Wear",
    price: 2400,
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=90",
    description:
      "A versatile fashion piece inspired by timeless silhouettes and contemporary Ethiopian creativity. An illustrative product for the ZEMA demo.",
    stock: 0,
    sizes: [
      { label: "XS", stock: 1 },
      { label: "S", stock: 2 },
      { label: "M", stock: 0 },
      { label: "L", stock: 1 },
    ],
  },
];

export function getProductStock(
  product: Product,
  selectedSize?: string
): number {
  if (product.sizes.length > 0) {
    if (!selectedSize) return 0;

    return (
      product.sizes.find((size) => size.label === selectedSize)?.stock ?? 0
    );
  }

  return product.stock;
}

export function getTotalProductStock(product: Product): number {
  if (product.sizes.length > 0) {
    return product.sizes.reduce((total, size) => total + size.stock, 0);
  }

  return product.stock;
}
