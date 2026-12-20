(function () {
  var menuBtn = document.querySelector("[data-menu]");
  var drawer = document.querySelector("[data-drawer]");
  var searchBtn = document.querySelector("[data-search-open]");
  var dialog = document.querySelector("[data-search-dialog]");
  var searchInput = document.querySelector("[data-search-input]");
  var suggest = document.querySelector("[data-suggest]");
  var indexCache = null;
  var lastFocus = null;

  function setMenu(open) {
    if (!menuBtn || !drawer) return;
    drawer.hidden = !open;
    drawer.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
  }

  var megaTimer = null;
  document.querySelectorAll(".nav-item").forEach(function (item) {
    if (!item.querySelector(".mega")) return;
    item.addEventListener("pointerenter", function () {
      clearTimeout(megaTimer);
      document.querySelectorAll(".nav-item.is-open").forEach(function (open) {
        if (open !== item) open.classList.remove("is-open");
      });
      item.classList.add("is-open");
    });
    item.addEventListener("pointerleave", function () {
      clearTimeout(megaTimer);
      megaTimer = setTimeout(function () {
        item.classList.remove("is-open");
      }, 320);
    });
  });

  function closeSearch() {
    if (!dialog) return;
    dialog.hidden = true;
    document.body.classList.remove("nav-open");
    if (lastFocus) lastFocus.focus();
  }

  function openSearch() {
    if (!dialog) return;
    lastFocus = document.activeElement;
    dialog.hidden = false;
    setMenu(false);
    if (searchInput) searchInput.focus();
    ensureIndex().then(function () { renderSuggest(""); });
  }

  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  document.querySelectorAll("[data-search-close]").forEach(function (el) {
    el.addEventListener("click", closeSearch);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeSearch();
      setMenu(false);
    }
    if (event.key === "/" && document.activeElement && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      event.preventDefault();
      openSearch();
    }
  });

  function ensureIndex() {
    if (indexCache) return Promise.resolve(indexCache);
    return fetch("/search-index.json")
      .then(function (res) { return res.json(); })
      .then(function (data) { indexCache = data; return data; })
      .catch(function () { indexCache = []; return indexCache; });
  }

  function scoreItem(item, q) {
    var title = (item.title || "").toLowerCase();
    var text = (item.text || "").toLowerCase();
    var category = (item.category || "").toLowerCase();
    if (!q) return 1;
    if (title === q) return 100;
    var score = 0;
    if (title.indexOf(q) !== -1) score += 60;
    if (category.indexOf(q) !== -1) score += 20;
    if (text.indexOf(q) !== -1) score += 15;
    q.split(/\s+/).forEach(function (word) {
      if (word.length < 2) return;
      if (title.indexOf(word) !== -1) score += 12;
      if (text.indexOf(word) !== -1) score += 4;
    });
    return score;
  }

  function searchItems(q, type) {
    var query = (q || "").trim().toLowerCase();
    return (indexCache || [])
      .map(function (item) { return { item: item, score: scoreItem(item, query) }; })
      .filter(function (row) {
        if (type && type !== "All" && row.item.type !== type) return false;
        if (!query) return row.item.type === "Guide" || row.item.type === "Hub";
        return row.score > 0;
      })
      .sort(function (a, b) { return b.score - a.score; });
  }

  function renderSuggest(q) {
    if (!suggest) return;
    var rows = searchItems(q).slice(0, 6);
    if (!q && rows.length === 0) {
      suggest.innerHTML = "";
      return;
    }
    if (q && rows.length === 0) {
      suggest.innerHTML = "<li><span>No matches. Try SEO, hosting, or AEO.</span></li>";
      return;
    }
    suggest.innerHTML = rows.map(function (row) {
      var item = row.item;
      return "<li><a href=\"" + item.url + "\"><strong>" + escapeHtml(item.title) + "</strong><small>" + escapeHtml(item.type + (item.category ? " · " + item.category : "")) + "</small></a></li>";
    }).join("");
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      ensureIndex().then(function () { renderSuggest(searchInput.value); });
    });
  }

  var searchPage = document.querySelector("[data-search-page]");
  if (searchPage) {
    var params = new URLSearchParams(window.location.search);
    var qInput = searchPage.querySelector("[data-q]");
    var results = searchPage.querySelector("[data-results]");
    var filters = searchPage.querySelector("[data-filters]");
    var activeType = "All";
    if (qInput && params.get("q")) qInput.value = params.get("q");

    function draw() {
      var q = qInput ? qInput.value : "";
      var rows = searchItems(q, activeType);
      var heading = searchPage.querySelector("[data-count]");
      if (!q.trim()) {
        heading.textContent = "Popular and recent guides";
      } else if (!rows.length) {
        heading.textContent = "No results for “" + q.trim() + "”";
      } else {
        heading.textContent = rows.length + (rows.length === 1 ? " result" : " results");
      }
      var html = rows.slice(0, 30).map(function (row) {
        var item = row.item;
        return "<article class=\"result\"><p class=\"kicker\">" + escapeHtml(item.type) + (item.category ? " · " + escapeHtml(item.category) : "") + "</p><a href=\"" + item.url + "\">" + escapeHtml(item.title) + "</a><p>" + escapeHtml(item.text || "") + "</p></article>";
      }).join("");
      if (q.trim() && !rows.length) {
        html += "<div class=\"result\"><p>Try a broader word, or start from a learning hub.</p><p><a href=\"/seo/\">SEO</a> · <a href=\"/ai-search/\">AI & Search</a> · <a href=\"/blogging/\">Blogging</a> · <a href=\"/web/\">WordPress & hosting</a> · <a href=\"/resources/\">Free resources</a></p></div>";
      }
      results.innerHTML = html;
      var url = new URL(window.location.href);
      if (q.trim()) url.searchParams.set("q", q.trim());
      else url.searchParams.delete("q");
      window.history.replaceState({}, "", url.pathname + url.search);
    }

    if (filters) {
      filters.addEventListener("click", function (event) {
        var btn = event.target.closest("button");
        if (!btn) return;
        activeType = btn.getAttribute("data-type") || "All";
        filters.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-on", b === btn); });
        draw();
      });
    }
    if (qInput) qInput.addEventListener("input", function () { ensureIndex().then(draw); });
    ensureIndex().then(draw);
  }

  document.querySelectorAll("form[data-validate]").forEach(function (form) {
    var error = form.querySelector("[data-form-error]");
    form.addEventListener("submit", function (event) {
      var email = form.querySelector("input[type=email]");
      var required = form.querySelectorAll("[required]");
      var message = "";
      required.forEach(function (field) {
        if (!message && !String(field.value || "").trim()) message = "Please complete the required fields.";
      });
      if (!message && email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        message = "Enter a valid email address.";
      }
      if (message) {
        event.preventDefault();
        if (error) error.textContent = message;
        return;
      }

      var action = form.getAttribute("action") || "";
      if (action.indexOf("formsubmit.co/") === -1) {
        if (error) error.textContent = "";
        return;
      }

      event.preventDefault();
      if (error) error.textContent = "";

      var isContact = !!form.querySelector("textarea[name=message]");
      var title = form.getAttribute("data-success-title") || (isContact ? "Thanks — we got your message." : "Thanks for subscribing.");
      var body = form.getAttribute("data-success-body") || (isContact
        ? "We will reply to the email you entered."
        : "Occasional practical notes on search and content.");
      var endpoint = action.indexOf("/ajax/") === -1
        ? action.replace("https://formsubmit.co/", "https://formsubmit.co/ajax/")
        : action;
      var payload = {};
      new FormData(form).forEach(function (value, key) {
        if (typeof value === "string") payload[key] = value;
      });

      form.classList.add("is-sent");
      form.innerHTML = '<div class="form-success" role="status" tabindex="-1"><p class="form-success-title">' + escapeHtml(title) + "</p><p>" + escapeHtml(body) + "</p></div>";
      var box = form.querySelector(".form-success");
      if (box) box.focus();

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      }).catch(function () {});
    });
  });

  var toc = document.querySelector("[data-toc]");
  if (toc && "IntersectionObserver" in window) {
    var links = Array.prototype.slice.call(toc.querySelectorAll("a"));
    var map = {};
    links.forEach(function (link) { map[link.getAttribute("href")] = link; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) { link.classList.remove("is-current"); });
        var current = map["#" + entry.target.id];
        if (current) current.classList.add("is-current");
      });
    }, { rootMargin: "-20% 0px -70% 0px", threshold: 0.1 });
    document.querySelectorAll(".prose h2[id]").forEach(function (heading) { observer.observe(heading); });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char];
    });
  }
})();
