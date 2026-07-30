(function () {
  "use strict";

  // —— Theme ————————————————————————————————————————————————————————
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  function getTheme() {
    return root.getAttribute("data-theme") || "dark";
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("gref-theme", theme);
    } catch (_) {}
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setTheme(getTheme() === "dark" ? "light" : "dark");
    });
  }

  // —— Version select ——————————————————————————————————————————————
  var select = document.getElementById("version-select");
  if (select) {
    select.addEventListener("change", function () {
      var href = select.value;
      if (href) window.location.href = href;
    });
  }

  // —— Table of contents ———————————————————————————————————————————
  var tocRoot =
    document.querySelector("[data-toc-root]") ||
    document.getElementById("spec") ||
    document.getElementById("content");
  var tocNav = document.getElementById("toc");
  if (!tocRoot || !tocNav) return;

  var headings = Array.prototype.slice.call(
    tocRoot.querySelectorAll("h2, h3")
  );
  if (!headings.length) {
    tocNav.innerHTML = '<p class="toc-empty" style="color:var(--text-faint);font-size:0.8rem;margin:0">No sections</p>';
    return;
  }

  // Ensure ids for deep links
  var used = Object.create(null);
  headings.forEach(function (el) {
    if (!el.id) {
      var base = (el.textContent || "")
        .trim()
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
      if (!base) base = "section";
      var id = base;
      var n = 2;
      while (used[id] || document.getElementById(id)) {
        id = base + "-" + n++;
      }
      el.id = id;
    }
    used[el.id] = true;
  });

  var ol = document.createElement("ol");
  headings.forEach(function (el) {
    var li = document.createElement("li");
    li.className = el.tagName === "H3" ? "toc-h3" : "toc-h2";
    var a = document.createElement("a");
    a.href = "#" + el.id;
    a.textContent = (el.textContent || "").trim();
    a.dataset.target = el.id;
    li.appendChild(a);
    ol.appendChild(li);
  });
  tocNav.appendChild(ol);

  // Scroll-spy
  var links = Array.prototype.slice.call(tocNav.querySelectorAll("a[data-target]"));

  function setActive(id) {
    links.forEach(function (a) {
      a.classList.toggle("active", a.dataset.target === id);
    });
  }

  if ("IntersectionObserver" in window) {
    var visible = Object.create(null);
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible[entry.target.id] = true;
          else delete visible[entry.target.id];
        });
        // Prefer the topmost visible heading
        for (var i = 0; i < headings.length; i++) {
          if (visible[headings[i].id]) {
            setActive(headings[i].id);
            break;
          }
        }
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      }
    );
    headings.forEach(function (h) {
      obs.observe(h);
    });
  }

  // Highlight from hash on load
  if (location.hash) {
    setActive(location.hash.slice(1));
  }
})();
