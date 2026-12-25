/* =========================================================
   main.js – shared code for every page
   (jQuery navigation, back-to-top button, scroll reveal,
   footer year and helper functions for dates and strings)
   ========================================================= */

/* ---------- Helper functions (used by the page scripts) ---------- */

// 129 -> "€129.00"
function formatPrice(amount) {
  return "€" + amount.toFixed(2);
}

// "  arta   krasniqi " -> "Arta Krasniqi"
function capitalizeWords(text) {
  return text
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map(function (word) {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

// Removes accents so "arber" also finds "Arbër"
function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Date -> "29 July 2027"
function formatDate(date) {
  return date.getDate() + " " + MONTHS[date.getMonth()] + " " + date.getFullYear();
}

// Time left until a date, as an object
function timeUntil(target) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    total: diff,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

// Finds a festival day object by its id
function getDay(id) {
  return FESTIVAL.days.find(function (d) {
    return d.id === id;
  });
}

// localStorage wrapped in try/catch (it can be blocked in some browsers)
const storage = {
  get: function (key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  set: function (key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* not saved, but the page keeps working */
    }
  }
};

/* ---------- jQuery: navigation and shared effects ---------- */
$(function () {
  const $toggle = $(".nav-toggle");
  const $nav = $("#main-nav");

  function setMenuOpen(open) {
    $toggle.attr("aria-expanded", String(open));
    $toggle.find(".visually-hidden").text(open ? "Close menu" : "Open menu");
    $nav.toggleClass("open", open);
  }

  $toggle.on("click", function () {
    setMenuOpen(!$nav.hasClass("open"));
  });

  // Close the menu with the Escape key
  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && $nav.hasClass("open")) {
      setMenuOpen(false);
      $toggle.trigger("focus");
    }
  });

  // Keep the dropdown from covering the next control when tabbing out.
  $(document).on("focusin click", function (event) {
    if ($nav.hasClass("open") && !$(event.target).closest(".nav-bar").length) {
      setMenuOpen(false);
    }
  });

  // Mark the current page in the navigation
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  $nav.find("a").each(function () {
    if ($(this).attr("href") === currentPage) {
      $(this).attr("aria-current", "page");
    }
  });

  // Current year in the footer
  $("#year").text(new Date().getFullYear());

  // "Back to top" button appears after scrolling
  const $toTop = $(".to-top");
  $(window).on("scroll", function () {
    $toTop.toggleClass("show", $(this).scrollTop() > 600);
  });
  $toTop.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
});

/* ---------- Vanilla JS: reveal elements while scrolling ---------- */
document.addEventListener("DOMContentLoaded", function () {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) {
      el.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach(function (el) {
    observer.observe(el);
  });
});
