/* ============================================================
   js/data.js
   Shared data and helpers. Everything is attached to the
   global SB namespace so no bare top-level names leak out.
   Load this file BEFORE js/main.js.
   ============================================================ */

const SB = (window.SB = window.SB || {});

/* Category data. Real Unsplash photos (free to use). */
SB.CATEGORIES = [
  {
    slug: "personalized-gift-boxes",
    name: "Personalized Gift Boxes",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&q=80",
    color: "#f8e1ec",
  },
  {
    slug: "beauty-skincare",
    name: "Beauty & Skincare",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80",
    color: "#e8f4ea",
  },
  {
    slug: "toys-games",
    name: "Toys & Games",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80",
    color: "#e6eefb",
  },
];

/* Product data. */
SB.PRODUCTS = [
  {
    id: "p1",
    name: "Rose Gold Gift Box",
    category: "personalized-gift-boxes",
    price: 3500,
    rating: 4.8,
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&q=80",
  },
  {
    id: "p2",
    name: "Hydrating Face Serum",
    category: "beauty-skincare",
    price: 2200,
    rating: 4.6,
    tag: "New",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80",
  },
  {
    id: "p3",
    name: "Wooden Puzzle Set",
    category: "toys-games",
    price: 1800,
    rating: 4.7,
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80",
  },
];

/* Build an image URL (kept for compatibility with existing callers). */
SB.img = function img(url, fallback) {
  return url || fallback || "";
};

/* Format a number as Pakistani Rupees, e.g. 3500 -> "Rs 3,500". */
SB.formatPKR = function formatPKR(amount) {
  return "Rs " + Number(amount || 0).toLocaleString("en-PK");
};

/* Find a product by id. Returns undefined if not found. */
SB.getProduct = function getProduct(id) {
  return SB.PRODUCTS.find((p) => p.id === id);
};

/* Find a category by slug. Returns undefined if not found. */
SB.getCategory = function getCategory(slug) {
  return SB.CATEGORIES.find((c) => c.slug === slug);
};