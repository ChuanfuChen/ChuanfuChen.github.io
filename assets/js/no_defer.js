// add bootstrap classes to tables
$(document).ready(function () {
  $("table").each(function () {
    if (determineComputedTheme() == "dark") {
      $(this).addClass("table-dark");
    } else {
      $(this).removeClass("table-dark");
    }

    // Project / blog article tables can contain long translated text.
    // Wrap them in a Bootstrap responsive scroll box so a wide table
    // scrolls inside its own column on phones instead of widening the
    // whole page and pushing the fixed navbar off-screen.
    var $table = $(this);
    if (
      $table.closest("article").length > 0 &&
      $table.closest(".table-responsive").length === 0
    ) {
      $table.wrap('<div class="table-responsive"></div>');
    }

    // only select tables that are not inside an element with "news" (about page) or "card" (cv page) class
    if (
      $(this).parents('[class*="news"]').length == 0 &&
      $(this).parents('[class*="card"]').length == 0 &&
      $(this).parents('[class*="archive"]').length == 0 &&
      $(this).parents("code").length == 0
    ) {
      // make table use bootstrap-table
      $(this).attr("data-toggle", "table");
      // add some classes to make the table look better
      // $(this).addClass('table-sm');
      $(this).addClass("table-hover");
    }
  });
});
