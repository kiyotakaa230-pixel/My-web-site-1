(function () {
  function getProducts() {
    return Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  }

  function fmtPrice(v) {
    if (window.App && typeof window.App.formatPrice === "function") return window.App.formatPrice(v);
    const n = Number(v) || 0;
    return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);
  }

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[c]));
  }

  function productCard(p) {
    const price = fmtPrice(p.price);
        let img = p.image || "images/placeholder.jpg";
    // data.js utilise ../ (pages dans /content). Sur l'accueil, on enlève le préfixe.
    if (img.startsWith("../")) img = img.slice(3);
    return `
      <article class="product card">
        <img class="product-img" src="${img}" alt="${esc(p.name)}" loading="lazy" />
        <div class="product-body">
          <div class="product-top">
            <span class="chip">${esc(p.category || "Autre")}</span>
            <span class="price">${price}</span>
          </div>
          <h3 class="product-title">${esc(p.name || "Produit")}</h3>
          <p class="muted">${esc(p.shortDesc || "")}</p>
          <div class="row">
            <a class="btn btn-outline" href="content/product.html?id=${encodeURIComponent(p.id)}">Détails</a>
            <button class="btn btn-primary" type="button" data-add="${esc(p.id)}">Ajouter</button>
          </div>
        </div>
      </article>
    `;
  }

  function iconOf(cat) {
    const x = String(cat || "").toLowerCase();
    if (x.includes("mode") || x.includes("vet")) return "👕";
    if (x.includes("maison")) return "🏠";
    if (x.includes("élect") || x.includes("elect")) return "⚡";
    if (x.includes("sport")) return "🏃";
    return "🛍️";
  }

  function initCategories() {
    const grid = document.getElementById("categoryGrid");
    if (!grid) return;

    const products = getProducts();
    if (!products.length) return;

    const counts = {};
    for (const p of products) {
      const c = (p.category || "Autre").trim();
      counts[c] = (counts[c] || 0) + 1;
    }

    const cats = Object.keys(counts).slice(0, 6);

    grid.innerHTML = cats.map(cat => `
      <a class="cat-card" href="content/products.html?cat=${encodeURIComponent(cat)}">
        <div class="cat-left">
          <h3 class="cat-title">${esc(cat)}</h3>
          <p class="cat-sub">${counts[cat]} produits</p>
        </div>
        <div class="cat-icon" aria-hidden="true">${iconOf(cat)}</div>
      </a>
    `).join("");
  }

  function initRows() {
    const gridNew = document.getElementById("newArrivalsGrid");
    const gridBest = document.getElementById("bestSellersGrid");
    if (!gridNew && !gridBest) return;

    const products = getProducts();
    if (!products.length) return;

    const newest = products.slice(-4).reverse();
    const best = products.slice().sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0)).slice(0, 4);

    if (gridNew) gridNew.innerHTML = newest.map(productCard).join("");
    if (gridBest) gridBest.innerHTML = best.map(productCard).join("");

    function hook(grid) {
      if (!grid) return;
      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-add]");
        if (!btn) return;
        const id = btn.getAttribute("data-add");
        if (window.App && typeof window.App.addToCart === "function") {
          window.App.addToCart(id, 1);
          btn.textContent = "Ajouté ✓";
          setTimeout(() => (btn.textContent = "Ajouter"), 800);
        }
      });
    }

    hook(gridNew);
    hook(gridBest);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCategories();
    initRows();
  });
})();
