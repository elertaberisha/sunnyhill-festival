/* =========================================================
   home.js – Home page: countdown, name strip, headliners
   filtered by day, animated statistics and newsletter form
   ========================================================= */

/* ---------- Countdown (Date + setTimeout) ---------- */
function pad(number, size) {
  return String(number).padStart(size || 2, "0");
}

function updateCountdown() {
  const left = timeUntil(FESTIVAL.start);
  const box = document.getElementById("countdown");

  if (left.total === 0) {
    box.innerHTML = '<li style="grid-column:1/-1"><strong>Live now</strong><span>The festival has started</span></li>';
    return;
  }

  ["days", "hours", "minutes", "seconds"].forEach(function (unit) {
    const el = box.querySelector('[data-unit="' + unit + '"]');
    const value = pad(left[unit], unit === "days" ? 3 : 2);
    if (el.textContent !== value) {
      el.textContent = value;
      el.classList.remove("tick");
      void el.offsetWidth; // restart the animation
      el.classList.add("tick");
    }
  });

  setTimeout(updateCountdown, 1000);
}

/* ---------- Artist card ---------- */
function createArtistCard(artist, index) {
  const day = getDay(artist.day);
  const li = document.createElement("li");
  li.className = "artist-card";
  li.style.animationDelay = index * 70 + "ms";
  li.innerHTML =
    '<img src="img/artists/' + artist.slug + '.jpg" alt="Halftone poster artwork for ' + artist.name + '" loading="lazy" width="640" height="800">' +
    '<span class="tag">' + artist.genre + "</span>" +
    '<div class="info">' +
    '<h3><a href="lineup.html?day=' + day.id + '" aria-describedby="bio-' + artist.id + '">' +
      artist.name + '<span class="visually-hidden"> – see the ' + day.label + ' lineup</span></a></h3>' +
    '<p class="meta">' + artist.stage + " · " + day.label + " · " + artist.time + "</p>" +
    '<p class="bio" id="bio-' + artist.id + '">' + artist.bio + "</p>" +
    "</div>";
  return li;
}

/* Headliner of each day = last Main Stage act of that day (filter + reduce) */
function getHeadliners() {
  return FESTIVAL.days.map(function (day) {
    return ARTISTS.filter(function (a) {
      return a.day === day.id && a.stage === "Main Stage";
    }).reduce(function (latest, a) {
      return !latest || a.time > latest.time ? a : latest;
    }, null);
  });
}

function renderHeadliners(dayFilter) {
  const list = document.getElementById("headliners");
  list.innerHTML = "";

  // All days: the 4 headliners. One day: every act of that day.
  const artists =
    dayFilter === "all"
      ? getHeadliners()
      : ARTISTS.filter(function (a) {
          return a.day === Number(dayFilter);
        }).sort(function (a, b) {
          return b.time.localeCompare(a.time);
        });

  artists.forEach(function (artist, i) {
    list.appendChild(createArtistCard(artist, i));
  });
}

/* ---------- Animated statistics ---------- */
function animateCount(el) {
  const target = Number(el.dataset.count);
  const steps = 40;
  let current = 0;

  function step() {
    current++;
    el.textContent = Math.round((target * current) / steps).toLocaleString("en-US");
    if (current < steps) {
      setTimeout(step, 30);
    }
  }
  step();
}

document.addEventListener("DOMContentLoaded", function () {
  updateCountdown();

  // Name strip (map + join); the list is doubled so the loop has no gap
  const names = ARTISTS.map(function (a) {
    return "<li>" + a.name + "</li>";
  }).join("");
  document.getElementById("marquee-list").innerHTML = names + names;

  renderHeadliners("all");

  // Day buttons above the artists
  document.getElementById("home-day-tabs").addEventListener("click", function (event) {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    this.querySelectorAll(".chip").forEach(function (c) {
      c.setAttribute("aria-pressed", String(c === chip));
    });
    renderHeadliners(chip.dataset.day);
  });

  // Statistics count up when they scroll into view
  const statObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll("[data-count]").forEach(function (el) {
    statObserver.observe(el);
  });
});

/* ---------- Newsletter (jQuery) ---------- */
$(function () {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let successTimer;

  function showError($input, message) {
    $input.closest(".field").addClass("has-error").removeClass("is-valid");
    $input.attr("aria-invalid", "true").trigger("focus");
    $("#nl-email-error").text(message);
  }

  $("#newsletter-form").on("submit", function (event) {
    event.preventDefault();
    const $input = $("#nl-email");
    const email = $input.val().trim().toLowerCase();
    clearTimeout(successTimer);
    $("#nl-success").stop(true, true).hide();

    if (email === "") {
      showError($input, "Please enter your email.");
      return;
    }
    if (!emailPattern.test(email)) {
      showError($input, "This email doesn't look right (e.g. name@example.com).");
      return;
    }

    $input.closest(".field").removeClass("has-error").addClass("is-valid");
    $input.attr("aria-invalid", "false");
    $("#nl-email-error").text("");
    $("#nl-success").text("Thanks! Your email passed the check. This demo does not store subscriptions.").fadeIn(300);
    this.reset();

    // The message hides itself after 5 seconds
    successTimer = setTimeout(function () {
      $("#nl-success").fadeOut(400);
      $input.closest(".field").removeClass("is-valid");
    }, 5000);
  });
});
