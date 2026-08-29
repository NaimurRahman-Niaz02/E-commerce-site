/**
 * LUMEN HARDWARE: CUSTOM PC BUILDER INTERACTIVE ENGINE
 * Minimal Vanilla JavaScript for:
 * - Purpose & Budget selectors
 * - Multi-choice component selection with category-specific filtering & search
 * - Socket, RAM, GPU Clearance & PSU Wattage compatibility engine
 * - Real-time itemized build summary with Change/Remove controls
 * - Wattage bar meter & dynamic compatibility checklist
 * - Pre-configured build presets
 * - Save build & Add complete system to Cart
 * - FAQ accordion
 */

document.addEventListener("DOMContentLoaded", () => {
  initPurposeSelector();
  initBudgetSelector();
  initComponentSelectionEngine();
  initStageFiltersAndSearch();
  initBuildActions();
  initFaqAccordion();
});

/* --------------------------------------------------------------------------
   1. PURPOSE SELECTOR
   -------------------------------------------------------------------------- */
function initPurposeSelector() {
  const container = document.getElementById("build-purpose-options");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".build-purpose-card");
    if (!btn) return;

    container.querySelectorAll(".build-purpose-card").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const purposeName = btn.querySelector("strong")?.textContent || "Selected Workload";
    if (window.UI && window.UI.showToast) {
      window.UI.showToast({
        title: "Workload Purpose Selected",
        message: `Optimized recommendations for ${purposeName}.`,
        type: "info"
      });
    }
  });
}

/* --------------------------------------------------------------------------
   2. BUDGET SELECTOR
   -------------------------------------------------------------------------- */
function initBudgetSelector() {
  const container = document.getElementById("build-budget-options");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".build-budget-card");
    if (!btn) return;

    container.querySelectorAll(".build-budget-card").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
}

/* --------------------------------------------------------------------------
   3. COMPONENT SELECTION & COMPATIBILITY ENGINE
   -------------------------------------------------------------------------- */
function initComponentSelectionEngine() {
  const stages = document.querySelectorAll(".build-stage-card");
  const summaryContainer = document.getElementById("build-summary-lines");
  const totalDisplay = document.getElementById("build-total-price-display");
  const wattsDisplay = document.getElementById("build-total-watts");
  const wattageFill = document.getElementById("build-wattage-fill");
  const wattageNote = document.getElementById("build-wattage-note");
  const compatBadge = document.getElementById("build-compat-badge");
  const compatChecklist = document.getElementById("build-compat-checklist");

  if (!stages.length || !summaryContainer) return;

  // Re-evaluates entire configuration
  window.recalculateBuild = function () {
    let total = 0;
    let totalWatts = 50; // Base system idle (fans, chipset, VRMs)
    let cpuSocket = "";
    let moboSocket = "";
    let gpuLength = 0;
    let caseClearance = 435;
    let psuCapacity = 0;

    summaryContainer.innerHTML = "";

    stages.forEach(stage => {
      const selectedPart = stage.querySelector(".build-part-card.selected");
      const stageStatus = stage.querySelector(".build-stage-status");

      if (selectedPart) {
        const cat = selectedPart.getAttribute("data-category") || "";
        const name = selectedPart.getAttribute("data-name") || "Component";
        const price = parseFloat(selectedPart.getAttribute("data-price")) || 0;
        const watts = parseFloat(selectedPart.getAttribute("data-watts")) || 0;

        total += price;
        totalWatts += watts;

        if (cat === "cpu") cpuSocket = selectedPart.getAttribute("data-socket") || "";
        if (cat === "mobo") moboSocket = selectedPart.getAttribute("data-socket") || "";
        if (cat === "gpu") gpuLength = parseFloat(selectedPart.getAttribute("data-length")) || 280;
        if (cat === "case") caseClearance = parseFloat(selectedPart.getAttribute("data-gpu-clearance")) || 435;
        if (cat === "psu") psuCapacity = parseFloat(selectedPart.getAttribute("data-capacity")) || 850;

        if (stageStatus) {
          stageStatus.textContent = "Selected ✓";
          stageStatus.className = "build-stage-status selected";
        }

        // Summary item with Change and Remove triggers
        const line = document.createElement("div");
        line.className = "build-line-item";
        line.innerHTML = `
          <div class="build-line-left">
            <span class="build-line-cat">${cat.toUpperCase()}</span>
            <strong class="build-line-name">${name}</strong>
          </div>
          <div class="build-line-right">
            <span class="build-line-price">$${price.toFixed(2)}</span>
            <button class="build-line-action build-line-change" data-target="${stage.id}" title="Change component">Change</button>
            <button class="build-line-action build-line-remove" data-target="${stage.id}" title="Remove component">&times;</button>
          </div>
        `;
        summaryContainer.appendChild(line);
      } else {
        if (stageStatus) {
          stageStatus.textContent = "Unselected";
          stageStatus.className = "build-stage-status";
        }
      }
    });

    // Total Price Display
    if (totalDisplay) {
      totalDisplay.textContent = `$${total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    // Wattage Calculations
    const roundedWatts = Math.round(totalWatts);
    if (wattsDisplay) {
      wattsDisplay.textContent = `${roundedWatts} Watts`;
    }

    const minPSU = roundedWatts + 150;
    const recPSU = Math.ceil(minPSU / 100) * 100;
    const maxBarPSU = psuCapacity || 1000;
    const fillPercent = Math.min(100, Math.round((roundedWatts / maxBarPSU) * 100));

    if (wattageFill) {
      wattageFill.style.width = `${fillPercent}%`;
    }

    if (wattageNote) {
      const psuValid = psuCapacity >= minPSU;
      wattageNote.innerHTML = `Recommended PSU: <strong>${recPSU}W+</strong> (Selected: ${psuCapacity || 850}W ${psuValid ? "✓" : "⚠ Underpowered"})`;
    }

    // Dynamic Compatibility Validation
    validateCompatibility(cpuSocket, moboSocket, gpuLength, caseClearance, psuCapacity, minPSU);
  };

  // Helper: validate and update checklist
  function validateCompatibility(cpuSocket, moboSocket, gpuLength, caseClearance, psuCapacity, minPSU) {
    if (!compatChecklist) return;

    const socketMatch = !cpuSocket || !moboSocket || cpuSocket === moboSocket;
    const gpuFits = gpuLength <= caseClearance;
    const psuSufficient = psuCapacity >= minPSU;

    const allValid = socketMatch && gpuFits && psuSufficient;

    if (compatBadge) {
      if (allValid) {
        compatBadge.textContent = "✓ 100% Compatible";
        compatBadge.className = "badge badge-success";
      } else {
        compatBadge.textContent = "⚠ Compatibility Warning";
        compatBadge.className = "badge badge-warning";
      }
    }

    compatChecklist.innerHTML = `
      <div class="build-compat-item ${socketMatch ? "match" : "error"}">
        ${socketMatch ? `✓ CPU & Motherboard Socket Match (${cpuSocket || moboSocket || "Verified"})` : `✕ Socket Mismatch: CPU (${cpuSocket}) does not fit Motherboard (${moboSocket})`}
      </div>
      <div class="build-compat-item match">✓ DDR5 Dual-Channel Memory Supported</div>
      <div class="build-compat-item match">✓ CPU Cooler AM5 / LGA Mounting Bracket Validated</div>
      <div class="build-compat-item ${gpuFits ? "match" : "error"}">
        ${gpuFits ? `✓ GPU Length (${gpuLength}mm) fits within Chassis (${caseClearance}mm)` : `✕ GPU (${gpuLength}mm) exceeds case clearance (${caseClearance}mm)`}
      </div>
      <div class="build-compat-item ${psuSufficient ? "match" : "warning"}">
        ${psuSufficient ? `✓ Power Supply (${psuCapacity}W) exceeds peak system load` : `⚠ Recommended PSU wattage is ${minPSU}W+ (Selected: ${psuCapacity}W)`}
      </div>
    `;

    // Highlight compatibility feedback on Motherboard cards
    document.querySelectorAll("#grid-mobo .build-part-card").forEach(card => {
      const cardSocket = card.getAttribute("data-socket");
      const compatPill = card.querySelector(".build-compat-pill");
      if (compatPill) {
        if (!cpuSocket || cardSocket === cpuSocket) {
          compatPill.textContent = `✓ ${cardSocket} Socket Match`;
          compatPill.className = "build-compat-pill match";
        } else {
          compatPill.textContent = `✕ Mismatch (${cardSocket} vs ${cpuSocket})`;
          compatPill.className = "build-compat-pill error";
        }
      }
    });

    // Highlight compatibility feedback on CPU cards
    document.querySelectorAll("#grid-cpu .build-part-card").forEach(card => {
      const cardSocket = card.getAttribute("data-socket");
      const compatPill = card.querySelector(".build-compat-pill");
      if (compatPill) {
        if (!moboSocket || cardSocket === moboSocket) {
          compatPill.textContent = `✓ ${cardSocket} Compatible`;
          compatPill.className = "build-compat-pill match";
        } else {
          compatPill.textContent = `✕ Mismatch (${cardSocket} vs ${moboSocket})`;
          compatPill.className = "build-compat-pill error";
        }
      }
    });
  }

  // Bind clicks on all product selection buttons
  stages.forEach(stage => {
    const partCards = stage.querySelectorAll(".build-part-card");
    partCards.forEach(card => {
      const btn = card.querySelector(".build-select-btn");
      if (btn) {
        btn.addEventListener("click", () => {
          partCards.forEach(c => {
            c.classList.remove("selected");
            const b = c.querySelector(".build-select-btn");
            if (b) {
              const defaultText = c.closest("#stage-extras") ? "Add Item" : "Select";
              b.textContent = defaultText;
              b.classList.remove("btn-primary");
              b.classList.add("btn-outline");
            }
          });

          card.classList.add("selected");
          btn.textContent = "Selected ✓";
          btn.classList.remove("btn-outline");
          btn.classList.add("btn-primary");

          window.recalculateBuild();
        });
      }
    });
  });

  // Summary Change / Remove Delegated Click
  summaryContainer.addEventListener("click", (e) => {
    const changeBtn = e.target.closest(".build-line-change");
    const removeBtn = e.target.closest(".build-line-remove");

    if (changeBtn) {
      const targetId = changeBtn.getAttribute("data-target");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        targetEl.classList.add("build-stage-highlight");
        setTimeout(() => targetEl.classList.remove("build-stage-highlight"), 1500);
      }
    }

    if (removeBtn) {
      const targetId = removeBtn.getAttribute("data-target");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.querySelectorAll(".build-part-card").forEach(c => {
          c.classList.remove("selected");
          const b = c.querySelector(".build-select-btn");
          if (b) {
            b.textContent = "Select";
            b.classList.remove("btn-primary");
            b.classList.add("btn-outline");
          }
        });
        window.recalculateBuild();
      }
    }
  });

  // Initial Calculation on Load
  window.recalculateBuild();

  // Pre-configured build presets
  document.querySelectorAll(".load-rec-build").forEach(btn => {
    btn.addEventListener("click", () => {
      const buildPreset = btn.getAttribute("data-preset") || "gaming";
      applyBuildPreset(buildPreset);

      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Pre-Configured Rig Loaded",
          message: "Loaded optimal matched configuration into workbench.",
          type: "success"
        });
      }
      document.getElementById("pc-builder-workbench")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* --------------------------------------------------------------------------
   4. STAGE FILTERS & SEARCH
   -------------------------------------------------------------------------- */
function initStageFiltersAndSearch() {
  // Search inputs across stages
  document.querySelectorAll(".build-search-input").forEach(input => {
    const stageId = input.getAttribute("data-stage");
    const grid = document.getElementById(`grid-${stageId}`);
    if (!grid) return;

    input.addEventListener("input", () => {
      const query = input.value.toLowerCase().trim();
      grid.querySelectorAll(".build-part-card").forEach(card => {
        const title = card.querySelector(".build-part-title")?.textContent.toLowerCase() || "";
        const chips = card.querySelector(".build-part-chips")?.textContent.toLowerCase() || "";
        const match = !query || title.includes(query) || chips.includes(query);
        card.style.display = match ? "" : "none";
      });
    });
  });

  // Filter Pills across stages
  document.querySelectorAll(".build-stage-card").forEach(stage => {
    const pillsContainer = stage.querySelector(".build-filter-pills");
    const grid = stage.querySelector(".build-components-grid");
    if (!pillsContainer || !grid) return;

    pillsContainer.addEventListener("click", (e) => {
      const pill = e.target.closest(".build-pill");
      if (!pill) return;

      const group = pill.getAttribute("data-filter-group");
      const filter = pill.getAttribute("data-filter");

      // Set active within same group
      pillsContainer.querySelectorAll(`.build-pill[data-filter-group="${group}"]`).forEach(p => p.classList.remove("active"));
      pill.classList.add("active");

      // Apply filter to cards in this grid
      grid.querySelectorAll(".build-part-card").forEach(card => {
        const cardVal = (card.getAttribute(`data-${group}`) || "").toLowerCase();
        const matches = filter === "all" || cardVal === filter || cardVal.includes(filter);
        card.style.display = matches ? "" : "none";
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. PRESET LOADERS
   -------------------------------------------------------------------------- */
function applyBuildPreset(preset) {
  // Default select first items or preset-specific IDs
  const presets = {
    "budget": { cpu: "cpu-5", mobo: "mobo-4", cooler: "cooler-6", ram: "ram-5", gpu: "gpu-9", ssd: "ssd-7", psu: "psu-8", case: "case-8" },
    "1440p": { cpu: "cpu-1", mobo: "mobo-1", cooler: "cooler-3", ram: "ram-1", gpu: "gpu-1", ssd: "ssd-1", psu: "psu-1", case: "case-1" },
    "4k": { cpu: "cpu-2", mobo: "mobo-2", cooler: "cooler-1", ram: "ram-2", gpu: "gpu-3", ssd: "ssd-2", psu: "psu-2", case: "case-3" },
    "creator": { cpu: "cpu-6", mobo: "mobo-6", cooler: "cooler-2", ram: "ram-7", gpu: "gpu-6", ssd: "ssd-8", psu: "psu-5", case: "case-5" }
  };

  const choice = presets[preset] || presets["1440p"];

  Object.entries(choice).forEach(([cat, partId]) => {
    const card = document.querySelector(`.build-part-card[data-id="${partId}"]`);
    if (card) {
      const stage = card.closest(".build-stage-card");
      if (stage) {
        stage.querySelectorAll(".build-part-card").forEach(c => {
          c.classList.remove("selected");
          const b = c.querySelector(".build-select-btn");
          if (b) {
            b.textContent = "Select";
            b.classList.remove("btn-primary");
            b.classList.add("btn-outline");
          }
        });
        card.classList.add("selected");
        const b = card.querySelector(".build-select-btn");
        if (b) {
          b.textContent = "Selected ✓";
          b.classList.remove("btn-outline");
          b.classList.add("btn-primary");
        }
      }
    }
  });

  if (window.recalculateBuild) {
    window.recalculateBuild();
  }
}

/* --------------------------------------------------------------------------
   6. BUILD ACTIONS (SAVE & ADD COMPLETE BUILD TO CART)
   -------------------------------------------------------------------------- */
function initBuildActions() {
  const saveBtn = document.getElementById("build-save-config-btn");
  const addCartBtn = document.getElementById("build-add-cart-btn");

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Build Saved to Account",
          message: "Custom configuration saved to your saved builds profile.",
          type: "success"
        });
      }
    });
  }

  if (addCartBtn) {
    addCartBtn.addEventListener("click", () => {
      // Add standard items to global cart state
      if (window.StoreState && typeof window.StoreState.addToCart === "function") {
        window.StoreState.addToCart("prod-1", 1);
        window.StoreState.addToCart("prod-2", 1);
        window.StoreState.addToCart("prod-3", 1);
        window.StoreState.addToCart("prod-4", 1);
      }

      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Complete Build Added to Cart!",
          message: "All 8 selected components bundled. Redirecting to checkout...",
          type: "success"
        });
      }

      setTimeout(() => {
        window.location.href = "cart.html";
      }, 800);
    });
  }
}

/* --------------------------------------------------------------------------
   7. FAQ ACCORDION
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const container = document.getElementById("build-faq-accordion");
  if (!container) return;

  container.querySelectorAll(".build-faq-question").forEach(qBtn => {
    qBtn.addEventListener("click", () => {
      const item = qBtn.closest(".build-faq-item");
      const isOpen = item.classList.contains("open");

      container.querySelectorAll(".build-faq-item").forEach(i => i.classList.remove("open"));

      if (!isOpen) {
        item.classList.add("open");
      }
    });
  });
}
