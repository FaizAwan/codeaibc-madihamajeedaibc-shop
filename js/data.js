// Sample catalogue data and shared helpers.

// Path to a product or category image. Falls back to the placeholder if missing.
function img(path) {
  return path || "images/placeholder.jpg";
}

// Format a number as Pakistani Rupees.
function formatPKR(amount) {
  return "PKR " + Number(amount).toLocaleString("en-PK");
}

// Find a product by its id.
function getProduct(id) {
  return PRODUCTS.find(function (p) {
    return p.id === id;
  });
}

// Find a category by its id.
function getCategory(id) {
  return CATEGORIES.find(function (c) {
    return c.id === id;
  });
}

const CATEGORIES = [
  { id: "shoes", name: "Shoes", image: "images/shoes.jpg" },
  { id: "bags", name: "Bags", image: "images/bags.jpg" },
  { id: "watches", name: "Watches", image: "images/watches.jpg" }
];

const PRODUCTS = [
  { id: "p1", name: "Running Shoes", category: "shoes", price: 4500, rating: 4, tag: "New", image: "images/p1.jpg" },
  { id: "p2", name: "Leather Bag", category: "bags", price: 6200, rating: 5, tag: "Sale", image: "images/p2.jpg" },
  { id: "p3", name: "Classic Watch", category: "watches", price: 8900, rating: 4, tag: "Popular", image: "images/p3.jpg" }
];