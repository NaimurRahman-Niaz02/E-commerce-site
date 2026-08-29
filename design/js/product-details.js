/**
 * LUMEN HARDWARE: PRODUCT DETAILS INTERACTION SCRIPT
 * Minimal Vanilla JavaScript for gallery, variants, quantity and cart actions.
 */

document.addEventListener("DOMContentLoaded", () => {
  initProductGallery();
  initVariantSelectors();
  initQuantityControls();
  initDetailsCartActions();
});

/* --------------------------------------------------------------------------
   1. PRODUCT IMAGE GALLERY & THUMBNAILS
   -------------------------------------------------------------------------- */
function initProductGallery() {
  const mainImg = document.getElementById("details-main-img");
  const thumbsRow = document.getElementById("details-thumbs-row");

  if (!mainImg || !thumbsRow) return;

  thumbsRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".details-thumb-btn");
    if (!btn) return;

    const newSrc = btn.getAttribute("data-img");
    if (newSrc) {
      mainImg.src = newSrc;
      thumbsRow.querySelectorAll(".details-thumb-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
  });
}

/* --------------------------------------------------------------------------
   2. VARIANT BUTTON SELECTORS
   -------------------------------------------------------------------------- */
function initVariantSelectors() {
  const colorOptions = document.getElementById("color-variant-options");
  const colorLabel = document.getElementById("selected-color-label");

  if (colorOptions && colorLabel) {
    colorOptions.addEventListener("click", (e) => {
      const btn = e.target.closest(".details-variant-btn");
      if (!btn || btn.disabled) return;

      colorOptions.querySelectorAll(".details-variant-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      colorLabel.textContent = btn.getAttribute("data-val");
    });
  }

  const vramOptions = document.getElementById("vram-variant-options");
  const vramLabel = document.getElementById("selected-vram-label");

  if (vramOptions && vramLabel) {
    vramOptions.addEventListener("click", (e) => {
      const btn = e.target.closest(".details-variant-btn");
      if (!btn || btn.disabled) return;

      vramOptions.querySelectorAll(".details-variant-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      vramLabel.textContent = btn.getAttribute("data-val");
    });
  }
}

/* --------------------------------------------------------------------------
   3. QUANTITY INCREMENT / DECREMENT
   -------------------------------------------------------------------------- */
function initQuantityControls() {
  const minusBtn = document.getElementById("qty-minus-btn");
  const plusBtn = document.getElementById("qty-plus-btn");
  const qtyInput = document.getElementById("details-qty-input");
  const addCartBtn = document.getElementById("details-add-cart-btn");

  if (!minusBtn || !plusBtn || !qtyInput) return;

  const updatePrice = () => {
    const qty = parseInt(qtyInput.value, 10) || 1;
    if (addCartBtn) {
      const totalPrice = (999 * qty).toFixed(2);
      addCartBtn.querySelector("span").textContent = `Add to Cart • $${Number(totalPrice).toLocaleString()}`;
    }
  };

  minusBtn.addEventListener("click", () => {
    let cur = parseInt(qtyInput.value, 10) || 1;
    if (cur > 1) {
      qtyInput.value = cur - 1;
      updatePrice();
    }
  });

  plusBtn.addEventListener("click", () => {
    let cur = parseInt(qtyInput.value, 10) || 1;
    if (cur < 5) {
      qtyInput.value = cur + 1;
      updatePrice();
    }
  });

  qtyInput.addEventListener("change", () => {
    let cur = parseInt(qtyInput.value, 10) || 1;
    qtyInput.value = Math.max(1, Math.min(5, cur));
    updatePrice();
  });
}

/* --------------------------------------------------------------------------
   4. ADD TO CART & WISHLIST FEEDBACK
   -------------------------------------------------------------------------- */
function initDetailsCartActions() {
  const addCartBtn = document.getElementById("details-add-cart-btn");
  const wishlistBtn = document.getElementById("details-wishlist-toggle-btn");

  if (addCartBtn) {
    addCartBtn.addEventListener("click", () => {
      const originalHtml = addCartBtn.innerHTML;
      addCartBtn.innerHTML = `<span>✓ Added to Cart!</span>`;
      addCartBtn.classList.add("btn-success");

      setTimeout(() => {
        addCartBtn.innerHTML = originalHtml;
        addCartBtn.classList.remove("btn-success");
      }, 2000);
    });
  }

  if (wishlistBtn) {
    wishlistBtn.addEventListener("click", () => {
      wishlistBtn.classList.toggle("active");
    });
  }
}
