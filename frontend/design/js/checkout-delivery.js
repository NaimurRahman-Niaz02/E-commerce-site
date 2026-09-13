/**
 * LUMEN HARDWARE: CHECKOUT STAGE 01 — DELIVERY
 * Minimal Vanilla JavaScript for:
 * - Address selection & Add New Address toggle
 * - Edit address trigger & Delete address modal
 * - Delivery method selection with dynamic shipping price
 * - Flow A (Cart) vs Flow B (Buy Now) query parameter forwarding
 */

document.addEventListener("DOMContentLoaded", () => {
  initDeliveryFlow();
  initAddressSelection();
  initDeliveryMethodSelection();
  initDeleteAddressModal();
  initDeliverySubmit();
});

let currentCheckoutItems = [];
let selectedAddress = {
  name: "Alexander Rahman",
  phone: "+1 (555) 234-5678",
  street: "742 Evergreen Terrace, Apt 4B",
  city: "San Francisco, CA 94107",
  country: "United States"
};
let selectedShipping = {
  id: "standard",
  title: "Standard Carbon-Neutral Delivery",
  price: 0.00,
  estimate: "Sep 2 – Sep 4, 2026"
};

function initDeliveryFlow() {
  const urlParams = new URLSearchParams(window.location.search);
  const buyNowId = urlParams.get("buynow") || urlParams.get("id");
  const flowLabel = document.getElementById("checkout-flow-label");

  if (buyNowId) {
    const product = (window.MOCK_PRODUCTS && window.MOCK_PRODUCTS.find(p => p.id === buyNowId)) || {
      id: buyNowId,
      name: "ASUS ROG Strix GeForce RTX 5080 16GB GDDR7",
      price: 999.00,
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&auto=format&fit=crop&q=80"
    };

    currentCheckoutItems = [{
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image
    }];

    if (flowLabel) flowLabel.textContent = "Buy Now Direct (1 Item)";
  } else {
    currentCheckoutItems = [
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

    if (flowLabel) flowLabel.textContent = `Cart Flow (${currentCheckoutItems.length} Items)`;
  }

  renderDeliveryItemsPreview();
}

function renderDeliveryItemsPreview() {
  const container = document.getElementById("checkout-cart-items-preview");
  if (!container) return;

  container.innerHTML = currentCheckoutItems.map(item => `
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

function initAddressSelection() {
  const cards = document.querySelectorAll(".checkout-addr-card");
  const toggleBtn = document.getElementById("btn-toggle-new-addr");
  const newAddrPanel = document.getElementById("checkout-new-addr-panel");
  const destNamePreview = document.getElementById("deliv-dest-preview");
  const destAddrPreview = document.getElementById("deliv-addr-preview");

  cards.forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-edit-addr") || e.target.classList.contains("btn-delete-addr")) return;

      cards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      const name = card.querySelector(".checkout-addr-name")?.textContent || "";
      const text = card.querySelector(".checkout-addr-text")?.textContent || "";

      if (destNamePreview) destNamePreview.textContent = name;
      if (destAddrPreview) destAddrPreview.textContent = text.replace(/\n/g, ", ");
    });
  });

  if (toggleBtn && newAddrPanel) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = newAddrPanel.style.display === "none";
      newAddrPanel.style.display = isHidden ? "block" : "none";
      toggleBtn.textContent = isHidden ? "- Hide New Address Form" : "+ Add a New Address";
    });
  }

  // Edit address buttons
  document.querySelectorAll(".btn-edit-addr").forEach(btn => {
    btn.addEventListener("click", () => {
      if (newAddrPanel) {
        newAddrPanel.style.display = "block";
        newAddrPanel.scrollIntoView({ behavior: "smooth" });
        if (toggleBtn) toggleBtn.textContent = "- Hide New Address Form";
      }
    });
  });
}

function initDeliveryMethodSelection() {
  const cards = document.querySelectorAll(".checkout-delivery-card");
  const speedPreview = document.getElementById("deliv-speed-preview");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      const title = card.querySelector("strong")?.textContent || "Standard Delivery";
      const priceText = card.querySelector(".checkout-delivery-price")?.textContent || "FREE";
      
      if (speedPreview) {
        speedPreview.textContent = `${title} (${priceText})`;
      }
    });
  });
}

function initDeleteAddressModal() {
  const modal = document.getElementById("modal-delete-addr");
  const confirmBtn = document.getElementById("btn-confirm-del-addr");
  let targetCard = null;

  document.querySelectorAll(".btn-delete-addr").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      targetCard = btn.closest(".checkout-addr-card");
      if (modal) modal.style.display = "flex";
    });
  });

  document.querySelectorAll("[data-close-del]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (modal) modal.style.display = "none";
    });
  });

  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      if (targetCard) targetCard.remove();
      if (modal) modal.style.display = "none";
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Address Removed",
          message: "The saved shipping address was removed from your address book.",
          type: "info"
        });
      }
    });
  }
}

function initDeliverySubmit() {
  const btn = document.getElementById("btn-submit-delivery");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const buyNowId = urlParams.get("buynow") || urlParams.get("id");
    const nextUrl = buyNowId ? `checkout-review.html?buynow=${buyNowId}` : "checkout-review.html";
    window.location.href = nextUrl;
  });
}
