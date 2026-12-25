/* =========================================================
   contact.js – contact form validation, character counter
   and success message
   ========================================================= */

const contactForm = document.getElementById("contact-form");
const messageBox = document.getElementById("c-message");
const counter = document.getElementById("c-count");
const MAX_CHARS = 500;
const MIN_CHARS = 20;
let successTimer;

// One rule object per field (array of objects with a callback)
const contactRules = [
  {
    id: "c-name",
    check: function (value) {
      if (value === "") return "Please enter your name.";
      if (value.length < 2) return "Your name is too short.";
      return "";
    }
  },
  {
    id: "c-email",
    check: function (value) {
      if (value === "") return "Please enter your email.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "This email doesn't look right.";
      return "";
    }
  },
  {
    id: "c-subject",
    check: function (value) {
      return value === "" ? "Please choose a subject." : "";
    }
  },
  {
    id: "c-message",
    check: function (value) {
      if (value === "") return "Please write a message.";
      if (value.length < MIN_CHARS) return "Please write at least " + MIN_CHARS + " characters (you have " + value.length + ").";
      return "";
    }
  }
];

function validateField(rule) {
  const input = document.getElementById(rule.id);
  const message = rule.check(input.value.trim());
  const field = input.closest(".field");
  document.getElementById(rule.id + "-error").textContent = message;
  field.classList.toggle("has-error", message !== "");
  field.classList.toggle("is-valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

contactRules.forEach(function (rule) {
  const input = document.getElementById(rule.id);
  input.addEventListener("blur", function () {
    validateField(rule);
  });
  input.addEventListener("input", function () {
    if (input.closest(".field").classList.contains("has-error")) validateField(rule);
  });
});

// Character counter
messageBox.addEventListener("input", function () {
  const length = this.value.length;
  counter.textContent = length + " / " + MAX_CHARS;
  counter.classList.toggle("limit", length >= MAX_CHARS - 20);
});

// "Apply now" picks the volunteering subject
document.getElementById("volunteer-link").addEventListener("click", function () {
  const subject = document.getElementById("c-subject");
  subject.value = "volunteer";
  subject.dispatchEvent(new Event("input"));
  setTimeout(function () {
    subject.focus();
  }, 300);
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearTimeout(successTimer);
  $("#contact-success").stop(true, true).hide();

  const allValid = contactRules.map(validateField).every(Boolean);
  if (!allValid) {
    const first = contactForm.querySelector('[aria-invalid="true"]');
    if (first) first.focus();
    return;
  }

  const btn = document.getElementById("contact-btn");
  const name = capitalizeWords(document.getElementById("c-name").value);
  const subjectText = document.getElementById("c-subject").selectedOptions[0].textContent;
  btn.disabled = true;
  btn.textContent = "Checking…";

  setTimeout(function () {
    const now = new Date();
    const time = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

    $("#contact-success")
      .text("Thanks, " + name + "! Your message about “" + subjectText + "” passed validation on " + formatDate(now) + " at " + time + ". This demo does not send email.")
      .fadeIn(400);

    btn.disabled = false;
    btn.textContent = "Send message";
    contactForm.reset();
    counter.textContent = "0 / " + MAX_CHARS;
    counter.classList.remove("limit");
    contactForm.querySelectorAll(".is-valid").forEach(function (f) {
      f.classList.remove("is-valid");
    });

    successTimer = setTimeout(function () {
      $("#contact-success").fadeOut(500);
    }, 8000);
  }, 1000);
});
