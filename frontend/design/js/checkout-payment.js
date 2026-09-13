/**
 * LUMEN HARDWARE: CHECKOUT STAGE 03 — PAYMENT
 * Minimal Vanilla JavaScript for:
 * - Payment method switching (Card, COD, Mobile Wallet)
 * - Safe card input formatting
 * - Dynamic button label based on method
 * - Processing state modal & redirect to confirmation
 */

document.addEventListener("DOMContentLoaded", () => {
  initPaymentTabs();
  initCardFormatting();
  initPaymentSubmit();
  initPaymentFlow();
});

let currentPaymentItems = [];

function initPaymentFlow() {
  const urlParams = new URLSearchParams(window.location.search);
  const buyNowId = urlParams.get("buynow") || urlParams.get("id");
  const flowLabel = document.getElementById("checkout-flow-label");
  const preview = document.getElementById("checkout-cart-items-preview");

  if (buyNowId) {
    const product = (window.MOCK_PRODUCTS && window.MOCK_PRODUCTS.find(p => p.id === buyNowId)) || {
      id: buyNowId,
      name: "ASUS ROG Strix GeForce RTX 5080 16GB GDDR7",
      price: 999.00,
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&auto=format&fit=crop&q=80"
    };

    currentPaymentItems = [{
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image
    }];

    if (flowLabel) flowLabel.textContent = "Buy Now Direct (1 Item)";
  } else {
    currentPaymentItems = [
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

    if (flowLabel) flowLabel.textContent = `Cart Flow (${currentPaymentItems.length} Items)`;
  }

  if (preview) {
    preview.innerHTML = currentPaymentItems.map(item => `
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
}

function initPaymentTabs() {
  const tabs = document.querySelectorAll(".checkout-pay-tab");
  const cardPanel = document.getElementById("panel-card-payment");
  const codPanel = document.getElementById("panel-cod-payment");
  const walletPanel = document.getElementById("panel-wallet-payment");
  const btnLabel = document.getElementById("payment-btn-label");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const radio = tab.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      const type = tab.getAttribute("data-pay-type");

      if (cardPanel) cardPanel.style.display = (type === "card") ? "block" : "none";
      if (codPanel) codPanel.style.display = (type === "cod") ? "block" : "none";
      if (walletPanel) walletPanel.style.display = (type === "wallet") ? "block" : "none";

      if (btnLabel) {
        if (type === "card") {
          btnLabel.textContent = "Pay $1,588.90 & Complete Order →";
        } else if (type === "cod") {
          btnLabel.textContent = "Place Order & Deliver (COD) →";
        } else {
          btnLabel.textContent = "Authorize with Mobile Wallet →";
        }
      }
    });
  });
}

function initCardFormatting() {
  const cardNum = document.getElementById("chk-card-num");
  const cardExp = document.getElementById("chk-card-exp");

  if (cardNum) {
    cardNum.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "");
      val = val.substring(0, 16);
      val = val.replace(/(.{4})/g, "$1 ").trim();
      e.target.value = val;
    });
  }

  if (cardExp) {
    cardExp.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "");
      if (val.length >= 2) {
        val = val.substring(0, 2) + "/" + val.substring(2, 4);
      }
      e.target.value = val.substring(0, 5);
    });
  }
}

function initPaymentSubmit() {
  const submitBtn = document.getElementById("btn-submit-payment");
  const modal = document.getElementById("payment-processing-modal");

  if (!submitBtn) return;

  submitBtn.addEventListener("click", () => {
    if (modal) modal.style.display = "flex";

    // Clear shopping cart state if Cart flow
    if (window.StoreState && typeof window.StoreState.clearCart === "function") {
      window.StoreState.clearCart();
    }

    // 1.5s simulated gateway authorization
    setTimeout(() => {
      window.location.href = "order-confirmation.html?id=ORD-1024";
    }, 1500);
  });
}
