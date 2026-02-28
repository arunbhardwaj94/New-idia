import type { Product } from "./types";

export const categories = ["Fruits", "Vegetables", "Dairy", "Staples", "Snacks"];

export const products: Product[] = [
  { id: "1", name: "Rice 5kg", description: "Premium daily use rice", price: 320, category: "Staples", stock: 20 },
  { id: "2", name: "Milk 1L", description: "Fresh full cream milk", price: 62, category: "Dairy", stock: 60 },
  { id: "3", name: "Potato 1kg", description: "Fresh local potatoes", price: 30, category: "Vegetables", stock: 90 },
  { id: "4", name: "Banana 1 dozen", description: "Naturally ripened bananas", price: 48, category: "Fruits", stock: 35 }
];
