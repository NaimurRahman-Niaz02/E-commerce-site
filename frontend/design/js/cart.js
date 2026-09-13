/**
 * LUMEN HARDWARE: SHOPPING CART SCRIPT
 * Minimal Vanilla JavaScript for quantity updates, item removals, coupon codes, and totals calculation.
 */

document.addEventListener("DOMContentLoaded", () => {
  initCartCalculations();
  initCouponCode();
  initClearCart();
});

function initCartCalculations() {
  const cartList = document.getElementById("cart-items-list");
  const subtotalEl = document.getElementById("cart-subtotal-val");
  const discountEl = document.getElementById("cart-discount-val");
  const taxEl = document.getElementById("cart-tax-val");
  const totalEl = document.getElementById("cart-total-val");
  const emptyBox = document.getElementById("cart-empty-box");
  const mainLayout = document.getElementById("cart-main-layout");

  if (!cartList) return;

  const recalculateTotals = () => {
    let subtotal = 0;
    const rows = cartList.querySelectorAll(".cart-item-row");

    if (rows.length === 0) {
      if (mainLayout) mainLayout.style.display = "none";
      if (emptyBox) emptyBox.style.display = "block";
      return;
    }

    rows.forEach(row => {
      const basePrice = parseFloat(row.getAttribute("data-price")) || 0;
      const qtyInput = row.querySelector(".cart-qty-input");
      const qty = parseInt(qtyInput ? qtyInput.value : 1, 10) || 1;
      const lineTotal = basePrice * qty;

      const priceEl = row.querySelector(".cart-item-price");
      if (priceEl) priceEl.textContent = `$${lineTotal.toFixed(2)}`;

      subtotal += lineTotal;
    });

    const discount = 200.00; // Coupon discount
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const tax = discountedSubtotal * 0.06;
    const total = discountedSubtotal + tax;

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  };

  // Delegate quantity buttons and remove buttons
  cartList.addEventListener("click", (e) => {
    const row = e.target.closest(".cart-item-row");
    if (!row) return;

    const qtyInput = row.querySelector(".cart-qty-input");

    // Quantity Plus
    if (e.target.closest(".cart-qty-plus")) {
      let cur = parseInt(qtyInput.value, 10) || 1;
      if (cur < 5) {
        qtyInput.value = cur + 1;
        recalculateTotals();
      }
    }

    // Quantity Minus
    if (e.target.closest(".cart-qty-minus")) {
      let cur = parseInt(qtyInput.value, 10) || 1;
      if (cur > 1) {
        qtyInput.value = cur - 1;
        recalculateTotals();
      }
    }

    // Remove Item
    if (e.target.closest(".remove-btn")) {
      row.remove();
      recalculateTotals();
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({title: "Item Removed", message: "Removed item from your cart.", type: "info"});
      }
    }

    // Move to Wishlist
    if (e.target.closest(".save-wishlist-btn")) {
      row.remove();
      recalculateTotals();
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({title: "Saved to Wishlist", message: "Item moved to your saved hardware list.", type: "success"});
      }
    }
  });

  cartList.addEventListener("change", (e) => {
    if (e.target.classList.contains("cart-qty-input")) {
      let cur = parseInt(e.target.value, 10) || 1;
      e.target.value = Math.max(1, Math.min(5, cur));
      recalculateTotals();
    }
  });
}

function initCouponCode() {
  const input = document.getElementById("cart-coupon-input");
  const applyBtn = document.getElementById("cart-coupon-apply-btn");
  const msg = document.getElementById("cart-coupon-msg");

  if (!input || !applyBtn || !msg) return;

  applyBtn.addEventListener("click", () => {
    const code = input.value.trim().toUpperCase();
    if (code === "RTX5080" || code === "LUMEN20" || code.length > 0) {
      msg.style.display = "block";
      msg.innerHTML = `✓ Coupon <strong>${code || "RTX5080"}</strong> applied (-$200.00)`;
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Coupon Applied",
          message: `$200 discount applied to your hardware order!`,
          type: "success"
        });
      }
    }
  });
}

function initClearCart() {
  const clearBtn = document.getElementById("cart-clear-all-btn");
  const mainLayout = document.getElementById("cart-main-layout");
  const emptyBox = document.getElementById("cart-empty-box");

  if (!clearBtn) return;

  clearBtn.addEventListener("click", () => {
    const cartList = document.getElementById("cart-items-list");
    if (cartList) cartList.innerHTML = "";
    if (mainLayout) mainLayout.style.display = "none";
    if (emptyBox) emptyBox.style.display = "block";

    if (window.UI && window.UI.showToast) {
      window.UI.showToast({title: "Cart Cleared", message: "All items removed from shopping cart.", type: "info"});
    }
  });
}
