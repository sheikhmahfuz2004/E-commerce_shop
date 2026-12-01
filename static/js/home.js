/* =========================================================
   DATA CATALOG
========================================================= */
const heroSlides = [
  {
    id: 101,
    category: "Sofa Collection",
    leftTitle: "Sofa",
    rightTitle: "Nest Couch",
    desc: "Handcrafted oak frame paired with textured charcoal bouclé upholstery for timeless living spaces.",
    price: 1280.00,
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 102,
    category: "Lounge Seating",
    leftTitle: "Chair",
    rightTitle: "Aalto Lounge",
    desc: "Curved ergonomic shell wrapped in warm terracotta wool with powder-coated steel legs.",
    price: 640.00,
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 103,
    category: "Accent Tables",
    leftTitle: "Table",
    rightTitle: "Oslo Plinth",
    desc: "Sculpted solid European ash wood pedestal table finished in natural matte oil.",
    price: 420.00,
    img: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=85"
  }
];

const products = [
  // New Arrivals (4 items)
  {
    id: 1,
    section: "new",
    category: "Furniture",
    title: "Crimson Velvet Lounge Chair",
    price: 540.00,
    oldPrice: 620.00,
    badge: "Sale",
    badgeType: "sale",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=700&q=85",
    desc: "Deep cocooning backrest upholstered in soft terracotta-red woven velvet with slim matte black legs."
  },
  {
    id: 2,
    section: "new",
    category: "Furniture",
    title: "Obsidian Shell Swivel Chair",
    price: 490.00,
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=700&q=85",
    desc: "Minimalist curved shell seat crafted with molded matte charcoal upholstery and brushed steel swivel base."
  },
  {
    id: 3,
    section: "new",
    category: "Furniture",
    title: "Kyoto Timber Accent Chair",
    price: 380.00,
    oldPrice: null,
    badge: "New",
    badgeType: "new",
    img: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=85",
    desc: "Architectural solid walnut joinery inspired by Japanese minimalism and clean geometric balance."
  },
  {
    id: 4,
    section: "new",
    category: "Furniture",
    title: "Pebble Bouclé Ottoman",
    price: 260.00,
    oldPrice: 310.00,
    badge: "Sale",
    badgeType: "sale",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=85",
    desc: "Compact mist-grey bouclé footstool resting on tapered solid oak legs."
  },

  // Featured Products (4 items)
  {
    id: 5,
    section: "featured",
    category: "Furniture",
    title: "Sienna Studio Armchair",
    price: 540.00,
    oldPrice: null,
    badge: "Hot",
    badgeType: "new",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=700&q=85",
    desc: "Signature curved lounge chair with dual-tone cushions and architectural powder-coated frame."
  },
  {
    id: 6,
    section: "featured",
    category: "Lighting",
    title: "Ceramic Atelier Table Lamp",
    price: 185.00,
    oldPrice: 220.00,
    badge: "Sale",
    badgeType: "sale",
    img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",
    desc: "Hand-thrown textured stoneware base topped with a crisp Belgian linen drum shade."
  },
  {
    id: 7,
    section: "featured",
    category: "Furniture",
    title: "Cognac Leather Drum Pouf",
    price: 295.00,
    oldPrice: null,
    badge: null,
    badgeType: "",
    img: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=700&q=85",
    desc: "Full-grain saddle-tan vegetable-tanned leather pouf filled with high-resilience organic wool."
  },
  {
    id: 8,
    section: "featured",
    category: "Furniture",
    title: "Noir Tulip Lounge Seat",
    price: 510.00,
    oldPrice: null,
    badge: "Limited",
    badgeType: "new",
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=700&q=85",
    desc: "Sculptural mid-century silhouette reimagined in matte obsidian wool blend."
  }
];

/* =========================================================
   STATE
========================================================= */
let currentHeroIndex = 0;
let wishlist = new Set();
let cart = [
  { id: 101, title: "Nest Couch", price: 1280.00, qty: 1, img: heroSlides[0].img },
  { id: 6, title: "Ceramic Atelier Table Lamp", price: 185.00, qty: 1, img: products[5].img }
];

/* =========================================================
   HERO SLIDER LOGIC
========================================================= */
function updateHero(index) {
  currentHeroIndex = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[currentHeroIndex];

  const imgEl = document.getElementById("heroImg");
  imgEl.style.opacity = "0.35";

  setTimeout(() => {
    document.getElementById("heroCategory").textContent = slide.category;
    document.getElementById("heroLeftTitle").textContent = slide.leftTitle;
    document.getElementById("heroLeftDesc").textContent = slide.desc;
    document.getElementById("heroRightTitle").textContent = slide.rightTitle;
    document.getElementById("heroPrice").textContent = `$${slide.price.toFixed(2)}`;
    imgEl.src = slide.img;
    imgEl.alt = slide.rightTitle;
    imgEl.style.opacity = "1";
  }, 160);

  document.querySelectorAll(".hero-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentHeroIndex);
  });
}

document.getElementById("heroPrev").addEventListener("click", () => updateHero(currentHeroIndex - 1));
document.getElementById("heroNext").addEventListener("click", () => updateHero(currentHeroIndex + 1));
document.querySelectorAll(".hero-dot").forEach(dot => {
  dot.addEventListener("click", () => updateHero(Number(dot.dataset.slide)));
});

document.getElementById("heroAddCart").addEventListener("click", () => {
  const slide = heroSlides[currentHeroIndex];
  addToCart({ id: slide.id, title: slide.rightTitle, price: slide.price, img: slide.img });
});

document.getElementById("heroWishBtn").addEventListener("click", function () {
  const slide = heroSlides[currentHeroIndex];
  toggleWishlist(slide.id);
  this.classList.toggle("active", wishlist.has(slide.id));
});

/* =========================================================
   RENDER PRODUCT GRIDS
========================================================= */
function createProductCard(item) {
  const isWished = wishlist.has(item.id);
  return `
    <article class="product-card" data-category="${item.category}">
      <div class="product-thumb">
        ${item.badge ? `<span class="badge-tag ${item.badgeType}">${item.badge}</span>` : ""}
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
        <div class="card-hover-actions">
          <button class="card-action-btn" onclick="addProductById(${item.id})">+ Add to Cart</button>
          <button class="card-action-btn" onclick="openQuickView(${item.id})">Quick View</button>
          <button class="card-wish-btn ${isWished ? 'active' : ''}" onclick="toggleWishlist(${item.id}, this)" aria-label="Wishlist">
            &#9829;
          </button>
        </div>
      </div>
      <div class="product-meta">
        <span class="product-category">${item.category}</span>
        <h3 class="product-title" onclick="openQuickView(${item.id})">${item.title}</h3>
        <div class="product-price-row">
          <span class="product-price">$${item.price.toFixed(2)}</span>
          ${item.oldPrice ? `<span class="product-old-price">$${item.oldPrice.toFixed(2)}</span>` : ""}
        </div>
      </div>
    </article>
  `;
}

function renderProducts(filterText = "") {
  const query = filterText.trim().toLowerCase();
  const newItems = products.filter(p => p.section === "new" && (!query || p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)));
  const featItems = products.filter(p => p.section === "featured" && (!query || p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)));

  document.getElementById("newArrivalsGrid").innerHTML = newItems.length
    ? newItems.map(createProductCard).join("")
    : `<p style="color:var(--text-muted);grid-column:1/-1;">No matching items in New Arrivals.</p>`;

  document.getElementById("featuredGrid").innerHTML = featItems.length
    ? featItems.map(createProductCard).join("")
    : `<p style="color:var(--text-muted);grid-column:1/-1;">No matching items in Featured Products.</p>`;
}

function filterByCategory(cat) {
  document.getElementById("new-arrivals").scrollIntoView({ behavior: "smooth" });
  showToast(`Showing ${cat} collection`);
}

/* =========================================================
   CART & WISHLIST INTERACTIONS
========================================================= */
function addProductById(id) {
  const item = products.find(p => p.id === id);
  if (item) addToCart(item);
}

function addToCart(item) {
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: item.id, title: item.title, price: item.price, qty: 1, img: item.img });
  }
  updateCartUI();
  showToast(`"${item.title}" added to cart`);
}

function changeQty(id, delta) {
  const idx = cart.findIndex(c => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.getElementById("cartCount").textContent = totalCount;
  document.getElementById("cartSubtotal").textContent = `$${subtotal.toFixed(2)}`;

  const container = document.getElementById("cartItemsContainer");
  if (!cart.length) {
    container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:40px;">Your cart is currently empty.</p>`;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.title}" />
      <div class="cart-item-info">
        <h4>${item.title}</h4>
        <span>$${item.price.toFixed(2)}</span>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

function toggleWishlist(id, btnEl) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast("Removed from wishlist");
  } else {
    wishlist.add(id);
    showToast("Saved to wishlist");
  }
  if (btnEl) btnEl.classList.toggle("active", wishlist.has(id));
  const badge = document.getElementById("wishlistCount");
  badge.style.display = wishlist.size > 0 ? "flex" : "none";
  badge.textContent = wishlist.size;
}

/* =========================================================
   DRAWER, SEARCH & QUICK VIEW MODAL
========================================================= */
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");

function toggleCart(open) {
  cartDrawer.classList.toggle("open", open);
  cartBackdrop.classList.toggle("open", open);
}

document.getElementById("cartToggle").addEventListener("click", () => toggleCart(true));
document.getElementById("cartClose").addEventListener("click", () => toggleCart(false));
cartBackdrop.addEventListener("click", () => toggleCart(false));

function checkoutNotice() {
  toggleCart(false);
  showToast("Proceeding to LUXORA secure checkout...");
}

// Search bar
const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");

document.getElementById("searchToggle").addEventListener("click", () => {
  searchBar.classList.toggle("open");
  if (searchBar.classList.contains("open")) searchInput.focus();
});

document.getElementById("searchClose").addEventListener("click", () => {
  searchBar.classList.remove("open");
  searchInput.value = "";
  renderProducts();
});

searchInput.addEventListener("input", (e) => renderProducts(e.target.value));

// Quick view modal
const quickViewModal = document.getElementById("quickViewModal");
let activeModalProduct = null;

function openQuickView(id) {
  const item = products.find(p => p.id === id);
  if (!item) return;
  activeModalProduct = item;
  document.getElementById("modalImg").src = item.img;
  document.getElementById("modalCat").textContent = item.category;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalPrice").textContent = `$${item.price.toFixed(2)}`;
  document.getElementById("modalDesc").textContent = item.desc;
  quickViewModal.classList.add("open");
}

document.getElementById("modalClose").addEventListener("click", () => quickViewModal.classList.remove("open"));
quickViewModal.addEventListener("click", (e) => {
  if (e.target === quickViewModal) quickViewModal.classList.remove("open");
});

document.getElementById("modalAddBtn").addEventListener("click", () => {
  if (activeModalProduct) {
    addToCart(activeModalProduct);
    quickViewModal.classList.remove("open");
  }
});

// Toast helper
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

// Initialize on load
renderProducts();
updateCartUI();