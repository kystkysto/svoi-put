(function () {
  "use strict";
  var p = new URLSearchParams(location.search);
  var rawSrc = (p.get("src") || p.get("utm_source") || "").toLowerCase().slice(0, 40);
  var src = (p.get("src") || p.get("utm_source") || "direct").toLowerCase().slice(0, 40);
  if (!/^(direct|friend|assoc|interview|other|(ya|vk|tg|reels|yt|ig)_[a-z0-9_]{2,20})$/.test(src)) src = "other";
  try {
    var ss = window && window.sessionStorage;
    if (ss) {
      if (rawSrc && src !== "direct" && src !== "other") ss.setItem("sp_src", src);
      else if (!rawSrc && src === "direct" && ss.getItem("sp_src")) src = ss.getItem("sp_src");
    }
  } catch (e) {}

  if (src === "ya_pain" || src === "ya_schoolpain") {
    try {
      var ey = document.querySelector(".hero .eyebrow"), h1 = document.querySelector(".hero h1"),
          note = document.querySelector(".hero .note");
      if (ey) ey.textContent = "Для родителей детей 1–11 классов · если ребёнок устал от школы";
      if (h1) h1.textContent = "Ребёнок устал от школы и домашек? Передайте учёбу персональному ИИ-наставнику.";
      if (note) note.textContent = "Полная программа 1–11 классов дома за ~2 часа в день вместо 6 часов школы. Открываем ранний доступ: 2 недели бесплатно. Аттестация — в прикреплённой школе.";
    } catch (e) {}
  } else if (src === "ya_beta5") {
    try {
      var ey5 = document.querySelector(".hero .eyebrow"), h15 = document.querySelector(".hero h1"),
          note5 = document.querySelector(".hero .note");
      if (ey5) ey5.textContent = "Бесплатный тест · Математика 5 класс (подходит для 4–6 кл.)";
      if (h15) h15.textContent = "Математика 5 класс с ИИ-наставником — откройте бесплатно прямо сейчас.";
      if (note5) note5.textContent = "40 коротких видео, 18 интерактивных игр, практика уровня ВПР и ИИ-помощник без готовых ответов из ГДЗ. Вход без имени, телефона и почты.";
    } catch (e) {}
  }

  var f = document.getElementById("yform"), a = document.getElementById("yformLink");
  if (f) {
    var base = f.getAttribute("data-form");
    f.src = base + "?iframe=1&src=" + encodeURIComponent(src);
    if (a) a.href = base + "?src=" + encodeURIComponent(src);
  }
  if (f && window && window.addEventListener) {
    window.addEventListener("message", function (ev) {
      try {
        if (ev.origin !== "https://forms.yandex.ru") return;
        var d = typeof ev.data === "string" ? JSON.parse(ev.data) : ev.data;
        var h = d && Number(d["iframe-height"]);
        if (h && isFinite(h) && h >= 250 && h <= 4000 && f.style) {
          var px = (Math.ceil(h) + 48) + "px";
          f.style.height = px;
          f.style.minHeight = px;
        }
      } catch (e) {}
    });
  }
  if (document.querySelectorAll && src !== "direct") {
    var bl = document.querySelectorAll("[data-beta-link]");
    for (var bi = 0; bi < bl.length; bi++) {
      if (bl[bi].href) bl[bi].href = bl[bi].href + (bl[bi].href.indexOf("?") >= 0 ? "&" : "?") + "src=" + encodeURIComponent(src);
    }
  }

  var themes = {
    football: {
      explain: "«Процент — это сотая часть. Если нападающий пробил по воротам 20 раз, а 12 ударов попали в створ — как перевести это в проценты? Умножим и 12, и 20 на 5: получится 60 ударов из 100 — то есть 60%.»",
      question: "2. Теперь решите задачу сами: вратарь отбил 15 пенальти из 25. Сколько это процентов?"
    },
    games: {
      explain: "«Процент — это сотая часть. Если в игре 20 уровней и ты прошёл 12 — это дробь 12/20. Умножим верх и низ на 5, чтобы знаменатель стал 100: получится 60/100, то есть пройдено 60%.»",
      question: "2. Теперь решите задачу сами: игрок собрал 15 из 25 кристаллов на карте. Какой процент собран?"
    },
    space: {
      explain: "«Процент — это сотая часть. Если корабль прошёл 12 ступеней траектории из 20 — это дробь 12/20. Умножим оба числа на 5, чтобы получить долю от 100: выйдет 60/100, значит, позади 60% пути.»",
      question: "2. Теперь решите задачу сами: марсоход передал 15 из 25 снимков. Сколько процентов передано?"
    }
  };
  var hvb = document.getElementById("heroVideoBtn");
  var pv = document.getElementById("promoVideo");
  if (hvb && pv) {
    hvb.addEventListener("click", function (ev) {
      ev.preventDefault();
      var sec = document.getElementById("video");
      if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      try { pv.play(); } catch (e) {}
    });
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target;
    if (el && el.nodeType !== 1) el = el.parentElement;
    var btn = el && el.closest ? el.closest("[data-copy-target]") : null;
    if (!btn) return;
    var box = document.getElementById(btn.getAttribute("data-copy-target"));
    var pre = box ? box.querySelector("pre") : null;
    if (!pre) return;
    var txt = pre.textContent || "";
    var done = function () {
      var orig = btn.textContent;
      btn.textContent = "✓ Скопировано!";
      setTimeout(function () { btn.textContent = orig; }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(function () {});
    } else {
      try {
        var ta = document.createElement("textarea");
        ta.value = txt; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); document.body.removeChild(ta); done();
      } catch (e) {}
    }
  });

  var demoBox = document.getElementById("demoBox");
  if (!demoBox) return;
  var pSc = document.getElementById("demoPanelScales");
  var pMc = document.getElementById("demoPanelMc");
  var pFb = document.getElementById("demoPanelFb");
  var repEl = document.getElementById("demoReply");
  var tabs = demoBox.querySelectorAll("[data-demo-theme]");
  var opts = demoBox.querySelectorAll("[data-demo-ans]");
  var mcCells = demoBox.querySelectorAll(".demo-mc-cell");
  var betaBtn = document.getElementById("demoBetaLink");
  var voiceBtn = document.getElementById("demoVoiceBtn");
  var audioEl = document.getElementById("demoAudio");
  var curTheme = "scales";
  var mcPicked = [false, false, false, false];

  var showReply = function (isOk, msg) {
    if (!repEl) return;
    repEl.hidden = false;
    repEl.classList.remove("is-right", "is-hint");
    repEl.classList.add(isOk ? "is-right" : "is-hint");
    repEl.textContent = msg;
  };
  var clearAnswer = function () {
    for (var i = 0; i < opts.length; i++) opts[i].classList.remove("is-right", "is-wrong");
    for (var k = 0; k < mcCells.length; k++) {
      mcPicked[k] = false;
      mcCells[k].classList.remove("is-on");
      mcCells[k].setAttribute("aria-pressed", "false");
      mcCells[k].textContent = "1/4";
    }
    var lp = document.getElementById("demoLeftPan"), rp = document.getElementById("demoRightPan");
    if (lp) lp.textContent = "x + 5";
    if (rp) rp.textContent = "12";
    if (repEl) { repEl.hidden = true; repEl.classList.remove("is-right", "is-hint"); repEl.textContent = ""; }
  };

  if (voiceBtn && audioEl) {
    voiceBtn.addEventListener("click", function () {
      var targetAudio = curTheme === "minecraft" ? "static/demo-voice-mc.ogg" : "static/demo-voice-eq.ogg";
      try {
        audioEl.pause();
        audioEl.src = targetAudio;
        audioEl.currentTime = 0;
        audioEl.play().catch(function () {});
      } catch (e) {}
    });
  }

  demoBox.addEventListener("click", function (ev) {
    var el = ev.target;
    if (el && el.nodeType !== 1) el = el.parentElement;
    if (!el || !el.closest) return;
    var tab = el.closest("[data-demo-theme]");
    if (tab) {
      curTheme = tab.getAttribute("data-demo-theme") || "scales";
      for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle("is-active", tabs[i] === tab);
      if (pSc) pSc.hidden = curTheme !== "scales";
      if (pMc) pMc.hidden = curTheme !== "minecraft";
      if (pFb) pFb.hidden = curTheme !== "football";
      if (betaBtn) {
        var m = curTheme === "minecraft" ? "6" : (curTheme === "football" ? "9" : "2");
        betaBtn.href = "https://beta.svoi-put.ru/?from=site&src=" + encodeURIComponent(src) + "&mod=" + m;
      }
      clearAnswer();
      return;
    }
    var mc = el.closest(".demo-mc-cell");
    if (mc) {
      var idx = Number(mc.getAttribute("data-mc-idx"));
      mcPicked[idx] = !mcPicked[idx];
      mc.classList.toggle("is-on", mcPicked[idx]);
      mc.setAttribute("aria-pressed", mcPicked[idx] ? "true" : "false");
      mc.textContent = mcPicked[idx] ? "✓ 1/4" : "1/4";
      var cnt = 0;
      for (var m2 = 0; m2 < mcPicked.length; m2++) if (mcPicked[m2]) cnt++;
      if (cnt === 3) showReply(true, "Верно! 3/4 стака — это 3 равных блока из 4. В тренажёре наставник разберёт и сложение дробей, и фото тетради.");
      else if (cnt > 3) showReply(false, "Выбрано 4 из 4 — это целый стак. Уберите 1 лишний блок.");
      else showReply(false, "Выбрано " + cnt + " из 4. Нужно ещё " + (3 - cnt) + " блок(а).");
      return;
    }
    var opt = el.closest("[data-demo-ans]");
    if (opt) {
      var ans = opt.getAttribute("data-demo-ans");
      for (var j = 0; j < opts.length; j++) opts[j].classList.remove("is-right", "is-wrong");
      if (ans === "scales_ok") {
        opt.classList.add("is-right");
        var lp2 = document.getElementById("demoLeftPan"), rp2 = document.getElementById("demoRightPan");
        if (lp2) lp2.textContent = "x";
        if (rp2) rp2.textContent = "12 − 5 (7)";
        showReply(true, "Точно! Равновесие сохранилось: x = 12 − 5 = 7. Ребёнок сам находит ответ, а тренажёр проверяет каждый шаг.");
      } else if (ans === "scales_bad") {
        opt.classList.add("is-wrong");
        showReply(false, "Если прибавить 5, слева станет x + 10. Чтобы 5 ушло с левой чаши, нужно противоположное действие — вычитание.");
      } else if (ans === "right") {
        opt.classList.add("is-right");
        showReply(true, "Верно: 25 × 4 = 100 и 15 × 4 = 60, значит 60%. Тему добавили в повтор через пару дней и в отчёт родителю.");
      } else {
        opt.classList.add("is-wrong");
        showReply(false, "Почти: 15 из 25 — это дробь 15/25. На сколько нужно умножить 25, чтобы получилось 100? Умножь 15 на это же число!");
      }
    }
  });
})();
(function () {
  "use strict";
  try {
    var meta = document.querySelector('meta[name="ym-id"]');
    var id = meta ? meta.getAttribute("content") : "";
    if (!/^[0-9]{5,12}$/.test(id || "")) return;
    var sent = {};
    var goal = function (name) {
      if (sent[name]) return;
      sent[name] = true;
      try {
        if (typeof window.ym === "function") window.ym(Number(id), "reachGoal", name);
      } catch (e) {}
    };
    var target = function (ev) {
      var el = ev.target;
      if (el && el.nodeType !== 1) el = el.parentElement;
      return el && el.closest ? el : null;
    };
    document.addEventListener("click", function (ev) {
      var el = target(ev);
      if (!el) return;
      if (el.closest("[data-cta]")) goal("cta_click");
      if (el.closest("[data-demo-theme]") || el.closest("[data-demo-ans]")) goal("demo_try");
      if (el.closest("#yformLink")) goal("form_link");
      if (el.closest('a[href^="mailto:"]')) goal("mailto_click");
    }, true);
    var v = document.getElementById("promoVideo");
    if (v && v.addEventListener) {
      v.addEventListener("play", function () { goal("video_play"); });
      v.addEventListener("timeupdate", function () {
        if (!v.duration || !isFinite(v.duration)) return;
        var pct = v.currentTime / v.duration;
        if (pct >= 0.25) goal("video_25");
        if (pct >= 0.50) goal("video_50");
        if (pct >= 0.75) goal("video_75");
        if (pct >= 0.95) goal("video_100");
      });
      v.addEventListener("ended", function () { goal("video_100"); });
    }
    var f = document.getElementById("yform");
    if (!f) return;
    var seen = function () { goal("form_seen"); };
    var vh = function () { return window.innerHeight || (document.documentElement || {}).clientHeight || 0; };
    var enough = function (visible, height) {
      return height > 0 && visible > 0 && visible >= Math.min(height * 0.3, vh() * 0.5);
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          var e = entries[i];
          if (e.isIntersecting && enough(e.intersectionRect.height, e.boundingClientRect.height)) {
            seen(); io.disconnect(); return;
          }
        }
      }, { threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3] });
      io.observe(f);
    } else {
      var check = function () {
        var r = f.getBoundingClientRect();
        var visible = Math.min(r.bottom, vh()) - Math.max(r.top, 0);
        if (enough(visible, r.height)) {
          seen();
          window.removeEventListener("scroll", check);
          window.removeEventListener("resize", check);
        }
      };
      window.addEventListener("scroll", check, { passive: true });
      window.addEventListener("resize", check);
      check();
    }
  } catch (e) {}
})();
