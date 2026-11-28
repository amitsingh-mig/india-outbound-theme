(function () {
  var MOBILE_BREAKPOINT = 860;
  var HEADER_OFFSET = 68;
  var BOTTOM_GAP = 20;

  function updateSidebarStickyTop(sidebar) {
    if (!sidebar) {
      return;
    }

    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      sidebar.style.removeProperty('--sidebar-sticky-top');
      return;
    }

    var sidebarHeight = sidebar.offsetHeight;
    var viewportHeight = window.innerHeight;
    var stickyTop = Math.min(HEADER_OFFSET, viewportHeight - sidebarHeight - BOTTOM_GAP);
    sidebar.style.setProperty('--sidebar-sticky-top', Math.round(stickyTop) + 'px');
  }

  function initStickySidebar() {
    var sidebars = document.querySelectorAll('.homepage-sidebar');
    if (!sidebars.length) {
      return;
    }

    function updateAll() {
      for (var i = 0; i < sidebars.length; i++) {
        updateSidebarStickyTop(sidebars[i]);
      }
    }

    updateAll();
    window.addEventListener('load', updateAll);
    window.addEventListener('resize', updateAll, { passive: true });

    if (typeof ResizeObserver === 'function') {
      var observer = new ResizeObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          updateSidebarStickyTop(entries[i].target);
        }
      });
      for (var j = 0; j < sidebars.length; j++) {
        observer.observe(sidebars[j]);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStickySidebar);
  } else {
    initStickySidebar();
  }
})();

