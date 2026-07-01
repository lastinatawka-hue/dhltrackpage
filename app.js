const form = document.querySelector("#trackingForm");
const input = document.querySelector("#trackingNumber");
const modal = document.querySelector("#loadingModal");
const results = document.querySelector("#results");
const reference = document.querySelector("#reference");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  if (value.toUpperCase() !== "DHL2026070130") {
    input.setCustomValidity("Tracking number not found. Use DHL2026070130.");
    input.reportValidity();
    return;
  }
  input.setCustomValidity("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";

  window.setTimeout(() => {
    reference.textContent = value.toUpperCase();
    modal.hidden = true;
    results.hidden = false;
    document.body.style.overflow = "";
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 2000);
});
