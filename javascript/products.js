(function () {
  function productCardHTML(p) {
    const price = window.App.formatPrice(p.price);
    return `
      <article class="card product-card">
        <img class="product-img" src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
        <div class="product-body">
          <div class="product-meta">
            <span class="chip">${escapeHtml(p.category)}</span>
            <span class="price">${price}</span>
          </div>
          <h3 class="product-title">${escapeHtml(p.name)}</h3>
          <p class="muted" style="margin:0;">${escapeHtml(p.shortDesc)}</p>
          <div class="product-actions">
            <a class="btn btn-outline" href="product.html?id=${encodeURIComponent(p.id)}">Détails</a>
            <button class="btn btn-primary" data-add="${p.id}">Ajouter</button>
          </div>
        </div>
      </article>
    `;
  }

  function featuredCardHTML(p) {
    const price = window.App.formatPrice(p.price);
    const detailsHref = `content/product.html?id=${encodeURIComponent(p.id)}`;
    return `
      <article class="card product-card">
        <img class="product-img" src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" />
        <div class="product-body">
          <div class="product-meta">
            <span class="chip">${escapeHtml(p.category)}</span>
            <span class="price">${price}</span>
          </div>
          <h3 class="product-title">${escapeHtml(p.name)}</h3>
          <p class="muted" style="margin:0;">${escapeHtml(p.shortDesc)}</p>
          <div class="product-actions">
            <a class="btn btn-outline" href="${detailsHref}">Détails</a>
            <button class="btn btn-primary" data-add="${p.id}">Ajouter</button>
          </div>
        </div>
      </article>
    `;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[c]));
  }

  function bindAddButtons(root) {
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      const id = btn.getAttribute("data-add");
      window.App.addToCart(id, 1);
      btn.textContent = "Ajouté ✓";
      setTimeout(() => (btn.textContent = "Ajouter"), 800);
    });
  }

  function initFeatured() {
    const grid = document.getElementById("featuredGrid");
    if (!grid) return;

    const items = (window.PRODUCTS || []).slice(0, 4);
    grid.innerHTML = items.map(featuredCardHTML).join("");
    bindAddButtons(grid);
  }

  function initCatalog() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    const emptyState = document.getElementById("emptyState");
    const search = document.getElementById("search");
    const category = document.getElementById("category");
    const sort = document.getElementById("sort");

    category.innerHTML = (window.CATEGORIES || ["Toutes"])
      .map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
      .join("");

    function apply() {
      const q = (search.value || "").trim().toLowerCase();
      const cat = category.value;
      const sortKey = sort.value;

      let list = (window.PRODUCTS || []).slice();

      if (cat && cat !== "Toutes") list = list.filter(p => p.category === cat);

      if (q) {
        list = list.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }

      list = sortList(list, sortKey);

      grid.innerHTML = list.map(productCardHTML).join("");
      bindAddButtons(grid);

      if (emptyState) emptyState.hidden = list.length !== 0;
    }

    function sortList(list, key) {
      const copy = list.slice();
      switch (key) {
        case "price-asc": return copy.sort((a,b) => a.price - b.price);
        case "price-desc": return copy.sort((a,b) => b.price - a.price);
        case "name-asc": return copy.sort((a,b) => a.name.localeCompare(b.name, "fr"));
        case "name-desc": return copy.sort((a,b) => b.name.localeCompare(a.name, "fr"));
        default: return copy;
      }
    }

    [search, category, sort].forEach(el => el && el.addEventListener("input", apply));
    apply();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initFeatured();
    initCatalog();
  });
})();
