/* =========================================================
   LUXORA CATALOG / PRODUCTS FILTERING & INTERACTIVITY
========================================================= */
const catalogProducts = [
  {
    id: 1,
    category: "Furniture",
    title: "Nest Bouclé Couch",
    price: 1280.00,
    oldPrice: 1450.00,
    badge: "Sale",
    badgeType: "sale",
    isNew: true,
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=85",
    desc: "Handcrafted solid European oak frame paired with textured charcoal bouclé upholstery."
  },
  {
    id: 2,
    category: "Furniture",
    title: "Crimson Velvet Lounge Chair",
    price: 540.00,
    oldPrice: 620.00,
    badge: "Sale",
    badgeType: "sale",
    isNew: true,
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=700&q=85",
    desc: "Deep cocooning backrest upholstered in terracotta-red woven velvet with slim matte black legs."
  },
  {
    id: 3,
    category: "Lighting",
    title: "Ceramic Atelier Table Lamp",
    price: 185.00,
    oldPrice: 220.00,
    badge: "Sale",
    badgeType: "sale",
    isNew: false,
    img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",
    desc: "Hand-thrown textured stoneware base topped with a crisp Belgian linen drum shade."
  },
  {
    id: 4,
    category: "Decor",
    title: "Sculpted Matte Ring Vase",
    price: 95.00,
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    isNew: true,
    img: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=700&q=85",
    desc: "Organic hollow-circle stoneware vessel finished in chalky raw mineral glaze."
  },
  {
    id: 5,
    category: "Furniture",
    title: "Obsidian Shell Swivel Chair",
    price: 490.00,
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    isNew: true,
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=700&q=85",
    desc: "Minimalist curved shell seat crafted with molded charcoal upholstery and brushed steel base."
  },
  {
    id: 6,
    category: "Decor",
    title: "Minimalist Slate Wall Clock",
    price: 120.00,
    oldPrice: null,
    badge: null,
    badgeType: "",
    isNew: false,
    img: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=700&q=85",
    desc: "Silent sweep quartz movement housed in a frameless matte obsidian dial with brass hands."
  },
  {
    id: 7,
    category: "Furniture",
    title: "Nordic Oak Plinth Table",
    price: 340.00,
    oldPrice: null,
    badge: "Best Seller",
    badgeType: "new",
    isNew: false,
    img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=700&q=85",
    desc: "Sculpted solid white oak side table finished in natural matte oil."
  },
  {
    id: 8,
    category: "Furniture",
    title: "Pebble Bouclé Ottoman",
    price: 260.00,
    oldPrice: 310.00,
    badge: "Sale",
    badgeType: "sale",
    isNew: false,
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=85",
    desc: "Compact mist-grey bouclé footstool resting on tapered solid oak legs."
  }
];

let activeCategory = "All";
let searchQuery = "";
let sortOrder = "featured";
let savedWishlist = new Set();

function showCatalogToast(msg) {
  const toast = document.getElementById("catalogToast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__catToastTimer);
  window.__catToastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function getFilteredProducts() {
  let list = [...catalogProducts];

  // Category or Sale filter
  if (activeCategory === "Sale") {
    list = list.filter((p) => p.oldPrice !== null);
  } else if (activeCategory !== "All") {
    list = list.filter((p) => p.category === activeCategory);
  }

  // Search filter
  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase();
    list = list.filter(
      (p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }

  // Sorting
  if (sortOrder === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (sortOrder === "newest") {
    list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  }

  return list;
}

function renderCatalogGrid() {
  const grid = document.getElementById("catalogProductGrid");
  const emptyState = document.getElementById("catalogEmptyState");
  const countText = document.getElementById("resultCountText");
  const crumbText = document.getElementById("activeCategoryCrumb");

  const items = getFilteredProducts();

  crumbText.textContent = activeCategory === "All" ? "All Products" : activeCategory;
  countText.textContent = `Showing ${items.length} of ${catalogProducts.length} pieces`;

  if (items.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = items
    .map(
      (item) => `
      <article class="product-card">
        <div class="product-thumb">
          ${item.badge ? `<span class="badge-tag ${item.badgeType}">${item.badge}</span>` : ""}
          <a href="product.html">
            <img src="${item.img}" alt="${item.title}" loading="lazy" />
          </a>
          <div class="card-hover-actions">
            <button type="button" class="card-action-btn" onclick="showCatalogToast('${item.title} added to cart')">+ Add to Cart</button>
            <button type="button" class="card-action-btn" onclick="openCatalogModal(${item.id})">Quick View</button>
            <button type="button" class="card-wish-btn ${savedWishlist.has(item.id) ? "active" : ""}" onclick="toggleCatalogWish(${item.id}, this)" aria-label="Wishlist">&#9829;</button>
          </div>
        </div>
        <div class="product-meta">
          <span class="product-category">${item.category}</span>
          <h3 class="product-title"><a href="product.html">${item.title}</a></h3>
          <div class="product-price-row">
            <span class="product-price">$${item.price.toFixed(2)}</span>
            ${item.oldPrice ? `<span class="product-old-price">$${item.oldPrice.toFixed(2)}</span>` : ""}
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Category pills listener
document.querySelectorAll(".cat-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".cat-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    activeCategory = pill.dataset.category;
    renderCatalogGrid();
  });
});

// Search & Sort listeners
document.getElementById("catalogSearchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalogGrid();
});

document.getElementById("catalogSortSelect").addEventListener("change", (e) => {
  sortOrder = e.target.value;
  renderCatalogGrid();
});

// Reset Filters
document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  activeCategory = "All";
  searchQuery = "";
  sortOrder = "featured";
  document.getElementById("catalogSearchInput").value = "";
  document.getElementById("catalogSortSelect").value = "featured";
  document.querySelectorAll(".cat-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.category === "All");
  });
  renderCatalogGrid();
});

// Wishlist toggle
function toggleCatalogWish(id, btn) {
  if (savedWishlist.has(id)) {
    savedWishlist.delete(id);
    showCatalogToast("Removed from wishlist");
  } else {
    savedWishlist.add(id);
    showCatalogToast("Saved to wishlist");
  }
  btn.classList.toggle("active", savedWishlist.has(id));
}

// Quick View Modal
const catalogModal = document.getElementById("catalogQuickModal");
let activeQuickItem = null;

function openCatalogModal(id) {
  const item = catalogProducts.find((p) => p.id === id);
  if (!item) return;
  activeQuickItem = item;
  document.getElementById("cModalImg").src = item.img;
  document.getElementById("cModalCat").textContent = item.category;
  document.getElementById("cModalTitle").textContent = item.title;
  document.getElementById("cModalPrice").textContent = `$${item.price.toFixed(2)}`;
  document.getElementById("cModalDesc").textContent = item.desc;
  catalogModal.classList.add("open");
}

document.getElementById("catalogModalClose").addEventListener("click", () => {
  catalogModal.classList.remove("open");
});

catalogModal.addEventListener("click", (e) => {
  if (e.target === catalogModal) catalogModal.classList.remove("open");
});

document.getElementById("cModalAddBtn").addEventListener("click", () => {
  if (activeQuickItem) {
    showCatalogToast(`"${activeQuickItem.title}" added to cart`);
    catalogModal.classList.remove("open");
  }
});

// Pagination buttons feedback
document.querySelectorAll(".page-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.id === "nextPageBtn") return;
    document.querySelectorAll(".page-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// Initial render
renderCatalogGrid();