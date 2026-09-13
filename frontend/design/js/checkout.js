/**
 * LUMEN HARDWARE: CHECKOUT ENGINE SCRIPT
 * Minimal Vanilla JavaScript for:
 * - Flow A (Cart items) vs Flow B (Buy Now single product)
 * - 4-Step checkout navigation with progress indicators
 * - Address selection & new address validation
 * - Delivery method selection with dynamic shipping price calculation
 * - Payment tab switching & card formatting
 * - Promo coupon validation
 * - Live Order Review compilation
 * - Payment processing simulation & order creation redirect
 */

document.addEventListener("DOMContentLoaded", () => {
  initCheckoutFlow();
  initStepNavigation();
  initAddressSelection();
  initDeliveryMethodSelection();
  initPaymentSelection();
  initCouponCode();
  initFinalOrderPlacement();
});

let currentCheckoutItems = [];
let shippingFee = 0.00;
let discountAmount = 0.00;
let selectedAddressText = "Alexander Rahman • 742 Evergreen Terrace, Apt 4B, San Francisco, CA 94107";
let selectedDeliveryText = "Standard Carbon-Neutral Delivery (3–5 Business Days)";
let selectedPaymentMethod = "card";
let selectedPaymentText = "Credit Card ending in •••• 4242";

/* --------------------------------------------------------------------------
   1. FLOW INITIALIZATION (CART vs BUY NOW)
   -------------------------------------------------------------------------- */
function initCheckoutFlow() {
  const urlParams = new URLSearchParams(window.location.search);
  const buyNowId = urlParams.get("buynow") || urlParams.get("id");
  const flowLabel = document.getElementById("checkout-flow-label");

  if (buyNowId) {
    // Flow B: Buy Now Single Item
    const product = (window.MOCK_PRODUCTS && window.MOCK_PRODUCTS.find(p => p.id === buyNowId)) || {
      id: buyNowId,
      name: "ASUS ROG Strix GeForce RTX 5080 16GB GDDR7",
      price: 999.00,
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&auto=format&fit=crop&q=80",
      category: "Graphics Cards"
    };

    currentCheckoutItems = [{
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      category: product.category
    }];

    if (flowLabel) flowLabel.textContent = "Direct Express Checkout (1 Item)";
  } else {
    // Flow A: Standard Multi-Item Cart
    currentCheckoutItems = [
      {
        id: "prod-1",
        name: "ASUS ROG Strix GeForce RTX 5080 16GB GDDR7",
        price: 999.00,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&auto=format&fit=crop&q=80",
        specs: "16GB GDDR7 • DLSS 4.0"
      },
      {
        id: "prod-3",
        name: "Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe M.2 SSD",
        price: 289.00,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&auto=format&fit=crop&q=80",
        specs: "14,500 MB/s • 4TB Capacity"
      },
      {
        id: "prod-2",
        name: "Keychronix Apex Pro Tri-Mode Mechanical Wireless Keyboard",
        price: 183.20,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&auto=format&fit=crop&q=80",
        specs: "CNC Aluminum • Gasket Mount"
      }
    ];

    if (flowLabel) flowLabel.textContent = `Cart Checkout (${currentCheckoutItems.length} Items)`;
  }

  renderCheckoutPreviews();
  recalculateCheckoutTotals();
}

/* --------------------------------------------------------------------------
   2. RENDER ORDER SUMMARY PREVIEWS & REVIEW STEP ITEMS
   -------------------------------------------------------------------------- */
function renderCheckoutPreviews() {
  const sidebarPreview = document.getElementById("checkout-cart-items-preview");
  const reviewContainer = document.getElementById("checkout-review-items-container");

  if (sidebarPreview) {
    sidebarPreview.innerHTML = currentCheckoutItems.map(item => `
      <div class="checkout-item-compact">
        <img src="${item.image}" alt="${item.name}">
        <div class="checkout-item-details">
          <strong>${item.name}</strong>
          <small>Qty: ${item.quantity} &bull; $${item.price.toFixed(2)} each</small>
        </div>
        <span class="checkout-item-total">$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join("");
  }

  if (reviewContainer) {
    reviewContainer.innerHTML = currentCheckoutItems.map(item => `
      <div class="checkout-review-item-row">
        <img src="${item.image}" alt="${item.name}">
        <div class="checkout-review-item-body">
          <strong>${item.name}</strong>
          <small>${item.specs || "Factory Sealed OEM Hardware"}</small>
          <div class="checkout-review-qty-price">
            <span>Quantity: <strong>${item.quantity}</strong></span>
            <span>Unit Price: <strong>$${item.price.toFixed(2)}</strong></span>
          </div>
        </div>
        <strong class="checkout-review-item-total">$${(item.price * item.quantity).toFixed(2)}</strong>
      </div>
    `).join("");
  }
}

/* --------------------------------------------------------------------------
   3. RECALCULATE TOTALS
   -------------------------------------------------------------------------- */
function recalculateCheckoutTotals() {
  const subtotal = currentCheckoutItems.reduce((acc, itm) => acc + (itm.price * itm.quantity), 0);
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

  if (shippingEl) {
    shippingEl.textContent = shippingFee === 0 ? "FREE" : `$${shippingFee.toFixed(2)}`;
  }

  if (taxEl) taxEl.textContent = `$${tax.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (totalEl) totalEl.textContent = `$${grandTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/* --------------------------------------------------------------------------
   4. STEP NAVIGATION & PROGRESS LOGIC
   -------------------------------------------------------------------------- */
function initStepNavigation() {
  const stepSections = {
    1: document.getElementById("checkout-step-shipping"),
    2: document.getElementById("checkout-step-delivery"),
    3: document.getElementById("checkout-step-payment"),
    4: document.getElementById("checkout-step-review")
  };

  const setStepActive = (stepNum) => {
    // Progress Bar circles
    for (let i = 1; i <= 4; i++) {
      const stepPill = document.getElementById(`prog-step-${i}`);
      const line = document.getElementById(`prog-line-${i}`);

      if (stepPill) {
        if (i < stepNum) {
          stepPill.className = "checkout-progress-step completed";
          stepPill.querySelector(".checkout-step-circle").textContent = "✓";
        } else if (i === stepNum) {
          stepPill.className = "checkout-progress-step active";
          stepPill.querySelector(".checkout-step-circle").textContent = String(i);
        } else {
          stepPill.className = "checkout-progress-step";
          stepPill.querySelector(".checkout-step-circle").textContent = String(i);
        }
      }

      if (line) {
        line.className = (i < stepNum) ? "checkout-progress-line completed" : "checkout-progress-line";
      }
    }

    // Scroll to current step
    const targetSection = stepSections[stepNum];
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Step 1 -> Step 2
  document.getElementById("btn-goto-step-2")?.addEventListener("click", () => {
    setStepActive(2);
  });

  // Step 2 -> Step 1 & Step 2 -> Step 3
  document.getElementById("btn-backto-step-1")?.addEventListener("click", () => {
    setStepActive(1);
  });
  document.getElementById("btn-goto-step-3")?.addEventListener("click", () => {
    setStepActive(3);
  });

  // Step 3 -> Step 2 & Step 3 -> Step 4
  document.getElementById("btn-backto-step-2")?.addEventListener("click", () => {
    setStepActive(2);
  });
  document.getElementById("btn-goto-step-4")?.addEventListener("click", () => {
    updateReviewSnapshots();
    setStepActive(4);
  });

  // Step 4 -> Step 3
  document.getElementById("btn-backto-step-3")?.addEventListener("click", () => {
    setStepActive(3);
  });

  // Review "Edit" buttons
  document.querySelectorAll(".checkout-edit-step-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      if (target === "shipping") setStepActive(1);
      if (target === "delivery") setStepActive(2);
      if (target === "payment") setStepActive(3);
    });
  });
}

/* --------------------------------------------------------------------------
   5. ADDRESS SELECTION & NEW ADDRESS FORM
   -------------------------------------------------------------------------- */
function initAddressSelection() {
  const cards = document.querySelectorAll(".checkout-addr-card");
  const toggleBtn = document.getElementById("btn-toggle-new-addr");
  const newAddrPanel = document.getElementById("checkout-new-addr-panel");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      const name = card.querySelector(".checkout-addr-name")?.textContent || "";
      const text = card.querySelector(".checkout-addr-text")?.textContent || "";
      selectedAddressText = `${name} • ${text.replace(/\n/g, ", ")}`;
    });
  });

  if (toggleBtn && newAddrPanel) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = newAddrPanel.style.display === "none";
      newAddrPanel.style.display = isHidden ? "block" : "none";
      toggleBtn.textContent = isHidden ? "- Hide New Address Form" : "+ Add a Different Address";
    });
  }
}

/* --------------------------------------------------------------------------
   6. DELIVERY METHOD SELECTION
   -------------------------------------------------------------------------- */
function initDeliveryMethodSelection() {
  const cards = document.querySelectorAll(".checkout-delivery-card");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      shippingFee = parseFloat(card.getAttribute("data-shipping")) || 0.00;
      const title = card.querySelector("strong")?.textContent || "Standard Delivery";
      selectedDeliveryText = title;

      recalculateCheckoutTotals();
    });
  });
}

/* --------------------------------------------------------------------------
   7. PAYMENT SELECTION & TABS
   -------------------------------------------------------------------------- */
function initPaymentSelection() {
  const tabs = document.querySelectorAll(".checkout-pay-tab");
  const cardPanel = document.getElementById("panel-card-payment");
  const codPanel = document.getElementById("panel-cod-payment");
  const walletPanel = document.getElementById("panel-wallet-payment");
  const placeBtnLabel = document.getElementById("final-place-btn-label");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const radio = tab.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      const type = tab.getAttribute("data-pay-type");
      selectedPaymentMethod = type;

      if (cardPanel) cardPanel.style.display = (type === "card") ? "block" : "none";
      if (codPanel) codPanel.style.display = (type === "cod") ? "block" : "none";
      if (walletPanel) walletPanel.style.display = (type === "wallet") ? "block" : "none";

      if (type === "card") {
        selectedPaymentText = "Credit Card ending in •••• 4242";
        if (placeBtnLabel) placeBtnLabel.textContent = "Place Order & Authorize Payment →";
      } else if (type === "cod") {
        selectedPaymentText = "Cash on Delivery (Pay upon arrival)";
        if (placeBtnLabel) placeBtnLabel.textContent = "Place Order & Deliver (COD) →";
      } else {
        selectedPaymentText = "Digital Mobile Wallet (Instant Pay)";
        if (placeBtnLabel) placeBtnLabel.textContent = "Authorize with Mobile Wallet →";
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. UPDATE REVIEW SNAPSHOTS
   -------------------------------------------------------------------------- */
function updateReviewSnapshots() {
  const destEl = document.getElementById("rev-dest-text");
  const speedEl = document.getElementById("rev-speed-text");
  const payEl = document.getElementById("rev-pay-text");

  if (destEl) destEl.textContent = selectedAddressText;
  if (speedEl) speedEl.textContent = selectedDeliveryText;
  if (payEl) payEl.textContent = selectedPaymentText;
}

/* --------------------------------------------------------------------------
   9. COUPON CODE
   -------------------------------------------------------------------------- */
function initCouponCode() {
  const couponInput = document.getElementById("chk-coupon-input");
  const applyBtn = document.getElementById("chk-apply-coupon-btn");

  if (!couponInput || !applyBtn) return;

  applyBtn.addEventListener("click", () => {
    const code = couponInput.value.trim().toUpperCase();
    if (code === "LUMEN10" || code === "PROMO10" || code === "BUILDER10") {
      const subtotal = currentCheckoutItems.reduce((acc, itm) => acc + (itm.price * itm.quantity), 0);
      discountAmount = subtotal * 0.10;
      recalculateCheckoutTotals();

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

/* --------------------------------------------------------------------------
   10. FINAL ORDER PLACEMENT & MODAL SIMULATION
   -------------------------------------------------------------------------- */
function initFinalOrderPlacement() {
  const placeBtn = document.getElementById("btn-place-final-order");
  const modal = document.getElementById("payment-processing-modal");

  if (!placeBtn) return;

  placeBtn.addEventListener("click", () => {
    if (modal) {
      modal.style.display = "flex";
    }

    // Clear shopping cart state if standard cart flow
    if (window.StoreState && typeof window.StoreState.clearCart === "function") {
      window.StoreState.clearCart();
    }

    // 1.5 second authorization simulation
    setTimeout(() => {
      window.location.href = "order-confirmation.html?id=ORD-1024";
    }, 1500);
  });
}
