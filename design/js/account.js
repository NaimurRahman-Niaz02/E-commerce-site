/**
 * LUMEN HARDWARE: CUSTOMER ACCOUNT SCRIPT
 * Minimal Vanilla JavaScript for tabs, modals, orders filtering, and address management.
 */

document.addEventListener("DOMContentLoaded", () => {
  initLogoutModal();
  initProfileTabs();
  initOrdersFilter();
  initAddressModals();
});

/* --------------------------------------------------------------------------
   1. LOGOUT CONFIRMATION MODAL
   -------------------------------------------------------------------------- */
function initLogoutModal() {
  const trigger = document.getElementById("account-logout-trigger");
  const modal = document.getElementById("logout-modal-backdrop");
  const closeBtn = document.getElementById("logout-modal-close");
  const cancelBtn = document.getElementById("logout-cancel-btn");

  if (!modal) return;

  const open = () => { modal.style.display = "flex"; };
  const close = () => { modal.style.display = "none"; };

  if (trigger) trigger.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  if (cancelBtn) cancelBtn.addEventListener("click", close);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
}

/* --------------------------------------------------------------------------
   2. PROFILE TABS SWITCHER (profile.html)
   -------------------------------------------------------------------------- */
function initProfileTabs() {
  const nav = document.getElementById("profile-sidebar-nav");
  if (!nav) return;

  const switchTab = (tabId) => {
    const panes = document.querySelectorAll(".profile-tab-pane");
    const navItems = nav.querySelectorAll("[data-tab]");

    panes.forEach(pane => {
      pane.classList.remove("active");
    });

    const targetPane = document.getElementById(`pane-${tabId}`);
    if (targetPane) {
      targetPane.classList.add("active");
    }

    navItems.forEach(item => {
      if (item.getAttribute("data-tab") === tabId) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  };

  nav.addEventListener("click", (e) => {
    const item = e.target.closest("[data-tab]");
    if (item) {
      const tabId = item.getAttribute("data-tab");
      switchTab(tabId);
    }
  });

  // Check URL hash on page load (e.g. #security, #reviews)
  if (window.location.hash) {
    const hash = window.location.hash.replace("#", "");
    switchTab(hash);
  }
}

/* --------------------------------------------------------------------------
   3. ORDERS STATUS FILTER & SEARCH (orders.html)
   -------------------------------------------------------------------------- */
function initOrdersFilter() {
  const tabsContainer = document.getElementById("orders-status-tabs");
  const searchInput = document.getElementById("orders-search-input");
  const cardsList = document.getElementById("orders-cards-list");

  if (!tabsContainer || !cardsList) return;

  const filterCards = () => {
    const activeTab = tabsContainer.querySelector(".orders-tab-btn.active");
    const status = activeTab ? activeTab.getAttribute("data-status") : "all";
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

    const cards = cardsList.querySelectorAll(".order-summary-card");
    cards.forEach(card => {
      const cardStatus = card.getAttribute("data-status");
      const cardText = card.textContent.toLowerCase();

      const matchesStatus = (status === "all" || cardStatus === status);
      const matchesSearch = (!query || cardText.includes(query));

      if (matchesStatus && matchesSearch) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  };

  tabsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".orders-tab-btn");
    if (btn) {
      tabsContainer.querySelectorAll(".orders-tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filterCards();
    }
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterCards);
  }
}

/* --------------------------------------------------------------------------
   4. ADDRESS MODALS (addresses.html)
   -------------------------------------------------------------------------- */
function initAddressModals() {
  const addBtn = document.getElementById("add-address-trigger-btn");
  const addrModal = document.getElementById("address-modal-backdrop");
  const addrClose = document.getElementById("address-modal-close");
  const addrCancel = document.getElementById("address-modal-cancel");
  const deleteModal = document.getElementById("delete-modal-backdrop");
  const deleteClose = document.getElementById("delete-modal-close");
  const deleteCancel = document.getElementById("delete-cancel-btn");
  const deleteConfirm = document.getElementById("delete-confirm-btn");
  const addrList = document.getElementById("addresses-cards-list");

  let cardToDelete = null;

  if (addBtn && addrModal) {
    addBtn.addEventListener("click", () => {
      document.getElementById("address-modal-title").textContent = "Add New Address";
      document.getElementById("address-form").reset();
      addrModal.style.display = "flex";
    });
  }

  if (addrClose) addrClose.addEventListener("click", () => { addrModal.style.display = "none"; });
  if (addrCancel) addrCancel.addEventListener("click", () => { addrModal.style.display = "none"; });

  // Handle Edit Address, Set Default, and Delete buttons
  if (addrList) {
    addrList.addEventListener("click", (e) => {
      // Edit button
      const editBtn = e.target.closest(".edit-address-btn");
      if (editBtn && addrModal) {
        document.getElementById("address-modal-title").textContent = "Edit Shipping Address";
        document.getElementById("addr-label-input").value = editBtn.getAttribute("data-label") || "";
        document.getElementById("addr-name-input").value = editBtn.getAttribute("data-name") || "";
        document.getElementById("addr-street-input").value = editBtn.getAttribute("data-street") || "";
        document.getElementById("addr-city-input").value = editBtn.getAttribute("data-city") || "";
        document.getElementById("addr-state-input").value = editBtn.getAttribute("data-state") || "";
        document.getElementById("addr-zip-input").value = editBtn.getAttribute("data-zip") || "";
        document.getElementById("addr-phone-input").value = editBtn.getAttribute("data-phone") || "";
        addrModal.style.display = "flex";
      }

      // Delete button
      const delBtn = e.target.closest(".delete-address-btn");
      if (delBtn && deleteModal) {
        const id = delBtn.getAttribute("data-id");
        cardToDelete = document.getElementById(id);
        deleteModal.style.display = "flex";
      }

      // Set Default button
      const defBtn = e.target.closest(".set-default-btn");
      if (defBtn) {
        if (window.UI && window.UI.showToast) {
          window.UI.showToast({
            title: "Default Address Updated",
            message: "This address will be used for future 1-click checkouts.",
            type: "success"
          });
        }
      }
    });
  }

  if (deleteClose) deleteClose.addEventListener("click", () => { deleteModal.style.display = "none"; });
  if (deleteCancel) deleteCancel.addEventListener("click", () => { deleteModal.style.display = "none"; });

  if (deleteConfirm && deleteModal) {
    deleteConfirm.addEventListener("click", () => {
      if (cardToDelete) {
        cardToDelete.remove();
        cardToDelete = null;
      }
      deleteModal.style.display = "none";
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Address Deleted",
          message: "Shipping address permanently removed.",
          type: "info"
        });
      }
    });
  }
}
