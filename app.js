/* Screen-Wise: shared header/footer, and pages built from data/works.json and data/people.json.
   Both are edited through Pages CMS (see .pages.yml at the repo root). */
(function () {
  var WORKS = [];
  var PEOPLE = [];

  /* ---------- Turning a form entry into what the pages use ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  // Plain text with *asterisks* for italics (film titles). A lone * (as in trans*) is left alone.
  function inline(s) {
    return esc(s).replace(/(^|[\s(\[\u201c"'\u2014\u2013-])\*(\S(?:[^*]*\S)?)\*/g, "$1<em>$2</em>");
  }
  function paras(s) {
    return String(s || "").trim().split(/\n\s*\n/).map(inline).join("</p><p>");
  }
  function videoOf(url) {
    url = String(url || "").trim();
    if (!url) return { kind: "none" };
    var m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/);
    if (m) {
      var h = m[2] || (url.match(/[?&]h=([0-9a-f]+)/) || [])[1];
      return { kind: "vimeo", src: "https://player.vimeo.com/video/" + m[1] + "?dnt=1" + (h ? "&h=" + h : "") };
    }
    var p = url.match(/^(https:\/\/[^/]*panopto\.(?:eu|com))\/.*[?&]id=([0-9a-f-]+)/i);
    if (p) return { kind: "panopto", src: p[1] + "/Panopto/Pages/Embed.aspx?id=" + p[2] + "&autoplay=false&offerviewer=true&showtitle=false&showbrand=false&interactivity=all" };
    return { kind: "link", src: esc(url) };
  }
  function normalise(r) {
    return {
      id: String(r.id || "").trim(),
      title: inline(r.title),
      shortTitle: r.shortTitle ? inline(r.shortTitle) : "",
      makers: (r.makers || []).filter(function (m) { return m && m.name; })
        .map(function (m) { return { name: esc(m.name), person: m.person || "" }; }),
      year: r.year || "",
      strand: STRANDS[r.strand] ? r.strand : "research",
      form: esc(r.form || "Video essay"),
      level: esc(r.level),
      venue: inline(r.venue),
      duration: esc(r.duration),
      thumb: r.thumb ? esc(r.thumb) : "",
      video: videoOf(r.video),
      abstract: r.abstract || "",
      keywords: (r.keywords || []).filter(Boolean).map(esc),
      cite: inline(r.cite),
      links: (r.links || []).filter(function (l) { return l && l.href; })
        .map(function (l) { return { label: esc(l.label || l.href), href: esc(l.href) }; }),
      reflection: r.reflection && r.reflection.quote ? {
        heading: esc(r.reflection.heading), intro: inline(r.reflection.intro), quote: paras(r.reflection.quote)
      } : null,
      feedback: (r.feedback || []).filter(function (f) { return f && f.text; })
        .map(function (f) { return [esc(f.heading), paras(f.text)]; })
    };
  }
  var STRANDS = { research: "Research", students: "Screen-Wise-Students", friends: "Alumni & friends" };

  function makersText(w) {
    return w.makers.map(function (m) { return m.name; }).join(", ");
  }
  // A maker links to a full profile with the same name (or the profile named in "person").
  function profileFor(m) {
    var key = m.name.toLowerCase();
    return PEOPLE.filter(function (p) {
      return p.listing === "full" && (p.id === m.person || esc(p.name).toLowerCase() === key);
    })[0];
  }
  function makersLinked(w) {
    return w.makers.map(function (m) {
      var p = profileFor(m);
      return p ? '<a href="people.html#' + p.id + '">' + m.name + "</a>" : m.name;
    }).join(", ");
  }
  function plain(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    return d.textContent;
  }
  function frame(w, withPlay) {
    if (w.thumb) {
      return '<div class="frame"><img src="' + w.thumb + '" alt="" loading="lazy">' +
        (withPlay && w.video.kind === "vimeo" ? '<span class="playmark" aria-hidden="true"></span>' : "") + "</div>";
    }
    return '<div class="frame"><div class="titlecard ' + w.strand + '"><span class="k">' + w.form + "</span>" +
      '<span class="t">' + (w.shortTitle || w.title) + "</span></div></div>";
  }
  function metaLine(w) {
    var bits = ['<span class="strand">' + STRANDS[w.strand] + "</span>", w.form];
    if (w.year) bits.push(w.year);
    return bits.join(" &middot; ");
  }
  function tile(w, lead) {
    var title = lead ? w.title : (w.shortTitle || w.title);
    if (lead) {
      return '<a class="tile lead" href="work.html?id=' + w.id + '">' + frame(w, true) +
        '<div><p class="meta">' + metaLine(w) + "</p><h2>" + title + '</h2><p class="by">' + makersText(w) + "</p>" +
        '<p class="blurb">' + plain(w.abstract).slice(0, 260).replace(/\s+\S*$/, "") + "&hellip;</p></div></a>";
    }
    return '<a class="tile" href="work.html?id=' + w.id + '">' + frame(w, true) +
      '<p class="meta">' + metaLine(w) + "</p><h2>" + title + '</h2><p class="by">' + makersText(w) + "</p></a>";
  }


  /* ---------- Shared header and footer ---------- */
  var NAV = [["Works", "./", "works"], ["People", "people.html", "people"], ["Students", "students.html", "students"],
             ["Issues", "issues.html", "issues"], ["Events", "events.html", "events"], ["About", "about.html", "about"]];
  function chrome() {
    var here = document.body.dataset.nav;
    var h = document.getElementById("site-header");
    if (h) {
      var tagline = document.body.dataset.page === "home"
        ? '<p class="tagline">Thinking through screens, with screens. Scotland’s first open access journal for videographic criticism.</p>' : "";
      h.innerHTML =
        '<header class="masthead"><div class="inner"><div><a class="wordmark" href="./" aria-label="Screen-Wise home">Screen<span>-</span>Wise</a>' + tagline + "</div>" +
        '<nav class="mainnav" aria-label="Main"><ul>' + NAV.map(function (n) {
          return '<li><a href="' + n[1] + '"' + (n[2] === here ? ' aria-current="page"' : "") + ">" + n[0] + "</a></li>";
        }).join("") + "</ul></nav></div></header>";
    }
    var f = document.getElementById("site-footer");
    if (f) {
      f.innerHTML = '<footer class="foot"><div class="inner"><div><span class="wordmark">Screen-Wise</span>' +
        "<p>School of Communication, University of Stirling</p></div>" +
        '<div><p>Open access. Peer reviewed.<br><a href="about.html">About the journal</a> &middot; <a href="about.html#contributors">Submit work</a></p></div></div></footer>';
    }
  }

  /* Fill any <div data-works="..."> with a grid of matching works.
     data-works="person:david-fleming", "strand:students" or "level:Year 4" */
  function fillWorkLists() {
    document.querySelectorAll("[data-works]").forEach(function (el) {
      var q = el.dataset.works.split(":"), key = q[0], val = q.slice(1).join(":");
      var list = WORKS.filter(function (w) {
        if (key === "strand") return w.strand === val;
        if (key === "person") return w.makers.some(function (m) { var p = profileFor(m); return p && p.id === val; });
        if (key === "level") return (w.level || "").indexOf(val) === 0;
        return false;
      });
      el.innerHTML = list.map(function (w) { return tile(w, false); }).join("") ||
        '<p class="empty">Works coming soon.</p>';
    });
  }

  /* ---------- Home ---------- */
  function renderHome() {
    var grid = document.getElementById("grid");
    var chips = document.querySelectorAll(".chip");
    function show(strand) {
      var list = WORKS.filter(function (w) { return strand === "all" || w.strand === strand; });
      grid.innerHTML = list.map(function (w, i) { return tile(w, strand === "all" && i === 0); }).join("");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.strand === strand)); });
    }
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        show(c.dataset.strand);
        history.replaceState(null, "", c.dataset.strand === "all" ? "./" : "#" + c.dataset.strand);
      });
    });
    function fromHash() {
      var h = location.hash.slice(1);
      show(STRANDS[h] ? h : "all");
    }
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  /* ---------- Work page ---------- */
  function player(w) {
    var v = w.video;
    if (v.kind === "none") {
      return '<div class="titlecard ' + w.strand + '"><span class="k">' + w.form + '</span><span class="t">' + (w.shortTitle || w.title) + "</span></div>";
    }
    if (v.kind === "vimeo") {
      var face = w.thumb ? '<img src="' + w.thumb + '" alt="">' : '<div class="titlecard ' + w.strand + '"><span class="k">' + w.form + '</span><span class="t">' + (w.shortTitle || w.title) + "</span></div>";
      return '<button class="facade" type="button" data-src="' + v.src + '&autoplay=1" aria-label="Play ' + plain(w.shortTitle || w.title) + '">' +
        face + '<span class="playmark" aria-hidden="true"></span></button>';
    }
    if (v.kind === "panopto") {
      return '<div class="notice"><div><p>This film is on the University’s Panopto service and currently needs a Stirling sign-in to play.</p>' +
        '<p><button class="copy" style="color:#fff;border-color:#fff" type="button" data-src="' + v.src + '">Try loading it anyway</button></p></div></div>';
    }
    return '<a class="facade" href="' + v.src + '" target="_blank" rel="noopener" style="position:absolute;inset:0;display:block;background:#000">' +
      (w.thumb ? '<img src="' + w.thumb + '" alt="" style="width:100%;height:100%;object-fit:cover;opacity:.6">' : '<div class="titlecard ' + w.strand + '"><span class="k">' + w.form + '</span><span class="t">' + (w.shortTitle || w.title) + "</span></div>") +
      '<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;color:#111;padding:.7rem 1.2rem;font-weight:700">Watch at the publisher ↗</span></a>';
  }

  function renderWork() {
    var id = new URLSearchParams(location.search).get("id");
    var w = WORKS.filter(function (x) { return x.id === id; })[0];
    var main = document.getElementById("work");
    if (!w) {
      main.innerHTML = '<div class="article"><div><h1>Work not found</h1><p><a href="./">Back to all works</a></p></div></div>';
      return;
    }
    document.title = plain(w.shortTitle || w.title) + " | Screen-Wise";

    var details = [["Form", w.form], ["Year", w.year], ["Length", w.duration], ["Level", w.level], ["Published", w.venue]]
      .filter(function (r) { return r[1]; })
      .map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + r[1] + "</dd>"; }).join("");

    var more = WORKS.filter(function (x) { return x.id !== w.id && x.strand === w.strand; });
    if (more.length < 3) more = more.concat(WORKS.filter(function (x) { return x.id !== w.id && x.strand !== w.strand; }));
    more = more.slice(0, 3);

    main.innerHTML =
      '<div class="screen"><div class="inner"><div class="player" id="player">' + player(w) + "</div></div></div>" +
      '<div class="article"><div>' +
        '<p class="kicker"><span class="strand">' + STRANDS[w.strand] + "</span> &middot; " + w.form + (w.year ? " &middot; " + w.year : "") + "</p>" +
        "<h1>" + w.title + "</h1>" +
        '<p class="byline">' + makersLinked(w) + "</p>" +
        (w.abstract ? '<div class="body"><h2>Abstract</h2>' + w.abstract + "</div>" : "") +
        (w.keywords.length ? '<h2>Keywords</h2><ul class="tags">' + w.keywords.map(function (k) { return "<li>" + k + "</li>"; }).join("") + "</ul>" : "") +
        (w.reflection ? '<h2>' + (w.reflection.heading || "Maker’s reflection") + "</h2>" + (w.reflection.intro ? "<p>" + w.reflection.intro + "</p>" : "") + "<blockquote><p>" + w.reflection.quote + "</p></blockquote>" : "") +
        (w.feedback.length ? "<h2>Select marker’s comments</h2>" + w.feedback.map(function (f) { return "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("") : "") +
      '</div><aside class="aside">' +
        "<section><h3>Details</h3><dl>" + details + "</dl></section>" +
        (w.cite ? '<section><h3>Cite this work</h3><div class="citebox" id="cite">' + w.cite + '</div><button class="copy" type="button" id="copycite">Copy citation</button></section>' : "") +
        (w.links.length ? "<section><h3>Links</h3><ul>" + w.links.map(function (l) { return '<li><a href="' + l.href + '" target="_blank" rel="noopener">' + l.label + " ↗</a></li>"; }).join("") + "</ul></section>" : "") +
        "<section><h3>Made by</h3><p>" + makersLinked(w) + "</p></section>" +
        (w.strand === "students" ? '<section><h3>Student work</h3><p>Shared with the maker\u2019s permission as part of <a href="students.html">Screen-Wise-Students</a>.</p></section>' : "") +
      "</aside></div>" +
      '<div class="more"><div class="head"><h2>More from Screen-Wise</h2></div><div class="grid">' + more.map(function (x) { return tile(x, false); }).join("") + "</div></div>";

    var p = document.getElementById("player");
    p.addEventListener("click", function (e) {
      var b = e.target.closest("[data-src]");
      if (!b) return;
      p.innerHTML = '<iframe src="' + b.dataset.src + '" title="' + plain(w.shortTitle || w.title) + '" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>';
    });
    var c = document.getElementById("copycite");
    if (c) c.addEventListener("click", function () {
      navigator.clipboard.writeText(document.getElementById("cite").textContent).then(function () { c.textContent = "Copied"; });
    });
  }

  /* ---------- People page ---------- */
  function normalisePerson(r) {
    var name = String(r.name || "").trim();
    return {
      id: String(r.id || "").trim() || name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      name: name,
      listing: r.listing === "short" ? "short" : "full",
      role: inline(r.role),
      photo: r.photo ? esc(r.photo) : "",
      interests: (r.interests || []).filter(Boolean).map(esc),
      bio: r.bio || "",
      link: r.link ? esc(r.link) : ""
    };
  }
  function initials(name) {
    return name.split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).join("").slice(0, 3).toUpperCase();
  }
  function renderPeople() {
    var box = document.getElementById("people");
    if (!box) return;
    box.innerHTML = PEOPLE.filter(function (p) { return p.listing === "full"; }).map(function (p) {
      return '<section class="band" id="' + esc(p.id) + '"><div class="person">' +
        (p.photo ? '<div class="portrait"><img src="' + p.photo + '" alt="' + esc(p.name) + '" loading="lazy"></div>'
                 : '<div class="portrait initials" aria-hidden="true">' + esc(initials(p.name)) + "</div>") +
        "<div><h2>" + esc(p.name) + "</h2>" +
        (p.role ? '<p class="role">' + p.role + "</p>" : "") +
        (p.interests.length ? '<ul class="interests" aria-label="Research interests"><li>' + p.interests.join("</li><li>") + "</li></ul>" : "") +
        (plain(p.bio).trim() ? '<div class="prose">' + p.bio + "</div>" : '<p class="empty">Biography to come.</p>') +
        "</div></div>" +
        '<div class="person-works"><h3>Works</h3><div class="grid" data-works="person:' + esc(p.id) + '"></div></div></section>';
    }).join("");
    var short = PEOPLE.filter(function (p) { return p.listing === "short"; });
    var also = document.getElementById("also");
    if (also && short.length) {
      also.hidden = false;
      also.querySelector(".roster").innerHTML = short.map(function (p) {
        return "<li>" + (p.link ? '<a href="' + p.link + '">' + esc(p.name) + "</a>" : esc(p.name)) +
          (p.role ? "<span>" + p.role + "</span>" : "") + "</li>";
      }).join("");
    }
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }

  function getJSON(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }

  // Links to sections of the old one-page home (e.g. index.html#events) go to the matching page.
  var OLD_HOME = { about: "about.html", events: "events.html", issues: "issues.html" };
  if (document.body.dataset.page === "home" && OLD_HOME[location.hash.slice(1)]) location.replace(OLD_HOME[location.hash.slice(1)]);

  chrome();
  Promise.all([getJSON("data/works.json"), getJSON("data/people.json").catch(function () { return []; })])
    .then(function (both) {
      var data = both[0];
      PEOPLE = both[1].map(normalisePerson).filter(function (p) { return p.name; });
      renderPeople();
      // works.json is oldest-first, so new entries from Pages CMS (added at the end) show first.
      WORKS = data.slice().reverse().map(normalise).filter(function (w) { return w.id && w.title; });
      fillWorkLists();
      if (document.body.dataset.page === "home") renderHome();
      if (document.body.dataset.page === "work") renderWork();
    })
    .catch(function () {
      var m = document.querySelector("main");
      if (m) m.insertAdjacentHTML("afterbegin", '<p class="empty" style="padding:2rem 1.5rem">The list of works couldn\u2019t be loaded. If you opened this file directly, view it through the website instead.</p>');
    });
})();
