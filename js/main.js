/* ==========================================================================
   LEROY HUGHES — COMPANION SITE
   Shared shell, mobile nav, log filters and the opt-in game frame.
   No dependencies. No build step.
   ========================================================================== */

(function () {
  "use strict";

  const page = document.body.dataset.page || "overview";

  const pageMeta = {
    overview: { crumb: "OVERVIEW", code: "LH-00" },
    play: { crumb: "PLAY / WEB VERSION", code: "LH-01" },
    guide: { crumb: "FIELD GUIDE", code: "LH-02" },
    world: { crumb: "WORLDS / ARCHIVE", code: "LH-03" },
    devlog: { crumb: "DEVLOG / DISPATCHES", code: "LH-04" },
    about: { crumb: "ABOUT / CREDITS", code: "LH-05" },
    "style-guide": { crumb: "STYLE GUIDE / INTERNAL", code: "LH-SG" }
  };

  const current = pageMeta[page] || pageMeta.overview;

  const navItems = [
    ["overview", "index.html", "Overview"],
    ["play", "play.html", "Play"],
    ["guide", "guide.html", "Guide"],
    ["world", "world.html", "Worlds"],
    ["devlog", "devlog.html", "Devlog"],
    ["about", "about.html", "About"]
  ];

  function renderHeader() {
    const slot = document.querySelector("[data-site-header]");
    if (!slot) return;

    const links = navItems
      .map(function (item) {
        const isCurrent = item[0] === page;
        return (
          '<a class="nav-link" href="' +
          item[1] +
          '" data-nav="' +
          item[0] +
          '"' +
          (isCurrent ? ' aria-current="page"' : "") +
          ">" +
          item[2] +
          "</a>"
        );
      })
      .join("");

    slot.innerHTML =
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<header class="site-header">' +
      '<div class="command-bar">' +
      '<div class="container command-inner">' +
      '<a class="brand" href="index.html" aria-label="Leroy Hughes companion — overview">' +
      '<span class="brand-mark"><img src="assets/img/ui/favicon-64.png" width="32" height="32" alt="" aria-hidden="true"></span>' +
      '<span class="brand-copy"><span class="brand-name">Leroy Hughes</span><span class="brand-sub">Orbital companion</span></span>' +
      "</a>" +
      '<nav class="primary-nav" id="primary-nav" aria-label="Primary">' +
      links +
      '<a class="nav-link nav-link--cta" href="play.html">Play web version <span class="arrow-glyph" aria-hidden="true"></span></a>' +
      "</nav>" +
      '<div class="command-actions">' +
      '<span class="build-chip"><span class="status-dot status-dot--pilot" aria-hidden="true"></span> Web version v1.3</span>' +
      '<a class="btn btn--signal btn--small" href="play.html">Play now <span class="arrow-glyph" aria-hidden="true"></span></a>' +
      "</div>" +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button>' +
      "</div>" +
      "</div>" +
      '<div class="subnav-strip">' +
      '<div class="container subnav-inner">' +
      '<p class="crumb"><span class="' + current.code + '">MISSION CONTROL</span><span class="crumb__slash" aria-hidden="true">/</span><strong>' +
      current.crumb +
      "</strong></p>" +
      '<div class="subnav-meta"><span>Web version v1.3</span><span>Three worlds</span></div>' +
      "</div>" +
      "</div>" +
      "</header>";

    const toggle = slot.querySelector(".nav-toggle");
    const nav = slot.querySelector("#primary-nav");

    function setMenu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("is-locked", open);
    }

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920 && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
      }
    });
  }

  function renderFooter() {
    const slot = document.querySelector("[data-site-footer]");
    if (!slot) return;

    slot.innerHTML =
      '<footer class="site-footer">' +
      '<div class="container footer-main">' +
      '<div class="footer-brand">' +
      '<a class="brand" href="index.html" aria-label="Leroy Hughes companion — overview">' +
      '<span class="brand-mark"><img src="assets/img/ui/favicon-64.png" width="32" height="32" alt="" aria-hidden="true"></span>' +
      '<span class="brand-copy"><span class="brand-name">Leroy Hughes</span><span class="brand-sub">Orbital companion</span></span>' +
      "</a>" +
      "<p>An independent companion archive for a small hand-crafted platformer. Built in the game’s own pixel language.</p>" +
      '<span class="meta">Mission archive // web v1.3</span>' +
      "</div>" +
      '<div class="footer-col"><h2>Explore</h2><ul>' +
      '<li><a href="play.html">Play web version</a></li>' +
      '<li><a href="guide.html">Field guide</a></li>' +
      '<li><a href="world.html">Worlds</a></li>' +
      '<li><a href="devlog.html">Devlog</a></li>' +
      '<li><a href="about.html">About</a></li>' +
      "</ul></div>" +
      '<div class="footer-col"><h2>Project</h2><ul>' +
      '<li><a href="about.html#credits">Credits</a></li>' +
      '<li><a href="about.html#open-items">Open items</a></li>' +
      '<li><a href="style-guide.html">Style guide</a></li>' +
      '<li><a href="README.md">Readme</a></li>' +
      "</ul></div>" +
      '<div class="footer-col"><h2>Versions</h2><ul>' +
      '<li><a href="https://leroyhughes-game.manamir4179-cseys.arvanedge.ir/" target="_blank" rel="noopener">Web v1.3</a></li>' +
      '<li><a href="https://github.com/Amir-Sajedi/LeroyHughes/releases" target="_blank" rel="noopener">Android + Windows</a></li>' +
      '<li><a href="https://github.com/Amir-Sajedi" target="_blank" rel="noopener">GitHub</a></li>' +
      "</ul></div>" +
      "</div>" +
      '<div class="container footer-meta">' +
      "<span>© <span data-year>2026</span> Companion site. Game and game assets © their respective owner.</span>" +
      '<span class="footer-meta__font">Type: <a href="https://fontstruct.com/fontstructions/show/506233/kenney-pixel-square">Kenney Pixel Square</a> © Kenney 2011, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</span>' +
      "</div>" +
      "</footer>";

    const year = slot.querySelector("[data-year]");
    if (year) year.textContent = new Date().getFullYear();
  }

  function setupLogFilters() {
    const filterBar = document.querySelector("[data-log-filters]");
    const list = document.querySelector("[data-log-list]");
    if (!filterBar || !list) return;

    const buttons = Array.from(filterBar.querySelectorAll("[data-filter]"));
    const entries = Array.from(list.querySelectorAll("[data-category]"));
    const count = document.querySelector("[data-log-count]");

    function applyFilter(filter) {
      let visible = 0;
      entries.forEach(function (entry) {
        const show = filter === "all" || entry.dataset.category === filter;
        entry.hidden = !show;
        if (show) visible += 1;
      });
      if (count) {
        count.textContent = String(visible).padStart(2, "0") + " entries shown";
      }
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
      });
    }

    buttons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        applyFilter(button.dataset.filter);
      });
      button.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const next = buttons[(index + direction + buttons.length) % buttons.length];
        next.focus();
        applyFilter(next.dataset.filter);
      });
    });
  }

  function setupGameFrame() {
    const stage = document.querySelector("[data-game-stage]");
    const frame = document.querySelector("[data-game-iframe]");
    if (!stage || !frame) return;

    const boot = document.querySelector("[data-game-boot]");
    const status = document.querySelector("[data-game-status]");
    const fullscreen = document.querySelector("[data-game-fullscreen]");
    const reload = document.querySelector("[data-game-reload]");
    const unfocus = document.querySelector("[data-game-unfocus]");
    const frameShell = document.querySelector("[data-game-frame]");
    const source = frame.dataset.gameSrc || "game/index.html";

    function setStatus(text) {
      if (status) status.textContent = text;
    }

    function focusGame() {
      try {
        frame.contentWindow.focus();
        const canvas = frame.contentDocument && frame.contentDocument.getElementById("canvas");
        if (canvas) {
          canvas.focus();
          return;
        }
      } catch (error) {
        /* Cross-origin is not expected for the local export. */
      }
      frame.focus();
    }

    function bootGame() {
      if (stage.classList.contains("is-live")) return;
      setStatus("Loading build…");
      frame.addEventListener(
        "load",
        function () {
          setStatus("Build live — click the frame to capture keys");
          window.setTimeout(focusGame, 500);
        },
        { once: true }
      );
      frame.src = source;
      stage.classList.add("is-live");
      if (reload) reload.disabled = false;
      if (fullscreen) fullscreen.disabled = false;
      if (unfocus) unfocus.disabled = false;
      if (boot) boot.disabled = true;
    }

    if (boot) boot.addEventListener("click", bootGame);

    if (fullscreen) {
      fullscreen.addEventListener("click", function () {
        if (!stage.classList.contains("is-live")) return;
        if (!document.fullscreenElement) {
          if (frameShell && frameShell.requestFullscreen) {
            frameShell.requestFullscreen().catch(function () {});
          }
        } else if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      });
    }

    if (reload) {
      reload.addEventListener("click", function () {
        if (!stage.classList.contains("is-live")) return;
        setStatus("Reloading build…");
        frame.src = source;
        window.setTimeout(focusGame, 900);
      });
    }

    if (unfocus) {
      unfocus.addEventListener("click", function () {
        try {
          frame.contentWindow.document.activeElement.blur();
        } catch (error) {
          /* The frame may not be ready. */
        }
        try {
          frame.contentWindow.blur();
        } catch (error) {
          /* no-op */
        }
        unfocus.focus();
      });
    }
  }

  renderHeader();
  renderFooter();
  setupLogFilters();
  setupGameFrame();
})();
