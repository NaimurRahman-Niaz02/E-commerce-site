/**
 * E-COMMERCE DESIGN SYSTEM: ADMIN CONTROLLER
 * Authentication gatekeeping, sidebar drawer, table search/filtering, and sign out handler.
 */

// Global Admin Auth Check
(function checkAdminAuth() {
  const isLoginPage = window.location.pathname.endsWith("login.html");
  const isAuthenticated = sessionStorage.getItem("admin_authenticated") === "true";

  if (!isLoginPage && !isAuthenticated) {
    window.location.replace("login.html");
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  initAdminLayout();
  initAdminTableInteractions();
  initAdminSignOut();
});

function initAdminLayout() {
  const toggleBtn = document.getElementById("admin-sidebar-toggle");
  const sidebar = document.querySelector(".admin-sidebar");
  const backdrop = document.getElementById("admin-backdrop");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      if (backdrop) backdrop.classList.toggle("active");
    });

    if (backdrop) {
      backdrop.addEventListener("click", () => {
        sidebar.classList.remove("open");
        backdrop.classList.remove("active");
      });
    }
  }
}

function initAdminSignOut() {
  document.querySelectorAll("[data-admin-logout]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      handleAdminSignOut();
    });
  });
}

window.handleAdminSignOut = function() {
  sessionStorage.removeItem("admin_authenticated");
  UI.showToast({ title: "Signed Out", message: "Admin session ended securely.", type: "info" });
  setTimeout(() => {
    window.location.href = "login.html";
  }, 500);
};

function initAdminTableInteractions() {
  // Select all checkboxes in data table
  const selectAllCheckbox = document.getElementById("select-all-table-rows");
  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener("change", (e) => {
      document.querySelectorAll(".table-row-checkbox").forEach(cb => {
        cb.checked = e.target.checked;
      });
    });
  }

  // Generic delete row
  document.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest("[data-admin-delete]");
    if (deleteBtn) {
      const row = deleteBtn.closest("tr");
      if (row && confirm("Are you sure you want to delete this entry?")) {
        row.remove();
        UI.showToast({ title: "Entry Deleted", message: "The record was removed from the database.", type: "info" });
      }
    }
  });
}
