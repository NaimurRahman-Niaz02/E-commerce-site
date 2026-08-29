/**
 * LUMEN HARDWARE: CHECKOUT STAGE 02 — REVIEW ORDER
 * Minimal Vanilla JavaScript for:
 * - Review itemization
 * - Coupon validation & discount recalculation
 * - Flow parameter forwarding to checkout-payment.html
 */

document.addEventListener("DOMContentLoaded", () => {
  initReviewFlow();
  initCouponCode();
  initReviewNavigation();
});

let currentReviewItems = [];
let discountAmount = 0.00;
let shippingFee = 0.00;

function initReviewFlow() {
  const urlParams = new URLSearchParams(window.location.search);
  const buyNowId = urlParams.get("buynow") || urlParams.get("id");
  const flowLabel = document.getElementById("checkout-flow-label");
  const itemsContainer = document.getElementById("checkout-review-items-container");

  if (buyNowId) {
    const product = (window.MOCK_PRODUCTS && window.MOCK_PRODUCTS.find(p => p.id === buyNowId)) || {
      id: buyNowId,
      name: "ASUS ROG Strix GeForce RTX 5080 16GB GDDR7",
      price: 999.00,
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&auto=format&fit=crop&q=80"
    };

    currentReviewItems = [{
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      specs: "16GB GDDR7 • DLSS 4.0 • 3-Year Warranty"
    }];

    if (flowLabel) flowLabel.textContent = "Buy Now Direct (1 Item)";

    if (itemsContainer) {
      itemsContainer.innerHTML = `
        <div class="checkout-review-item-row">
          <img src="${product.image}" alt="${product.name}">
          <div class="checkout-review-item-body">
            <strong>${product.name}</strong>
            <small>16GB GDDR7 &bull; DLSS 4.0 &bull; 3-Year Factory Warranty</small>
            <div class="checkout-review-qty-price">
              <span>Quantity: <strong>1</strong></span>
              <span>Unit Price: <strong>$${product.price.toFixed(2)}</strong></span>
            </div>
          </div>
          <strong class="checkout-review-item-total">$${product.price.toFixed(2)}</strong>
        </div>
      `;
    }
  } else {
    currentReviewItems = [
      {
        id: "prod-1",
        name: "ASUS ROG Strix GeForce RTX 5080 16GB GDDR7",
        price: 999.00,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&auto=format&fit=crop&q=80"
      },
      {
        id: "prod-3",
        name: "Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe M.2 SSD",
        price: 289.00,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&auto=format&fit=crop&q=80"
      },
      {
        id: "prod-2",
        name: "Keychronix Apex Pro Tri-Mode Mechanical Wireless Keyboard",
        price: 183.20,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&auto=format&fit=crop&q=80"
      }
    ];

    if (flowLabel) flowLabel.textContent = `Cart Flow (${currentReviewItems.length} Items)`;
  }

  recalculateTotals();
}

function recalculateTotals() {
  const subtotal = currentReviewItems.reduce((acc, itm) => acc + (itm.price * itm.quantity), 0);
  const tax = (subtotal - discountAmount) * 0.08;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee + tax);

  const subtotalEl = document.getElementById("chk-subtotal-val");
  const discountRow = document.getElementById("chk-discount-row");
  const discountEl = document.getElementById("chk-discount-val");
  const shippingEl = document.getElementById("chk-shipping-val");
  const taxEl = document.getElementById("chk-tax-val");
  const totalEl = document.getElementById("chk-grand-total-val");

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  if (discountRow && discountEl) {
    if (discountAmount > 0) {
      discountRow.style.display = "flex";
      discountEl.textContent = `-$${discountAmount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else {
      discountRow.style.display = "none";
    }
  }

  if (shippingEl) shippingEl.textContent = shippingFee === 0 ? "FREE" : `$${shippingFee.toFixed(2)}`;
  if (taxEl) taxEl.textContent = `$${tax.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (totalEl) totalEl.textContent = `$${grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function initCouponCode() {
  const couponInput = document.getElementById("chk-coupon-input");
  const applyBtn = document.getElementById("chk-apply-coupon-btn");

  if (!couponInput || !applyBtn) return;

  applyBtn.addEventListener("click", () => {
    const code = couponInput.value.trim().toUpperCase();
    if (code === "LUMEN10" || code === "PROMO10") {
      const subtotal = currentReviewItems.reduce((acc, itm) => acc + (itm.price * itm.quantity), 0);
      discountAmount = subtotal * 0.10;
      recalculateTotals();

      applyBtn.textContent = "✓ Applied";
      applyBtn.classList.remove("btn-secondary");
      applyBtn.classList.add("btn-primary");
      applyBtn.disabled = true;
      couponInput.disabled = true;

      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Coupon Activated!",
          message: "10% promotional discount applied to order subtotal.",
          type: "success"
        });
      }
    } else {
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Invalid Coupon Code",
          message: "Please enter a valid code such as LUMEN10.",
          type: "error"
        });
      }
    }
  });
}

function initReviewNavigation() {
  const continueBtn = document.getElementById("btn-continue-payment");
  const agreeCheck = document.getElementById("terms-agree-checkbox");

  if (!continueBtn) return;

  continueBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (agreeCheck && !agreeCheck.checked) {
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Terms Agreement Required",
          message: "Please accept the Terms of Sale before proceeding to payment.",
          type: "warning"
        });
      }
      return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const buyNowId = urlParams.get("buynow") || urlParams.get("id");
    const nextUrl = buyNowId ? `checkout-payment.html?buynow=${buyNowId}` : "checkout-payment.html";
    window.location.href = nextUrl;
  });
}
