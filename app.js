(function () {
  "use strict";

  var CH = window.CHAPTERS;
  var QS = window.QUESTIONS;
  var LS_STATUS = "fin3380.status.v1";
  var LS_PREFS = "fin3380.prefs.v1";
  var LETTERS = ["A", "B", "C", "D"];

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- persistence ---------- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  var status = load(LS_STATUS, {});        // id -> 1 correct / 0 wrong (latest attempt)
  var prefs = load(LS_PREFS, {
    showZh: true,
    instant: true,
    chapters: CH.map(function (c) { return c.id; }),
    mode: "all"
  });
  if (!Array.isArray(prefs.chapters) || !prefs.chapters.length) {
    prefs.chapters = CH.map(function (c) { return c.id; });
  }
  // Add chapters introduced after a saved preference set, without
  // resurrecting ones the user deliberately deselected.
  if (!prefs.v || prefs.v < 2) {
    CH.forEach(function (c) {
      if (prefs.chapters.indexOf(c.id) < 0) prefs.chapters.push(c.id);
    });
    prefs.v = 2;
    save(LS_PREFS, prefs);
  }

  var selected = {};
  prefs.chapters.forEach(function (id) { selected[id] = true; });

  var session = null;
  var answeredCurrent = false;
  var selectedChoice = -1;

  /* ---------- helpers ---------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  // Shuffle every question's options at load so answer position is not a cue.
  function randomizeOptions() {
    QS.forEach(function (q) {
      var order = [0, 1, 2, 3];
      for (var i = order.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = order[i]; order[i] = order[j]; order[j] = t;
      }
      var newO = [], newZ = [];
      for (var k = 0; k < order.length; k++) {
        newO.push(q.o[order[k]]);
        newZ.push(q.oz[order[k]]);
      }
      q.a = order.indexOf(q.a);
      q.o = newO;
      q.oz = newZ;
    });
  }
  function chapterName(id) {
    for (var i = 0; i < CH.length; i++) if (CH[i].id === id) return CH[i];
    return { en: id, zh: id };
  }
  function wrongIds() {
    return Object.keys(status).filter(function (id) { return status[id] === 0; });
  }
  function doneCount() { return Object.keys(status).length; }
  function correctCount() {
    return Object.keys(status).filter(function (id) { return status[id] === 1; }).length;
  }
  function fmtTime(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(s / 60);
    s = s % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  var toastTimer = null;
  function toast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }
  function applyZh() {
    document.documentElement.classList.toggle("hide-zh", !prefs.showZh);
    $("zh-toggle").classList.toggle("on", prefs.showZh);
    $("zh-btn").textContent = prefs.showZh ? "中" : "EN";
    $("zh-btn").classList.toggle("off", !prefs.showZh);
  }
  function savePrefs() {
    prefs.chapters = Object.keys(selected);
    save(LS_PREFS, prefs);
  }

  /* ---------- home stats ---------- */
  function renderStats() {
    $("st-total").textContent = QS.length;
    if ($("hero-total")) $("hero-total").textContent = QS.length;
    $("st-done").textContent = doneCount();
    var d = doneCount();
    $("st-acc").textContent = d ? Math.round(correctCount() / d * 100) + "%" : "—";
    $("st-wrong").textContent = wrongIds().length;
  }
  function renderChips() {
    var box = $("chips");
    box.innerHTML = "";
    CH.forEach(function (c) {
      var n = QS.filter(function (q) { return q.ch === c.id; }).length;
      var b = document.createElement("button");
      b.className = "chip" + (selected[c.id] ? " on" : "");
      b.innerHTML = c.zh + " <em>" + n + "</em>";
      b.title = c.en;
      b.addEventListener("click", function () {
        if (selected[c.id]) delete selected[c.id];
        else selected[c.id] = true;
        b.classList.toggle("on", !!selected[c.id]);
        savePrefs();
        updateChHint();
      });
      box.appendChild(b);
    });
    updateChHint();
  }
  function selectedPool() {
    return QS.filter(function (q) { return selected[q.ch]; });
  }
  function updateChHint() {
    var pool = selectedPool();
    var n = Object.keys(selected).length;
    $("ch-hint").textContent = "已选 " + n + " 节 · " + pool.length + " 题";
  }

  /* ---------- mode buttons ---------- */
  var modeLabels = { all: "全部题库", "20": "20 题冲刺", "40": "40 题模拟", wrong: "错题重练" };
  function setMode(mode) {
    prefs.mode = mode;
    save(LS_PREFS, prefs);
    var btns = $("modes").querySelectorAll(".mode");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("active", btns[i].getAttribute("data-mode") === mode);
    }
  }

  /* ---------- session ---------- */
  function buildPool(mode) {
    var pool;
    if (mode === "wrong") {
      pool = QS.filter(function (q) { return status[q.id] === 0 && selected[q.ch]; });
      pool = shuffle(pool);
    } else {
      pool = shuffle(selectedPool());
      if (mode === "20") pool = pool.slice(0, 20);
      if (mode === "40") pool = pool.slice(0, 40);
    }
    return pool;
  }

  function startSession(opts) {
    var mode = opts.mode || prefs.mode;
    var pool = opts.pool || buildPool(mode);
    if (!pool.length) {
      toast(mode === "wrong" ? "错题本是空的，先去刷几题吧" : "先选至少一节");
      return;
    }
    session = {
      pool: pool,
      idx: 0,
      correct: 0,
      wrongIds: [],
      start: Date.now(),
      instant: prefs.instant,
      mode: mode,
      settings: { mode: mode, chapters: Object.keys(selected) }
    };
    $("home").classList.add("hidden");
    $("summary").classList.add("hidden");
    $("quiz").classList.remove("hidden");
    $("q-mode").textContent = modeLabels[mode] || "练习";
    window.scrollTo(0, 0);
    renderQuestion();
  }

  function renderQuestion() {
    var q = session.pool[session.idx];
    var ch = chapterName(q.ch);
    answeredCurrent = false;
    selectedChoice = -1;

    $("q-count").textContent = (session.idx + 1) + " / " + session.pool.length;
    $("q-right").textContent = "✓ " + session.correct;
    $("q-wrong").textContent = "✗ " + session.wrongIds.length;
    $("q-bar").style.width = ((session.idx + 1) / session.pool.length * 100) + "%";
    $("q-chapter").innerHTML = ch.en + ' <span class="zh">· ' + ch.zh + "</span>";
    $("q-calc").classList.toggle("hidden", !q.calc);
    $("q-id").textContent = q.id;
    $("q-en").textContent = q.en;
    $("q-zh").textContent = q.zh;

    var box = $("q-options");
    box.innerHTML = "";
    for (var i = 0; i < q.o.length; i++) {
      (function (i) {
        var b = document.createElement("button");
        b.className = "opt";
        b.type = "button";
        b.setAttribute("data-i", i);
        b.innerHTML = '<span class="key">' + LETTERS[i] + '</span>' +
          '<span class="txt">' + esc(q.o[i]) +
          '<span class="zh">' + esc((q.oz && q.oz[i]) || "") + "</span></span>";
        b.addEventListener("click", function () { choose(i); });
        box.appendChild(b);
      })(i);
    }

    var fb = $("q-feedback");
    fb.className = "feedback";
    fb.innerHTML = "";
    fb.style.background = "";
    fb.style.border = "";
    $("next-btn").disabled = true;
    $("next-btn").textContent = session.idx === session.pool.length - 1 ? "看结果 →" : "下一题 →";
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function choose(i) {
    if (answeredCurrent) return;
    answeredCurrent = true;
    var q = session.pool[session.idx];
    var ok = (i === q.a);
    selectedChoice = i;

    var opts = $("q-options").querySelectorAll(".opt");
    for (var k = 0; k < opts.length; k++) {
      opts[k].classList.add("disabled");
      if (session.instant) {
        if (k === i) opts[k].classList.add(ok ? "correct" : "wrong");
        else if (!ok && k === q.a) opts[k].classList.add("correct");
        else opts[k].classList.add("dim");
      } else if (k === i) {
        opts[k].classList.add("picked");
      }
    }

    if (ok) {
      session.correct++;
      status[q.id] = 1;
      $("q-right").textContent = "✓ " + session.correct;
    } else {
      session.wrongIds.push(q.id);
      status[q.id] = 0;
      $("q-wrong").textContent = "✗ " + session.wrongIds.length;
    }
    save(LS_STATUS, status);
    renderStats();

    if (session.instant) {
      var fb = $("q-feedback");
      fb.className = "feedback show " + (ok ? "good" : "bad");
      var head = ok ? "✓ 对了" : "✗ 不对";
      var ans = "答案：" + LETTERS[q.a] + ". " + esc(q.o[q.a]) +
        '<span class="zh">（' + esc((q.oz && q.oz[q.a]) || "") + "）</span>";
      fb.innerHTML = '<div class="fhead">' + head + "</div>" +
        '<div class="ans">' + ans + "</div>" +
        '<div class="why zh">' + esc(q.why) + "</div>" +
        (q.src ? '<div class="src zh">' + esc(q.src) + "</div>" : "");
    } else {
      var f2 = $("q-feedback");
      f2.className = "feedback show";
      f2.style.background = "#f7faf9";
      f2.style.border = "1px solid #dfe8e3";
      f2.innerHTML = '<div class="fhead" style="color:#0f766e">已记录 · 交卷时统一看结果</div>';
    }

    $("next-btn").disabled = false;
  }

  function nextQuestion() {
    if (selectedChoice < 0) return;
    if (session.idx + 1 >= session.pool.length) {
      showSummary();
      return;
    }
    session.idx++;
    answeredCurrent = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    renderQuestion();
  }

  /* ---------- summary ---------- */
  function showSummary() {
    var total = session.pool.length;
    var right = session.correct;
    var wrong = session.wrongIds.length;
    var pct = Math.round(right / total * 100);
    var elapsed = Date.now() - session.start;

    $("quiz").classList.add("hidden");
    $("summary").classList.remove("hidden");
    $("score-num").innerHTML = pct + "<small>%</small>";
    $("ring").style.setProperty("--pct", pct + "%");

    var title;
    if (pct >= 90) title = "稳了，去睡觉吧";
    else if (pct >= 75) title = "手感不错，错题再过一遍";
    else if (pct >= 60) title = "及格线附近，错题本刷干净";
    else title = "别慌，先把错题全吃透";
    $("sum-title").textContent = title;
    $("sum-sub").textContent = "本轮 " + total + " 题 · " + modeLabels[session.mode] +
      (wrong === 0 ? " · 全对，漂亮" : "");
    $("sum-right").textContent = right;
    $("sum-wrong").textContent = wrong;
    $("sum-time").textContent = fmtTime(elapsed);

    var wl = $("wronglist");
    var wi = $("wrongitems");
    if (wrong) {
      wl.classList.remove("hidden");
      wi.innerHTML = "";
      session.wrongIds.forEach(function (id) {
        var q = QS.filter(function (x) { return x.id === id; })[0];
        if (!q) return;
        var ch = chapterName(q.ch);
        var d = document.createElement("div");
        d.className = "witem";
        d.innerHTML = '<span class="wch">' + ch.zh + "</span>" + esc(q.en) +
          '<br><span class="wa">✓ ' + LETTERS[q.a] + ". " + esc(q.o[q.a]) + "</span>" +
          '<span class="zh">（' + esc((q.oz && q.oz[q.a]) || "") + "）</span>";
        wi.appendChild(d);
      });
    } else {
      wl.classList.add("hidden");
    }

    $("wrong-again-btn").disabled = wrong === 0;
    $("wrong-again-btn").style.opacity = wrong === 0 ? ".4" : "1";
    window.scrollTo(0, 0);
  }

  function goHome() {
    session = null;
    $("quiz").classList.add("hidden");
    $("summary").classList.add("hidden");
    $("home").classList.remove("hidden");
    renderStats();
    renderChips();
    window.scrollTo(0, 0);
  }

  /* ---------- events ---------- */
  $("modes").addEventListener("click", function (e) {
    var b = e.target.closest(".mode");
    if (!b) return;
    setMode(b.getAttribute("data-mode"));
  });

  $("ch-all").addEventListener("click", function () {
    CH.forEach(function (c) { selected[c.id] = true; });
    savePrefs(); renderChips();
  });
  $("ch-none").addEventListener("click", function () {
    selected = {};
    savePrefs(); renderChips();
  });

  $("zh-toggle").addEventListener("click", function () {
    prefs.showZh = !prefs.showZh;
    save(LS_PREFS, prefs);
    applyZh();
  });
  $("instant-toggle").addEventListener("click", function () {
    prefs.instant = !prefs.instant;
    $("instant-toggle").classList.toggle("on", prefs.instant);
    save(LS_PREFS, prefs);
  });

  $("start-btn").addEventListener("click", function () {
    if (!Object.keys(selected).length) { toast("至少选一节"); return; }
    startSession({ mode: prefs.mode });
  });

  $("zh-btn").addEventListener("click", function () {
    prefs.showZh = !prefs.showZh;
    save(LS_PREFS, prefs);
    applyZh();
  });

  $("next-btn").addEventListener("click", nextQuestion);
  $("quit-btn").addEventListener("click", function () {
    if (session && !confirm("退出本轮？已答的会记进统计和错题本。")) return;
    goHome();
  });
  $("home-btn").addEventListener("click", goHome);

  $("again-btn").addEventListener("click", function () {
    if (!session) { goHome(); return; }
    startSession({ mode: session.settings.mode });
  });
  $("wrong-again-btn").addEventListener("click", function () {
    if (!session || !session.wrongIds.length) return;
    var pool = QS.filter(function (q) { return session.wrongIds.indexOf(q.id) >= 0; });
    startSession({ pool: shuffle(pool), mode: "wrong" });
  });

  document.addEventListener("keydown", function (e) {
    if ($("quiz").classList.contains("hidden")) return;
    if (e.key >= "1" && e.key <= "4") {
      choose(parseInt(e.key, 10) - 1);
    } else if (/^[a-dA-D]$/.test(e.key)) {
      choose(e.key.toLowerCase().charCodeAt(0) - 97);
    } else if (e.key === "Enter" || e.key === " ") {
      if (!$("next-btn").disabled) { e.preventDefault(); nextQuestion(); }
    }
  });

  /* ---------- boot ---------- */
  randomizeOptions();
  applyZh();
  $("instant-toggle").classList.toggle("on", prefs.instant);
  renderChips();
  renderStats();
  setMode(prefs.mode);
})();
