/**
 * LUMEN HARDWARE STORE: GLOBAL CLIENT ENTRYPOINT
 * Minimal Vanilla JavaScript for interactive enhancements:
 * - 1-Slide-at-a-time Hero Specials Carousel (3-second auto-rotation, pause on hover)
 * - Flash Deals Countdown Timer
 * - Instant Header Search Autocomplete
 * - Mobile Navigation Drawer
 * - Header Cart & Wishlist Indicators & Delegated Actions
 */

document.addEventListener("DOMContentLoaded", () => {
  initHeaderBadges();
  initAnnouncementBar();
  initSearchAutocomplete();
  initMobileDrawer();
  initHeroSlider();
  initFlashDealTimer();
  initDelegatedInteractions();
  initHeaderScrollEffect();
});

/* --------------------------------------------------------------------------
   1. CART & WISHLIST HEADER BADGES
   -------------------------------------------------------------------------- */
function initHeaderBadges() {
  const updateBadges = () => {
    if (!window.StoreState) return;
    const cartCount = window.StoreState.getCartCount();
    const wishlistCount = window.StoreState.getWishlistCount();

    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = cartCount;
      el.style.display = cartCount > 0 ? "flex" : "none";
    });

    document.querySelectorAll("[data-wishlist-count]").forEach((el) => {
      el.textContent = wishlistCount;
      el.style.display = wishlistCount > 0 ? "flex" : "none";
    });
  };

  updateBadges();
  window.addEventListener("cart:updated", updateBadges);
  window.addEventListener("wishlist:updated", updateBadges);
}

/* --------------------------------------------------------------------------
   2. STICKY HEADER SCROLL EFFECT
   -------------------------------------------------------------------------- */
function initHeaderScrollEffect() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. ANNOUNCEMENT BAR DISMISSAL
   -------------------------------------------------------------------------- */
function initAnnouncementBar() {
  const bar = document.querySelector(".announcement-bar");
  const closeBtn = document.querySelector(".announcement-close");
  if (!bar || !closeBtn) return;

  if (sessionStorage.getItem("announcement_dismissed") === "true") {
    bar.style.display = "none";
  }

  closeBtn.addEventListener("click", () => {
    bar.style.display = "none";
    sessionStorage.setItem("announcement_dismissed", "true");
  });
}

/* --------------------------------------------------------------------------
   4. SEARCH AUTOCOMPLETE & LIVE DROPDOWN
   -------------------------------------------------------------------------- */
function initSearchAutocomplete() {
  const searchContainers = document.querySelectorAll(".header-search, .mobile-search-bar");

  searchContainers.forEach((container) => {
    const input = container.querySelector("input[type='search'], input[type='text']");
    const panel = container.querySelector(".search-suggestions-panel");
    if (!input || !panel) return;

    const isInsidePages = window.location.pathname.includes("/pages/") || window.location.pathname.includes("/admin/");
    const basePath = isInsidePages ? "../" : "./";

    input.addEventListener("focus", () => {
      renderSuggestions(input.value.trim(), panel, basePath);
      panel.classList.add("active");
    });

    input.addEventListener("input", (e) => {
      renderSuggestions(e.target.value.trim(), panel, basePath);
      panel.classList.add("active");
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        window.location.href = `${basePath}pages/search.html?q=${encodeURIComponent(input.value.trim())}`;
      }
    });

    document.addEventListener("click", (e) => {
      if (!container.contains(e.target)) {
        panel.classList.remove("active");
      }
    });
  });
}

function renderSuggestions(query, panel, basePath) {
  if (!window.MOCK_PRODUCTS) return;

  if (!query) {
    // Show popular hardware categories
    panel.innerHTML = `
      <div class="suggestion-section-title">Popular Hardware Categories</div>
      <div class="suggestion-list">
        <a href="${basePath}pages/products.html?category=graphics-cards" class="suggestion-item">
          <span>🎮</span><span>Graphics Cards (NVIDIA & AMD)</span>
        </a>
        <a href="${basePath}pages/products.html?category=processors" class="suggestion-item">
          <span>⚡</span><span>Processors (Intel & AMD Ryzen)</span>
        </a>
        <a href="${basePath}pages/products.html?category=storage" class="suggestion-item">
          <span>💾</span><span>PCIe Gen5 NVMe SSDs</span>
        </a>
        <a href="${basePath}pages/products.html?category=displays" class="suggestion-item">
          <span>📺</span><span>4K & OLED Gaming Displays</span>
        </a>
      </div>
    `;
    return;
  }

  const matchingProducts = window.MOCK_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.brand.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  if (matchingProducts.length === 0) {
    panel.innerHTML = `
      <div style="padding: 12px; text-align: center; color: var(--color-text-muted); font-size: 0.85rem;">
        No hardware matches for "<strong>${query}</strong>"
      </div>
    `;
    return;
  }

  panel.innerHTML = `
    <div class="suggestion-section-title">Hardware matching "${query}"</div>
    <div class="suggestion-list">
      ${matchingProducts.map(p => `
        <a href="${basePath}pages/product-details.html?id=${p.id}" class="suggestion-product">
          <img src="${p.images[0]}" alt="${p.name}">
          <div>
            <div style="font-weight:600; color:var(--color-text-primary); font-size:0.85rem;">${p.name}</div>
            <div style="font-size:0.8rem; color:var(--color-accent); font-weight:700;">$${p.price.toFixed(2)}</div>
          </div>
        </a>
      `).join("")}
    </div>
    <div style="border-top:1px solid var(--color-border); padding-top:8px; text-align:center;">
      <a href="${basePath}pages/search.html?q=${encodeURIComponent(query)}" style="font-size:0.8rem; font-weight:600; color:var(--color-accent);">
        View all search results &rarr;
      </a>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   5. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const openBtns = document.querySelectorAll(".menu-toggle");
  const backdrop = document.querySelector(".mobile-drawer-backdrop");
  const closeBtn = document.querySelector(".drawer-close");

  if (!backdrop) return;

  const openDrawer = () => {
    backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    backdrop.classList.remove("active");
    document.body.style.overflow = "";
  };

  openBtns.forEach(b => b.addEventListener("click", openDrawer));
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeDrawer();
  });
}

/* --------------------------------------------------------------------------
   6. HERO SPECIALS CAROUSEL (1-SLIDE AT A TIME, 3-SECOND ROTATION)
   -------------------------------------------------------------------------- */
function initHeroSlider() {
  const track = document.getElementById("home-hero-track");
  const slides = document.querySelectorAll(".home-hero-slide");
  const dots = document.querySelectorAll(".home-hero-dot");
  const prevBtn = document.getElementById("home-hero-prev-btn");
  const nextBtn = document.getElementById("home-hero-next-btn");
  const viewport = document.getElementById("home-hero-viewport");

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  let autoplayTimer = null;

  const updateSlide = (newIndex) => {
    currentIndex = (newIndex + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentIndex);
    });
  };

  const startAutoplay = () => {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      updateSlide(currentIndex + 1);
    }, 3000); // 3-second rotation
  };

  const stopAutoplay = () => {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  };

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      updateSlide(currentIndex + 1);
      startAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      updateSlide(currentIndex - 1);
      startAutoplay();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-index"), 10);
      if (!isNaN(idx)) {
        updateSlide(idx);
        startAutoplay();
      }
    });
  });

  // Pause on hover
  if (viewport) {
    viewport.addEventListener("mouseenter", stopAutoplay);
    viewport.addEventListener("mouseleave", startAutoplay);

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    viewport.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    }, { passive: true });

    viewport.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) {
        updateSlide(currentIndex + 1); // Swipe left -> Next
      } else if (touchEndX - touchStartX > 50) {
        updateSlide(currentIndex - 1); // Swipe right -> Prev
      }
      startAutoplay();
    }, { passive: true });
  }

  startAutoplay();
}

/* --------------------------------------------------------------------------
   7. FLASH DEALS LIVE COUNTDOWN TIMER
   -------------------------------------------------------------------------- */
function initFlashDealTimer() {
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  if (!hoursEl || !minsEl || !secsEl) return;

  let totalSeconds = 6 * 3600 + 42 * 60 + 19; // 06:42:19 initial

  setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
    } else {
      totalSeconds = 24 * 3600; // reset to 24 hours
    }

    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    hoursEl.textContent = String(h).padStart(2, "0");
    minsEl.textContent = String(m).padStart(2, "0");
    secsEl.textContent = String(s).padStart(2, "0");
  }, 1000);
}

/* --------------------------------------------------------------------------
   8. DELEGATED CART & WISHLIST BUTTON HANDLERS
   -------------------------------------------------------------------------- */
function initDelegatedInteractions() {
  document.addEventListener("click", (e) => {
    // Add to Cart button
    const cartBtn = e.target.closest('[data-action="add-to-cart"]');
    if (cartBtn) {
      e.preventDefault();
      const productId = cartBtn.getAttribute("data-product-id");
      const product = window.MOCK_PRODUCTS ? window.MOCK_PRODUCTS.find(p => p.id === productId) : null;

      if (window.StoreState) {
        let defaultVariant = "";
        if (product && product.variants) {
          const firstKey = Object.keys(product.variants)[0];
          if (firstKey && product.variants[firstKey].length > 0) {
            defaultVariant = product.variants[firstKey][0];
          }
        }

        window.StoreState.addToCart(productId || "prod-1", 1, defaultVariant);
      }

      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Added to Hardware Cart",
          message: product ? `${product.name} added to your cart.` : "Product added to your cart.",
          type: "success"
        });
      }
      return;
    }

    // Wishlist toggle button
    const wishlistBtn = e.target.closest('[data-action="wishlist"]');
    if (wishlistBtn) {
      e.preventDefault();
      const productId = wishlistBtn.getAttribute("data-product-id");
      let isAdded = false;

      if (window.StoreState) {
        isAdded = window.StoreState.toggleWishlist(productId || "prod-1");
      }

      wishlistBtn.classList.toggle("active", isAdded);
      const svg = wishlistBtn.querySelector("svg");
      if (svg) {
        svg.setAttribute("fill", isAdded ? "currentColor" : "none");
      }

      const product = window.MOCK_PRODUCTS ? window.MOCK_PRODUCTS.find(p => p.id === productId) : null;
      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: isAdded ? "Added to Wishlist" : "Removed from Wishlist",
          message: product ? `${product.name} ${isAdded ? "saved to your wishlist." : "removed."}` : "",
          type: isAdded ? "success" : "info"
        });
      }
      return;
    }
  });
}
