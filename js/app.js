// AI-assisted (Antigravity), checked by me
const CATEGORIES = ["All", "Millets", "Oils", "Spices", "Snacks"];
let allProducts = [];
let activeCategory = "All";
let searchQuery = "";

// AI-assisted (Antigravity), checked by me
const productGrid = document.getElementById("product-grid");
const filterButtonsContainer = document.getElementById("filter-buttons");
const searchInput = document.getElementById("search-input");
const resultCountEl = document.getElementById("result-count");
const statusEl = document.getElementById("status");

// AI-assisted (Antigravity), checked by me
async function loadProducts() {
  statusEl.textContent = "Loading products…";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    allProducts = await response.json();
    statusEl.textContent = "";
  } catch (error) {
    console.error("Failed to load products:", error);
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
  }
}

document.addEventListener("DOMContentLoaded", loadProducts);
