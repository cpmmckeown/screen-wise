/* Screen-Wise mock-up: builds the home grid and the work page from works.js. */
(function () {
  var WORKS = window.SCREEN_WISE_WORKS || [];
  var STRANDS = { research: "Research", students: "Screen-Wise-Students", friends: "Alumni & friends" };

  function makersText(w) {
    return w.makers.map(function (m) { return m.name; }).join(", ");
  }
  function makersLinked(w) {
    return w.makers.map(function (m) {
      return m.person ? '<a href="../people.html#' + m.person + '">' + m.name + "</a>" : m.name;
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
        '<p class="blurb">' + plain(w.abstract[0]).slice(0, 260).replace(/\s+\S*$/, "") + "&hellip;</p></div></a>";
    }
    return '<a class="tile" href="work.html?id=' + w.id + '">' + frame(w, true) +
      '<p class="meta">' + metaLine(w) + "</p><h2>" + title + '</h2><p class="by">' + makersText(w) + "</p></a>";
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
        '<div class="body"><h2>Abstract</h2>' + w.abstract.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>" +
        (w.keywords ? '<h2>Keywords</h2><ul class="tags">' + w.keywords.map(function (k) { return "<li>" + k + "</li>"; }).join("") + "</ul>" : "") +
      '</div><aside class="aside">' +
        "<section><h3>Details</h3><dl>" + details + "</dl></section>" +
        (w.cite ? '<section><h3>Cite this work</h3><div class="citebox" id="cite">' + w.cite + '</div><button class="copy" type="button" id="copycite">Copy citation</button></section>' : "") +
        (w.links ? "<section><h3>Links</h3><ul>" + w.links.map(function (l) { return '<li><a href="' + l.href + '" target="_blank" rel="noopener">' + l.label + " ↗</a></li>"; }).join("") + "</ul></section>" : "") +
        "<section><h3>Made by</h3><p>" + makersLinked(w) + "</p></section>" +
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

  if (document.body.dataset.page === "home") renderHome();
  if (document.body.dataset.page === "work") renderWork();
})();
