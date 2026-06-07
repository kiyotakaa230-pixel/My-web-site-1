/* product.js — Page Détail Produit (UNIQUEMENT) */
(function () {
  "use strict";

  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[c]));
  }

  function getIdFromQuery() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
  }

  function formatPrice(v) {
    if (window.App && typeof window.App.formatPrice === "function") return window.App.formatPrice(v);
    const n = Number(v) || 0;
    return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);
  }

  function getProductByIdSafe(id) {
    // Priorité à App si tu l'as déjà
    if (window.App && typeof window.App.getProductById === "function") return window.App.getProductById(id);

    // Fallback direct sur PRODUCTS (data.js)
    const list = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
    return list.find(p => p.id === id) || null;
  }

  function renderProduct(p) {
    const price = formatPrice(p.price);

    return `
      <div class="card" style="padding:0; overflow:hidden;">
        <div class="split" style="padding:16px;">
          <div>
            <img
              src="${escapeHtml(p.image)}"
              alt="${escapeHtml(p.name)}"
              style="width:100%; max-height:360px; object-fit:cover; border-radius:16px; border:1px solid var(--border);"
            />
          </div>

          <div>
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
              <span class="chip">${escapeHtml(p.category)}</span>
              <span class="price" style="font-size:22px;">${price}</span>
            </div>

            <h1 style="margin:10px 0 6px;">${escapeHtml(p.name)}</h1>
            <p class="muted" style="margin:0 0 10px;">${escapeHtml(p.shortDesc || "")}</p>
            <p style="margin:0 0 14px;">${escapeHtml(p.description || "")}</p>

            <div class="row">
              <button class="btn btn-primary" id="addBtn" type="button">Ajouter au panier</button>
              <a class="btn btn-outline" href="cart.html">Voir le panier</a>
            </div>

            <p class="muted" id="msg" aria-live="polite" style="margin-top:10px;"></p>
          </div>
        </div>
      </div>
    `;
  }

  function renderNotFound(id) {
    return `
      <div class="card" style="padding:16px;">
        <h1 style="margin:0 0 6px;">Produit introuvable</h1>
        <p class="muted" style="margin:0 0 14px;">ID: <strong>${escapeHtml(id || "null")}</strong></p>
        <a class="btn btn-outline" href="products.html">← Retour au catalogue</a>
      </div>
    `;
  }

  function renderSuggestions(current) {
    const grid = document.getElementById("suggestGrid");
    if (!grid) return;

    const list = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
    const suggestions = list
      .filter(x => x.category === current.category && x.id !== current.id)
      .slice(0, 3);

    if (!suggestions.length) {
      grid.innerHTML = `<p class="muted">Aucune suggestion pour le moment.</p>`;
      return;
    }

    grid.innerHTML = suggestions.map(x => `
      <article class="card product-card">
        <img class="product-img" src="${escapeHtml(x.image)}" alt="${escapeHtml(x.name)}" loading="lazy" />
        <div class="product-body">
          <div class="product-meta">
            <span class="chip">${escapeHtml(x.category)}</span>
            <span class="price">${formatPrice(x.price)}</span>
          </div>
          <h3 class="product-title">${escapeHtml(x.name)}</h3>
          <p class="muted" style="margin:0;">${escapeHtml(x.shortDesc || "")}</p>
          <div class="product-actions">
            <a class="btn btn-outline" href="product.html?id=${encodeURIComponent(x.id)}">Détails</a>
            <button class="btn btn-primary" type="button" data-add="${escapeHtml(x.id)}">Ajouter</button>
          </div>
        </div>
      </article>
    `).join("");

    // add-to-cart sur suggestions
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      const pid = btn.getAttribute("data-add");

      if (window.App && typeof window.App.addToCart === "function") {
        window.App.addToCart(pid, 1);
        btn.textContent = "Ajouté ✓";
        setTimeout(() => (btn.textContent = "Ajouter"), 800);
      }
    }, { once: true });
  }

  function init() {
    const root = document.getElementById("productRoot");
    if (!root) return;

    const id = getIdFromQuery();
    const p = getProductByIdSafe(id);

    if (!p) {
      root.innerHTML = renderNotFound(id);
      return;
    }

    root.innerHTML = renderProduct(p);

    const addBtn = document.getElementById("addBtn");
    const msg = document.getElementById("msg");

    if (addBtn) {
      addBtn.addEventListener("click", () => {
        if (window.App && typeof window.App.addToCart === "function") {
          window.App.addToCart(p.id, 1);
          msg.textContent = "Ajouté au panier ✓";
          addBtn.textContent = "Ajouté ✓";
          setTimeout(() => (addBtn.textContent = "Ajouter au panier"), 900);
        }
      });
    }

    renderSuggestions(p);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
