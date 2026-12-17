/*
  Jasper's Wine Store — shared page behaviour.
  Reads BUSINESS, PRODUCTS and CATEGORIES from js/data.js.
  You normally do not need to edit this file.
*/

(function () {
  "use strict";

  var WA_ICON =
    '<svg class="icon-wa" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.23 8.23 0 0 1 8.24 8.24c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.22-.17-.47-.29Z"/></svg>';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function waLink(message) {
    return (
      "https://wa.me/" +
      BUSINESS.whatsappNumber +
      "?text=" +
      encodeURIComponent(message || "Hello " + BUSINESS.name + ", I want to place an order.")
    );
  }

  function enquiryMessage(product) {
    return (
      "Hello " + BUSINESS.name + ", please what is the price of " +
      product.name + " (" + product.size + ")?"
    );
  }

  function categoryName(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return CATEGORIES[i].name;
    }
    return id;
  }

  /* ---------- Fill WhatsApp links and business text ---------- */
  function applyBusinessInfo() {
    var waDefault = waLink();
    document.querySelectorAll("[data-wa-link]").forEach(function (el) {
      el.setAttribute("href", el.getAttribute("data-wa-link") ? waLink(el.getAttribute("data-wa-link")) : waDefault);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
    document.querySelectorAll("[data-wa-ask]").forEach(function (el) {
      el.setAttribute("href", waLink(BUSINESS.askMessage));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
    document.querySelectorAll("[data-business]").forEach(function (el) {
      var key = el.getAttribute("data-business");
      if (BUSINESS[key] !== undefined) el.textContent = BUSINESS[key];
    });
    document.querySelectorAll("[data-email-link]").forEach(function (el) {
      el.setAttribute("href", "mailto:" + BUSINESS.email);
    });
    document.querySelectorAll("[data-map-link]").forEach(function (el) {
      el.setAttribute("href", BUSINESS.mapLink);
    });
    document.querySelectorAll("[data-map-embed]").forEach(function (el) {
      el.setAttribute("src", BUSINESS.mapEmbed);
    });
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- Counts for category tiles and filters ---------- */
  function fillCategoryCounts() {
    document.querySelectorAll("[data-cat-count]").forEach(function (el) {
      var cat = el.getAttribute("data-cat-count");
      var n = PRODUCTS.filter(function (p) { return p.category === cat; }).length;
      el.textContent = n + (n === 1 ? " item" : " items");
    });
  }

  /* ---------- Product card ---------- */
  function productMedia(p) {
    if (p.image) {
      return (
        '<div class="product-media">' +
          (p.badge ? '<span class="badge">' + escapeHtml(p.badge) + "</span>" : "") +
          '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.alt || p.name) + '" loading="lazy" width="480" height="600">' +
        "</div>"
      );
    }
    return (
      '<div class="product-media label-media" data-cat="' + escapeHtml(p.category) + '" aria-hidden="true">' +
        (p.badge ? '<span class="badge">' + escapeHtml(p.badge) + "</span>" : "") +
        '<span class="lm-word">' + escapeHtml(String(p.name).split(" ")[0]) + "</span>" +
        '<span class="lm-cat">' + escapeHtml(categoryName(p.category)) + "</span>" +
      "</div>"
    );
  }

  function productCard(p) {
    var waHref = waLink(enquiryMessage(p));
    return (
      '<article class="product-card reveal" data-category="' + escapeHtml(p.category) + '">' +
        productMedia(p) +
        '<div class="product-body">' +
          '<div class="product-cat">' + escapeHtml(categoryName(p.category)) + "</div>" +
          "<h3>" + escapeHtml(p.name) + "</h3>" +
          '<p class="product-desc">' + escapeHtml(p.description) + "</p>" +
          '<div class="product-meta">' +
            '<span class="product-size">' + escapeHtml(p.size) + "</span>" +
            '<span class="enquire">Enquire for price</span>' +
          "</div>" +
          '<a class="btn btn-wa btn-block" href="' + waHref + '" target="_blank" rel="noopener" ' +
            'aria-label="Ask the price of ' + escapeHtml(p.name) + ", " + escapeHtml(p.size) + ' on WhatsApp">' +
            WA_ICON + " Order on WhatsApp</a>" +
          '<p class="card-note">Stock confirmed on WhatsApp</p>' +
        "</div>" +
      "</article>"
    );
  }

  /* ---------- Home: featured products ---------- */
  function renderFeatured() {
    var grid = document.getElementById("featuredGrid");
    if (!grid) return;
    var picks = PRODUCTS.filter(function (p) { return p.badge; });
    for (var i = 0; i < PRODUCTS.length && picks.length < 4; i++) {
      if (picks.indexOf(PRODUCTS[i]) === -1) picks.push(PRODUCTS[i]);
    }
    picks = picks.slice(0, 4);
    grid.innerHTML = picks.map(productCard).join("");
    afterCardsRendered(grid);
  }

  /* ---------- Wines page: grid + filters ---------- */
  function renderWinesPage() {
    var grid = document.getElementById("productGrid");
    if (!grid) return;

    var buttons = document.querySelectorAll(".filter-btn");
    var countEl = document.getElementById("resultCount");

    function setFilter(cat) {
      var shown = 0;
      grid.innerHTML = PRODUCTS.filter(function (p) {
        return cat === "all" || p.category === cat;
      }).map(function (p) {
        shown++;
        return productCard(p);
      }).join("");

      if (countEl) {
        countEl.textContent = shown + (shown === 1 ? " product" : " products");
      }
      buttons.forEach(function (b) {
        var on = b.getAttribute("data-filter") === cat;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });

      if (shown === 0) {
        grid.innerHTML = '<p class="empty-note">No products in this category yet. Please check back soon or ask us on WhatsApp.</p>';
      }
      afterCardsRendered(grid);
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        setFilter(b.getAttribute("data-filter"));
      });
    });

    // Read ?category= from the link (e.g. wines.html?category=red)
    var params = new URLSearchParams(window.location.search);
    var wanted = params.get("category");
    var valid = CATEGORIES.some(function (c) { return c.id === wanted; });
    setFilter(valid ? wanted : "all");
  }

  /* ---------- Wines page: compact list of all drinks ---------- */
  function renderDrinksList() {
    var wrap = document.getElementById("drinksList");
    if (!wrap) return;
    var html = "";
    CATEGORIES.forEach(function (cat) {
      var items = PRODUCTS.filter(function (p) { return p.category === cat.id; });
      if (!items.length) return;
      html +=
        '<div class="drink-group">' +
          "<h3>" + escapeHtml(cat.name) + ' <span class="drink-count">' + items.length + "</span></h3>" +
          '<ul class="drink-items">' +
            items.map(function (p) {
              return "<li><span>" + escapeHtml(p.name) + "</span><em>" + escapeHtml(p.size) + "</em></li>";
            }).join("") +
          "</ul>" +
        "</div>";
    });
    wrap.innerHTML = html;
  }

  /* ---------- Scroll reveal (tasteful, light) ---------- */
  var revealObserver = null;
  function observeReveals(root) {
    var els = (root || document).querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -40px 0px", threshold: 0.06 });
    }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Hide the floating WhatsApp bubble while product or shelf cards are on screen ---------- */
  var visibleCards = [];
  var cardObserver = null;
  function observeCards(root) {
    var cards = (root || document).querySelectorAll(".product-card, .shelf-card");
    if (!("IntersectionObserver" in window)) return;
    if (!cardObserver) {
      cardObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var i = visibleCards.indexOf(entry.target);
          if (entry.isIntersecting && i === -1) visibleCards.push(entry.target);
          if (!entry.isIntersecting && i !== -1) visibleCards.splice(i, 1);
        });
        document.body.classList.toggle("cards-in-view", visibleCards.length > 0);
      }, { rootMargin: "0px 0px -70px 0px", threshold: 0.15 });
    }
    cards.forEach(function (card) { cardObserver.observe(card); });
  }

  function afterCardsRendered(root) {
    observeReveals(root);
    observeCards(root);
  }

  /* ---------- Mobile nav ---------- */
  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("siteNav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyBusinessInfo();
    fillCategoryCounts();
    setupNav();
    renderDrinksList();
    renderFeatured();
    renderWinesPage();
    observeReveals(document);
    observeCards(document);
  });
})();
