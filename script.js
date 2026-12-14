document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      toggle.textContent = open ? "×" : "☰";
    });
  }

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      // Replace this with Climagen's official business email before publishing.
      const recipient = "ADD-COMPANY-EMAIL-HERE";
      if (recipient === "ADD-COMPANY-EMAIL-HERE") {
        document.getElementById("formMessage").textContent =
          "The form is ready, but the company email address has not yet been configured. Add it in script.js before publishing.";
        return;
      }
      const subject = encodeURIComponent("Website enquiry: " + data.get("topic"));
      const body = encodeURIComponent(
        "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
        "\nOrganisation: " + data.get("organisation") + "\nEnquiry: " + data.get("topic") +
        "\n\nMessage:\n" + data.get("message")
      );
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
});