"use strict";

for (const contact of document.querySelectorAll("[data-contact]")) {
  const button = contact.querySelector("[data-copy-email]");
  const status = contact.querySelector("[role='status']");
  const fallback = contact.querySelector(".copy-fallback");
  const field = fallback.querySelector("input");

  button.hidden = false;
  button.addEventListener("click", async () => {
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(field.value);
      fallback.hidden = true;
      status.textContent = "Email address copied.";
    } catch {
      fallback.hidden = false;
      field.focus();
      field.select();
      status.textContent = "Automatic copying is unavailable. Copy the selected email address.";
    }
  });
}
