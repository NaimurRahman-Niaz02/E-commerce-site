/**
 * E-COMMERCE DESIGN SYSTEM: REUSABLE UI INTERACTION COMPONENTS
 * Standardized Toast, Modal, Tab, Drawer, and Template Renderers.
 */

window.UI = {
  /**
   * Display a non-intrusive, accessible toast notification.
   */
  showToast({ title, message, type = "success", duration = 3500 }) {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const icons = {
      success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
      error: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
      warning: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
      info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
    };

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-icon">${icons[type] || icons.info}</div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        ${message ? `<div class="toast-message">${message}</div>` : ""}
      </div>
      <button class="toast-close" aria-label="Close notification">&times;</button>
    `;

    container.appendChild(toast);

    // Trigger enter animation
    requestAnimationFrame(() => {
      toast.classList.add("show");
    });

    const remove = () => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 250);
    };

    toast.querySelector(".toast-close").addEventListener("click", remove);
    setTimeout(remove, duration);
  },

  /**
   * Modal dialog controller.
   */
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  },

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  },

  initModals() {
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          backdrop.classList.remove("active");
          document.body.style.overflow = "";
        }
      });

      backdrop.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          backdrop.classList.remove("active");
          document.body.style.overflow = "";
        });
      });
    });
  },

  /**
   * Product star rating generator.
   */
  renderStars(rating) {
    let starsHtml = "";
    const rounded = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= rounded) {
        starsHtml += `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      } else {
        starsHtml += `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      }
    }
    return starsHtml;
  },

  /**
   * Reusable, consistent Product Card component.
   */
  renderProductCard(product, basePath = "") {
    const isWishlist = window.StoreState.isInWishlist(product.id);
    const isOutOfStock = product.stock <= 0;
    const isLowStock = product.stock > 0 && product.stock <= 5;

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card-media">
          <div class="product-card-badges">
            ${product.discount ? `<span class="badge badge-discount">${product.discount}</span>` : ""}
            ${product.isNew ? `<span class="badge badge-new">New</span>` : ""}
            ${isOutOfStock ? `<span class="badge badge-muted">Sold Out</span>` : ""}
          </div>
          
          <button class="icon-btn product-card-wishlist ${isWishlist ? "active" : ""}" 
                  aria-label="Add to wishlist" 
                  data-action="wishlist" 
                  data-product-id="${product.id}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlist ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </button>

          <a href="${basePath}pages/product-details.html?id=${product.id}">
            <img src="${product.images[0]}" alt="${product.name}" class="product-card-img" loading="lazy" />
          </a>
        </div>

        <div class="product-card-body">
          <span class="product-card-brand">${product.brand}</span>
          <h3 class="product-card-title">
            <a href="${basePath}pages/product-details.html?id=${product.id}">${product.name}</a>
          </h3>

          <div class="product-card-rating">
            <div class="rating-stars">${this.renderStars(product.rating)}</div>
            <span class="rating-count">(${product.reviewCount})</span>
          </div>

          <div class="product-card-footer">
            <div class="price-group">
              <span class="price">$${product.price.toFixed(2)}</span>
              ${product.compareAtPrice ? `<span class="price-original">$${product.compareAtPrice.toFixed(2)}</span>` : ""}
            </div>

            <button class="btn btn-sm btn-primary" 
                    data-action="add-to-cart" 
                    data-product-id="${product.id}"
                    ${isOutOfStock ? "disabled" : ""}>
              ${isOutOfStock ? "Sold Out" : "Add to Cart"}
            </button>
          </div>
        </div>
      </article>
    `;
  },

  /**
   * Initializes tab switcher components.
   */
  initTabs() {
    document.querySelectorAll(".tabs-nav").forEach((nav) => {
      const buttons = nav.querySelectorAll(".tab-btn");
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-tab");
          if (!targetId) return;

          buttons.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          const container = nav.closest(".tabs-container") || document;
          container.querySelectorAll(".tab-panel").forEach((panel) => {
            if (panel.id === targetId) {
              panel.classList.add("active");
            } else {
              panel.classList.remove("active");
            }
          });
        });
      });
    });
  }
};

// Auto initialize modal listeners on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  UI.initModals();
  UI.initTabs();
});
