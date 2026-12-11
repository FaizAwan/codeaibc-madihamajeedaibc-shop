// Data helpers for the shop. Loaded before js/main.js.

const CATEGORIES = [
  { slug: "electronics", name: "Electronics", image: "images/electronics.jpg" },
  { slug: "fashion", name: "Fashion", image: "images/fashion.jpg" },
  { slug: "home", name: "Home & Living", image: "images/home.jpg" },
  { slug: "sports", name: "Sports", image: "images/sports.jpg" }
];

const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", category: "electronics", price: 4500, rating: 4, tag: "New", image: "images/headphones.jpg" },
  { id: 2, name: "Smart Watch", category: "electronics", price: 7200, rating: 5, tag: "Sale", image: "images/watch.jpg" },
  { id: 3, name: "Cotton Kurta", category: "fashion", price: 2200, rating: 4, tag: "", image: "images/kurta.jpg" },
  { id: 4, name: "Table Lamp", category: "home", price: 1800, rating: 3, tag: "", image: "images/lamp.jpg" },
  { id: 5, name: "Yoga Mat", category: "sports", price: 1500, rating: 4, tag: "New", image: "images/yogamat.jpg" }
];

// Returns the image path, or a placeholder when none is given.
function img(path) {
  return path || "images/placeholder.jpg";
}

// Formats a number as Pakistani Rupees, e.g. "PKR 4,500".
function formatPKR(amount) {
  return "PKR " + Number(amount).toLocaleString("en-PK");
}

// Finds a product by its id.
function getProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id)) || null;
}

// Finds a category by its slug.
function getCategory(slug) {
  return CATEGORIES.find(c => c.slug === slug) || null;
}