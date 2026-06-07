(function () {
  const CART_KEY = "miniCart_v1";
  const YEAR_EL_ID = "year";


const THEME_KEY = "theme_v1";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const theme = saved || "dark"; // default requested
  applyTheme(theme);

  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("primaryNav");
  if (!toggle || !nav) return;

  function closeNav() {
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // close when clicking a link
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeNav();
  });

  // close when clicking outside header
  document.addEventListener("click", (e) => {
    if (!document.body.classList.contains("nav-open")) return;
    const header = document.querySelector(".site-header");
    if (header && header.contains(e.target)) return;
    closeNav();
  });

  // reset on desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeNav();
  }, { passive: true });
}

  function formatPrice(amount) {
    return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(amount);
  }

  function getProductById(id) {
    return (window.PRODUCTS || []).find(p => p.id === id) || null;
  }

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return { items: {} };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !parsed.items) return { items: {} };
      return parsed;
    } catch {
      return { items: {} };
    }
  }

  function setCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
  }

  function addToCart(productId, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const cart = getCart();
    const current = Number(cart.items[productId] || 0);
    const next = Math.max(1, current + Number(qty || 1));
    cart.items[productId] = next;
    cart.updatedAt = Date.now();
    setCart(cart);
  }

  function removeFromCart(productId) {
    const cart = getCart();
    delete cart.items[productId];
    cart.updatedAt = Date.now();
    setCart(cart);
  }

  function setQty(productId, qty) {
    const cart = getCart();
    const q = Number(qty);
    if (!Number.isFinite(q) || q <= 0) {
      delete cart.items[productId];
    } else {
      cart.items[productId] = Math.floor(q);
    }
    cart.updatedAt = Date.now();
    setCart(cart);
  }

  function clearCart() {
    setCart({ items: {}, updatedAt: Date.now() });
  }

  function cartCount() {
    const cart = getCart();
    return Object.values(cart.items).reduce((sum, v) => sum + Number(v || 0), 0);
  }

  function cartTotal() {
    const cart = getCart();
    let total = 0;
    for (const [id, qty] of Object.entries(cart.items)) {
      const p = getProductById(id);
      if (p) total += p.price * Number(qty || 0);
    }
    return total;
  }

  function updateCartBadge() {
    const el = document.getElementById("cartCount");
    if (!el) return;
    el.textContent = String(cartCount());
  }

 function setActiveNav() {
  const links = document.querySelectorAll(".nav-link[data-nav]");
  if (!links.length) return;

  const path = location.pathname.replace(/\/+$/, "");
  const is = (needle) => path.endsWith(needle);

  links.forEach(a => a.classList.remove("is-active"));

  for (const a of links) {
    const key = a.getAttribute("data-nav");

    if (key === "home" && (is("/index.html") || !path.includes("/content/"))) a.classList.add("is-active");
    if (key === "products" && is("/products.html")) a.classList.add("is-active");
    if (key === "cart" && is("/cart.html")) a.classList.add("is-active");

    if (key === "about" && is("/about.html")) a.classList.add("is-active");
    if (key === "contact" && is("/contact.html")) a.classList.add("is-active");
    if (key === "signin" && is("/signin.html")) a.classList.add("is-active");
  }
}


  function initFooterYear() {
    const y = document.getElementById(YEAR_EL_ID);
    if (y) y.textContent = String(new Date().getFullYear());
  }

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  function refresh() {
    btn.style.display = window.scrollY > 250 ? "inline-flex" : "none";
  }

  window.addEventListener("scroll", refresh, { passive: true });
  refresh();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}



  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileNav();
    updateCartBadge();
    setActiveNav();
    initFooterYear();
    initBackToTop();
  });

  window.App = {
    formatPrice,
    getProductById,
    getCart,
    setCart,
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    cartCount,
    cartTotal,
    updateCartBadge
  };
})();


// Footer year
(() => {
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
