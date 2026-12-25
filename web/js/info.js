/* =========================================================
   info.js – FAQ accordion with jQuery (slideToggle) and the
   "What to bring" checklist with a progress bar
   ========================================================= */

$(function () {
  // Open / close one question
  $(".faq-question").on("click", function () {
    const $btn = $(this);
    const isOpen = $btn.attr("aria-expanded") === "true";
    $btn.attr("aria-expanded", String(!isOpen));
    $("#" + $btn.attr("aria-controls")).stop(true, true).slideToggle(280);
    updateToggleAllLabel();
  });

  // "Expand all / Collapse all" button
  $("#faq-toggle-all").on("click", function () {
    const openAll = $(".faq-question[aria-expanded='false']").length > 0;
    $(".faq-question").attr("aria-expanded", String(openAll));
    if (openAll) {
      $(".faq-answer").stop(true, true).slideDown(280);
    } else {
      $(".faq-answer").stop(true, true).slideUp(280);
    }
    updateToggleAllLabel();
  });

  function updateToggleAllLabel() {
    const anyClosed = $(".faq-question[aria-expanded='false']").length > 0;
    $("#faq-toggle-all").text(anyClosed ? "Expand all" : "Collapse all");
  }

  // Checklist: saved in localStorage, with a progress bar
  const $boxes = $("[id^='pack-']");
  const saved = storage.get("shf-packing", []);

  $boxes.each(function () {
    $(this).prop("checked", saved.includes(this.id));
  });

  function updateProgress() {
    const checkedIds = $boxes
      .filter(":checked")
      .map(function () {
        return this.id;
      })
      .get();
    const total = $boxes.length;
    const done = checkedIds.length;

    $("#packing-bar").css("width", (done / total) * 100 + "%");
    $("#packing-progress").text(done === total ? "All packed. See you on the hill!" : done + " of " + total + " packed");
    storage.set("shf-packing", checkedIds);
  }

  $boxes.on("change", updateProgress);
  updateProgress();
});
