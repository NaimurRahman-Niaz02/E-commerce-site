/**
 * LUMEN HARDWARE: NEW ARRIVALS INTERACTION SCRIPT
 * Minimal Vanilla JavaScript for Coming Soon restock notification triggers.
 */

document.addEventListener("DOMContentLoaded", () => {
  initComingSoonNotify();
});

function initComingSoonNotify() {
  document.querySelectorAll(".notify-me-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const title = btn.getAttribute("data-product-title") || "upcoming hardware drop";
      
      btn.textContent = "✓ Registered";
      btn.classList.remove("btn-outline");
      btn.classList.add("btn-primary");
      btn.disabled = true;

      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Restock Alert Subscribed",
          message: `We will email you the moment ${title} is available to order.`,
          type: "success"
        });
      }
    });
  });
}
