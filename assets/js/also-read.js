(function () {
  var FALLBACK_POSTS = [
    {
      title: 'Taiwan at epicentre as Typhoon Champi disrupts hundreds of flights',
      category: 'Aviation',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/10/Typhoon-champi-670x500.jpg',
      date: 'October 23, 2026',
      author: 'India Outbound',
      sourceUrl: 'https://indiaoutbound.info/aviation/taiwan-at-epicentre-as-typhoon-champi-disrupts-hundreds-of-flights/',
      slug: 'taiwan-at-epicentre-as-typhoon-champi-disrupts-hundreds-of-flights',
      keywords: ['aviation', 'flights', 'airlines', 'connectivity', 'asia', 'routes']
    },
    {
      title: 'Marginal decline in London Heathrow traffic from January to September',
      category: 'Aviation',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/10/LHT-400x300.jpg',
      date: 'October 23, 2026',
      author: 'India Outbound',
      sourceUrl: 'https://indiaoutbound.info/aviation/marginal-decline-in-london-heathrow-traffic-from-january-to-september/',
      slug: 'marginal-decline-in-london-heathrow-traffic-from-january-to-september',
      keywords: ['aviation', 'airport', 'traffic', 'europe', 'hubs', 'connectivity']
    },
    {
      title: 'Cathay Group registers 14 pc growth in passenger traffic in January-September',
      category: 'Aviation',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/10/Cathay-400x300.jpg',
      date: 'October 23, 2026',
      author: 'India Outbound',
      sourceUrl: 'https://indiaoutbound.info/aviation/cathay-group-registers-14-pc-growth-in-passenger-traffic-in-january-september/',
      slug: 'cathay-group-registers-14-pc-growth-in-passenger-traffic-in-january-september',
      keywords: ['aviation', 'passenger', 'airlines', 'growth', 'capacity', 'routes']
    },
    {
      title: 'Air India begins construction of MRO hangar at Delhi airport',
      category: 'Aviation',
      img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&h=675&q=80',
      date: 'October 2026',
      author: 'India Outbound',
      sourceUrl: 'https://indiaoutbound.info/aviation/air-india-begins-construction-of-mro-hangar-at-delhi-airport/',
      slug: 'air-india-begins-construction-of-mro-hangar-at-delhi-airport',
      keywords: ['aviation', 'delhi', 'airport', 'infrastructure', 'fleet', 'indian']
    },
    {
      title: 'Passengers irked as airlines profiteer over seats',
      category: 'Market Analysis',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/10/passengers-irked-as-airline-790x435.jpg',
      date: 'October 16, 2026',
      author: 'Masrat Nabi',
      sourceUrl: 'https://indiaoutbound.info/io-exclusive/passengers-irked-as-airlines-profiteer-over-seats/',
      slug: 'passengers-irked-as-airlines-profiteer-over-seats',
      keywords: ['airlines', 'seats', 'aviation', 'capacity', 'indian', 'analysis']
    },
    {
      title: 'Airport Lounges: Opening floodgates to havens of exclusivity',
      category: 'Market Analysis',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/09/Airport-lounges-400x300.jpg',
      date: 'September 24, 2026',
      author: 'Masrat Nabi',
      sourceUrl: 'https://indiaoutbound.info/market-analysis/airport-lounges-opening-floodgates-to-havens-ofexclusivity/',
      slug: 'airport-lounges-opening-floodgates-to-havens-ofexclusivity',
      keywords: ['airport', 'airports', 'passenger', 'outbound', 'infrastructure']
    },
    {
      title: 'High rolling Indian travellers caught in visa roller coaster',
      category: 'Market Analysis',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/07/High-rolling-Indian-travellers-caught-in-visa-roller-coaster-400x300.jpg',
      date: 'July 24, 2026',
      author: 'Ranvir Nayar',
      sourceUrl: 'https://indiaoutbound.info/market-analysis/high-rolling-indian-travellers-caught-in-visa-roller-coaster/',
      slug: 'high-rolling-indian-travellers-caught-in-visa-roller-coaster',
      keywords: ['visa', 'indian', 'outbound', 'europe', 'travellers']
    },
    {
      title: 'ETOA launches second edition of \u2018Showcase: Outbound India\u2019',
      category: 'Trade News',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/10/ETOA-625x470.jpg',
      date: 'October 23, 2026',
      author: 'India Outbound',
      sourceUrl: 'https://indiaoutbound.info/trade-news/etoa-launches-second-edition-of-showcase-outbound-india/',
      slug: 'etoa-launches-second-edition-of-showcase-outbound-india',
      keywords: ['outbound', 'europe', 'trade', 'indian', 'buyers']
    },
    {
      title: 'Chinese visa applications in India to shift to embassy from October 26',
      category: 'Trade News',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-22-at-3.39.41-PM-1-400x300.jpeg',
      date: 'October 22, 2026',
      author: 'India Outbound',
      sourceUrl: 'https://indiaoutbound.info/trade-news/chinese-visa-applications-in-india-to-shift-to-embassy-from-october-26/',
      slug: 'chinese-visa-applications-in-india-to-shift-to-embassy-from-october-26',
      keywords: ['visa', 'india', 'asia', 'travel', 'trade']
    },
    {
      title: 'With 24 pc growth in May, Ras Al Khaimah plans stronger India push',
      category: 'Market Analysis',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/06/Ras-Al-Khaimah-lead-1-400x300.jpg',
      date: 'June 25, 2026',
      author: 'Varsha Singh',
      sourceUrl: 'https://indiaoutbound.info/market-analysis/with-24-pc-growth-in-may-ras-al-khaimah-plans-stronger-india-push/',
      slug: 'with-24-pc-growth-in-may-ras-al-khaimah-plans-stronger-india-push',
      keywords: ['middle east', 'gulf', 'india', 'outbound', 'growth']
    },
    {
      title: 'Royal Caribbean Group takes 50 pc stake in JV with Sandals Resorts',
      category: 'Cruise',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/09/Royal-Caribbean-1024x576.jpg',
      date: 'September 2026',
      author: 'India Outbound',
      sourceUrl: 'https://indiaoutbound.info/cruise/royal-caribbean-group-takes-50-pc-stake-in-jv-with-sandals-resorts/',
      slug: 'royal-caribbean-group-takes-50-pc-stake-in-jv-with-sandals-resorts',
      keywords: ['cruise', 'resorts', 'itineraries']
    },
    {
      title: 'Marriott to add seven hotels with 1,262 rooms in Thailand',
      category: 'Hotels',
      img: 'https://indiaoutbound.info/wp-content/uploads/2026/10/Lead-editorials-1-400x300.jpg',
      date: 'October 2026',
      author: 'India Outbound',
      sourceUrl: 'https://indiaoutbound.info/hotels/marriott-to-add-seven-hotels-with-1262-rooms-in-thailand/',
      slug: 'marriott-to-add-seven-hotels-with-1262-rooms-in-thailand',
      keywords: ['hotels', 'southeast asia', 'hospitality']
    }
  ];

  function extractSlugFromUrl(url) {
    if (!url || typeof url !== 'string') {
      return '';
    }
    var cleaned = url.replace(/[?#].*$/, '').replace(/\/+$/, '');
    var parts = cleaned.split('/');
    return parts[parts.length - 1] || '';
  }

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[\u2018\u2019\u201c\u201d]/g, "'")
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function flattenDataset(data) {
    var list = [];
    if (!data || typeof data !== 'object') {
      return list;
    }

    function pushItem(item, fallbackCategory) {
      if (!item || !item.title || !item.url || item.url === '#') {
        return;
      }
      var slug = extractSlugFromUrl(item.url);
      if (!slug) {
        return;
      }
      list.push({
        title: item.title,
        subtitle: item.subtitle || '',
        intro: item.intro || item.excerpt || '',
        category: item.category || fallbackCategory || 'Travel Trade',
        img: item.img || '',
        date: item.date || 'October 2026',
        author: item.author || 'India Outbound',
        sourceUrl: item.url,
        slug: slug,
        keywords: normalizeText(item.title + ' ' + (item.category || fallbackCategory || '')).split(' ')
      });
    }

    var sectionKeys = [
      ['focus', 'Focus'],
      ['tradeNews', 'Trade News'],
      ['ioExclusive', 'IO Exclusive'],
      ['marketAnalysis', 'Market Analysis'],
      ['experiences', 'Experiences'],
      ['mice', 'MICE'],
      ['aviation', 'Aviation'],
      ['technology', 'Technology'],
      ['films', 'Films'],
      ['hotels', 'Hotels'],
      ['events', 'Events'],
      ['specialFeature', 'Special Feature'],
      ['cruise', 'Cruise']
    ];

    for (var i = 0; i < sectionKeys.length; i++) {
      var key = sectionKeys[i][0];
      var label = sectionKeys[i][1];
      var sec = data[key];
      if (!sec) {
        continue;
      }
      if (sec.lead) {
        pushItem(sec.lead, label);
      }
      var arrays = [sec.supportingGrid, sec.sidebarList, sec.stories, sec.articles, sec.structuredListings, sec.items];
      for (var j = 0; j < arrays.length; j++) {
        var arr = arrays[j];
        if (Array.isArray(arr)) {
          for (var k = 0; k < arr.length; k++) {
            pushItem(arr[k], label);
          }
        }
      }
    }

    return list;
  }

  function mergeCatalog(datasetPosts) {
    var bySlug = Object.create(null);
    var result = [];

    function addPost(post) {
      if (!post || !post.slug || !post.title) {
        return;
      }
      if (!bySlug[post.slug]) {
        bySlug[post.slug] = post;
        result.push(post);
      }
    }

    for (var i = 0; i < FALLBACK_POSTS.length; i++) {
      addPost(FALLBACK_POSTS[i]);
    }
    for (var j = 0; j < datasetPosts.length; j++) {
      addPost(datasetPosts[j]);
    }

    return result;
  }

  function getEditorManualConfig() {
    var configEl = document.getElementById('also-read-config');
    if (!configEl) {
      return [];
    }
    try {
      var parsed = JSON.parse(configEl.textContent || '{}');
      return Array.isArray(parsed.manual) ? parsed.manual : [];
    } catch (e) {
      return [];
    }
  }

  function syncSubtitleAndIntro(subtitleText, introText, updateMetaDesc) {
    var subtitleEl = document.getElementById('article-subtitle') || document.querySelector('.article-subtitle');
    var introWrap = document.getElementById('article-intro-wrap') || document.querySelector('.article-inrto');
    var introEl = document.getElementById('article-intro') || (introWrap ? introWrap.querySelector('p') : null);

    var cleanSubtitle = String(subtitleText || '').replace(/\s+/g, ' ').trim();
    var cleanIntro = String(introText || '').replace(/\s+/g, ' ').trim();

    // Ensure the two fields never reuse or copy identical content
    if (cleanSubtitle && cleanIntro && normalizeText(cleanSubtitle) === normalizeText(cleanIntro)) {
      cleanSubtitle = '';
    }

    if (subtitleEl) {
      if (cleanSubtitle) {
        subtitleEl.textContent = cleanSubtitle;
        subtitleEl.hidden = false;
      } else {
        subtitleEl.textContent = '';
        subtitleEl.hidden = true;
      }
    }

    if (introWrap && introEl) {
      if (cleanIntro) {
        introEl.textContent = cleanIntro;
        introWrap.hidden = false;
        if (updateMetaDesc) {
          var metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) {
            metaDesc.setAttribute('content', cleanIntro.slice(0, 160));
          }
        }
      } else {
        introEl.textContent = '';
        introWrap.hidden = true;
      }
    }
  }

  function applyDefaultSubtitleAndIntroVisibility() {
    var subtitleEl = document.getElementById('article-subtitle') || document.querySelector('.article-subtitle');
    var introWrap = document.getElementById('article-intro-wrap') || document.querySelector('.article-inrto');
    var introEl = document.getElementById('article-intro') || (introWrap ? introWrap.querySelector('p') : null);

    var subtitleText = subtitleEl ? subtitleEl.textContent : '';
    var introText = introEl ? introEl.textContent : '';
    syncSubtitleAndIntro(subtitleText, introText, false);
  }

  function applyQuerySlugView(catalog) {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug');
    if (!slug) {
      applyDefaultSubtitleAndIntroVisibility();
      return { slug: '', category: getPageCategory(), title: getPageTitle() };
    }

    var match = null;
    for (var i = 0; i < catalog.length; i++) {
      if (catalog[i].slug === slug) {
        match = catalog[i];
        break;
      }
    }
    if (!match) {
      applyDefaultSubtitleAndIntroVisibility();
      return { slug: slug, category: getPageCategory(), title: getPageTitle() };
    }

    document.title = match.title + ' | India Outbound';

    var breadcrumbCurrent = document.querySelector('.breadcrumb-current');
    if (breadcrumbCurrent) {
      breadcrumbCurrent.textContent = match.title;
    }

    var mainTitle = document.querySelector('.article-main-title');
    if (mainTitle) {
      mainTitle.textContent = match.title;
    }

    // Populate subtitle and intro independently from separate fields; hide if empty
    syncSubtitleAndIntro(match.subtitle || '', match.intro || '', true);

    var authorLink = document.querySelector('.article-ref-meta a[rel="author"]');
    if (authorLink) {
      authorLink.textContent = match.author || 'India Outbound';
    }

    var dateEl = document.querySelector('.article-ref-meta time');
    if (dateEl) {
      dateEl.textContent = match.date || 'October 2026';
    }

    if (match.img) {
      var heroImg = document.querySelector('.article-featured-image img');
      if (heroImg) {
        heroImg.src = match.img;
        heroImg.alt = match.title;
      }
      var heroCaption = document.querySelector('.article-featured-caption span');
      if (heroCaption) {
        heroCaption.textContent = match.title;
      }
    }

    return { slug: match.slug, category: match.category, title: match.title };
  }

  function getPageCategory() {
    var metaCat = document.querySelector('.article-ref-meta a[href$=".html"]:not([rel="author"])');
    if (metaCat) {
      return metaCat.textContent.trim();
    }
    var el = document.querySelector('.article-category-tag');
    return el ? el.textContent.trim() : 'Market Analysis';
  }

  function getPageTitle() {
    var el = document.querySelector('.article-main-title');
    return el ? el.textContent.trim() : '';
  }

  function getPageContextTokens() {
    var tokens = Object.create(null);
    var parts = [
      getPageCategory(),
      getPageTitle(),
      document.querySelector('.article-subtitle') ? document.querySelector('.article-subtitle').textContent : '',
      document.querySelector('.article-tags-wrap') ? document.querySelector('.article-tags-wrap').textContent : ''
    ];
    var words = normalizeText(parts.join(' ')).split(' ');
    for (var i = 0; i < words.length; i++) {
      if (words[i].length > 2) {
        tokens[words[i]] = true;
      }
    }
    return tokens;
  }

  function rankRelatedPosts(catalog, currentContext) {
    var categoryNorm = normalizeText(currentContext.category);
    var contextTokens = getPageContextTokens();
    var currentTitleNorm = normalizeText(currentContext.title);

    var scored = [];
    for (var i = 0; i < catalog.length; i++) {
      var post = catalog[i];
      if (currentContext.slug && post.slug === currentContext.slug) {
        continue;
      }
      if (currentTitleNorm && normalizeText(post.title) === currentTitleNorm) {
        continue;
      }

      var score = 0;
      var postCatNorm = normalizeText(post.category);
      if (postCatNorm && (categoryNorm.indexOf(postCatNorm) !== -1 || postCatNorm.indexOf(categoryNorm.split(' ')[0]) !== -1)) {
        score += 50;
      } else if (postCatNorm === 'market analysis' || postCatNorm === 'aviation' || postCatNorm === 'trade news') {
        score += 15;
      }

      var postWords = normalizeText(post.title + ' ' + (post.keywords || []).join(' ')).split(' ');
      var matched = Object.create(null);
      for (var w = 0; w < postWords.length; w++) {
        var word = postWords[w];
        if (contextTokens[word] && !matched[word]) {
          matched[word] = true;
          score += 6;
        }
      }

      scored.push({ post: post, score: score, order: i });
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return a.order - b.order;
    });

    return scored.map(function (entry) {
      return entry.post;
    });
  }

  function populateAlsoReadSlots(catalog, currentContext) {
    var bodyEl = document.querySelector('.article-body');
    if (!bodyEl) {
      return;
    }

    var slots = Array.prototype.slice.call(bodyEl.querySelectorAll('.article-also-read'));
    if (!slots.length) {
      return;
    }

    var seenUrls = Object.create(null);
    var seenTitles = Object.create(null);

    if (currentContext.slug) {
      seenUrls['article.html?slug=' + currentContext.slug] = true;
    }
    if (currentContext.title) {
      seenTitles[normalizeText(currentContext.title)] = true;
    }

    // Reserve links from editor-pinned slots (data-manual="true") first so dynamic fill never duplicates them
    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      if (slot.getAttribute('data-manual') === 'true') {
        var manualLink = slot.querySelector('a');
        if (manualLink) {
          seenUrls[manualLink.getAttribute('href') || ''] = true;
          seenTitles[normalizeText(manualLink.textContent)] = true;
        }
      }
    }

    var manualConfig = getEditorManualConfig();
    var ranked = rankRelatedPosts(catalog, currentContext);
    var candidates = [];

    for (var m = 0; m < manualConfig.length; m++) {
      if (manualConfig[m] && manualConfig[m].title && manualConfig[m].url) {
        candidates.push({
          title: manualConfig[m].title,
          url: manualConfig[m].url
        });
      }
    }

    for (var r = 0; r < ranked.length; r++) {
      candidates.push({
        title: ranked[r].title,
        url: 'article.html?slug=' + encodeURIComponent(ranked[r].slug)
      });
    }

    var candidateIndex = 0;
    for (var s = 0; s < slots.length; s++) {
      var targetSlot = slots[s];
      if (targetSlot.getAttribute('data-manual') === 'true') {
        continue;
      }

      var chosen = null;
      while (candidateIndex < candidates.length) {
        var nextItem = candidates[candidateIndex++];
        var normTitle = normalizeText(nextItem.title);
        if (!seenUrls[nextItem.url] && !seenTitles[normTitle]) {
          seenUrls[nextItem.url] = true;
          seenTitles[normTitle] = true;
          chosen = nextItem;
          break;
        }
      }

      if (chosen) {
        var link = targetSlot.querySelector('a');
        if (link) {
          link.setAttribute('href', chosen.url);
          link.textContent = chosen.title;
        }
      }
    }
  }

  function loadAndInit() {
    var bodyEl = document.querySelector('.article-body');
    if (!bodyEl) {
      return;
    }

    fetch('complete_homepage_dataset.json')
      .then(function (response) {
        if (!response.ok) {
          throw new Error('Dataset fetch failed');
        }
        return response.json();
      })
      .then(function (data) {
        var catalog = mergeCatalog(flattenDataset(data));
        var ctx = applyQuerySlugView(catalog);
        populateAlsoReadSlots(catalog, ctx);
      })
      .catch(function () {
        var catalog = mergeCatalog([]);
        var ctx = applyQuerySlugView(catalog);
        populateAlsoReadSlots(catalog, ctx);
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAndInit);
  } else {
    loadAndInit();
  }
})();

