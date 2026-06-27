// form.js
const form = document.querySelector(".hero__form");
if (form) {
  const fields = Array.from(form.querySelectorAll(".form-field"));

  const validators = {
    name: (v) => {
      const trimmed = v.trim();
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      if (trimmed.length > 80) return "Name must be under 80 characters.";
      return "";
    },
    phone: (v) => {
      const trimmed = v.trim();
      if (!trimmed) return "Please enter your phone number.";
      const digits = trimmed.replace(/[^0-9]/g, "");
      if (digits.length < 7 || digits.length > 15) return "Enter a valid phone number.";
      return "";
    },
    grade: (v) => {
      const trimmed = v.trim();
      if (!trimmed) return "Please tell us which grade you're looking for.";
      if (trimmed.length > 300) return "Please keep it under 300 characters.";
      return "";
    },
  };

  const validateField = (field) => {
    const input = field.querySelector(".form-field__input, .form-field__textarea");
    const error = field.querySelector(".form-field__error");
    const key = input.dataset.validate;
    const message = validators[key] ? validators[key](input.value) : "";
    if (message) {
      field.setAttribute("data-invalid", "true");
      input.setAttribute("aria-invalid", "true");
      error.textContent = message;
      return false;
    } else {
      field.removeAttribute("data-invalid");
      input.setAttribute("aria-invalid", "false");
      error.textContent = "";
      return true;
    }
  };

  fields.forEach((field) => {
    const input = field.querySelector(".form-field__input, .form-field__textarea");
    if (!input) return;
    input.addEventListener("blur", () => validateField(field));
    input.addEventListener("input", () => {
      if (field.getAttribute("data-invalid") === "true") validateField(field);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const results = fields.map(validateField);
    const allValid = results.every(Boolean);
    if (!allValid) {
      const firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Success: swap form for confirmation message
    const wrap = form.parentElement;
    const success = document.createElement("div");
    success.className = "hero__form-success";
    success.setAttribute("role", "status");
    success.innerHTML =
      "<strong>Thank you!</strong><br>We've received your enquiry and will reach out shortly with details on the exhibition.";
    form.replaceWith(success);
    success.focus?.();
  });
}
