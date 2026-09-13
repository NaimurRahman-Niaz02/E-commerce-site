/**
 * LUMEN HARDWARE: BLOG & GUIDES INTERACTION SCRIPT
 * Minimal Vanilla JavaScript for:
 * - Topic filter pills
 * - Live article search
 */

document.addEventListener("DOMContentLoaded", () => {
  initBlogTopicFilter();
  initBlogSearch();
});

/* --------------------------------------------------------------------------
   1. TOPIC FILTER PILLS
   -------------------------------------------------------------------------- */
function initBlogTopicFilter() {
  const container = document.getElementById("blog-topic-chips");
  const articles = document.querySelectorAll("#blog-articles-container .blog-article-card");

  if (!container || !articles.length) return;

  container.addEventListener("click", (e) => {
    const pill = e.target.closest(".blog-topic-pill");
    if (!pill) return;

    container.querySelectorAll(".blog-topic-pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");

    const topic = pill.getAttribute("data-topic");

    articles.forEach(card => {
      const cardTopics = card.getAttribute("data-topic") || "";
      if (topic === "all" || cardTopics.includes(topic)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });

    if (window.UI && window.UI.showToast) {
      window.UI.showToast({
        title: "Topic Filter Applied",
        message: `Showing ${pill.textContent.trim()} articles.`,
        type: "info"
      });
    }
  });
}

/* --------------------------------------------------------------------------
   2. LIVE BLOG SEARCH
   -------------------------------------------------------------------------- */
function initBlogSearch() {
  const searchInput = document.getElementById("blog-search-input");
  const articles = document.querySelectorAll("#blog-articles-container .blog-article-card");

  if (!searchInput || !articles.length) return;

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();

    articles.forEach(card => {
      const title = card.querySelector(".blog-article-title")?.textContent.toLowerCase() || "";
      const desc = card.querySelector(".blog-article-desc")?.textContent.toLowerCase() || "";
      const cat = card.querySelector(".blog-article-category")?.textContent.toLowerCase() || "";

      const match = !query || title.includes(query) || desc.includes(query) || cat.includes(query);
      card.style.display = match ? "" : "none";
    });
  });
}
