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
    renderFilterButtons();
    applyFilters();
  } catch (error) {
    console.error("Failed to load products:", error);
    statusEl.textContent = "Sorry, products could not be loaded. Please refresh.";
  }
}

// AI-assisted (Antigravity), checked by me
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const img = document.createElement("img");
  img.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;
  img.alt = product.name;
  img.width = 300;
  img.height = 200;

  const title = document.createElement("h3");
  title.textContent = product.name;

  const category = document.createElement("p");
  category.className = "category";
  category.textContent = product.category;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = product.price.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR"
  });

  card.append(img, title, category, price);

  if (!product.inStock) {
    const stockBadge = document.createElement("p");
    stockBadge.className = "stock-status";
    stockBadge.textContent = "Out of stock";
    card.appendChild(stockBadge);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "add-btn";
  button.textContent = "Add to cart";
  if (!product.inStock) {
    button.disabled = true;
  } else {
    button.addEventListener("click", () => addToCart(product));
  }

  card.appendChild(button);
  return card;
}

// AI-assisted (Antigravity), checked by me
function renderProducts(products) {
  productGrid.replaceChildren();
  resultCountEl.textContent = `Showing ${products.length} of ${allProducts.length} products`;

  if (products.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-message";
    emptyMsg.textContent = "No products match your search.";
    productGrid.appendChild(emptyMsg);
    return;
  }

  const fragment = document.createDocumentFragment();
  products.forEach((product) => {
    fragment.appendChild(createProductCard(product));
  });
  productGrid.appendChild(fragment);
}

// AI-assisted (Antigravity), checked by me
function renderFilterButtons() {
  filterButtonsContainer.replaceChildren();
  CATEGORIES.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.textContent = category;
    button.dataset.category = category;
    const isSelected = category === activeCategory;
    button.setAttribute("aria-pressed", String(isSelected));
    if (isSelected) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      activeCategory = category;
      updateFilterButtonStates();
      applyFilters();
    });

    filterButtonsContainer.appendChild(button);
  });
}

// AI-assisted (Antigravity), checked by me
function updateFilterButtonStates() {
  const buttons = filterButtonsContainer.querySelectorAll("button");
  buttons.forEach((btn) => {
    const isSelected = btn.dataset.category === activeCategory;
    btn.setAttribute("aria-pressed", String(isSelected));
    btn.classList.toggle("active", isSelected);
  });
}

// AI-assisted (Antigravity), checked by me
function applyFilters() {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = allProducts.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    const matchesSearch =
      normalizedQuery === "" ||
      product.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });
  renderProducts(filtered);
}

// AI-assisted (Antigravity), checked by me
searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  applyFilters();
});

document.addEventListener("DOMContentLoaded", loadProducts);
