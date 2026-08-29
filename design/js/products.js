/**
 * LUMEN HARDWARE STORE: CATALOG INTERACTION SCRIPT
 * Minimal Vanilla JavaScript for interactive enhancements:
 * - Grid vs. List View Layout Toggle
 * - Main Catalog Search Box & Real-Time Filtering
 * - Mobile Filter Drawer Open / Close
 * - Live Price Range Slider & Input Synchronization
 * - Active Filter Chip Dismissal
 * - Category URL Parameter Breadcrumb & Pill Sync
 * - Product Compare Checkbox Interaction
 */

document.addEventListener("DOMContentLoaded", () => {
  initCatalogViewToggle();
  initCatalogMainSearch();
  initMobileFilterDrawer();
  initPriceRangeSlider();
  initActiveFilterChips();
  initCategoryParamSync();
  initCompareCheckboxes();
});

/* --------------------------------------------------------------------------
   1. GRID VS. LIST VIEW TOGGLE
   -------------------------------------------------------------------------- */
function initCatalogViewToggle() {
  const gridBtn = document.getElementById("view-grid-btn");
  const listBtn = document.getElementById("view-list-btn");
  const container = document.getElementById("catalog-products-container");

  if (!gridBtn || !listBtn || !container) return;

  gridBtn.addEventListener("click", () => {
    gridBtn.classList.add("active");
    listBtn.classList.remove("active");
    container.classList.remove("list-view");
    localStorage.setItem("lumen_catalog_view", "grid");
  });

  listBtn.addEventListener("click", () => {
    listBtn.classList.add("active");
    gridBtn.classList.remove("active");
    container.classList.add("list-view");
    localStorage.setItem("lumen_catalog_view", "list");
  });

  // Restore saved view preference
  const savedView = localStorage.getItem("lumen_catalog_view");
  if (savedView === "list") {
    listBtn.click();
  }
}

/* --------------------------------------------------------------------------
   2. MAIN CATALOG SEARCH BOX & REAL-TIME FILTERING
   -------------------------------------------------------------------------- */
function initCatalogMainSearch() {
  const searchInput = document.getElementById("catalog-main-search-input");
  const searchBtn = document.getElementById("catalog-main-search-btn");
  const tagChips = document.querySelectorAll(".catalog-search-tag-chip");
  const productCards = document.querySelectorAll(".catalog-product-grid .product-card");
  const resultsCount = document.getElementById("catalog-results-count");
  const emptyState = document.getElementById("catalog-empty-state");

  if (!searchInput || productCards.length === 0) return;

  const performSearch = (query) => {
    const q = query.toLowerCase().trim();
    let matchCount = 0;

    productCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const isMatch = !q || text.includes(q);

      if (isMatch) {
        card.style.display = "";
        matchCount++;
      } else {
        card.style.display = "none";
      }
    });

    // Update count display if present
    if (resultsCount) {
      resultsCount.textContent = `Showing 1–${matchCount} of ${matchCount} products`;
    }

    // Toggle empty state
    if (emptyState) {
      emptyState.style.display = matchCount === 0 ? "block" : "none";
    }
  };

  searchInput.addEventListener("input", (e) => {
    performSearch(e.target.value);
  });

  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      performSearch(searchInput.value);
    });
  }

  tagChips.forEach(chip => {
    chip.addEventListener("click", () => {
      const term = chip.getAttribute("data-search") || chip.textContent.trim();
      searchInput.value = term;
      performSearch(term);
      searchInput.focus();
    });
  });
}

/* --------------------------------------------------------------------------
   3. MOBILE FILTER DRAWER
   -------------------------------------------------------------------------- */
function initMobileFilterDrawer() {
  const openBtn = document.getElementById("mobile-filter-open-btn");
  const sidebar = document.getElementById("catalog-filter-sidebar");
  const applyBtn = document.getElementById("catalog-apply-btn");
  const resetBtn = document.getElementById("catalog-reset-btn");

  if (!openBtn || !sidebar) return;

  openBtn.addEventListener("click", () => {
    sidebar.classList.add("mobile-open");
    document.body.style.overflow = "hidden";
  });

  const closeSidebar = () => {
    sidebar.classList.remove("mobile-open");
    document.body.style.overflow = "";
  };

  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      closeSidebar();
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Filters Applied",
          message: "Updated product listing with selected specifications.",
          type: "success"
        });
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const chipsBox = document.getElementById("catalog-active-chips-box");
      if (chipsBox) {
        chipsBox.querySelectorAll(".catalog-filter-chip").forEach(c => c.remove());
      }
      closeSidebar();
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Filters Reset",
          message: "All search facets cleared.",
          type: "info"
        });
      }
    });
  }
}

/* --------------------------------------------------------------------------
   4. PRICE RANGE SLIDER & INPUT SYNCHRONIZATION
   -------------------------------------------------------------------------- */
function initPriceRangeSlider() {
  const slider = document.getElementById("catalog-price-slider");
  const curLabel = document.getElementById("catalog-price-cur");
  const maxInput = document.getElementById("catalog-price-max-input");

  if (!slider || !curLabel || !maxInput) return;

  slider.addEventListener("input", (e) => {
    const val = e.target.value;
    curLabel.textContent = `Max: $${Number(val).toLocaleString()}`;
    maxInput.value = val;
  });

  maxInput.addEventListener("input", (e) => {
    const val = Math.min(Math.max(Number(e.target.value) || 0, 0), 1500);
    slider.value = val;
    curLabel.textContent = `Max: $${val.toLocaleString()}`;
  });
}

/* --------------------------------------------------------------------------
   5. ACTIVE FILTER CHIPS DISMISSAL
   -------------------------------------------------------------------------- */
function initActiveFilterChips() {
  const chipsBox = document.getElementById("catalog-active-chips-box");
  const clearAllBtn = document.getElementById("clear-all-chips-btn");
  const clearFiltersLink = document.getElementById("catalog-clear-filters-btn");
  const emptyClearBtn = document.getElementById("catalog-empty-clear-btn");

  if (!chipsBox) return;

  chipsBox.addEventListener("click", (e) => {
    const chip = e.target.closest(".catalog-filter-chip");
    if (chip) {
      chip.remove();
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Filter Removed",
          message: `Removed ${chip.textContent.replace('×', '').trim()}`,
          type: "info"
        });
      }
    }
  });

  const clearAll = () => {
    chipsBox.querySelectorAll(".catalog-filter-chip").forEach(c => c.remove());
    if (window.UI && window.UI.showToast) {
      window.UI.showToast({
        title: "All Filters Cleared",
        message: "Showing all 1,248 catalog products.",
        type: "info"
      });
    }
  };

  if (clearAllBtn) clearAllBtn.addEventListener("click", clearAll);
  if (clearFiltersLink) clearFiltersLink.addEventListener("click", clearAll);
  if (emptyClearBtn) emptyClearBtn.addEventListener("click", clearAll);
}

/* --------------------------------------------------------------------------
   6. URL CATEGORY PARAMETER SYNC
   -------------------------------------------------------------------------- */
function initCategoryParamSync() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category");
  const breadcrumbEl = document.getElementById("breadcrumb-current-cat");

  if (!cat) return;

  const categoryNames = {
    "graphics-cards": "Graphics Cards (GPUs)",
    "processors": "Processors (CPUs)",
    "motherboards": "Motherboards",
    "memory": "DDR5 Memory (RAM)",
    "storage": "NVMe Storage & SSDs",
    "cooling": "AIO Liquid & Air Coolers",
    "cases": "PC Cases & Enclosures",
    "power-supplies": "Power Supplies (PSUs)",
    "displays": "Gaming & Studio Monitors",
    "keyboards": "Mechanical Keyboards",
    "mice": "Ultralight Gaming Mice",
    "audio": "Gaming & Studio Headsets",
    "networking": "Wi-Fi 7 Networking & Switches",
    "accessories": "Desk Accessories & Cables"
  };

  if (categoryNames[cat] && breadcrumbEl) {
    breadcrumbEl.textContent = categoryNames[cat];
    document.title = `${categoryNames[cat]} — LUMEN Technology`;
  }

  // Highlight matching quick category pill
  document.querySelectorAll(".catalog-cat-pill").forEach(pill => {
    const href = pill.getAttribute("href") || "";
    if (href.includes(`category=${cat}`)) {
      document.querySelectorAll(".catalog-cat-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
    }
  });
}

/* --------------------------------------------------------------------------
   7. PRODUCT COMPARISON CHECKBOX COUNTER
   -------------------------------------------------------------------------- */
function initCompareCheckboxes() {
  let compareList = [];

  document.addEventListener("change", (e) => {
    if (e.target && e.target.name === "compare") {
      const prodId = e.target.value;
      if (e.target.checked) {
        if (!compareList.includes(prodId)) compareList.push(prodId);
        if (window.UI && window.UI.showToast) {
          window.UI.showToast({
            title: "Added to Comparison",
            message: `${compareList.length} items ready to compare.`,
            type: "info"
          });
        }
      } else {
        compareList = compareList.filter(id => id !== prodId);
      }
    }
  });
}
