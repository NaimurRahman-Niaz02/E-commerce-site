/**
 * LUMEN HARDWARE: EVENTS PAGE INTERACTION SCRIPT
 * Minimal Vanilla JavaScript for:
 * - Current Event live countdown
 * - Upcoming event reminder buttons
 * - FAQ accordion
 * - Newsletter / Alert form toast
 */

document.addEventListener("DOMContentLoaded", () => {
  initEventsCountdown();
  initEventReminders();
  initEventsFaq();
  initEventsAlertForm();
});

/* --------------------------------------------------------------------------
   1. LIVE COUNTDOWN TIMER
   -------------------------------------------------------------------------- */
function initEventsCountdown() {
  const display = document.getElementById("events-countdown-display");
  if (!display) return;

  let totalSeconds = (6 * 86400) + (14 * 3600) + (38 * 60) + 20;

  setInterval(() => {
    if (totalSeconds <= 0) return;
    totalSeconds--;

    const days = Math.floor(totalSeconds / 86400);
    const hrs = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const blocks = display.querySelectorAll(".events-time-block span");
    if (blocks.length === 4) {
      blocks[0].textContent = String(days).padStart(2, "0");
      blocks[1].textContent = String(hrs).padStart(2, "0");
      blocks[2].textContent = String(mins).padStart(2, "0");
      blocks[3].textContent = String(secs).padStart(2, "0");
    }
  }, 1000);
}

/* --------------------------------------------------------------------------
   2. UPCOMING EVENT REMINDERS
   -------------------------------------------------------------------------- */
function initEventReminders() {
  document.querySelectorAll(".event-notify-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const evt = btn.getAttribute("data-event") || "event";
      btn.textContent = "✓ Reminder Set";
      btn.classList.remove("btn-outline");
      btn.classList.add("btn-primary");
      btn.disabled = true;

      if (window.UI && window.UI.showToast) {
        window.UI.showToast({
          title: "Event Reminder Scheduled",
          message: `We will notify you when ${evt} opens with exclusive launch allocations.`,
          type: "success"
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. EVENT FAQ ACCORDION
   -------------------------------------------------------------------------- */
function initEventsFaq() {
  const container = document.getElementById("events-faq-accordion");
  if (!container) return;

  container.querySelectorAll(".events-faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".events-faq-item");
      const isOpen = item.classList.contains("open");

      container.querySelectorAll(".events-faq-item").forEach(i => i.classList.remove("open"));

      if (!isOpen) {
        item.classList.add("open");
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. EVENT ALERTS SUBSCRIPTION
   -------------------------------------------------------------------------- */
function initEventsAlertForm() {
  const form = document.getElementById("events-subscribe-form");
  const input = document.getElementById("events-email-input");
  const submitBtn = document.getElementById("events-submit-btn");

  if (!form || !input) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;

    if (submitBtn) {
      submitBtn.textContent = "✓ Subscribed";
      submitBtn.disabled = true;
    }

    if (window.UI && window.UI.showToast) {
      window.UI.showToast({
        title: "Subscribed to Event Alerts!",
        message: `VIP promotional invites will be dispatched to ${input.value}.`,
        type: "success"
      });
    }
  });
}
