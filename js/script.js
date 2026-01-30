(function () {
  // WebP detection: add class to <html> for CSS background fallback
  var webp = new Image();
  webp.onload = webp.onerror = function () {
    document.documentElement.classList.add(
      webp.height === 1 ? "webp" : "no-webp",
    );
  };
  webp.src =
    "data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAwA0JaQAA3AA/vuUAAA=";

  function applyConfig() {
    var c = window.DJINN_CONFIG;
    if (!c) return;

    // Meta
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", c.meta.description);
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", c.meta.themeColor);
    document.title = c.meta.title;
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", c.meta.ogTitle);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", c.meta.ogDescription);

    // Favicon (optional: update link hrefs)
    var faviconWebp = document.querySelector(
      'link[rel="icon"][type="image/webp"]',
    );
    if (faviconWebp) faviconWebp.href = c.favicon.webp;
    var faviconPng = document.querySelector(
      'link[rel="icon"][type="image/png"]',
    );
    if (faviconPng) faviconPng.href = c.favicon.png;

    // Header logo
    var headerSource = document.querySelector(".logo-corner source");
    var headerImg = document.querySelector(".logo-corner img");
    if (headerSource) headerSource.srcset = c.header.logo.webp;
    if (headerImg) {
      headerImg.src = c.header.logo.png;
      headerImg.alt = c.header.logo.alt;
    }

    // Hero: game logo
    var gamePic = document.querySelector(".logo-wrapper picture");
    if (gamePic) {
      var gameSrc = gamePic.querySelector("source");
      var gameImg = gamePic.querySelector("img");
      if (gameSrc) gameSrc.srcset = c.hero.gameLogo.webp;
      if (gameImg) {
        gameImg.src = c.hero.gameLogo.png;
        gameImg.alt = c.hero.gameLogo.alt;
      }
    }

    // Hero: texts
    var bonusLabel = document.querySelector(".bonus-label");
    if (bonusLabel) bonusLabel.textContent = c.hero.bonusLabel;

    var bonusTitle = document.querySelector(".bonus-title");
    if (bonusTitle) {
      bonusTitle.textContent = "";
      bonusTitle.appendChild(document.createTextNode(c.hero.bonusTitle));
      if (c.hero.bonusTitleAsterisk) {
        var asterisk = document.createElement("span");
        asterisk.className = "asterisk";
        asterisk.textContent = "*";
        bonusTitle.appendChild(asterisk);
      }
    }

    var bonusValue = document.querySelector(".bonus-value");
    if (bonusValue) bonusValue.textContent = c.hero.bonusValue;

    var ctaBtn = document.querySelector(".cta-button");
    if (ctaBtn) {
      ctaBtn.href = c.hero.cta.url;
      var ctaText = ctaBtn.querySelector(".cta-text");
      if (ctaText) ctaText.textContent = c.hero.cta.text;
    }

    var ctaFootnote = document.querySelector(".cta-footnote");
    if (ctaFootnote) ctaFootnote.textContent = c.hero.ctaFootnote;

    // Hero: genie image
    var geniePic = document.querySelector(".hero-visual picture");
    if (geniePic) {
      var genieSrc = geniePic.querySelector("source");
      var genieImg = geniePic.querySelector("img");
      if (genieSrc) genieSrc.srcset = c.hero.genie.webp;
      if (genieImg) {
        genieImg.src = c.hero.genie.png;
        genieImg.alt = c.hero.genie.alt;
      }
    }

    // Advantages list
    var list = document.querySelector(".advantages-list");
    if (list && Array.isArray(c.advantages)) {
      list.innerHTML = "";
      c.advantages.forEach(function (text) {
        var li = document.createElement("li");
        li.className = "advantage-item";
        var span = document.createElement("span");
        span.className = "advantage-text";
        span.textContent = text;
        li.appendChild(span);
        list.appendChild(li);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyConfig);
  } else {
    applyConfig();
  }
})();
