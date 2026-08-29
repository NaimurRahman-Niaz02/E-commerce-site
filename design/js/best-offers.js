/**
 * LUMEN HARDWARE: BEST OFFERS / SAVINGS HUB SCRIPT
 * Minimal Vanilla JavaScript for interactive deal finder and countdown timer.
 */

document.addEventListener("DOMContentLoaded", () => {
  initDealFinderFilter();
  initOffersCountdown();
});

/* --------------------------------------------------------------------------
   1. DEAL FINDER FILTER BUTTONS
   -------------------------------------------------------------------------- */
function initDealFinderFilter() {
  const container = document.getElementById("offers-finder-tags");
  const dealCards = document.querySelectorAll("#offers-deals-grid .product-card");

  if (!container || dealCards.length === 0) return;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".offers-finder-card");
    if (!btn) return;

    container.querySelectorAll(".offers-finder-card").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-deal-filter");

    dealCards.forEach(card => {
      const types = card.getAttribute("data-deal-type") || "";
      if (filter === "all" || types.includes(filter)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });

    if (window.UI && window.UI.showToast) {
      window.UI.showToast({
        title: "Deal Filter Applied",
        message: `Showing ${btn.querySelector('strong').textContent} deals.`,
        type: "info"
      });
    }
  });
}

/* --------------------------------------------------------------------------
   2. LIVE OFFERS COUNTDOWN TIMER
   -------------------------------------------------------------------------- */
function initOffersCountdown() {
  const timerEl = document.getElementById("offers-featured-timer");
  if (!timerEl) return;

  let totalSeconds = (6 * 3600) + (42 * 60) + 18;

  setInterval(() => {
    if (totalSeconds <= 0) {
      totalSeconds = 24 * 3600; // Reset
    }
    totalSeconds--;

    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const units = timerEl.querySelectorAll(".offers-timer-unit span");
    if (units.length === 3) {
      units[0].textContent = String(hrs).padStart(2, "0");
      units[1].textContent = String(mins).padStart(2, "0");
      units[2].textContent = String(secs).padStart(2, "0");
    }
  }, 1000);
}
