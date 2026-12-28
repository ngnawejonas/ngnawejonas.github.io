(function() {
  var storageKey = "theme-preference";
  var root = document.documentElement;
  var toggle = null;
  var themeColorMeta = document.querySelector("meta[name='theme-color'][data-theme-color]");
  var mediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var hasBoundToggle = false;

  function getStoredTheme() {
    try {
      return localStorage.getItem(storageKey);
    } catch (error) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      return;
    }
  }

  function getPreferredTheme() {
    var storedTheme = getStoredTheme();

    if (storedTheme === "light" || storedTheme === "dark") {
      return storedTheme;
    }

    if (mediaQuery && mediaQuery.matches) {
      return "dark";
    }

    return "light";
  }

  function getActiveTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeColor(theme) {
    if (!themeColorMeta) {
      return;
    }

    themeColorMeta.setAttribute("content", theme === "dark" ? "#0f172a" : "#ffffff");
  }

  function updateToggle(theme) {
    toggle = toggle || document.querySelector("[data-theme-toggle]");

    if (!toggle) {
      return;
    }

    var isDark = theme === "dark";
    var label = isDark
      ? toggle.getAttribute("data-label-light") || "Switch to light mode"
      : toggle.getAttribute("data-label-dark") || "Switch to dark mode";
    var icon = toggle.querySelector("i");
    var text = toggle.querySelector(".screen-reader-text");

    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);

    if (icon) {
      icon.classList.toggle("fa-sun", isDark);
      icon.classList.toggle("fa-moon", !isDark);
    }

    if (text) {
      text.textContent = label;
    }
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    updateThemeColor(theme);
    updateToggle(theme);
  }

  function bindToggle() {
    toggle = document.querySelector("[data-theme-toggle]");

    if (!toggle || hasBoundToggle) {
      updateToggle(getActiveTheme());
      return;
    }

    toggle.addEventListener("click", function() {
      var nextTheme = getActiveTheme() === "dark" ? "light" : "dark";

      setStoredTheme(nextTheme);
      applyTheme(nextTheme);
    });

    hasBoundToggle = true;
    updateToggle(getActiveTheme());
  }

  function syncWithSystem(event) {
    var storedTheme = getStoredTheme();

    if (storedTheme === "light" || storedTheme === "dark") {
      return;
    }

    applyTheme(event.matches ? "dark" : "light");
  }

  function bindInteractiveControls() {
    var followBtn = document.querySelector(".author__urls-wrapper > button");
    if (followBtn && !followBtn.dataset.ariaBound) {
      followBtn.dataset.ariaBound = "true";
      followBtn.addEventListener("click", function() {
        var expanded = followBtn.getAttribute("aria-expanded") === "true";
        followBtn.setAttribute("aria-expanded", String(!expanded));
      });
    }

    var filterBar = document.querySelector("[data-pub-filters]");
    if (filterBar && !filterBar.dataset.bound) {
      filterBar.dataset.bound = "true";
      var filterButtons = filterBar.querySelectorAll("[data-pub-filter]");
      var pubItems = document.querySelectorAll("[data-pub-item]");
      var pubGroups = document.querySelectorAll("[data-pub-group]");

      filterButtons.forEach(function(btn) {
        btn.addEventListener("click", function() {
          var mode = btn.getAttribute("data-pub-filter");
          filterButtons.forEach(function(other) {
            var active = other === btn;
            other.classList.toggle("is-active", active);
            other.setAttribute("aria-pressed", String(active));
          });

          pubItems.forEach(function(item) {
            var show = mode === "all" ||
              (mode === "first-author" ? item.getAttribute("data-first-author") === "true" : item.getAttribute("data-category") === mode);
            item.hidden = !show;
          });

          pubGroups.forEach(function(group) {
            var hasVisible = Boolean(group.querySelector("[data-pub-item]:not([hidden])"));
            group.hidden = !hasVisible;
          });
        });
      });
    }

    document.querySelectorAll("[data-copy-btn]").forEach(function(btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "true";
      btn.addEventListener("click", function() {
        var wrap = btn.closest(".pub__bibtex-wrap");
        var source = wrap && wrap.querySelector("[data-copy-source]");
        if (!source) return;
        var text = source.textContent.trim();
        var done = function() {
          var original = btn.textContent;
          btn.textContent = btn.getAttribute("data-copied-label") || "Copied";
          setTimeout(function() { btn.textContent = original; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(function() {});
        } else {
          var area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.position = "absolute";
          area.style.left = "-9999px";
          document.body.appendChild(area);
          area.select();
          try { document.execCommand("copy"); done(); } catch (e) {}
          document.body.removeChild(area);
        }
      });
    });
  }

  function initPage() {
    bindToggle();
    bindInteractiveControls();
  }

  applyTheme(getPreferredTheme());

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPage, { once: true });
  } else {
    initPage();
  }

  if (mediaQuery) {
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", syncWithSystem);
    } else if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(syncWithSystem);
    }
  }
})();
