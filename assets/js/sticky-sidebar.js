(function () {
  var MOBILE_BREAKPOINT = 860;
  var HEADER_OFFSET = 72;
  var BOTTOM_GAP = 20;

  function updateLayoutSticky(layout) {
    var sidebar = layout.querySelector('.homepage-sidebar');
    var mainCol = layout.querySelector('.homepage-main-content, .category-main-content, .article-main-content');
    if (!sidebar) {
      return;
    }

    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      sidebar.style.removeProperty('--sidebar-sticky-top');
      if (mainCol) {
        mainCol.classList.remove('is-sticky-short-main');
        mainCol.style.removeProperty('--main-sticky-top');
      }
      return;
    }

    var viewportHeight = window.innerHeight;
    var sidebarHeight = sidebar.offsetHeight;
    var stickyTop = Math.min(HEADER_OFFSET, viewportHeight - sidebarHeight - BOTTOM_GAP);
    sidebar.style.setProperty('--sidebar-sticky-top', Math.round(stickyTop) + 'px');

    if (mainCol) {
      var mainHeight = mainCol.offsetHeight;
      if (mainHeight > 0 && mainHeight < sidebarHeight - 40) {
        var mainStickyTop = Math.min(HEADER_OFFSET, viewportHeight - mainHeight - BOTTOM_GAP);
        mainCol.classList.add('is-sticky-short-main');
        mainCol.style.setProperty('--main-sticky-top', Math.round(mainStickyTop) + 'px');
      } else {
        mainCol.classList.remove('is-sticky-short-main');
        mainCol.style.removeProperty('--main-sticky-top');
      }
    }
  }

  function initStickySidebar() {
    var sidebars = document.querySelectorAll('.homepage-sidebar');
    if (!sidebars.length) {
      return;
    }

    var layouts = [];
    for (var i = 0; i < sidebars.length; i++) {
      var parentLayout = sidebars[i].closest('.homepage-content-layout, .two-col, .article-layout, .article-layout-wrapper') || sidebars[i].parentElement;
      if (parentLayout && layouts.indexOf(parentLayout) === -1) {
        layouts.push(parentLayout);
      }
    }

    function updateAll() {
      for (var j = 0; j < layouts.length; j++) {
        updateLayoutSticky(layouts[j]);
      }
    }

    updateAll();
    window.addEventListener('load', updateAll);
    window.addEventListener('resize', updateAll, { passive: true });

    if (typeof ResizeObserver === 'function') {
      var observer = new ResizeObserver(function () {
        updateAll();
      });
      for (var k = 0; k < layouts.length; k++) {
        var sb = layouts[k].querySelector('.homepage-sidebar');
        var mc = layouts[k].querySelector('.homepage-main-content, .category-main-content, .article-main-content');
        if (sb) observer.observe(sb);
        if (mc) observer.observe(mc);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStickySidebar);
  } else {
    initStickySidebar();
  }
})();
