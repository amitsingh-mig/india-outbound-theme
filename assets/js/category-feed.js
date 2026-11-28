(function () {
  var PER_PAGE = 7;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderEmptyState(mainCol, categoryLabel) {
    var heroCard = mainCol.querySelector('.hero-feature-card');
    var listEl = mainCol.querySelector('.story-list');
    var secWrap = mainCol.querySelector('.section-title-wrap');
    var paginationEl = mainCol.querySelector('.pagination');

    if (heroCard) heroCard.style.display = 'none';
    if (secWrap) secWrap.style.display = 'none';
    if (paginationEl) paginationEl.style.display = 'none';

    if (listEl) {
      listEl.innerHTML =
        '<div class="category-empty-state" role="status">' +
        '<h3>No Articles Currently Available</h3>' +
        '<p>There are currently no published articles in ' +
        escapeHtml(categoryLabel || 'this category') +
        '. Please check back soon for upcoming editorial updates.</p>' +
        '</div>';
    }
  }

  function buildMetaLine(post, prefixBy) {
    var parts = [];
    if (post.date) parts.push(escapeHtml(post.date));
    if (post.author) parts.push((prefixBy ? 'By ' : '') + escapeHtml(post.author));
    if (post.location) parts.push(escapeHtml(post.location));
    return parts.join(' &bull; ');
  }

  function renderHeroCard(heroCard, post) {
    var imgSrc = post.heroImg || post.img;
    heroCard.style.display = '';
    heroCard.innerHTML =
      '<div style="position:relative; overflow:hidden;">' +
      '<span class="hero-badge" style="position:absolute; top:16px; left:16px; background:#c4122f; color:#fff; font-size:11px; font-weight:800; padding:4px 10px; z-index:2; text-transform:uppercase;">Featured Story</span>' +
      '<a href="' + escapeHtml(post.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Read: ' + escapeHtml(post.title) + '">' +
      '<img src="' + escapeHtml(imgSrc) + '" alt="' + escapeHtml(post.title) + '" style="width:100%; height:380px; object-fit:cover; display:block;">' +
      '</a>' +
      '</div>' +
      '<div style="padding:24px;">' +
      '<div class="category-label">' + post.category + '</div>' +
      '<h2 style="font-family:var(--font-editorial, \'Playfair Display\', Georgia, serif); font-size:1.75rem; margin:8px 0 10px; line-height:1.3;">' +
      '<a href="' + escapeHtml(post.url) + '" target="_blank" rel="noopener noreferrer" style="color:#111; text-decoration:none;">' + escapeHtml(post.title) + '</a>' +
      '</h2>' +
      '<div class="meta" style="margin-bottom:12px;">' + buildMetaLine(post, true) + '</div>' +
      (post.excerpt ? '<p style="font-size:0.95rem; line-height:1.65; color:#4b5563; margin-bottom:16px;">' + escapeHtml(post.excerpt) + '</p>' : '') +
      '<a href="' + escapeHtml(post.url) + '" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display:inline-block; padding:10px 22px;">Read Full Story &rarr;</a>' +
      '</div>';
  }

  function renderListCard(post) {
    return (
      '<article class="list-card">' +
      '<a href="' + escapeHtml(post.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Read: ' + escapeHtml(post.title) + '">' +
      '<img src="' + escapeHtml(post.img) + '" alt="' + escapeHtml(post.title) + '" width="230" height="144" loading="lazy">' +
      '</a>' +
      '<div>' +
      '<div class="category-label">' + post.category + '</div>' +
      '<h2><a href="' + escapeHtml(post.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(post.title) + '</a></h2>' +
      '<div class="meta">' + buildMetaLine(post, false) + '</div>' +
      (post.excerpt ? '<p>' + escapeHtml(post.excerpt) + '</p>' : '') +
      '<a href="' + escapeHtml(post.url) + '" target="_blank" rel="noopener noreferrer" class="text-link">Read story &rarr;</a>' +
      '</div>' +
      '</article>'
    );
  }

  function renderPagination(paginationEl, currentPage, totalPages) {
    if (!paginationEl) return;
    if (totalPages <= 1) {
      paginationEl.style.display = 'none';
      return;
    }

    paginationEl.style.display = '';
    var html = '';
    if (currentPage > 1) {
      html += '<a href="?page=' + (currentPage - 1) + '" aria-label="Previous page">&lsaquo;</a>';
    }
    for (var i = 1; i <= totalPages; i++) {
      if (i === currentPage) {
        html += '<span class="current" aria-current="page">' + i + '</span>';
      } else {
        html += '<a href="?page=' + i + '">' + i + '</a>';
      }
    }
    if (currentPage < totalPages) {
      html += '<a href="?page=' + (currentPage + 1) + '" aria-label="Next page">&rsaquo;</a>';
    }
    paginationEl.innerHTML = html;
  }

  function initCategoryFeed() {
    var mainCol = document.querySelector('.homepage-main-content[data-category-feed]');
    if (!mainCol) {
      return;
    }

    var pageKey = mainCol.getAttribute('data-category-feed');
    var categoryLabel = mainCol.getAttribute('data-category-label') || 'this category';
    var params = new URLSearchParams(window.location.search);
    var requestedPage = parseInt(params.get('page'), 10);
    var currentPage = !isNaN(requestedPage) && requestedPage >= 1 ? requestedPage : 1;

    fetch('assets/data/category-posts.json')
      .then(function (resp) {
        if (!resp.ok) throw new Error('Failed to load category posts');
        return resp.json();
      })
      .then(function (allData) {
        var posts = Array.isArray(allData[pageKey]) ? allData[pageKey] : [];
        if (!posts.length) {
          renderEmptyState(mainCol, categoryLabel);
          return;
        }

        var totalPages = Math.max(1, Math.ceil(posts.length / PER_PAGE));
        if (currentPage > totalPages) {
          currentPage = totalPages;
        }

        var startIdx = (currentPage - 1) * PER_PAGE;
        var pagePosts = posts.slice(startIdx, startIdx + PER_PAGE);
        var heroCard = mainCol.querySelector('.hero-feature-card');
        var listEl = mainCol.querySelector('.story-list');
        var secWrap = mainCol.querySelector('.section-title-wrap');
        var paginationEl = mainCol.querySelector('.pagination');

        if (currentPage === 1 && heroCard) {
          renderHeroCard(heroCard, pagePosts[0]);
          if (listEl) {
            listEl.innerHTML = pagePosts.slice(1).map(renderListCard).join('');
          }
        } else {
          if (heroCard) heroCard.style.display = 'none';
          if (listEl) {
            listEl.innerHTML = pagePosts.map(renderListCard).join('');
          }
        }

        if (secWrap) secWrap.style.display = '';
        renderPagination(paginationEl, currentPage, totalPages);
      })
      .catch(function () {
        // Retain static server/pre-rendered genuine HTML posts on file:// protocol
        var listEl = mainCol.querySelector('.story-list');
        var heroCard = mainCol.querySelector('.hero-feature-card');
        if ((!heroCard || !heroCard.textContent.trim()) && (!listEl || !listEl.children.length)) {
          renderEmptyState(mainCol, categoryLabel);
        }
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCategoryFeed);
  } else {
    initCategoryFeed();
  }
})();

