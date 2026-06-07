(function () {
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[c]));
  }

  function renderEmpty() {
    return `
      <div class="card">
        <h2>Votre panier est vide</h2>
        <p class="muted">Ajoutez quelques produits pour commencer.</p>
        <a class="btn btn-primary" href="products.html">Aller au catalogue</a>
      </div>
    `;
  }

  function renderCart(cart) {
    const rows = [];
    let total = 0;

    for (const [id, qty] of Object.entries(cart.items || {})) {
      const p = window.App.getProductById(id);
      if (!p) continue;

      const q = Number(qty || 0);
      const line = p.price * q;
      total += line;

      rows.push(`
        <tr>
          <td>
            <div style="display:flex; gap:10px; align-items:center;">
              <img src="${p.image}" alt="${escapeHtml(p.name)}" style="width:64px;height:48px;object-fit:cover;border-radius:12px;border:1px solid var(--border);" />
              <div>
                <div style="font-weight:750;">${escapeHtml(p.name)}</div>
                <div class="muted" style="font-size:12px;">${escapeHtml(p.category)}</div>
              </div>
            </div>
          </td>
          <td>${window.App.formatPrice(p.price)}</td>
          <td>
            <input class="qty" type="number" min="1" step="1" value="${q}" data-qty="${escapeHtml(id)}" />
          </td>
          <td>${window.App.formatPrice(line)}</td>
          <td>
            <button class="btn btn-outline" data-remove="${escapeHtml(id)}">Supprimer</button>
          </td>
        </tr>
      `);
    }

    return `
      <div class="card">
        <div class="row" style="justify-content:space-between;">
          <div>
            <strong>Total :</strong> <span style="font-size:18px;">${window.App.formatPrice(total)}</span>
            <div class="muted" style="font-size:12px;">(Paiement fictif / démo)</div>
          </div>
          <div class="row">
            <button class="btn btn-outline" id="clearBtn">Vider</button>
            <button class="btn btn-primary" id="checkoutBtn">Commander</button>
          </div>
        </div>
      </div>

      <div class="card" style="padding:0; overflow:hidden;">
        <table class="table" aria-label="Tableau du panier">
          <thead>
            <tr>
              <th>Produit</th>
              <th>Prix</th>
              <th>Qté</th>
              <th>Sous-total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${rows.join("")}
          </tbody>
        </table>
      </div>

      <p class="muted" id="cartMsg" aria-live="polite"></p>
    `;
  }

  function init() {
    const root = document.getElementById("cartRoot");
    if (!root) return;

    const cart = window.App.getCart();
    const hasItems = cart && cart.items && Object.keys(cart.items).length > 0;

    root.innerHTML = hasItems ? renderCart(cart) : renderEmpty();

    if (!hasItems) return;

    root.addEventListener("input", (e) => {
      const input = e.target.closest("[data-qty]");
      if (!input) return;
      const id = input.getAttribute("data-qty");
      const qty = Number(input.value);
      window.App.setQty(id, qty);
      init();
    });

    root.addEventListener("click", (e) => {
      const rm = e.target.closest("[data-remove]");
      if (rm) {
        const id = rm.getAttribute("data-remove");
        window.App.removeFromCart(id);
        init();
        return;
      }

      const clearBtn = e.target.closest("#clearBtn");
      if (clearBtn) {
        window.App.clearCart();
        init();
        return;
      }

      const checkoutBtn = e.target.closest("#checkoutBtn");
      if (checkoutBtn) {
        const msg = document.getElementById("cartMsg");
        if (msg) msg.textContent = "Commande simulée ✓ (aucune transaction réelle)";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
