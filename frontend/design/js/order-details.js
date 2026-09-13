/**
 * LUMEN HARDWARE: ORDER DETAILS ENGINE
 * Minimal Vanilla JavaScript for:
 * - Tracking modal open/close
 * - Invoice modal open/close
 * - Cancel order flow & status update
 * - Return request submission
 */

document.addEventListener("DOMContentLoaded", () => {
  initOrderDetailsModals();
  initCancelOrderFlow();
  initReturnRequestFlow();
});

/* --------------------------------------------------------------------------
   1. MODALS CONTROLLER
   -------------------------------------------------------------------------- */
function initOrderDetailsModals() {
  const openTrackingBtn = document.getElementById("btn-open-tracking");
  const openInvoiceBtn = document.getElementById("btn-open-invoice");
  const openCancelBtn = document.getElementById("btn-open-cancel");
  const openReturnBtn = document.getElementById("btn-open-return");

  const modalTracking = document.getElementById("modal-tracking");
  const modalInvoice = document.getElementById("modal-invoice");
  const modalCancel = document.getElementById("modal-cancel");
  const modalReturn = document.getElementById("modal-return");

  if (openTrackingBtn && modalTracking) {
    openTrackingBtn.addEventListener("click", () => modalTracking.style.display = "flex");
  }

  if (openInvoiceBtn && modalInvoice) {
    openInvoiceBtn.addEventListener("click", () => modalInvoice.style.display = "flex");
  }

  if (openCancelBtn && modalCancel) {
    openCancelBtn.addEventListener("click", () => modalCancel.style.display = "flex");
  }

  if (openReturnBtn && modalReturn) {
    openReturnBtn.addEventListener("click", () => modalReturn.style.display = "flex");
  }

  // Close modals
  document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-close-modal");
      const target = document.getElementById(modalId);
      if (target) target.style.display = "none";
    });
  });

  // Click outside backdrop to close
  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("checkout-modal-backdrop")) {
      e.target.style.display = "none";
    }
  });
}

/* --------------------------------------------------------------------------
   2. CANCEL ORDER FLOW
   -------------------------------------------------------------------------- */
function initCancelOrderFlow() {
  const confirmBtn = document.getElementById("btn-confirm-cancel");
  const modalCancel = document.getElementById("modal-cancel");
  const statusBadge = document.getElementById("order-status-badge");
  const cancelTriggerBtn = document.getElementById("btn-open-cancel");

  if (!confirmBtn) return;

  confirmBtn.addEventListener("click", () => {
    if (modalCancel) modalCancel.style.display = "none";

    if (statusBadge) {
      statusBadge.textContent = "Cancelled (Refund Processed)";
      statusBadge.className = "badge badge-error";
    }

    if (cancelTriggerBtn) {
      cancelTriggerBtn.disabled = true;
      cancelTriggerBtn.textContent = "Order Cancelled";
      cancelTriggerBtn.classList.add("btn-disabled");
    }

    if (window.UI && window.UI.showToast) {
      window.UI.showToast({
        title: "Order Cancelled Successfully",
        message: "Your payment of $1,588.90 has been refunded to your original card ending in 4242.",
        type: "info"
      });
    }
  });
}

/* --------------------------------------------------------------------------
   3. RETURN / RMA REQUEST FLOW
   -------------------------------------------------------------------------- */
function initReturnRequestFlow() {
  const submitReturnBtn = document.getElementById("btn-submit-return");
  const modalReturn = document.getElementById("modal-return");
  const returnTriggerBtn = document.getElementById("btn-open-return");

  if (!submitReturnBtn) return;

  submitReturnBtn.addEventListener("click", () => {
    if (modalReturn) modalReturn.style.display = "none";

    if (returnTriggerBtn) {
      returnTriggerBtn.textContent = "✓ RMA #RMA-8492 Active";
      returnTriggerBtn.classList.remove("btn-ghost");
      returnTriggerBtn.classList.add("btn-secondary");
      returnTriggerBtn.disabled = true;
    }

    if (window.UI && window.UI.showToast) {
      window.UI.showToast({
        title: "Return RMA Request Submitted",
        message: "Pre-paid FedEx return shipping label has been dispatched to your email.",
        type: "success"
      });
    }
  });
}
