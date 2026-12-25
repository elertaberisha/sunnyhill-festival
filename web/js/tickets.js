/* =========================================================
   tickets.js – order form: options built from the data,
   live total (reduce), promo codes (strings), age check
   (dates) and full form validation with feedback
   ========================================================= */

const form = document.getElementById("ticket-form");
const qtyInput = document.getElementById("quantity");
const qtyMinus = document.getElementById("qty-minus");
const qtyPlus = document.getElementById("qty-plus");
const minQuantity = Number(qtyInput.min);
const maxQuantity = Number(qtyInput.max);
const daySelect = document.getElementById("day");

/* ---------- Build the options from the arrays ---------- */
document.getElementById("ticket-options").innerHTML = TICKETS.map(function (t) {
  return (
    '<label class="option" for="t-' + t.id + '">' +
    '<input type="radio" name="ticketType" id="t-' + t.id + '" value="' + t.id + '" aria-describedby="ticketType-error" required>' +
    "<span><strong>" + t.name + '</strong><span class="hint">' + t.desc + "</span></span>" +
    '<span class="price">' + formatPrice(t.price) + "</span></label>"
  );
}).join("");

document.getElementById("extra-options").innerHTML = EXTRAS.map(function (e) {
  return (
    '<label class="option" for="x-' + e.id + '">' +
    '<input type="checkbox" name="extras" id="x-' + e.id + '" value="' + e.id + '">' +
    '<span class="extra-name">' + e.name + "</span>" +
    '<span class="price">+' + formatPrice(e.price) + "</span></label>"
  );
}).join("");

FESTIVAL.days.forEach(function (d) {
  const date = new Date(d.date + "T12:00:00");
  daySelect.insertAdjacentHTML("beforeend", '<option value="' + d.id + '">' + d.label + ", " + formatDate(date) + "</option>");
});

/* ---------- Read the current order ---------- */
// Use the same quantity for the preview and the final order.
function readQuantity() {
  const value = Number(qtyInput.value);
  return Number.isInteger(value) && value >= minQuantity && value <= maxQuantity ? value : null;
}

function getOrder() {
  const typeInput = form.querySelector('input[name="ticketType"]:checked');
  const ticket = typeInput
    ? TICKETS.find(function (t) {
        return t.id === typeInput.value;
      })
    : null;
  const extras = Array.from(form.querySelectorAll('input[name="extras"]:checked')).map(function (input) {
    return EXTRAS.find(function (e) {
      return e.id === input.value;
    });
  });
  const quantity = readQuantity();
  const promoCode = document.getElementById("promo").value.trim().toUpperCase();
  const discountRate = PROMO_CODES[promoCode] || 0;

  return { ticket: ticket, extras: extras, quantity: quantity, promoCode: promoCode, discountRate: discountRate };
}

/* ---------- Summary and total (reduce) ---------- */
function calculateTotal(order) {
  const lines = [];
  if (order.ticket) {
    lines.push({ label: order.quantity + " × " + order.ticket.name, amount: order.ticket.price * order.quantity });
  }
  order.extras.forEach(function (e) {
    lines.push({ label: order.quantity + " × " + e.name, amount: e.price * order.quantity });
  });

  const subtotal = lines.reduce(function (sum, line) {
    return sum + line.amount;
  }, 0);
  const discount = subtotal * order.discountRate;

  return { lines: lines, subtotal: subtotal, discount: discount, total: subtotal - discount };
}

function renderSummary() {
  const order = getOrder();
  const list = document.getElementById("summary-list");
  const total = document.getElementById("summary-total");

  qtyMinus.setAttribute("aria-disabled", String(order.quantity === minQuantity));
  qtyPlus.setAttribute("aria-disabled", String(order.quantity === maxQuantity));

  // The day field is only needed for a day ticket.
  daySelect.required = Boolean(order.ticket && order.ticket.id === "day");
  document.getElementById("day-field").hidden = !daySelect.required;

  if (!order.ticket || order.quantity === null) {
    list.innerHTML = !order.ticket
      ? '<li class="hint">Choose a ticket to see your total.</li>'
      : '<li class="hint">Enter a whole number from 1 to 10 to see your total.</li>';
    total.textContent = order.ticket ? "—" : formatPrice(0);
    return;
  }

  const result = calculateTotal(order);
  list.innerHTML = result.lines
    .map(function (line) {
      return "<li><span>" + line.label + "</span><span>" + formatPrice(line.amount) + "</span></li>";
    })
    .join("");
  if (result.discount > 0) {
    list.insertAdjacentHTML(
      "beforeend",
      '<li class="text-pink"><span>' + order.promoCode + " (−" + order.discountRate * 100 + "%)</span><span>−" + formatPrice(result.discount) + "</span></li>"
    );
  }
  total.textContent = formatPrice(result.total);
}

/* ---------- Validation ---------- */
const patterns = {
  name: /^[A-Za-zÀ-ž'\- ]{3,60}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  // One digit followed by 7–15 more digits, optionally separated by spaces or hyphens.
  phone: /^\+?\d(?:[ -]?\d){7,15}$/
};

function setError(id, message) {
  const input = document.getElementById(id);
  const field = input ? input.closest(".field") : null;
  document.getElementById(id + "-error").textContent = message;
  if (field) {
    field.classList.toggle("has-error", message !== "");
    field.classList.toggle("is-valid", message === "");
  }
  if (input) input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

// Age on a given date
function ageOn(birthdate, onDate) {
  let age = onDate.getFullYear() - birthdate.getFullYear();
  const monthDiff = onDate.getMonth() - birthdate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && onDate.getDate() < birthdate.getDate())) {
    age--;
  }
  return age;
}

const validators = {
  fullName: function () {
    const value = document.getElementById("fullName").value.trim();
    if (value === "") return setError("fullName", "Please enter your full name.");
    if (value.split(/\s+/).length < 2) return setError("fullName", "Please add your surname too.");
    if (!patterns.name.test(value)) return setError("fullName", "Use letters only (3–60 characters).");
    return setError("fullName", "");
  },
  email: function () {
    const value = document.getElementById("email").value.trim();
    if (value === "") return setError("email", "Please enter your email.");
    if (!patterns.email.test(value)) return setError("email", "This email doesn't look right.");
    return setError("email", "");
  },
  phone: function () {
    const value = document.getElementById("phone").value.trim();
    if (value === "") return setError("phone", "Please enter your phone number.");
    if (!patterns.phone.test(value)) return setError("phone", "Use 8–16 digits, e.g. +383 44 123 456.");
    return setError("phone", "");
  },
  birthdate: function () {
    const value = document.getElementById("birthdate").value;
    if (value === "") return setError("birthdate", "Please choose your date of birth.");
    const birth = new Date(value + "T00:00:00");
    if (birth > new Date()) return setError("birthdate", "Your date of birth can't be in the future.");
    const age = ageOn(birth, FESTIVAL.start);
    if (age < 16) return setError("birthdate", "You must be 16 on the first festival day (you'll be " + age + ").");
    if (age > 110) return setError("birthdate", "Please check the year.");
    return setError("birthdate", "");
  },
  quantity: function () {
    if (readQuantity() === null) return setError("quantity", "Enter a whole number from 1 to 10.");
    return setError("quantity", "");
  },
  promo: function () {
    const code = document.getElementById("promo").value.trim().toUpperCase();
    if (code !== "" && !(code in PROMO_CODES)) return setError("promo", "This code doesn't exist. Try STUDENT10 or EARLYBIRD.");
    return setError("promo", "");
  }
};

function validateTicketType() {
  const ok = Boolean(form.querySelector('input[name="ticketType"]:checked'));
  form.querySelectorAll('input[name="ticketType"]').forEach(function (radio) {
    radio.setAttribute("aria-invalid", String(!ok));
  });
  document.getElementById("ticketType-error").textContent = ok ? "" : "Please choose a ticket type.";
  return ok;
}

function validateDay() {
  if (!daySelect.required) return true;
  return setError("day", daySelect.value === "" ? "Please choose a day for your day ticket." : "");
}

function validateTerms() {
  const ok = document.getElementById("terms").checked;
  return setError("terms", ok ? "" : "You need to accept the terms.");
}

/* ---------- Events ---------- */
// Validate on blur, then keep the feedback up to date as the field changes.
Object.keys(validators).forEach(function (id) {
  const input = document.getElementById(id);
  input.addEventListener("blur", validators[id]);
  input.addEventListener("input", function () {
    if (input.hasAttribute("aria-invalid")) validators[id]();
  });
});

function clearFeedback() {
  // A previous confirmation or error count no longer describes the edited order.
  $("#order-error, #order-success").stop(true, true).hide();
}

form.addEventListener("input", function (event) {
  clearFeedback();
  if (event.target === qtyInput || event.target.id === "promo") renderSummary();
});

form.addEventListener("change", function (event) {
  if (event.target.name === "ticketType" || event.target.name === "extras") renderSummary();
  if (event.target.name === "ticketType") {
    validateTicketType();
    if (event.target.value !== "day") {
      setError("day", "");
      document.getElementById("day-field").classList.remove("is-valid");
    }
  }
  if (event.target === daySelect) validateDay();
  if (event.target.id === "terms") validateTerms();
});

// Tidy the name: "arta  krasniqi" -> "Arta Krasniqi"
document.getElementById("fullName").addEventListener("blur", function () {
  if (this.value.trim() !== "") {
    this.value = capitalizeWords(this.value);
    validators.fullName();
  }
});

document.getElementById("promo").addEventListener("blur", function () {
  this.value = this.value.trim().toUpperCase();
  validators.promo();
  renderSummary();
});

function changeQty(delta) {
  const value = Number(qtyInput.value);
  qtyInput.value = Number.isInteger(value)
    ? Math.min(maxQuantity, Math.max(minQuantity, value + delta))
    : minQuantity;
  validators.quantity();
  clearFeedback();
  renderSummary();
}
qtyMinus.addEventListener("click", function () {
  if (this.getAttribute("aria-disabled") === "false") changeQty(-1);
});
qtyPlus.addEventListener("click", function () {
  if (this.getAttribute("aria-disabled") === "false") changeQty(1);
});

// Submit
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const results = [
    validateTicketType(),
    validateDay(),
    validators.quantity(),
    validators.fullName(),
    validators.email(),
    validators.phone(),
    validators.birthdate(),
    validators.promo(),
    validateTerms()
  ];
  const errors = results.filter(function (ok) {
    return !ok;
  }).length;

  const $error = $("#order-error");
  const $success = $("#order-success");
  $success.hide();

  if (errors > 0) {
    $error.text("There " + (errors === 1 ? "is 1 problem" : "are " + errors + " problems") + " with your order. Check the fields marked in red.").fadeIn(250);
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  $error.hide();
  const btn = document.getElementById("order-btn");
  btn.textContent = "Processing…";

  // Capture the validated order before the simulated delay.
  const order = getOrder();
  const result = calculateTotal(order);
  const firstName = capitalizeWords(document.getElementById("fullName").value).split(" ")[0];
  const email = document.getElementById("email").value.trim().toLowerCase();
  const $controls = $(form).find("input, select, button");
  $controls.prop("disabled", true);

  setTimeout(function () {
    const orderNumber = "SH27-" + Date.now().toString(36).toUpperCase().slice(-6);

    $success
      .empty()
      .append(
        $("<strong>").text("Thank you, " + firstName + "! Demo order " + orderNumber + " is confirmed."),
        "<br>",
        $("<span>").text(order.quantity + " × " + order.ticket.name + " · Total " + formatPrice(result.total)),
        "<br>",
        $("<span>").text("No payment was taken and no email was sent to " + email + ".")
      )
      .fadeIn(400);

    $controls.prop("disabled", false).removeAttr("aria-invalid");
    btn.textContent = "Complete order";
    form.reset();
    form.querySelectorAll(".is-valid").forEach(function (f) {
      f.classList.remove("is-valid");
    });
    renderSummary();
  }, 1200);
});

renderSummary();
