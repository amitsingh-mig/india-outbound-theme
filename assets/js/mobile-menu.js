(function () {
  var MOBILE_MAX = 580;

  var CONTINENT_DATA = {
    africa: {
      label: 'Eye on Africa',
      url: 'https://indiaoutbound.info/continent/africa/',
      countries: [
        { name: 'Botswana', url: 'https://indiaoutbound.info/continent/botswana/' },
        { name: 'Comoros', url: 'https://indiaoutbound.info/continent/comoros/' },
        { name: 'Cabo verde', url: 'https://indiaoutbound.info/continent/cabo-verde/' },
        { name: 'Egypt', url: 'https://indiaoutbound.info/continent/egypt/' },
        { name: 'Ethiopia', url: 'https://indiaoutbound.info/continent/ethiopia/' },
        { name: 'Kenya', url: 'https://indiaoutbound.info/continent/kenya/' },
        { name: 'Madagascar', url: 'https://indiaoutbound.info/continent/madagascar/' },
        { name: 'Mauritius', url: 'https://indiaoutbound.info/continent/mauritius/' },
        { name: 'Morocco', url: 'https://indiaoutbound.info/continent/morocco/' },
        { name: 'Namibia', url: 'https://indiaoutbound.info/continent/namibia/' },
        { name: 'Nigeria', url: 'https://indiaoutbound.info/continent/nigeria/' },
        { name: 'Reunion Island', url: 'https://indiaoutbound.info/continent/reunion-island/' },
        { name: 'Rwanda', url: 'https://indiaoutbound.info/continent/rwanda/' },
        { name: 'Seychelles', url: 'https://indiaoutbound.info/continent/seychelles/' },
        { name: 'South Africa', url: 'https://indiaoutbound.info/continent/south-africa/' },
        { name: 'Tanzania', url: 'https://indiaoutbound.info/continent/tanzania/' },
        { name: 'Zambia', url: 'https://indiaoutbound.info/continent/zambia/' },
        { name: 'Zimbabwe', url: 'https://indiaoutbound.info/continent/zimbabwe/' }
      ]
    },
    america: {
      label: 'America',
      url: 'https://indiaoutbound.info/continent/america/',
      countries: [
        { name: 'Bolivia', url: 'https://indiaoutbound.info/continent/bolivia/' },
        { name: 'Brazil', url: 'https://indiaoutbound.info/continent/brazil/' },
        { name: 'Canada', url: 'https://indiaoutbound.info/continent/canada/' },
        { name: 'Colombia', url: 'https://indiaoutbound.info/continent/colombia/' },
        { name: 'Ecuador', url: 'https://indiaoutbound.info/continent/ecuador/' },
        { name: 'El Salvador', url: 'https://indiaoutbound.info/continent/el-salvador/' },
        { name: 'Guadeloupe', url: 'https://indiaoutbound.info/continent/guadeloupe/' },
        { name: 'Jamaica', url: 'https://indiaoutbound.info/continent/jamaica/' },
        { name: 'Mexico', url: 'https://indiaoutbound.info/continent/mexico/' },
        { name: 'Panama', url: 'https://indiaoutbound.info/continent/panama/' },
        { name: 'Peru', url: 'https://indiaoutbound.info/continent/peru/' },
        { name: 'United States of America (USA)', url: 'https://indiaoutbound.info/continent/usa/' }
      ]
    },
    asia: {
      label: 'Asia',
      url: 'https://indiaoutbound.info/continent/asia/',
      countries: [
        { name: 'Bangladesh', url: 'https://indiaoutbound.info/continent/bangladesh/' },
        { name: 'Bhutan', url: 'https://indiaoutbound.info/continent/bhutan/' },
        { name: 'China', url: 'https://indiaoutbound.info/continent/china/' },
        { name: 'Hong Kong', url: 'https://indiaoutbound.info/continent/hong-kong/' },
        { name: 'Indonesia', url: 'https://indiaoutbound.info/continent/indonesia/' },
        { name: 'Japan', url: 'https://indiaoutbound.info/continent/japan/' },
        { name: 'Kazakhstan', url: 'https://indiaoutbound.info/continent/kazakhstan/' },
        { name: 'Macao', url: 'https://indiaoutbound.info/continent/macao/' },
        { name: 'Malaysia', url: 'https://indiaoutbound.info/continent/malaysia/' },
        { name: 'India', url: 'https://indiaoutbound.info/continent/india/' },
        { name: 'Nepal', url: 'https://indiaoutbound.info/continent/nepal/' },
        { name: 'Philippines', url: 'https://indiaoutbound.info/continent/philippines/' },
        { name: 'Singapore', url: 'https://indiaoutbound.info/continent/singapore/' },
        { name: 'South Korea', url: 'https://indiaoutbound.info/continent/south-korea/' },
        { name: 'Sri Lanka', url: 'https://indiaoutbound.info/continent/sri-lanka/' },
        { name: 'Taiwan', url: 'https://indiaoutbound.info/continent/taiwan/' },
        { name: 'Thailand', url: 'https://indiaoutbound.info/continent/thailand/' },
        { name: 'Vietnam', url: 'https://indiaoutbound.info/continent/vietnam/' },
        { name: 'Cambodia', url: 'https://indiaoutbound.info/continent/cambodia/' },
        { name: 'Maldives', url: 'https://indiaoutbound.info/continent/maldives/' },
        { name: 'Mongolia', url: 'https://indiaoutbound.info/continent/mongolia/' },
        { name: 'Myanmar', url: 'https://indiaoutbound.info/continent/myanmar/' }
      ]
    },
    europe: {
      label: 'Europe',
      url: 'https://indiaoutbound.info/continent/europe/',
      countries: [
        { name: 'Austria', url: 'https://indiaoutbound.info/continent/austria/' },
        { name: 'Belgium', url: 'https://indiaoutbound.info/continent/belgium/' },
        { name: 'Cyprus', url: 'https://indiaoutbound.info/continent/cyprus/' },
        { name: 'Czech Republic', url: 'https://indiaoutbound.info/continent/czech-republic/' },
        { name: 'Denmark', url: 'https://indiaoutbound.info/continent/denmark/' },
        { name: 'Finland', url: 'https://indiaoutbound.info/continent/finland/' },
        { name: 'France', url: 'https://indiaoutbound.info/continent/france/' },
        { name: 'Germany', url: 'https://indiaoutbound.info/continent/germany/' },
        { name: 'Greece', url: 'https://indiaoutbound.info/continent/greece/' },
        { name: 'Hungary', url: 'https://indiaoutbound.info/continent/hungary/' },
        { name: 'Iceland', url: 'https://indiaoutbound.info/continent/iceland/' },
        { name: 'Ireland', url: 'https://indiaoutbound.info/continent/ireland/' },
        { name: 'Italy', url: 'https://indiaoutbound.info/continent/italy/' },
        { name: 'Luxembourg', url: 'https://indiaoutbound.info/continent/luxembourg/' },
        { name: 'Malta', url: 'https://indiaoutbound.info/continent/malta/' },
        { name: 'Monaco', url: 'https://indiaoutbound.info/continent/monaco/' },
        { name: 'Netherlands', url: 'https://indiaoutbound.info/continent/netherlands/' },
        { name: 'Norway', url: 'https://indiaoutbound.info/continent/norway/' },
        { name: 'Poland', url: 'https://indiaoutbound.info/continent/poland/' },
        { name: 'Portugal', url: 'https://indiaoutbound.info/continent/portugal/' },
        { name: 'Russia', url: 'https://indiaoutbound.info/continent/russia/' },
        { name: 'Serbia', url: 'https://indiaoutbound.info/continent/serbia/' },
        { name: 'Spain', url: 'https://indiaoutbound.info/continent/spain/' },
        { name: 'Sweden', url: 'https://indiaoutbound.info/continent/sweden/' },
        { name: 'Switzerland', url: 'https://indiaoutbound.info/continent/switzerland/' },
        { name: 'United Kingdom (UK)', url: 'https://indiaoutbound.info/continent/uk/' }
      ]
    },
    'middle-east': {
      label: 'Middle East',
      url: 'https://indiaoutbound.info/continent/middle-east/',
      countries: []
    },
    oceania: {
      label: 'Oceania',
      url: 'https://indiaoutbound.info/continent/oceania/',
      countries: [
        { name: 'Fiji', url: 'https://indiaoutbound.info/continent/fiji/' },
        { name: 'Australia', url: 'https://indiaoutbound.info/continent/australia/' },
        { name: 'New Zealand', url: 'https://indiaoutbound.info/continent/new-zealand/' },
        { name: 'Tahiti', url: 'https://indiaoutbound.info/continent/tahiti/' }
      ]
    }
  };

  var CONTINENT_ORDER = ['africa', 'america', 'asia', 'europe', 'middle-east', 'oceania'];

  function getContinentKey(anchor) {
    var href = anchor ? (anchor.getAttribute('href') || '') : '';
    var m = href.match(/\/continent\/([a-z0-9-]+)\/?/i);
    if (m && CONTINENT_DATA[m[1].toLowerCase()]) {
      return m[1].toLowerCase();
    }
    return '';
  }

  function initMobileMenu() {
    var topbarInner = document.querySelector('.topbar-inner');
    var regionalLinks = topbarInner ? topbarInner.querySelector('.regional-links') : null;
    var topbarRight = topbarInner ? topbarInner.querySelector('.topbar-right') : null;
    var primaryNav = document.querySelector('.primary-nav-editorial');
    var navList = primaryNav ? primaryNav.querySelector('.nav-editorial-list') : null;
    var navToggle = document.getElementById('mobile-nav-toggle');
    var menuBtn = document.querySelector('.mobile-menu-btn');
    var mq = window.matchMedia('(max-width: ' + MOBILE_MAX + 'px)');

    function updateDrawerMaxHeight() {
      if (!navList || !primaryNav) return;
      if (!mq.matches) {
        navList.style.removeProperty('max-height');
        return;
      }
      var rect = primaryNav.getBoundingClientRect();
      var available = Math.max(260, Math.round(window.innerHeight - rect.bottom));
      navList.style.maxHeight = available + 'px';
    }

    if (navToggle && menuBtn) {
      function syncAria() {
        menuBtn.setAttribute('aria-expanded', navToggle.checked ? 'true' : 'false');
        if (navToggle.checked) {
          updateDrawerMaxHeight();
        }
      }

      navToggle.addEventListener('change', syncAria);
      menuBtn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navToggle.checked = !navToggle.checked;
          syncAria();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navToggle.checked) {
          navToggle.checked = false;
          syncAria();
        }
      });
    }

    if (!topbarInner || !navList || (!regionalLinks && !topbarRight)) {
      return;
    }

    window.addEventListener('resize', updateDrawerMaxHeight, { passive: true });
    window.addEventListener('scroll', function () {
      if (navToggle && navToggle.checked && mq.matches) {
        updateDrawerMaxHeight();
      }
    }, { passive: true });

    var extrasItem = document.createElement('li');
    extrasItem.className = 'nav-mobile-extras';
    extrasItem.setAttribute('aria-label', 'Regional editions and social channels');

    var regionsWrap = document.createElement('div');
    regionsWrap.className = 'nav-mobile-extras-group';
    var regionsLabel = document.createElement('span');
    regionsLabel.className = 'nav-mobile-section-label';
    regionsLabel.textContent = 'Regional Editions';
    regionsWrap.appendChild(regionsLabel);

    var tabsBar = document.createElement('div');
    tabsBar.className = 'mobile-continent-tabs';
    tabsBar.setAttribute('role', 'tablist');
    tabsBar.setAttribute('aria-label', 'Continent editions');

    var continentPanel = document.createElement('div');
    continentPanel.className = 'nav-mobile-continent-panel';
    continentPanel.id = 'mobile-continent-panel';
    continentPanel.setAttribute('role', 'region');
    continentPanel.hidden = true;

    regionsWrap.appendChild(tabsBar);
    regionsWrap.appendChild(continentPanel);

    var channelsWrap = document.createElement('div');
    channelsWrap.className = 'nav-mobile-extras-group';
    var channelsLabel = document.createElement('span');
    channelsLabel.className = 'nav-mobile-section-label';
    channelsLabel.textContent = 'Connect & Live';
    channelsWrap.appendChild(channelsLabel);

    extrasItem.appendChild(regionsWrap);
    extrasItem.appendChild(channelsWrap);

    var activeKey = 'africa';
    var expandedKey = 'africa';
    var tabUrls = {};

    if (regionalLinks) {
      var initialAnchors = regionalLinks.querySelectorAll('a');
      for (var i = 0; i < initialAnchors.length; i++) {
        var anchorKey = getContinentKey(initialAnchors[i]);
        if (anchorKey) {
          tabUrls[anchorKey] = initialAnchors[i].getAttribute('href') || CONTINENT_DATA[anchorKey].url;
          if (initialAnchors[i].classList.contains('regional-link-active') || initialAnchors[i].getAttribute('aria-current') === 'page') {
            activeKey = anchorKey;
            expandedKey = anchorKey;
          }
        }
      }
    }

    function syncDesktopRegionalLinks(selectedKey) {
      if (!regionalLinks) return;
      var anchors = regionalLinks.querySelectorAll('a');
      for (var i = 0; i < anchors.length; i++) {
        var a = anchors[i];
        var isMatch = getContinentKey(a) === selectedKey;
        a.classList.toggle('regional-link-active', isMatch);
        if (isMatch) {
          a.setAttribute('aria-current', 'page');
        } else {
          a.removeAttribute('aria-current');
        }
      }
    }

    function updateButtonStates() {
      var buttons = tabsBar.querySelectorAll('.mobile-continent-tab');
      for (var i = 0; i < buttons.length; i++) {
        var btn = buttons[i];
        var key = btn.getAttribute('data-continent');
        var isActive = key === activeKey;
        var isExpanded = key === expandedKey;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      }
    }

    function renderContinentCountries(key) {
      var data = CONTINENT_DATA[key];
      if (!data) {
        continentPanel.hidden = true;
        continentPanel.innerHTML = '';
        return;
      }

      continentPanel.innerHTML = '';
      continentPanel.setAttribute('aria-label', data.label + ' countries');

      var headerLink = document.createElement('a');
      headerLink.className = 'nav-mobile-continent-all';
      headerLink.href = tabUrls[key] || data.url || '#';
      headerLink.textContent = 'Explore ' + data.label + ' \u2192';
      continentPanel.appendChild(headerLink);

      if (data.countries && data.countries.length) {
        var grid = document.createElement('div');
        grid.className = 'nav-mobile-country-list';
        for (var i = 0; i < data.countries.length; i++) {
          var item = data.countries[i];
          var link = document.createElement('a');
          link.href = item.url;
          link.textContent = item.name;
          grid.appendChild(link);
        }
        continentPanel.appendChild(grid);
      } else {
        var note = document.createElement('p');
        note.className = 'nav-mobile-continent-empty';
        note.textContent = 'Explore all ' + data.label + ' stories and regional updates.';
        continentPanel.appendChild(note);
      }

      continentPanel.hidden = false;
    }

    function handleContinentSelect(key, scrollPanel) {
      if (!CONTINENT_DATA[key]) return;
      activeKey = key;
      syncDesktopRegionalLinks(key);

      if (expandedKey === key) {
        expandedKey = '';
        continentPanel.hidden = true;
        continentPanel.innerHTML = '';
        updateButtonStates();
        return;
      }

      expandedKey = key;
      updateButtonStates();
      renderContinentCountries(key);

      if (scrollPanel && navList) {
        requestAnimationFrame(function () {
          var listRect = navList.getBoundingClientRect();
          var tabsRect = tabsBar.getBoundingClientRect();
          var panelRect = continentPanel.getBoundingClientRect();
          if (panelRect.bottom > listRect.bottom) {
            var needed = panelRect.bottom - listRect.bottom + 12;
            var keepTabsVisible = Math.max(0, tabsRect.top - listRect.top - 12);
            navList.scrollTop += Math.min(needed, keepTabsVisible);
          }
        });
      }
    }

    for (var idx = 0; idx < CONTINENT_ORDER.length; idx++) {
      (function (key) {
        var data = CONTINENT_DATA[key];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mobile-continent-tab';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('data-continent', key);
        btn.setAttribute('aria-controls', 'mobile-continent-panel');
        btn.textContent = data.label;
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          handleContinentSelect(key, true);
        });
        tabsBar.appendChild(btn);
      })(CONTINENT_ORDER[idx]);
    }

    function placeElements(isMobile) {
      if (isMobile) {
        if (topbarRight && topbarRight.parentNode !== channelsWrap) {
          channelsWrap.appendChild(topbarRight);
        }
        if (extrasItem.parentNode !== navList) {
          navList.appendChild(extrasItem);
        }
        updateButtonStates();
        if (expandedKey) {
          renderContinentCountries(expandedKey);
        } else {
          continentPanel.hidden = true;
          continentPanel.innerHTML = '';
        }
        updateDrawerMaxHeight();
      } else {
        if (extrasItem.parentNode === navList) {
          navList.removeChild(extrasItem);
        }
        if (topbarRight && topbarRight.parentNode !== topbarInner) {
          topbarInner.appendChild(topbarRight);
        }
        if (navList) {
          navList.style.removeProperty('max-height');
        }
      }
    }

    placeElements(mq.matches);

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', function (e) {
        placeElements(e.matches);
      });
    } else if (typeof mq.addListener === 'function') {
      mq.addListener(function (e) {
        placeElements(e.matches);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
  } else {
    initMobileMenu();
  }
})();
