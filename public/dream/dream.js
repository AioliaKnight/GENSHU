/* 《夢境海關 · 第十三號枕頭入境處》互動執行引擎（GENSHU · 玄樞）
 * 靜態資料表由 /dream/dream-data.js 載入；五大命理引擎由 DreamBusiness.tsx 橋接。
 * 全程零 LLM、零報告亂數，紀錄僅存於瀏覽器 localStorage。
 */
(function () {
  "use strict";

  var PASSPORT_KEY = "genshu_dream_passport_v1";
  var GENSHU_ENSO_D = "M36.37 15.92L36.73 17.55L36.95 19.20L37.01 20.88L36.91 22.53L36.71 23.97L36.38 25.40L35.94 26.81L35.37 28.17L34.69 29.50L33.90 30.76L32.99 31.96L31.98 33.07L30.87 34.11L29.68 35.04L28.40 35.88L27.04 36.60L25.63 37.20L24.16 37.67L22.65 38.02L21.12 38.23L19.56 38.31L18.00 38.25L16.45 38.05L14.92 37.72L13.42 37.24L11.97 36.64L10.58 35.91L9.26 35.06L8.02 34.09L6.86 33.02L5.81 31.85L4.86 30.60L4.03 29.27L3.32 27.87L2.73 26.41L2.27 24.92L1.95 23.39L1.76 21.84L1.71 20.28L1.80 18.73L2.01 17.19L2.36 15.68L2.84 14.22L3.44 12.80L4.16 11.45L5.00 10.16L5.93 8.96L6.97 7.85L8.09 6.83L9.29 5.92L10.56 5.11L11.89 4.43L13.27 3.85L14.69 3.40L16.13 3.08L17.59 2.87L19.06 2.80L20.52 2.84L21.97 3.01L23.40 3.29L25.00 3.76L26.59 4.39L28.10 5.17L29.53 6.08L28.08 5.70L26.93 5.14L25.73 4.68L24.51 4.33L23.24 4.07L21.87 3.91L20.49 3.87L19.12 3.95L17.77 4.15L16.45 4.46L15.16 4.88L13.92 5.41L12.73 6.04L11.61 6.76L10.55 7.57L9.57 8.47L8.68 9.44L7.87 10.48L7.15 11.58L6.54 12.73L6.02 13.92L5.60 15.15L5.29 16.40L5.09 17.67L4.99 18.95L4.99 20.23L5.10 21.50L5.32 22.75L5.64 23.98L6.05 25.18L6.56 26.34L7.17 27.45L7.86 28.50L8.63 29.49L9.49 30.42L10.41 31.28L11.40 32.05L12.46 32.74L13.56 33.35L14.71 33.87L15.90 34.29L17.12 34.62L18.37 34.85L19.64 34.98L20.92 35.00L22.20 34.92L23.47 34.74L24.73 34.45L25.97 34.06L27.17 33.56L28.34 32.96L29.46 32.27L30.52 31.48L31.51 30.60L32.43 29.63L33.28 28.58L34.03 27.46L34.69 26.27L35.24 25.03L35.69 23.73L36.02 22.39L36.23 21.11L36.33 19.83L36.33 18.54L36.20 17.25Z";
  var GENSHU_TAIJI_D = "M 23.07 10.54 A 9.95 9.95 0 0 1 16.93 29.46 A 4.975 4.975 0 0 1 20.00 20.00 A 4.975 4.975 0 0 0 23.07 10.54 Z";
  var FREE_STAR_SVG = '<svg class="freeStar" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M6 0l1.3 4.7L12 6 7.3 7.3 6 12 4.7 7.3 0 6l4.7-1.3z" fill="currentColor"/></svg>';

  window.__genshuMountDreamSpace = function mountDreamSpace(root) {
    if (!root || !window.__genshuDreamData) return function () {};
    var D = window.__genshuDreamData;
    var COUNTERS = D.COUNTERS, CONTRABANDS = D.CONTRABANDS, MOODS = D.MOODS, PROLOGUE = D.PROLOGUE;
    var ACT1_OPEN = D.ACT1_OPEN, ACT1_CHOICES = D.ACT1_CHOICES, ACT2_CALLBACK = D.ACT2_CALLBACK;
    var ACT2_CHOICES = D.ACT2_CHOICES, ACT3_ALARM = D.ACT3_ALARM, ACT3_CHOICES = D.ACT3_CHOICES;
    var ACT4_TRADE = D.ACT4_TRADE, ACT_TITLES = D.ACT_TITLES;
    var TASTE = D.TASTE, EL_COLOR = D.EL_COLOR, ASTRO_EL_COLOR = D.ASTRO_EL_COLOR, EL_ADVICE = D.EL_ADVICE;
    var ELEMENT_ROAST = D.ELEMENT_ROAST || {}, TENGOD_ROAST = D.TENGOD_ROAST || {}, SCORE_ROAST = D.SCORE_ROAST || {};
    var CH_NUM = D.CH_NUM, REPORT_TOC = D.REPORT_TOC, STEM_DREAM_PORTRAIT = D.STEM_DREAM_PORTRAIT;
    var ARCHETYPE_DREAM_LOOP = D.ARCHETYPE_DREAM_LOOP, DREAM_SCRIPTS = D.DREAM_SCRIPTS;
    var DREAM_SEASONS = D.DREAM_SEASONS, DREAM_THREE_YEARS = D.DREAM_THREE_YEARS, DREAM_PITFALLS = D.DREAM_PITFALLS;
    var TRAIT_DIAGNOSIS = D.TRAIT_DIAGNOSIS, TRAIT_SCRIPTS = D.TRAIT_SCRIPTS;
    var PACE_PROFILE = D.PACE_PROFILE, ARCHETYPE_CLOSING = D.ARCHETYPE_CLOSING, ARCHETYPE_DAY7 = D.ARCHETYPE_DAY7;

    var ac = new AbortController(), sig = ac.signal;
    var stageEl = root.querySelector("#stage");
    var dustRaf = null, repSpy = null, selectedMonthIdx = -1, shareTpl = "boarding", toastTimer = null;
    var typingTimer = null, typingFull = "", typingDone = true;
    var audio = { ctx: null, on: false, gain: null, filter: null };

    var state = {
      bag: "rant",
      mood: "hyper",
      moodChosen: false,
      gender: "female",
      counter: null,
      scene: 0,
      picks: { lost: [], xray: [], gate: [] },
      prologue: 0,
      prologuePick: {},
      chart: null,
      done: false,
      unlocked: false,
      checkedDays: {},
      birthOrigin: "lobbyScreen",
      lastScreen: "coverScreen",
    };

    var $ = function (id) { return root.querySelector("#" + id); };
    var esc = function (s) {
      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    };
    function reducedMotion() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
    function bagObj() { return CONTRABANDS[state.bag] || CONTRABANDS.rant; }
    function tonightCounter() { return state.counter || bagObj().order[0]; }
    function getPicks(k) { return state.picks[k] || []; }
    function getPick(k, idx) { return getPicks(k)[idx] || null; }
    function getLeftItem(k) { var p = getPick(k, 3); return (p && p.leave) || "多餘的白天焦慮"; }
    function getTakeItem(k) { var p = getPick(k, 3); return (p && p.take) || COUNTERS[k].souvenir; }
    function getMorningAnchor(k) { var p = getPick(k, 4); return (p && p.anchor) || "明早醒來先喝一杯溫水，晚一小時再打開工作群組。"; }
    function bandLabel(score) { return score >= 80 ? "順風起飛" : score >= 68 ? "穩健航行" : score >= 55 ? "多方拉扯" : "宜守蓄力"; }
    function setClock(t) { var el = $("clock"); if (el) el.textContent = t; }
    function showToast(msg) {
      var t = document.getElementById("toast");
      if (!t) return;
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
    }
    function syncBg(src, alt, isDawn) {
      var bg = $("bg");
      if (!bg) return;
      var base = src.replace(/\.webp$/, "");
      bg.src = base + "-m.webp";
      bg.srcset = base + "-s.webp 480w, " + base + "-m.webp 768w, " + base + ".webp 1152w";
      if (alt) bg.alt = alt;
      bg.classList.toggle("dawn", !!isDawn);
    }
    function showScreen(id) {
      root.querySelectorAll(".screen").forEach(function (s) {
        var on = s.id === id;
        s.classList.toggle("active", on);
        if (on) { s.scrollTop = 0; s.scrollLeft = 0; }
      });
      root.setAttribute("data-screen", id);
      state.lastScreen = id;
      window.scrollTo(0, 0);
    }

    function reportSeed(key) {
      var c = state.chart || {};
      var str = [c.y || 0, c.m || 0, c.d || 0, key || "", state.bag || "", getPicks(key).map(function (p) { return p.idx; }).join("")].join("|");
      var h = 2166136261 >>> 0;
      for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
      return h >>> 0;
    }
    function computeArchetype(key) {
      var ps = getPicks(key), cB = 0, cG = 0, cS = 0, cY = 0, cAct = 0;
      ps.forEach(function (p) {
        if (p.trait === "bound") cB++;
        else if (p.trait === "guard") cG++;
        else if (p.trait === "settle") cS++;
        else if (p.trait === "yield") cY++;
        if (p.pace === "act") cAct++;
      });
      if (cB >= 2 && cAct >= 2) return { key: "breaker", name: "講完就走派", badge: "不拖泥帶水", summary: "丟掉多餘包袱挺乾脆的，直接幫自己把時間拿回來。" };
      if (cS >= 2) return { key: "anchor", name: "先睡再說派", badge: "不跟人趕", summary: "不急著跟著大家跑，願意先充好電再說。" };
      if (cG >= 2) return { key: "watcher", name: "先查清楚派", badge: "務實確認", summary: "進來還先問 Wi-Fi 跟規定，走得比較穩。" };
      if (cY >= 2) return { key: "giver", name: "太客氣旅客", badge: "老是讓人", summary: "連排隊都想讓給企鵝，今晚先輪到你坐好。" };
      return { key: "balancer", name: "看情況出牌派", badge: "彈性切換", summary: "該講話的時候講，該睡覺的時候睡，挺剛好的。" };
    }
    function tpl(str, map) {
      return String(str || "").replace(/\{(\w+)\}/g, function (_, k) {
        return map && map[k] != null ? String(map[k]) : "";
      });
    }
    function ctxVars(key) {
      var w = COUNTERS[key] || COUNTERS.lost;
      var p0 = getPick(key, 0), p1 = getPick(key, 1), p2 = getPick(key, 2), p4 = getPick(key, 4);
      return {
        host: w.host,
        p0: (p0 && p0.tag) || "進門報到",
        p0Memo: (p0 && p0.memo) || "先安靜觀察一下",
        p1: (p1 && p1.tag) || bagObj().short,
        p1Memo: (p1 && p1.memo) || "心裡掛著還沒說完的事",
        p1Note: (p1 && p1.note) || "這正是今晚海關最想幫你輕輕放下的重點。",
        p2: (p2 && p2.tag) || "先緩一下再決定",
        p2Note: (p2 && p2.note) || "你替自己爭取到一點喘口氣的緩衝。",
        leave: getLeftItem(key),
        take: getTakeItem(key),
        p4: (p4 && p4.tag) || "慢速降落",
      };
    }
    function primaryTrait(key) {
      var p1 = getPick(key, 1);
      if (p1 && p1.trait && TRAIT_DIAGNOSIS[p1.trait]) return p1.trait;
      var ak = computeArchetype(key).key;
      if (ak === "breaker") return "bound";
      if (ak === "watcher") return "guard";
      if (ak === "giver") return "yield";
      return "settle";
    }
    function computePaceProfile(key) {
      var ps = getPicks(key), actCount = 0, waitCount = 0;
      ps.forEach(function (p) {
        if (p.pace === "act") actCount++;
        else if (p.pace === "wait") waitCount++;
      });
      var total = actCount + waitCount;
      var pk = "balanced";
      if (total > 0) {
        if (actCount >= waitCount + 2) pk = "act";
        else if (waitCount >= actCount + 2) pk = "wait";
      }
      return { actCount: actCount, waitCount: waitCount, total: total, key: pk, profile: PACE_PROFILE[pk] };
    }
    function computeAxisScores(key) {
      var ps = getPicks(key), b = 0, y = 0, g = 0, s = 0, a = 0, w = 0;
      ps.forEach(function (p) {
        if (p.trait === "bound") b++;
        else if (p.trait === "yield") y++;
        else if (p.trait === "guard") g++;
        else if (p.trait === "settle") s++;
        if (p.pace === "act") a++;
        else if (p.pace === "wait") w++;
      });
      var by = Math.max(1, b + y), gs = Math.max(1, g + s), aw = Math.max(1, a + w);
      return [
        { left: "禮讓體貼", right: "直接劃界", pct: (b + y) ? Math.round(((b + 0.5) / (by + 1)) * 100) : 50, color: "#3a6d66", tag: b > y ? "偏劃界" : y > b ? "偏禮讓" : "中間彈性" },
        { left: "先查規則", right: "鬆手留白", pct: (g + s) ? Math.round(((s + 0.5) / (gs + 1)) * 100) : 50, color: "#a67e3e", tag: s > g ? "偏留白" : g > s ? "偏查證" : "中間彈性" },
        { left: "先緩一下", right: "立刻出手", pct: (a + w) ? Math.round((a / aw) * 100) : 50, color: "#5c6da8", tag: a > w ? "偏行動" : w > a ? "偏緩衝" : "中間彈性" },
      ];
    }
    function getPeakSlowMonths(c) {
      var mr = (c && c.annualTransit && c.annualTransit.monthlyRhythm) || [];
      if (!mr.length) return { peak: null, peakScore: 0, slow: null, slowScore: 0 };
      var peak = mr[0], slow = mr[0], peakScore = monthDomainScore(mr[0]), slowScore = peakScore;
      mr.forEach(function (m) {
        var sc = monthDomainScore(m);
        if (sc > peakScore) { peak = m; peakScore = sc; }
        if (sc < slowScore) { slow = m; slowScore = sc; }
      });
      return { peak: peak, peakScore: peakScore, slow: slow, slowScore: slowScore };
    }
    function verdictText(key) {
      var base = bagObj().verdict[key];
      var tr = primaryTrait(key);
      var tail = TRAIT_DIAGNOSIS[tr] ? tpl(TRAIT_DIAGNOSIS[tr].verdictTail, ctxVars(key)) : "";
      return base + (tail ? " " + tail : "");
    }

    /* ---------- 本機夢境入境護照 ---------- */
    function loadPassport() {
      try {
        var raw = window.localStorage.getItem(PASSPORT_KEY);
        if (!raw) return { last: null, counters: {} };
        var p = JSON.parse(raw);
        return p && typeof p === "object" ? { last: p.last || null, counters: p.counters || {} } : { last: null, counters: {} };
      } catch (e) { return { last: null, counters: {} }; }
    }
    function countChecked(key, cd) {
      var map = cd || state.checkedDays || {}, n = 0;
      for (var i = 0; i < 7; i++) if (map[key + "-" + i]) n++;
      return n;
    }
    function refreshPassportUI() {
      var p = loadPassport();
      var doneKeys = ["lost", "xray", "gate"].filter(function (k) { return !!(p.counters && p.counters[k]); });
      var hasLast = !!(p.last && p.last.unlocked && p.last.chart);
      var showPass = doneKeys.length > 0 || hasLast;
      var tp = $("topPassportBtn"), ep = $("epiPassportBtn"), rb = $("resumeReportBtn"), pb = $("openPassportBtn"), bar = $("coverResumeBar");
      if (tp) { tp.hidden = !showPass; if (showPass) tp.textContent = "護照 " + doneKeys.length + "/3"; }
      if (ep) { ep.style.display = showPass ? "" : "none"; if (showPass) ep.textContent = "看入境護照 · " + doneKeys.length + "/3"; }
      if (rb) {
        rb.hidden = !hasLast;
        if (hasLast) rb.textContent = "續看上次報告 · 任務 " + countChecked(p.last.counter || "lost", p.last.checkedDays) + "/7";
      }
      if (pb) { pb.hidden = !showPass; if (showPass) pb.textContent = "入境護照 · " + doneKeys.length + "/3"; }
      if (bar) bar.hidden = !hasLast && !showPass;
    }
    function saveProgress() {
      if (!state.chart || !state.unlocked) return;
      try {
        var p = loadPassport(), key = tonightCounter(), today = new Date().toISOString().slice(0, 10);
        var snap = {
          bag: state.bag, counter: key, picks: state.picks, mood: state.mood, moodChosen: state.moodChosen, gender: state.gender,
          birthMeta: { date: $("birthDate").value || "", time: $("birthTime").value || "", cityIdx: Number($("birthPlace").value) || 0 },
          chart: state.chart, unlocked: true, checkedDays: state.checkedDays, updatedAt: today,
        };
        p.last = snap;
        p.counters[key] = { date: today, bag: state.bag, archetype: computeArchetype(key).name, snap: snap };
        window.localStorage.setItem(PASSPORT_KEY, JSON.stringify(p));
        refreshPassportUI();
      } catch (e) {}
    }
    function restoreSnapshot(snap) {
      if (!snap || !snap.chart) return;
      state.bag = snap.bag || "rant";
      state.counter = snap.counter || "lost";
      state.picks = snap.picks || { lost: [], xray: [], gate: [] };
      state.mood = snap.mood || "hyper";
      state.moodChosen = !!snap.moodChosen;
      state.gender = snap.gender || "female";
      state.chart = snap.chart;
      state.unlocked = true;
      state.done = true;
      state.checkedDays = snap.checkedDays || {};
      selectedMonthIdx = -1;
      if (snap.birthMeta) {
        if (snap.birthMeta.date) $("birthDate").value = snap.birthMeta.date;
        if (snap.birthMeta.time !== undefined) $("birthTime").value = snap.birthMeta.time;
        if (snap.birthMeta.cityIdx != null) $("birthPlace").value = String(snap.birthMeta.cityIdx);
      }
      syncLobby();
      showReport(true);
    }

    /* ---------- 序章 ---------- */
    function renderPrologue() {
      var step = PROLOGUE[state.prologue];
      syncBg(step.img, step.alt, false);
      setClock(state.prologue === 0 ? "00:13" : "00:19");
      $("proChapter").textContent = step.chapter;
      $("proDots").innerHTML = PROLOGUE.map(function (_, i) { return '<i class="' + (i <= state.prologue ? "on" : "") + '"></i>'; }).join("");
      $("proTime").textContent = step.time;
      $("proTitle").textContent = step.title;
      $("proText").textContent = step.text;
      var picked = state.prologuePick[state.prologue];
      $("proReply").textContent = picked != null ? step.choices[picked].reply : "";
      $("proReply").classList.toggle("show", picked != null);
      $("proChangeHint").classList.toggle("show", picked != null);
      $("proNextRow").classList.toggle("show", picked != null);
      $("proNext").textContent = step.next;
      $("proChoices").innerHTML = step.choices.map(function (c, i) {
        var cls = "choice" + (picked === i ? " picked" : picked != null ? " notPicked" : "");
        return '<button type="button" class="' + cls + '" data-pro-idx="' + i + '"><span class="cText">' + esc(c.label) + '</span><span class="cSeal" aria-hidden="true">選</span></button>';
      }).join("");
      showScreen("prologueScreen");
    }

    /* ---------- 航廈大廳 ---------- */
    function syncLobby() {
      var rec = tonightCounter();
      var bt = $("bagThread");
      if (bt) {
        bt.innerHTML = '已申報行李：<b>「' + esc(bagObj().itemName) + '」</b>';
        bt.classList.add("show");
      }
      var pills = $("chartPills");
      if (pills && state.chart) {
        pills.innerHTML = '<span class="cpill">日主 ' + esc(state.chart.dayMaster) + '</span>'
          + '<span class="cpill">太陽 ' + esc(state.chart.sun) + '</span>'
          + '<span class="cpill">盧恩 ' + esc(state.chart.rune.glyph + " " + state.chart.rune.nameZh) + '</span>';
        pills.classList.add("show");
      }
      root.querySelectorAll(".door").forEach(function (d) {
        var k = d.getAttribute("data-counter");
        var isRec = k === rec;
        var isDone = state.done && k === state.counter;
        d.classList.toggle("recommended", isRec && !state.done);
        d.classList.toggle("done", isDone);
        var b = $("badge-" + k);
        if (b) b.textContent = COUNTERS[k].badge + (state.done ? (isDone ? " · 已蓋章" : " · 下次再逛") : "");
      });
      var db = $("dawnBtn");
      if (db) db.classList.toggle("show", state.done);
    }
    function openLobby() {
      syncBg("/dream/hall.webp", "夢境海關大廳三座發光窗口", false);
      setClock("00:21");
      syncLobby();
      showScreen("lobbyScreen");
    }

    /* ---------- 五回合奇幻對話 ---------- */
    function buildScene(key, idx) {
      var w = COUNTERS[key], b = bagObj(), ps = getPicks(key);
      var p0 = ps[0], p1 = ps[1], p2 = ps[2], p3 = ps[3];
      var host = w.host, stamp = w.stamp;
      if (idx === 0) {
        return { who: host, cls: w.cls, text: ACT1_OPEN[key][state.bag], choices: ACT1_CHOICES[key].map(function (c, i) { return Object.assign({ idx: i }, c); }) };
      }
      if (idx === 1) {
        var cb = (ACT2_CALLBACK[key][p0 ? p0.idx : 0] || "").replace("{b}", b.short);
        return { who: host, cls: w.cls, text: cb, choices: ACT2_CHOICES[key][state.bag].map(function (c, i) { return Object.assign({ idx: i }, c); }) };
      }
      if (idx === 2) {
        var trig = (ACT3_ALARM[key][state.bag] || "").replace("{p1}", p1 ? p1.tag : "那個念頭");
        return {
          who: "廣播", cls: "narr", text: trig,
          choices: ACT3_CHOICES[state.bag].map(function (c, i) {
            return Object.assign({}, c, { idx: i, replyWho: host, reply: c.reply.replace(/\{host\}/g, host) });
          }),
        };
      }
      if (idx === 3) {
        var intro = "目前紀錄：進來時「" + (p0 ? p0.memo : "先報到") + "」，查出「" + (p1 ? p1.tag : "心裡的事") + "」，剛突發狀況選了「" + (p2 ? p2.tag : "先喘口氣") + "」。\n";
        intro += "這邊有只銷毀箱，按規定要留下一樣舊的才能換新的。選一個丟吧。";
        return {
          who: host, cls: w.cls, text: intro,
          choices: ACT4_TRADE[state.bag].map(function (c, i) {
            return Object.assign({}, c, { idx: i, replyWho: host, reply: "銷毀箱啪一聲吞掉「" + c.leave + "」，旁邊跳出一枚「" + stamp + "」章，換給你「" + c.take + "」。", note: "留舊換新完成" });
          }),
        };
      }
      var left = p3 ? p3.leave : "多餘的白天重量";
      var take = p3 ? p3.take : w.souvenir;
      return {
        who: host, cls: w.cls,
        text: "「" + left + "」清掉了，現在你手上拿著「" + take + "」。\n最後一題：明早鬧鐘響了，想怎麼開始？",
        choices: [
          { idx: 0, label: "先喝杯溫水，晚一小時再看群組訊息", tag: "慢一點看手機", trait: "settle", pace: "wait", anchor: "醒來先喝一杯溫水，晚一小時再打開群組訊息。", replyWho: host, reply: "「不錯。」" + host + "收起本子，「往前去填一下出生資料，蓋章就能拿報告了。」", note: "醒來先緩衝" },
          { idx: 1, label: "花十分鐘把今晚的想法寫成三行短清單", tag: "寫三行清單", trait: "bound", pace: "act", anchor: "睡醒花十分鐘寫下三行小清單，先做最容易的那件。", replyWho: host, reply: "「滿實在的。」" + host + "點頭，「前面交出生資料，我幫你算完整報告。」", note: "早上先動手" },
          { idx: 2, label: "什麼都不逼自己，今天先輕鬆一點", tag: "今天先放輕鬆", trait: "guard", pace: "wait", anchor: "今天留一點空白時間，告訴自己不用急著把每件事交卷。", replyWho: host, reply: "「這樣也好。」" + host + "笑著揮手，「查驗台就在前面。」", note: "留一點空白" },
        ],
      };
    }

    function typeText(text, onDone) {
      clearInterval(typingTimer);
      typingFull = text;
      var lineEl = $("line"), srEl = $("srLine"), hint = $("typeHint");
      if (srEl) srEl.textContent = text;
      if (reducedMotion()) {
        lineEl.textContent = text;
        typingDone = true;
        if (hint) hint.style.display = "none";
        if (onDone) onDone();
        return;
      }
      typingDone = false;
      lineEl.textContent = "";
      if (hint) hint.style.display = "block";
      var i = 0;
      typingTimer = setInterval(function () {
        i += 1;
        if (i >= text.length) {
          clearInterval(typingTimer);
          lineEl.textContent = text;
          typingDone = true;
          if (hint) hint.style.display = "none";
          if (onDone) onDone();
        } else {
          lineEl.textContent = text.slice(0, i);
        }
      }, 30);
    }

    function renderScene() {
      var key = tonightCounter(), w = COUNTERS[key], sc = buildScene(key, state.scene);
      syncBg(w.img, w.alt, false);
      setClock(["00:24", "00:31", "00:42", "00:50", "00:58"][state.scene] || "00:40");
      $("worldName").textContent = w.name + " · " + ACT_TITLES[key][state.scene];
      $("sceneCount").textContent = (state.scene + 1) + " / 5";
      $("dots").innerHTML = [0, 1, 2, 3, 4].map(function (i) { return '<i class="' + (i <= state.scene ? "on" : "") + '"></i>'; }).join("");
      var av = $("hostAvatar");
      if (av) {
        if (sc.cls === "narr") { av.hidden = true; }
        else { av.src = w.hostImg; av.alt = w.host; av.hidden = false; }
      }
      var sp = $("speaker");
      sp.className = sc.cls;
      sp.textContent = sc.who;
      $("scenePrev").hidden = state.scene === 0;
      var st = $("storyThread");
      if (st) {
        st.innerHTML = '行李申報：<b>「' + esc(bagObj().short) + '」</b> · ' + w.host + '值班中';
        st.classList.add("show");
      }
      var existing = getPick(key, state.scene);
      $("nextRow").classList.toggle("show", !!existing);
      $("nextBtn").textContent = state.scene < 4 ? "下一回合 →" : "去遞出生護照 →";
      $("choices").innerHTML = sc.choices.map(function (c, i) {
        var isPicked = existing && existing.idx === i;
        var cls = "choice" + (isPicked ? " picked" : existing ? " notPicked" : "");
        return '<button type="button" class="' + cls + '" data-sc-idx="' + i + '"><span class="cText">' + esc(c.label) + '</span><span class="cSeal" aria-hidden="true">' + w.stamp + '</span></button>';
      }).join("");
      typeText(existing ? existing.reply : sc.text);
      showScreen("storyScreen");
    }

    function openCounter(key) {
      state.counter = key;
      state.scene = 0;
      renderScene();
    }

    /* ---------- 出生護照表單 ---------- */
    function openBirth(origin) {
      state.birthOrigin = origin || "storyScreen";
      syncBg("/dream/hall.webp", "夢境海關護照查驗台", false);
      setClock("01:05");
      var w = COUNTERS[tonightCounter()];
      $("regLead").textContent = "五回合走完了。填一下出生資料，" + w.host + "會用五座引擎把你的八章報告算好。";
      $("birthErr").style.display = "none";
      var prof = window.__genshuDreamBridge && window.__genshuDreamBridge.readStudioProfile();
      var bn = $("studioProfileBanner");
      if (bn) {
        bn.hidden = !prof;
        if (prof) $("studioProfileText").textContent = "偵測到本機玄樞命盤（" + prof.date + "）";
      }
      root.querySelectorAll("#bagChips .chip").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-bag") === state.bag); });
      showScreen("birthScreen");
    }

    /* ---------- 判決頁與八章報告 ---------- */
    function plateHTML(w, caption) {
      return '<figure class="reportPlate"><img src="' + w.img.replace(".webp", "-s.webp") + '" srcset="' + w.img.replace(".webp", "-s.webp") + ' 480w, ' + w.img.replace(".webp", "-m.webp") + ' 768w" sizes="(max-width:760px) 240px, 640px" loading="lazy" decoding="async" alt="' + esc(w.alt) + '" /><span class="plateSeal" style="color:' + w.color + ';border-color:' + w.color + '">' + w.stamp + '</span><figcaption>' + esc(caption) + '</figcaption></figure>';
    }

    function showVerdict() {
      var key = tonightCounter(), w = COUNTERS[key], c = state.chart, arch = computeArchetype(key);
      var v = ctxVars(key), tr = primaryTrait(key);
      syncBg(w.img, w.alt, false);
      setClock("01:12");
      $("verdictCard").innerHTML =
        '<div class="rBrand" aria-label="GENSHU · 玄樞"><svg class="gMark" viewBox="0 0 40 40" aria-hidden="true"><use href="#genshuDreamMark"/></svg><b>GENSHU</b><span class="gDiv"></span><span>玄樞</span></div>'
        + '<div class="rShop">夢 境 海 關</div>'
        + '<p class="rSub">第 13 號 枕 頭 入 境 處 · 放 行 判 決</p><hr>'
        + plateHTML(w, w.name + " · " + w.host + "親筆蓋章")
        + '<p class="verdictKicker">海 關 通 關 判 語 · ' + esc(bagObj().label) + ' × ' + esc(TRAIT_DIAGNOSIS[tr].label) + '</p>'
        + '<p class="verdictQuote">「' + esc(verdictText(key)) + '」</p>'
        + '<p class="verdictBasis">鐵證依據：八字日主 <b>' + esc(c.dayMaster) + '</b> × 靈魂塔羅 <b>' + esc(c.tarot.soulCard.name) + '</b> × 本命盧恩 <b>' + esc(c.rune.glyph + " " + c.rune.nameZh) + '</b> × 本卦 <b>' + esc(c.dreamHexagram.base.name) + '</b></p>'
        + '<div class="verdictTrail" aria-label="今晚選擇軌跡">'
        + '<span>進門：' + esc(v.p0) + '</span>'
        + '<span>抓包：' + esc(v.p1) + '</span>'
        + '<span>接招：' + esc(v.p2) + '</span>'
        + '<span>換走：' + esc(v.take) + '</span></div><hr>'
        + '<p class="threadLine">海關封號：<b>' + esc(arch.name) + '</b> · ' + esc(arch.summary) + '</p>';
      showScreen("verdictScreen");
    }

    function repSec(no, title, body) {
      var idx = CH_NUM.indexOf(no);
      return '<section class="repSec" id="repSec' + idx + '"><h3 class="repH"><span class="repNo">' + no + '</span>' + esc(title) + '</h3>' + body + '</section>';
    }
    function scrollReportTo(target) {
      var scroller = $("receiptScreen");
      if (!scroller || !target) return;
      var sr = scroller.getBoundingClientRect(), tr = target.getBoundingClientRect();
      var top = Math.max(0, scroller.scrollTop + tr.top - sr.top - 128);
      scroller.scrollTo({ top: top, left: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    }
    function repNavHTML() {
      var names = ["小紙條", "核心盤面", "X光拆解", "五引擎", "選擇軌跡", "十二月", "七天任務", "紀念章"];
      return '<nav class="repNav" aria-label="報告章節">' + names.map(function (n, i) {
        return '<button type="button" class="' + (i === 0 ? "on" : "") + '" data-rep="' + i + '">' + CH_NUM[i] + ' · ' + n + '</button>';
      }).join("") + '</nav>';
    }
    function attachScrollSpy() {
      if (repSpy) { repSpy.disconnect(); repSpy = null; }
      if (typeof IntersectionObserver === "undefined") return;
      var secs = root.querySelectorAll("#receiptCard .repSec");
      if (!secs.length) return;
      repSpy = new IntersectionObserver(function (entries) {
        var vis = entries.filter(function (e) { return e.isIntersecting; }).sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
        if (!vis[0]) return;
        var idx = vis[0].target.id.replace("repSec", "");
        root.querySelectorAll("#receiptCard .repNav button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-rep") === idx); });
      }, { root: $("receiptScreen"), rootMargin: "-18% 0px -65% 0px", threshold: 0.05 });
      secs.forEach(function (s) { repSpy.observe(s); });
    }

    function monthDomainScore(m) {
      var dk = bagObj().domainKey || "career";
      if (m && m.domainScores && typeof m.domainScores[dk] === "number") return m.domainScores[dk];
      return m ? m.score : 65;
    }
    function monthDetailHTML(c, idx) {
      var mr = c.annualTransit && c.annualTransit.monthlyRhythm;
      if (!mr || !mr[idx]) return "";
      var m = mr[idx], ds = monthDomainScore(m);
      var sk = ds >= 80 ? "high" : ds >= 68 ? "mid" : ds >= 55 ? "tug" : "low";
      var roast = SCORE_ROAST[sk] || "";
      return '<div class="monthDetailCard" id="monthDetailCard">'
        + '<div class="mdHead"><b>' + esc(m.monthName) + '（' + esc(m.solarApprox) + '）· ' + esc(m.ganZhi) + '月</b>'
        + '<span class="mdScore">' + esc(bagObj().domainLabel) + ' ' + ds + ' 分</span></div>'
        + (roast ? '<p style="margin:0 0 6px;font-weight:700;color:#2c524c">' + esc(roast) + '</p>' : "")
        + '<p>' + esc(m.tip || "吃好睡好，照自己的步調慢慢來。") + '</p>'
        + '<div class="mdGrid"><div><small>可以多做</small>' + esc(m.doAction || "保持規律作息，偶爾試點新東西。") + '</div>'
        + '<div><small>少碰一點</small>' + esc(m.avoidAction || "少熬夜做大決定。") + '</div></div></div>';
    }
    function monthlyCurveSVG(c) {
      var mr = c.annualTransit && c.annualTransit.monthlyRhythm;
      if (!mr || !mr.length) return "";
      var W = 420, H = 140, padL = 24, padR = 24, padT = 26, padB = 30;
      var scores = mr.map(monthDomainScore);
      var minS = Math.min.apply(null, scores) - 6, maxS = Math.max.apply(null, scores) + 6, range = Math.max(12, maxS - minS);
      var pts = mr.map(function (m, i) {
        var x = padL + (i * (W - padL - padR) / (mr.length - 1));
        var y = padT + ((maxS - scores[i]) / range) * (H - padT - padB);
        return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, m: m, sc: scores[i], i: i };
      });
      var d = pts.map(function (p, i) { return (i === 0 ? "M " : "L ") + p.x + " " + p.y; }).join(" ");
      var area = d + " L " + pts[pts.length - 1].x + " " + (H - padB) + " L " + pts[0].x + " " + (H - padB) + " Z";
      var curM = c.curMonth || 1;
      var sel = selectedMonthIdx >= 0 ? selectedMonthIdx : Math.max(0, mr.findIndex(function (m) { return m.monthNum === curM; }));
      var nodes = pts.map(function (pt) {
        var isSel = pt.i === sel, isCur = pt.m.monthNum === curM;
        var mm = String(pt.m.solarApprox || "").match(/(\d+月)/);
        var shortLbl = mm ? mm[1] : ((pt.m.monthNum || pt.i + 1) + "月");
        var col = isCur ? "#dc6046" : isSel ? "#2c524c" : "#a67e3e";
        return '<g class="monthNode" data-month-idx="' + pt.i + '" role="button" tabindex="0" aria-label="' + esc(pt.m.monthName + " " + shortLbl + " " + pt.sc + "分") + '">'
          + '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="12" fill="transparent"/>'
          + (isSel ? '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="8" fill="' + col + '" fill-opacity="0.22"/>' : "")
          + '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="' + (isSel ? 5.5 : isCur ? 4.8 : 3.4) + '" fill="' + (isSel || isCur ? col : "#f8f3e6") + '" stroke="' + col + '" stroke-width="1.6"/>'
          + '<text x="' + pt.x + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11.5" fill="' + (isSel || isCur ? "#2c524c" : "#595249") + '" font-weight="' + (isSel || isCur ? "700" : "400") + '">' + esc(shortLbl) + '</text></g>';
      }).join("");
      return '<svg class="monthCurveSvg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="未來十二個月航線能量曲線">'
        + '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#c8b896" stroke-dasharray="3 3"/>'
        + '<path d="' + area + '" fill="#3a6d66" fill-opacity="0.1"/>'
        + '<path d="' + d + '" fill="none" stroke="#3a6d66" stroke-width="2.2" stroke-linejoin="round"/>'
        + nodes + '</svg>';
    }

    function buildCh2(key) {
      var c = state.chart, v = ctxVars(key), tr = primaryTrait(key), diag = TRAIT_DIAGNOSIS[tr];
      if (key === "lost") {
        var pillars = '<div class="pillarGrid">' + c.pillarDetails.map(function (p, i) {
          return '<div class="pillarCard' + (i === 2 ? " isDay" : "") + '"><small>' + esc(p.label) + '</small><b>' + esc(p.ganZhi) + '</b><em>' + esc(i === 2 ? "日主核心" : (p.tenGod || "未填")) + '</em></div>';
        }).join("") + '</div>';
        var bars = '<div class="wxChart">' + ["木", "火", "土", "金", "水"].map(function (e) {
          var n = c.counts[e] || 0;
          return '<div class="wxRow"><span style="color:' + EL_COLOR[e] + ';font-weight:700">' + e + '</span><span class="wxTrack"><span class="wxFill" style="width:' + Math.min(100, Math.max(5, n * 26)) + '%;background:' + EL_COLOR[e] + '"></span></span><span>' + n + '</span></div>';
        }).join("") + '</div>';
        var xy = (c.xiYong && c.xiYong.length) ? c.xiYong.join("・") : c.weak;
        var elRoast = ELEMENT_ROAST[c.weak] ? ("<br>" + esc(ELEMENT_ROAST[c.weak])) : "";
        var bridgeL = '<div class="choiceBridgeCard"><small>對應剛剛的選擇</small><p>你剛剛講到「<b>' + esc(v.p1) + '</b>」，最後決定丟掉「<b>' + esc(v.leave) + '</b>」。對照日主 <b>' + esc(c.dayMaster) + '</b>，盤裡比較少的是「<b>' + esc(c.weak) + '</b>」（喜用：' + esc(xy) + '）。' + esc(diag.bridgeTip) + '</p></div>';
        return pillars + bars + '<div class="gujiCard"><b>阿刻的補氣小抄（喜用：' + esc(xy) + '）</b><p>盤裡缺的是「<b>' + esc(c.weak) + '</b>」，可以先試試：' + esc(TASTE[c.weak]) + '。<br>' + esc(EL_ADVICE[c.weak]) + elRoast + '</p></div>' + bridgeL;
      }
      if (key === "xray") {
        var tc = c.tarot;
        var pair = '<div class="tarotPair">'
          + '<div class="tarotCardBox"><img src="' + esc(tc.soulCard.img) + '" alt="' + esc(tc.soulCard.name) + '" loading="lazy" /><div><small>靈魂塔羅牌 · ' + esc(tc.soulCard.roman) + '</small><b>' + esc(tc.soulCard.name) + '</b><p>' + esc(tc.soulCard.meaning.slice(0, 62)) + '⋯</p></div></div>'
          + '<div class="tarotCardBox"><img src="' + esc(tc.yearCard.img) + '" alt="' + esc(tc.yearCard.name) + '" loading="lazy" /><div><small>' + c.curYear + ' 流年牌 · ' + esc(tc.yearCard.roman) + '</small><b>' + esc(tc.yearCard.name) + '</b><p>' + esc(tc.yearCard.meaning.slice(0, 62)) + '⋯</p></div></div>'
          + '</div>';
        var astro = '<div class="dossierMeta"><div><small>太陽</small><b>' + esc(c.sun) + '</b></div><div><small>月亮</small><b>' + esc(c.moon) + '</b></div><div><small>上升</small><b>' + esc(c.rising || "未填時辰") + '</b></div></div>';
        var bridgeX = '<div class="choiceBridgeCard"><small>對應剛剛的選擇</small><p>剛剛掃出「<b>' + esc(v.p1) + '</b>」，後面遇到插曲你選了「<b>' + esc(v.p2) + '</b>」。靈魂牌「<b>' + esc(tc.soulCard.name) + '</b>」跟月亮 <b>' + esc(c.moon) + '</b> 講的差不多就是同一件事；搭配 ' + c.curYear + ' 流年牌「<b>' + esc(tc.yearCard.name) + '</b>」，' + esc(diag.bridgeTip) + '</p></div>';
        return pair + astro + '<div class="gujiCard"><b>小摺看星盤跟塔羅</b><p>' + esc(tc.advice) + '</p></div>' + bridgeX;
      }
      var hx = c.dreamHexagram;
      var hexCard = '<div class="hexBox">'
        + '<div class="hexSide"><small>現在這邊 · 本卦</small><div class="hexGlyph">' + esc(hx.base.unicode) + '</div><b>' + esc(hx.base.name) + '</b><small>' + esc(hx.base.plainMeaning) + '</small></div>'
        + '<div class="hexArrow">→<br><small style="font-size:11.5px;font-weight:400">第' + hx.movingLine + '爻動</small></div>'
        + '<div class="hexSide"><small>平行那邊 · 變卦</small><div class="hexGlyph">' + esc(hx.changed.unicode) + '</div><b>' + esc(hx.changed.name) + '</b><small>' + esc(hx.changed.plainMeaning) + '</small></div>'
        + '</div>';
      var runeCard = '<div class="runeBox"><div class="runeGlyph">' + esc(c.rune.glyph) + '</div><div><b>本命盧恩：' + esc(c.rune.nameZh) + '（' + esc(c.rune.nameEn) + '）</b><p style="margin:3px 0 0;font-size:13px;line-height:1.65">' + esc(c.rune.plainSummary) + '</p></div></div>';
      var bridgeG = '<div class="choiceBridgeCard"><small>對應剛剛的選擇</small><p>剛剛「<b>' + esc(v.p0) + '</b>」一路走到「<b>' + esc(v.p4) + '</b>」，配上你的生辰翻出 <b>' + esc(hx.base.name) + ' → ' + esc(hx.changed.name) + '（第 ' + hx.movingLine + ' 爻動）</b>。盧恩「<b>' + esc(c.rune.glyph + " " + c.rune.nameZh) + '</b>」剛好對上你帶走的「<b>' + esc(v.take) + '</b>」；' + esc(diag.bridgeTip) + '</p></div>';
      return hexCard + runeCard + '<div class="gujiCard"><b>莫比翻的卦跟盧恩</b><p><b>目前狀況：</b>' + esc(hx.base.decisionAdvice) + '<br><b>後面變化：</b>' + esc(hx.changed.decisionAdvice) + '</p></div>' + bridgeG;
    }

    function buildDreamQAs(key) {
      var c = state.chart, v = ctxVars(key), arch = computeArchetype(key);
      var pp = computePaceProfile(key), ms = getPeakSlowMonths(c);
      var peakTxt = ms.peak ? (ms.peak.monthName + "（" + ms.peakScore + " 分）") : "後面分數比較高的月份";
      var slowTxt = ms.slow ? (ms.slow.monthName + "（" + ms.slowScore + " 分）") : "比較累的月份";
      return [
        {
          q: "我剛剛選了「" + v.p1 + "」，是不是我想太多？",
          a: "還好啦，很多人都是這樣。你的日主是「" + c.dayMaster + "」，靈魂牌落在「" + c.tarot.soulCard.name + "」，比較像是累太久了，先休息比繼續反省自己有用。",
        },
        {
          q: "丟掉「" + v.leave + "」、拿走「" + v.take + "」，真的會有差嗎？",
          a: "儀式本身沒那麼神奇，重點是你下次遇到狀況打算先用「" + v.p2 + "」。變卦「" + c.dreamHexagram.changed.name + "」配盧恩「" + c.rune.nameZh + "」也是講同一件事：第一個動作改掉，後面就不太一樣。",
        },
        {
          q: "照我「" + arch.name + "」（" + pp.profile.title + "）的習慣，今年什麼時候動比較好？",
          a: "「" + bagObj().domainLabel + "」順一點的時候在 " + peakTxt + "，可以多試試「" + v.take + "」。比較累的 " + slowTxt + " 就記得「" + EL_ADVICE[c.weak] + "」",
        },
      ];
    }

    function getActionsList(key) {
      var c = state.chart, v = ctxVars(key), arch = computeArchetype(key);
      var tr = primaryTrait(key), diag = TRAIT_DIAGNOSIS[tr];
      return [
        getMorningAnchor(key),
        "找一張廢紙寫下「" + v.leave + "」，揉成一球丟掉，桌上改貼「" + v.take + "」。",
        EL_ADVICE[c.weak],
        "下次碰到「" + bagObj().short + "」時，試一次「" + v.p2 + "」。",
        "去買或泡一份「" + TASTE[c.weak] + "」，安靜坐五分鐘滑掉雜念。",
        tpl(diag.day6Mission, v),
        tpl(ARCHETYPE_DAY7[arch.key] || ARCHETYPE_DAY7.balancer, v),
      ];
    }

    function renderReport() {
      var key = tonightCounter(), w = COUNTERS[key], c = state.chart, arch = computeArchetype(key);
      var v = ctxVars(key), p1Trait = primaryTrait(key);
      var p2Pick = getPick(key, 2);
      var p2Trait = (p2Pick && p2Pick.trait && TRAIT_DIAGNOSIS[p2Pick.trait]) ? p2Pick.trait : p1Trait;
      var diagOld = TRAIT_DIAGNOSIS[p1Trait], diagNew = TRAIT_DIAGNOSIS[p2Trait];
      var pace = computePaceProfile(key), axes = computeAxisScores(key), ms = getPeakSlowMonths(c);
      var stemPortrait = (STEM_DREAM_PORTRAIT[c.dayGan] && STEM_DREAM_PORTRAIT[c.dayGan][state.bag]) || "";
      var p0 = getPick(key, 0), p1 = getPick(key, 1), p2 = getPick(key, 2), p3 = getPick(key, 3), p4 = getPick(key, 4);
      var toc = REPORT_TOC[key];
      var moodLine = state.moodChosen && MOODS[state.mood] ? ("睡前看你選了「" + MOODS[state.mood].label + "」，") : "";

      var officerLetter = '<div class="officerLetter">'
        + '<p>我是剛剛幫你蓋章的' + esc(w.host) + '。' + esc(moodLine) + '剛來櫃檯你先選了「<b>' + esc(v.p0) + '</b>」，後面打開「<b>' + esc(bagObj().short) + '</b>」又點到「<b>' + esc(v.p1) + '</b>」。看得出來這件事真的掛你心裡滿久了。</p>'
        + '<p>後面遇上插曲的時候你選「<b>' + esc(v.p2) + '</b>」，也把「<b>' + esc(v.leave) + '</b>」丟進銷毀箱，帶走「<b>' + esc(v.take) + '</b>」。我幫你對了一下日主 <b>' + esc(c.dayMaster) + '</b>、靈魂牌 <b>' + esc(c.tarot.soulCard.name) + '</b>、盧恩 <b>' + esc(c.rune.nameZh) + '</b>，還有卦象 <b>' + esc(c.dreamHexagram.base.name + "→" + c.dreamHexagram.changed.name) + '</b>，其實跟你的直覺還滿合的。</p>'
        + '<p>明早不用一下子改變什麼，照你挑的來就好：' + esc(getMorningAnchor(key)) + '</p>'
        + '</div>';

      var ch1 = '<div class="hostLetterHead"><img src="' + w.hostImg + '" alt="' + w.host + '" /><div><small>' + w.name + '</small><b>' + w.host + '留給你的紙條</b></div></div>'
        + '<div class="verdictPull"><p>「' + esc(verdictText(key)) + '」</p><small>' + c.curYear + ' · ' + esc(bagObj().itemName) + ' · ' + esc(arch.name) + '</small></div>'
        + '<div class="plainTrio"><div class="plainCard"><small>剛剛查到</small><b>' + esc(v.p1) + '</b></div>'
        + '<div class="plainCard isAccent"><small>守護底牌</small><b>' + esc(c.tarot.soulCard.name + " · " + c.rune.nameZh) + '</b></div>'
        + '<div class="plainCard"><small>明早先做</small><b>' + esc(v.p4) + '</b></div></div>'
        + officerLetter
        + (stemPortrait ? '<div class="gujiCard"><b>日主「' + esc(c.dayMaster) + '」遇到這件事的樣子</b><p>' + esc(stemPortrait) + '<br>回頭看你剛剛選的「<b>' + esc(v.p1) + '</b>」，其實挺像的。</p></div>' : "");

      var baseScripts = DREAM_SCRIPTS[state.bag] || DREAM_SCRIPTS.rant;
      var personalScript = TRAIT_SCRIPTS[state.bag] && TRAIT_SCRIPTS[state.bag][p1Trait];
      var qas = buildDreamQAs(key);
      var ch3 = '<div class="mirrorGrid">'
        + '<div class="mirrorCard"><small>平常的習慣 · ' + esc(diagOld.label) + '</small><b style="color:#8a5b1b">' + esc(v.p1) + '</b><p style="font-size:13px;line-height:1.65;margin:4px 0 0">' + esc(tpl(diagOld.oldCost, v)) + '</p></div>'
        + '<div class="mirrorCard"><small>換個做法 · ' + esc(diagNew.label) + '</small><b style="color:#2c524c">' + esc(v.p2) + '</b><p style="font-size:13px;line-height:1.65;margin:4px 0 0">' + esc(tpl(diagNew.newGain, v)) + '</p></div></div>'
        + '<div class="gujiCard"><b>你常繞回來的那一圈（' + esc(arch.name) + '）</b><p>' + esc(ARCHETYPE_DREAM_LOOP[arch.key]) + '</p></div>'
        + '<div class="subBlockHead">三個半夜常問的事</div>'
        + qas.map(function (qa) { return '<div class="qaCard"><h4>' + esc(qa.q) + '</h4><p style="margin:4px 0 0;font-size:13px;line-height:1.72">' + esc(qa.a) + '</p></div>'; }).join("")
        + '<div class="subBlockHead">可以直接傳出去的三句話</div>'
        + (personalScript ? '<div class="phraseItem isPersonal"><small class="personalTag">對應「' + esc(v.p1) + '」</small><p style="margin:4px 0 0;font-size:13.5px;line-height:1.75">' + esc(personalScript.line) + '</p></div>' : "")
        + baseScripts.map(function (s) { return '<div class="phraseItem"><small style="color:#6f685a;font-size:11.5px">' + esc(s.ctx) + '</small><p style="margin:4px 0 0;font-size:13.5px;line-height:1.75">' + esc(s.line) + '</p></div>'; }).join("");

      var ch4 = '<div class="crossGrid">'
        + '<div class="crossCard"><small style="font-size:11.5px;color:#6f685a">八字 × 五行</small><b style="display:block;font-size:15px;margin:2px 0">日主 ' + esc(c.dayMaster) + '</b><p style="font-size:12.5px;margin:0;line-height:1.6">喜用 ' + esc((c.xiYong || [c.weak]).join("・")) + '，缺 ' + esc(c.weak) + '（可補 ' + esc(TASTE[c.weak]) + '）。剛好對上「' + esc(v.p1) + '」。</p></div>'
        + '<div class="crossCard"><small style="font-size:11.5px;color:#6f685a">占星 × 塔羅</small><b style="display:block;font-size:15px;margin:2px 0">' + esc(c.sun) + ' / ' + esc(c.tarot.soulCard.name) + '</b><p style="font-size:12.5px;margin:0;line-height:1.6">月亮 ' + esc(c.moon) + ' · 流年牌 ' + esc(c.tarot.yearCard.name) + '。提醒你留下「' + esc(v.take) + '」。</p></div>'
        + '<div class="crossCard"><small style="font-size:11.5px;color:#6f685a">易經 × 盧恩</small><b style="display:block;font-size:15px;margin:2px 0">' + esc(c.dreamHexagram.base.unicode + " " + c.dreamHexagram.base.name) + '</b><p style="font-size:12.5px;margin:0;line-height:1.6">→ ' + esc(c.dreamHexagram.changed.name) + ' · ' + esc(c.rune.glyph + " " + c.rune.nameZh) + '。陪你把「' + esc(v.p2) + '」做習慣。</p></div></div>'
        + '<div class="paceSyncCard"><small>剛剛那五回合的節奏</small><b>' + esc(pace.profile.title) + '（直接做 ' + pace.actCount + ' 次 ／ 先緩著 ' + pace.waitCount + ' 次）</b><p>' + esc(pace.profile.summary) + '<br>' + esc(pace.profile.chartSync) + '</p></div>'
        + '<p>三組對下來講的其實都是同一句：把「<b>' + esc(v.leave) + '</b>」放下吧。</p>';

      var metersHTML = '<div class="traitMeterWrap"><div class="subBlockHead" style="margin-top:0">五回合點出來的偏向</div>'
        + axes.map(function (ax) {
          var lLbl = ax.left === "禮讓體貼" ? "客氣忍讓" : ax.left === "先查規則" ? "先算清楚" : "等一下再看";
          var rLbl = ax.right === "直接劃界" ? "直接講開" : ax.right === "鬆手留白" ? "先放一邊" : "現在就處理";
          return '<div class="tmRow"><div class="tmHead"><span>' + esc(lLbl) + '</span><span class="tmBadge">' + esc(ax.tag) + ' · ' + ax.pct + '%</span><span>' + esc(rLbl) + '</span></div>'
            + '<div class="tmTrack"><div class="tmFill" style="width:' + ax.pct + '%;background:' + ax.color + '"></div></div></div>';
        }).join("") + '</div>';

      var keepsakeHTML = '<div class="tradeKeepsakeCard">'
        + '<img src="' + w.hostImg + '" alt="' + w.host + '" />'
        + '<div class="tkBody"><small>海關交換收據 · ' + esc(w.shortName) + '（' + esc(w.host) + '）</small>'
        + '<div class="tkSwap"><span class="tkLeave"><del>' + esc(v.leave) + '</del></span><span class="tkArrow" aria-hidden="true">⇄</span><span class="tkTake">' + esc(v.take) + '</span></div>'
        + '<p>明早做法：<b>' + esc(v.p4) + '</b></p></div></div>';

      var ch5 = '<div class="gujiCard"><b>你的通關風格：' + esc(arch.name) + '（' + esc(arch.badge) + '）</b><p>' + esc(arch.summary) + '</p></div>'
        + metersHTML
        + '<ul class="repTimeline">'
        + '<li><b>第一回合</b><span>' + esc(p0 ? (p0.tag + " · " + p0.memo) : "報到") + (p0 && p0.note ? '<br><em class="tlNote">海關備註：' + esc(p0.note) + '</em>' : "") + '</span></li>'
        + '<li><b>第二回合</b><span>' + esc(p1 ? (p1.tag + " · " + p1.memo) : "看夾層") + (p1 && p1.note ? '<br><em class="tlNote">海關備註：' + esc(p1.note) + '</em>' : "") + '</span></li>'
        + '<li><b>第三回合</b><span>' + esc(p2 ? p2.tag : "處理插曲") + (p2 && p2.note ? '<br><em class="tlNote">海關備註：' + esc(p2.note) + '</em>' : "") + '</span></li>'
        + '<li><b>銷毀箱</b><span>丟掉「' + esc(v.leave) + '」⇄ 拿走「' + esc(v.take) + '」</span></li>'
        + '<li><b>明早開始</b><span>' + esc(p4 ? p4.tag : "慢一點看手機") + (p4 && p4.note ? '<br><em class="tlNote">海關備註：' + esc(p4.note) + '</em>' : "") + '</span></li></ul>'
        + keepsakeHTML;

      var mr = c.annualTransit && c.annualTransit.monthlyRhythm || [];
      var curMIdx = Math.max(0, mr.findIndex(function (m) { return m.monthNum === (c.curMonth || 1); }));
      var selIdx = selectedMonthIdx >= 0 ? selectedMonthIdx : curMIdx;
      var seasons = DREAM_SEASONS[state.bag] || DREAM_SEASONS.rant;
      var threeY = DREAM_THREE_YEARS[state.bag] || DREAM_THREE_YEARS.rant;
      var dyCurRoast = c.activeDaYun ? (TENGOD_ROAST[c.activeDaYun.ganTenGod] || "這十年邊走邊調步調，記得休息。") : "";
      var dyNextRoast = c.nextDaYun ? (TENGOD_ROAST[c.nextDaYun.ganTenGod] || "下一段快接上了，行李先理輕一點。") : "";
      var peakSlowHTML = (ms.peak && ms.slow)
        ? '<div class="peakSlowGrid">'
          + '<div class="peakSlowCard isPeak"><small>比較順的月 · ' + esc(ms.peak.monthName) + '（' + ms.peakScore + ' 分）</small><p>這個月適合試著用「<b>' + esc(v.take) + '</b>」，處理一直放著的「<b>' + esc(v.p1) + '</b>」。</p></div>'
          + '<div class="peakSlowCard isSlow"><small>比較累的月 · ' + esc(ms.slow.monthName) + '（' + ms.slowScore + ' 分）</small><p>這個月記得多靠「<b>' + esc(v.p2) + '</b>」跟「<b>' + esc(v.p4) + '</b>」，別讓「<b>' + esc(v.leave) + '</b>」又冒出來。</p></div></div>'
        : "";
      var ch6 = (c.activeDaYun ? '<div class="daYunGrid"><div class="infoCard isAccent"><small>這十年（' + c.activeDaYun.startAge + '–' + c.activeDaYun.endAge + '歲）</small><b>' + esc(c.activeDaYun.ganZhi) + ' · ' + esc(c.activeDaYun.ganTenGod) + '</b><em>' + esc(dyCurRoast) + '</em></div>' + (c.nextDaYun ? '<div class="infoCard"><small>下十年（' + c.nextDaYun.startAge + '–' + c.nextDaYun.endAge + '歲）</small><b>' + esc(c.nextDaYun.ganZhi) + ' · ' + esc(c.nextDaYun.ganTenGod) + '</b><em>' + esc(dyNextRoast) + '</em></div>' : "") + '</div>' : "")
        + '<div class="subBlockHead">未來 12 個月「' + esc(bagObj().domainLabel) + '」（點圓點看那個月）</div>'
        + '<div id="monthCurveWrap">' + monthlyCurveSVG(c) + '</div>' + monthDetailHTML(c, selIdx)
        + peakSlowHTML
        + '<div class="seasonGrid">' + seasons.map(function (s) { return '<div class="seasonCard"><small>' + esc(s[0]) + '</small><p style="margin:3px 0 0;font-size:13px;line-height:1.6">' + esc(s[1]) + '</p></div>'; }).join("") + '</div>'
        + '<div class="gujiCard"><b>未來三年大概方向</b><p>' + c.nextYears.map(function (yr, i) { return yr + ' ' + esc(c.nextGz[i]) + '：' + esc(threeY[i]); }).join("<br>") + '</p></div>';

      var acts = getActionsList(key), doneCnt = countChecked(key);
      var pf = DREAM_PITFALLS[state.bag] || DREAM_PITFALLS.rant;
      var ch7 = '<p>點一下就能打勾，紀錄只存在這台裝置。做滿三件就滿不錯了。</p>'
        + '<div class="actProgHead"><span>進度：<b id="actProgText">' + doneCnt + ' / 7</b></span><span>' + (doneCnt >= 3 ? "已經過關" : "先做 3 件就好") + '</span></div>'
        + '<div class="actProgBar"><i id="actProgFill" style="width:' + Math.round((doneCnt / 7) * 100) + '%"></i></div>'
        + '<div class="actionCheckList">' + acts.map(function (a, i) {
          var on = !!state.checkedDays[key + "-" + i];
          return '<button type="button" class="actItem' + (on ? " done" : "") + '" data-day="' + i + '" aria-pressed="' + (on ? "true" : "false") + '"><span class="actBox" aria-hidden="true">' + (on ? "✓" : "") + '</span><span><span class="actDayTag">Day ' + (i + 1) + '</span>' + esc(a) + '</span></button>';
        }).join("") + '</div>'
        + '<div class="pitfallBox"><div class="subBlockHead">這週盡量別做的四件事</div><p><b>一：</b>' + esc(pf.d1) + '<br><b>二：</b>' + esc(pf.d2) + '<br><b>三：</b>' + esc(pf.d3) + '<br><b>四：</b>' + esc(tpl(diagOld.pitfall, v)) + '</p><div class="emergencyLine"><b>快破功時唸一下：</b>' + esc(pf.rescue) + '</div></div>';

      var closingText = tpl(ARCHETYPE_CLOSING[arch.key] || ARCHETYPE_CLOSING.balancer, v);
      var ch8 = '<div class="sealFrame"><p class="sealQuote">' + esc(closingText) + '</p><p class="signLine">第十三號枕頭入境處 · ' + esc(w.host) + '（' + esc(w.src) + '）</p></div>'
        + '<p style="text-align:center;font-size:13px;color:#6f685a;margin:10px 0 0">想看比較正式的版本，可以去 <a href="' + w.route + '" style="color:#2c524c;font-weight:700;text-decoration:underline">' + esc(w.routeLabel) + '</a>。</p>';

      var header = '<div class="rBrand" aria-label="GENSHU · 玄樞"><svg class="gMark" viewBox="0 0 40 40" aria-hidden="true"><use href="#genshuDreamMark"/></svg><b>GENSHU</b><span class="gDiv"></span><span>玄樞</span></div>'
        + '<div class="rShop">夢 境 海 關</div>'
        + '<p class="rSub">八 章 夢 境 通 關 報 告 · ' + esc(w.shortName) + '</p><hr>'
        + plateHTML(w, w.name + " · 已蓋「" + w.stamp + "」放行章");

      if (!state.unlocked) {
        $("receiptCard").innerHTML = header
          + '<div class="lockedBox"><div class="lbHead">精簡入境存根 · 隨時可蓋章解鎖完整八章<span class="freeTicketPaper">' + FREE_STAR_SVG + '<span>目前免費</span></span></div>'
          + '<p>' + esc(verdictText(key)) + '</p>'
          + '<p>銷毀：' + esc(getLeftItem(key)) + ' ｜ 帶走：' + esc(getTakeItem(key)) + '</p>'
          + '<button type="button" class="bigBtn ticketBtn" style="width:100%" data-open-ritual="1"><span class="ticketMain">按下印章・開啟八章報告</span><span class="ticketStub">目前免費</span></button></div>';
        $("shareBtn").style.display = "none";
        $("printBtn").style.display = "none";
        $("downloadBtn").style.display = "none";
        return;
      }

      $("receiptCard").innerHTML = header
        + '<div class="deepBox"><div class="lbHead">完整八章通關報告 · 已放行<span class="freeTicketPaper">' + FREE_STAR_SVG + '<span>目前免費</span></span></div>'
        + repNavHTML()
        + repSec("一", toc[0], ch1)
        + repSec("二", toc[1], buildCh2(key))
        + repSec("三", toc[2], ch3)
        + repSec("四", toc[3], ch4)
        + repSec("五", toc[4], ch5)
        + repSec("六", toc[5], ch6)
        + repSec("七", toc[6], ch7)
        + repSec("八", toc[7], ch8)
        + '</div>';
      $("shareBtn").style.display = "";
      $("printBtn").style.display = "";
      $("downloadBtn").style.display = "";
      $("downloadEpiBtn").style.display = "";
      attachScrollSpy();
    }

    function showReport(unlocked) {
      if (unlocked) { state.unlocked = true; state.done = true; saveProgress(); }
      syncBg(COUNTERS[tonightCounter()].img, COUNTERS[tonightCounter()].alt, false);
      setClock("01:28");
      renderReport();
      showScreen("receiptScreen");
    }

    function showEpilogue() {
      var key = tonightCounter(), w = COUNTERS[key];
      syncBg("/dream/dawn.webp", "清晨雲端陽台與金色飛行船", true);
      setClock("06:13");
      $("epiCard").innerHTML = '<div class="rBrand" aria-label="GENSHU · 玄樞"><svg class="gMark" viewBox="0 0 40 40" aria-hidden="true"><use href="#genshuDreamMark"/></svg><b>GENSHU</b><span class="gDiv"></span><span>玄樞</span></div>'
        + '<div class="rShop">登 機 證 存 根</div><p class="rSub">06:13 · 準 點 降 落</p><hr>'
        + '<div class="rStamp" style="color:' + w.color + ';border-color:' + w.color + '">' + w.stamp + '</div>'
        + '<h2>' + esc(w.shortName) + ' · ' + esc(computeArchetype(key).name) + '</h2>'
        + '<ul class="rList"><li><span>申報行李</span><span>' + esc(bagObj().label) + '</span></li>'
        + '<li><span>已銷毀</span><span>' + esc(getLeftItem(key)) + '</span></li>'
        + '<li><span>帶回現實</span><span>' + esc(getTakeItem(key)) + '</span></li>'
        + '<li><span>狀態筆記</span><span>' + esc(MOODS[state.mood].epi) + '</span></li></ul>';
      refreshPassportUI();
      showScreen("epiScreen");
    }

    /* ---------- 蓋章儀式 ---------- */
    function openRitual() {
      var key = tonightCounter(), w = COUNTERS[key];
      $("ritualImg").src = w.hostImg;
      $("ritualImg").alt = w.host;
      $("ritualText").textContent = w.host + "已經準備好印章了。點一下「准」，你的八章報告馬上出來。";
      $("sealBtn").classList.remove("opened");
      $("ritualGo").classList.remove("show");
      $("ritualHint").textContent = "點一下印章，在登機證上蓋章";
      $("ritual").classList.add("show");
    }
    function closeRitual() { $("ritual").classList.remove("show"); }

    /* ---------- 護照彈窗 ---------- */
    function openPassport() {
      var p = loadPassport(), grid = $("passportGrid"), bonus = $("passportBonus"), lead = $("passportLead");
      var keys = ["lost", "xray", "gate"], lit = 0;
      grid.innerHTML = keys.map(function (k) {
        var w = COUNTERS[k], rec = p.counters && p.counters[k];
        if (rec) lit++;
        return '<div class="passportItem' + (rec ? " lit" : "") + '"><img src="' + w.hostImg + '" alt="' + w.host + '" /><b>' + esc(w.shortName) + '</b>'
          + '<small>' + (rec ? ("蓋章於 " + esc(rec.date) + "<br>" + esc(rec.archetype || "")) : "尚未通過<br>歡迎下次來玩") + '</small>'
          + (rec ? '<button type="button" class="ppOpenBtn" data-pp-open="' + k + '">翻開報告</button>' : "") + '</div>';
      }).join("");
      lead.textContent = "目前已收集 " + lit + " / 3 枚動物官員章。紀錄只留在你的瀏覽器裡，不會上傳。";
      if (lit === 3) {
        bonus.hidden = false;
        bonus.innerHTML = "<b>隱藏頭等艙徽章 · 已解鎖！</b><br>你已經集滿鯨魚阿刻、紙鶴小摺與貓頭鷹莫比的三枚章！下次來雲端海關，自動享有全航廈 VIP 夢境禮遇。";
      } else { bonus.hidden = true; }
      var pCard = $("passportCard"); if (pCard) pCard.scrollTop = 0;
      $("passportModal").classList.add("show");
    }

    /* ---------- 3 款 Canvas 分享圖卡 ---------- */
    var imgCache = {};
    function loadImg(src) {
      if (imgCache[src]) return Promise.resolve(imgCache[src]);
      return new Promise(function (res) {
        var im = new Image();
        im.onload = function () { imgCache[src] = im; res(im); };
        im.onerror = function () { res(null); };
        im.src = src;
      });
    }
    function rrect(ctx, x, y, w, h, r) {
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }
    function wrapText(ctx, text, x, y, maxW, lh, maxL) {
      var chars = Array.from(String(text || "")), line = "", lines = [];
      for (var i = 0; i < chars.length; i++) {
        if (chars[i] === "\n") { lines.push(line); line = ""; continue; }
        var test = line + chars[i];
        if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = chars[i]; }
        else line = test;
      }
      if (line) lines.push(line);
      if (maxL && lines.length > maxL) { lines = lines.slice(0, maxL); lines[maxL - 1] = lines[maxL - 1].slice(0, -1) + "⋯"; }
      lines.forEach(function (l, idx) { ctx.fillText(l, x, y + idx * lh); });
      return y + lines.length * lh;
    }
    function drawMark(ctx, cx, cy, sz, dark) {
      var s = sz / 40;
      ctx.save(); ctx.translate(cx - sz / 2, cy - sz / 2); ctx.scale(s, s);
      if (typeof Path2D !== "undefined") {
        ctx.fillStyle = dark ? "#dfc79a" : "#3a6d66";
        ctx.fill(new Path2D(GENSHU_ENSO_D));
        ctx.fill(new Path2D(GENSHU_TAIJI_D));
        ctx.fillStyle = "#dc6046"; ctx.beginPath(); ctx.arc(21.55, 15.24, 2.22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = dark ? "#0b1622" : "#f8f3e6"; ctx.beginPath(); ctx.arc(18.45, 24.76, 1.70, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    function renderShareCanvas() {
      var cv = $("shareCanvas"); if (!cv || !state.chart) return;
      var ctx = cv.getContext("2d"); if (!ctx) return;
      var key = tonightCounter(), w = COUNTERS[key], c = state.chart, arch = computeArchetype(key);
      var tpl = shareTpl || "boarding";
      var W = 1080, H = tpl === "boarding" ? 1920 : 1350;
      cv.width = W; cv.height = H; cv.style.aspectRatio = W + " / " + H;
      loadImg(w.hostImg).then(function (art) {
        var v = ctxVars(key);
        var g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#0b1622"); g.addColorStop(0.6, "#102437"); g.addColorStop(1, "#09111b");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        if (tpl === "boarding") {
          var px = 86, py = 140, pw = W - 172, ph = H - 280;
          rrect(ctx, px, py, pw, ph, 28); ctx.fillStyle = "#f8f3e6"; ctx.fill(); ctx.strokeStyle = "#bd9a55"; ctx.lineWidth = 3; ctx.stroke();
          drawMark(ctx, W / 2 - 102, py + 84, 44, false);
          ctx.fillStyle = "#211e1b"; ctx.font = "600 32px Georgia, serif"; ctx.textAlign = "left"; ctx.fillText("GENSHU | 玄樞", W / 2 - 66, py + 96);
          ctx.textAlign = "center"; ctx.fillStyle = "#6f685a"; ctx.font = "500 28px 'Noto Sans TC', sans-serif";
          ctx.fillText("夢境海關 · 第 13 號枕頭登機證", W / 2, py + 154);
          if (art) { ctx.save(); rrect(ctx, W / 2 - 135, py + 196, 270, 270, 32); ctx.clip(); ctx.drawImage(art, W / 2 - 135, py + 196, 270, 270); ctx.restore(); }
          ctx.fillStyle = "#3a6d66"; ctx.font = "700 28px 'Noto Serif TC', serif"; ctx.fillText("GATE · " + w.shortName + "（" + w.host + "）", W / 2, py + 528);
          rrect(ctx, W / 2 - 260, py + 556, 520, 52, 26); ctx.fillStyle = "rgba(166,126,62,0.14)"; ctx.fill();
          ctx.fillStyle = "#5c4515"; ctx.font = "700 24px 'Noto Sans TC', sans-serif"; ctx.fillText("掃出卡點：" + v.p1, W / 2, py + 590);
          ctx.fillStyle = "#2e2412"; ctx.font = "700 34px 'Noto Serif TC', serif";
          var ny = wrapText(ctx, "「" + verdictText(key) + "」", W / 2, py + 672, pw - 110, 56, 6);
          var boxY = Math.max(ny + 54, py + ph - 500);
          ctx.textAlign = "left";
          ctx.fillStyle = "#8a5b1b"; ctx.font = "700 24px 'Noto Sans TC', sans-serif"; ctx.fillText("已銷毀", px + 70, boxY);
          ctx.fillStyle = "#3c362f"; ctx.font = "500 29px 'Noto Serif TC', serif"; wrapText(ctx, v.leave, px + 70, boxY + 46, pw - 140, 42, 2);
          ctx.fillStyle = "#3a6d66"; ctx.font = "700 24px 'Noto Sans TC', sans-serif"; ctx.fillText("帶回現實", px + 70, boxY + 138);
          ctx.fillStyle = "#211e1b"; ctx.font = "700 29px 'Noto Serif TC', serif"; wrapText(ctx, v.take, px + 70, boxY + 184, pw - 140, 42, 2);
          ctx.textAlign = "center";
          rrect(ctx, W / 2 - 195, py + ph - 208, 390, 62, 31); ctx.fillStyle = "#3a6d66"; ctx.fill();
          ctx.fillStyle = "#f8f5ee"; ctx.font = "700 27px 'Noto Sans TC', sans-serif"; ctx.fillText(arch.name + " · " + c.rune.glyph, W / 2, py + ph - 168);
          ctx.fillStyle = "#6f685a"; ctx.font = "500 24px Georgia, serif"; ctx.fillText("genshu.app/dream", W / 2, py + ph - 82);
        } else if (tpl === "xray") {
          rrect(ctx, 56, 56, W - 112, H - 112, 28); ctx.strokeStyle = "rgba(143,208,194,0.55)"; ctx.lineWidth = 3; ctx.stroke();
          drawMark(ctx, 136, 126, 48, true);
          ctx.fillStyle = "#8fd0c2"; ctx.font = "600 30px Georgia, serif"; ctx.textAlign = "left"; ctx.fillText("DREAM X-RAY · 行李透視單", 180, 137);
          ctx.fillStyle = "#f7f2e8"; ctx.font = "700 42px 'Noto Serif TC', serif"; ctx.fillText(bagObj().itemName, 96, 236);
          var rows = [
            ["今晚五回合掃描軌跡", v.p0 + " → " + v.p1, "應對：" + v.p2 + "（" + arch.name + "）"],
            ["靈魂塔羅牌", c.tarot.soulCard.name + " (" + c.tarot.soulCard.roman + ")", c.tarot.soulCard.element + "元素 · " + c.tarot.soulCard.astro],
            ["流年塔羅牌", c.tarot.yearCard.name + " (" + c.tarot.yearCard.roman + ")", c.curYear + " 年潛意識主軸"],
            ["星盤底色", "太陽 " + c.sun + " · 月亮 " + c.moon, c.rising ? "上升 " + c.rising : "未填出生時辰"],
          ];
          rows.forEach(function (r, idx) {
            var ry = 292 + idx * 212;
            rrect(ctx, 96, ry, W - 192, 184, 22); ctx.fillStyle = idx === 0 ? "rgba(233,185,110,0.12)" : "rgba(143,208,194,0.08)"; ctx.fill();
            ctx.strokeStyle = idx === 0 ? "rgba(233,185,110,0.52)" : "rgba(143,208,194,0.4)"; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = idx === 0 ? "#e9b96e" : "#8fd0c2"; ctx.font = "500 24px 'Noto Sans TC', sans-serif"; ctx.fillText(r[0], 132, ry + 50);
            ctx.fillStyle = "#f7f2e8"; ctx.font = "700 34px 'Noto Serif TC', serif"; wrapText(ctx, r[1], 132, ry + 106, W - 264, 42, 1);
            ctx.fillStyle = "#dfc79a"; ctx.font = "500 24px 'Noto Sans TC', sans-serif"; wrapText(ctx, r[2], 132, ry + 150, W - 264, 34, 1);
          });
          ctx.fillStyle = "#a6b2c2"; ctx.font = "500 26px Georgia, serif"; ctx.textAlign = "center"; ctx.fillText("GENSHU 五大確定性引擎 · genshu.app/dream", W / 2, H - 96);
        } else {
          rrect(ctx, 56, 56, W - 112, H - 112, 28); ctx.strokeStyle = "rgba(233,185,110,0.5)"; ctx.lineWidth = 3; ctx.stroke();
          drawMark(ctx, 136, 126, 48, true);
          ctx.fillStyle = "#e9b96e"; ctx.font = "600 30px Georgia, serif"; ctx.textAlign = "left"; ctx.fillText("PARALLEL UNIVERSE · 平行宇宙對照卡", 180, 137);
          ctx.textAlign = "center";
          ctx.fillStyle = "#f7f2e8"; ctx.font = "700 96px serif"; ctx.fillText(c.dreamHexagram.base.unicode + "  →  " + c.dreamHexagram.changed.unicode, W / 2, 370);
          ctx.fillStyle = "#e9b96e"; ctx.font = "700 42px 'Noto Serif TC', serif"; ctx.fillText(c.dreamHexagram.base.name + "  變  " + c.dreamHexagram.changed.name, W / 2, 456);
          ctx.fillStyle = "#d7dce3"; ctx.font = "500 28px 'Noto Sans TC', sans-serif"; ctx.fillText("第 " + c.dreamHexagram.movingLine + " 爻動 · 平行宇宙航線切換", W / 2, 514);
          rrect(ctx, 140, 584, W - 280, 250, 24); ctx.fillStyle = "rgba(180,192,238,0.1)"; ctx.fill(); ctx.strokeStyle = "rgba(180,192,238,0.45)"; ctx.stroke();
          ctx.fillStyle = "#b4c0ee"; ctx.font = "700 72px serif"; ctx.fillText(c.rune.glyph, W / 2, 686);
          ctx.fillStyle = "#f7f2e8"; ctx.font = "700 34px 'Noto Serif TC', serif"; ctx.fillText("本命盧恩 · " + c.rune.nameZh + "（" + c.rune.nameEn + "）", W / 2, 752);
          ctx.fillStyle = "#d7dce3"; ctx.font = "500 26px 'Noto Sans TC', sans-serif"; ctx.fillText(c.rune.keywords.join(" · "), W / 2, 800);
          ctx.fillStyle = "#e9b96e"; ctx.font = "700 31px 'Noto Serif TC', serif"; wrapText(ctx, "「" + c.dreamHexagram.changed.plainMeaning + "」", W / 2, 926, W - 200, 48, 2);
          rrect(ctx, 110, 1020, W - 220, 146, 20); ctx.fillStyle = "rgba(58,109,102,0.22)"; ctx.fill(); ctx.strokeStyle = "rgba(143,208,194,0.45)"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = "#8fd0c2"; ctx.font = "700 23px 'Noto Sans TC', sans-serif"; ctx.fillText("銷毀  ⇄  帶回現實", W / 2, 1068);
          ctx.fillStyle = "#f7f2e8"; ctx.font = "500 25px 'Noto Sans TC', sans-serif"; wrapText(ctx, v.leave + "  ⇄  " + v.take, W / 2, 1118, W - 280, 36, 2);
          ctx.fillStyle = "#a6b2c2"; ctx.font = "500 26px Georgia, serif"; ctx.fillText("GENSHU 確定性實算 · genshu.app/dream", W / 2, H - 96);
        }
      });
    }
    function openShare() {
      if (!state.chart) { openBirth("verdictScreen"); return; }
      var modal = $("shareModal"), card = $("shareCard");
      modal.classList.add("show");
      if (card) card.scrollTop = 0;
      root.querySelectorAll("[data-share-tpl]").forEach(function (b) {
        var on = b.getAttribute("data-share-tpl") === shareTpl;
        b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false");
      });
      renderShareCanvas();
    }

    /* ---------- 城市選單與星塵粒子 ---------- */
    (function hydrateCities() {
      var sel = $("birthPlace"), cities = window.__genshuDreamBridge && window.__genshuDreamBridge.cities;
      if (!sel || !cities || !cities.length) return;
      sel.innerHTML = cities.map(function (c) { return '<option value="' + c.index + '">' + esc(c.name) + '</option>'; }).join("");
    })();

    (function startDust() {
      var cv = $("dustFx"); if (!cv || reducedMotion()) return;
      var ctx = cv.getContext("2d"); if (!ctx) return;
      var W = 0, H = 0, pts = [];
      function resize() {
        var r = stageEl ? stageEl.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
        W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
        cv.width = W; cv.height = H;
      }
      resize(); window.addEventListener("resize", resize, { signal: sig });
      for (var i = 0; i < 36; i++) pts.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 1.8, vy: 0.0003 + Math.random() * 0.0006, a: 0.25 + Math.random() * 0.45 });
      function tick() {
        if (sig.aborted) return;
        ctx.clearRect(0, 0, W, H);
        pts.forEach(function (p) {
          p.y -= p.vy; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
          ctx.fillStyle = "rgba(233,185,110," + p.a + ")";
          ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2); ctx.fill();
        });
        dustRaf = requestAnimationFrame(tick);
      }
      dustRaf = requestAnimationFrame(tick);
    })();

    /* ---------- 雲端風聲（Web Audio） ---------- */
    $("soundBtn").addEventListener("click", function () {
      if (!audio.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        audio.ctx = new AC();
        var len = audio.ctx.sampleRate * 2, buf = audio.ctx.createBuffer(1, len, audio.ctx.sampleRate), data = buf.getChannelData(0), last = 0;
        for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; last = (last + 0.015 * w) / 1.015; data[i] = last * 2.5; }
        var src = audio.ctx.createBufferSource(); src.buffer = buf; src.loop = true;
        var f = audio.ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 620;
        audio.gain = audio.ctx.createGain(); audio.gain.gain.value = 0;
        src.connect(f); f.connect(audio.gain); audio.gain.connect(audio.ctx.destination); src.start();
      }
      audio.ctx.resume(); audio.on = !audio.on;
      audio.gain.gain.linearRampToValueAtTime(audio.on ? 0.12 : 0, audio.ctx.currentTime + 0.6);
      this.classList.toggle("on", audio.on);
      this.setAttribute("aria-pressed", audio.on ? "true" : "false");
    }, { signal: sig });

    /* ---------- 事件綁定 ---------- */
    $("enterBtn").addEventListener("click", function () { state.prologue = 0; renderPrologue(); }, { signal: sig });
    $("proMetaBack").addEventListener("click", function () { if (state.prologue > 0) { state.prologue--; renderPrologue(); } else showScreen("coverScreen"); }, { signal: sig });
    $("proSkip").addEventListener("click", openLobby, { signal: sig });
    $("proNext").addEventListener("click", function () { if (state.prologue === 0) { state.prologue = 1; renderPrologue(); } else if (state.counter) openCounter(state.counter); else openLobby(); }, { signal: sig });
    $("lobbyBack").addEventListener("click", function () { state.prologue = 1; renderPrologue(); }, { signal: sig });
    $("dawnBtn").addEventListener("click", showEpilogue, { signal: sig });
    $("backBtn").addEventListener("click", openLobby, { signal: sig });
    $("scenePrev").addEventListener("click", function () { if (state.scene > 0) { state.scene--; renderScene(); } }, { signal: sig });
    $("line").addEventListener("click", function () { if (!typingDone) { clearInterval(typingTimer); $("line").textContent = typingFull; typingDone = true; $("typeHint").style.display = "none"; } }, { signal: sig });
    $("nextBtn").addEventListener("click", function () { if (state.scene < 4) { state.scene++; renderScene(); } else openBirth("storyScreen"); }, { signal: sig });
    $("birthBack").addEventListener("click", function () { showScreen(state.birthOrigin || "lobbyScreen"); }, { signal: sig });
    $("birthSkip").addEventListener("click", openLobby, { signal: sig });
    $("shichenToggle").addEventListener("click", function () {
      var ti = $("birthTime"), sh = $("birthShichen"), toS = sh.hidden;
      sh.hidden = !toS; ti.hidden = toS;
      this.textContent = toS ? "改填精確時間" : "改選十二時辰";
    }, { signal: sig });
    $("birthShichen").addEventListener("change", function () { $("birthTime").value = this.value || ""; }, { signal: sig });
    $("applyStudioBtn").addEventListener("click", function () {
      var prof = window.__genshuDreamBridge && window.__genshuDreamBridge.readStudioProfile();
      if (!prof) return;
      $("birthDate").value = prof.date; $("birthTime").value = prof.time || ""; $("birthPlace").value = String(prof.cityIdx);
      state.gender = prof.gender;
      root.querySelectorAll("#genderChips .chip").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-gender") === prof.gender); });
      showToast("已帶入你的玄樞本機命盤");
    }, { signal: sig });

    $("birthGo").addEventListener("click", function () {
      var d = $("birthDate").value;
      if (!d) { $("birthErr").style.display = "block"; $("birthDate").focus(); return; }
      $("birthErr").style.display = "none";
      var t = $("birthTime").value || "";
      var ci = Number($("birthPlace").value) || 0;
      var cities = (window.__genshuDreamBridge && window.__genshuDreamBridge.cities) || [];
      var place = (cities[ci] && cities[ci].shortName) || "台北";
      var picksSig = getPicks(tonightCounter()).map(function (p) { return p.idx; }).join("");
      var btn = this; btn.disabled = true; btn.textContent = "海關翻查檔案中⋯";
      window.__genshuDreamChart({ date: d, time: t, place: place, cityIdx: ci, gender: state.gender, contraband: state.bag, picksSig: picksSig })
        .then(function (chart) {
          state.chart = chart; state.done = true; selectedMonthIdx = -1;
          if ($("syncStudioChk").checked && window.__genshuDreamBridge) {
            window.__genshuDreamBridge.syncToStudioProfile({ date: d, time: t, cityIdx: ci, gender: state.gender });
          }
          syncLobby(); showVerdict();
        })
        .catch(function () { showToast("讀取命盤失敗，請再試一次"); })
        .finally(function () { btn.disabled = false; btn.textContent = "遞交護照 · 聽海關判決"; });
    }, { signal: sig });

    $("verdictBack").addEventListener("click", function () { openBirth("verdictScreen"); }, { signal: sig });
    $("verdictDeep").addEventListener("click", openRitual, { signal: sig });
    $("verdictReceipt").addEventListener("click", function () { state.unlocked = false; showReport(false); }, { signal: sig });
    $("verdictShareBtn").addEventListener("click", openShare, { signal: sig });
    $("receiptBack").addEventListener("click", showVerdict, { signal: sig });
    $("receiptNext").addEventListener("click", showEpilogue, { signal: sig });
    $("shareBtn").addEventListener("click", openShare, { signal: sig });
    $("epiShareBtn").addEventListener("click", openShare, { signal: sig });
    $("printBtn").addEventListener("click", function () { window.print(); }, { signal: sig });
    $("copyBtn").addEventListener("click", function () {
      var txt = "【GENSHU 夢境海關】" + COUNTERS[tonightCounter()].shortName + "\n" + verdictText(tonightCounter()) + "\n銷毀：" + getLeftItem(tonightCounter()) + "\n帶回：" + getTakeItem(tonightCounter());
      navigator.clipboard && navigator.clipboard.writeText(txt).then(function () { showToast("已複製通關摘要"); });
    }, { signal: sig });
    $("copyEpiBtn").addEventListener("click", function () {
      var txt = "【夢境海關登機證】" + COUNTERS[tonightCounter()].shortName + " · " + computeArchetype(tonightCounter()).name + "\n" + verdictText(tonightCounter());
      navigator.clipboard && navigator.clipboard.writeText(txt).then(function () { showToast("已複製登機證"); });
    }, { signal: sig });
    $("downloadBtn").addEventListener("click", function () {
      var blob = new Blob([$("receiptCard").innerText], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "夢境海關-八章報告.txt"; a.click();
    }, { signal: sig });
    $("downloadEpiBtn").addEventListener("click", function () {
      var blob = new Blob([$("epiCard").innerText], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "夢境海關-登機證.txt"; a.click();
    }, { signal: sig });
    $("epiBack").addEventListener("click", function () { showReport(state.unlocked); }, { signal: sig });
    $("epiLobbyBtn").addEventListener("click", openLobby, { signal: sig });
    $("againBtn").addEventListener("click", function () {
      state.counter = null;
      state.done = false;
      state.scene = 0;
      state.picks = { lost: [], xray: [], gate: [] };
      state.unlocked = false;
      state.checkedDays = {};
      selectedMonthIdx = -1;
      openLobby();
    }, { signal: sig });

    $("sealBtn").addEventListener("click", function () {
      this.classList.add("opened");
      $("ritualHint").textContent = "黃銅放行章落下！可以翻開報告啦。";
      $("ritualGo").classList.add("show");
    }, { signal: sig });
    $("ritualGo").addEventListener("click", function () { closeRitual(); showReport(true); }, { signal: sig });
    $("ritualBack").addEventListener("click", function () { closeRitual(); state.unlocked = false; showReport(false); }, { signal: sig });
    $("ritualX").addEventListener("click", closeRitual, { signal: sig });

    $("resumeReportBtn").addEventListener("click", function () { var p = loadPassport(); if (p.last) restoreSnapshot(p.last); }, { signal: sig });
    $("openPassportBtn").addEventListener("click", openPassport, { signal: sig });
    $("topPassportBtn").addEventListener("click", openPassport, { signal: sig });
    $("epiPassportBtn").addEventListener("click", openPassport, { signal: sig });
    $("passportCloseX").addEventListener("click", function () { $("passportModal").classList.remove("show"); }, { signal: sig });
    $("passportCloseBtn").addEventListener("click", function () { $("passportModal").classList.remove("show"); }, { signal: sig });
    $("passportDim").addEventListener("click", function () { $("passportModal").classList.remove("show"); }, { signal: sig });
    $("shareCloseX").addEventListener("click", function () { $("shareModal").classList.remove("show"); }, { signal: sig });
    $("shareCloseBtn").addEventListener("click", function () { $("shareModal").classList.remove("show"); }, { signal: sig });
    $("shareDim").addEventListener("click", function () { $("shareModal").classList.remove("show"); }, { signal: sig });
    $("shareDownloadBtn").addEventListener("click", function () {
      var a = document.createElement("a"); a.href = $("shareCanvas").toDataURL("image/png");
      a.download = "夢境海關-" + shareTpl + ".png"; document.body.appendChild(a); a.click(); a.remove();
      showToast("已下載 PNG 夢境圖卡");
    }, { signal: sig });

    /* 事件委派 */
    document.addEventListener("click", function (e) {
      if (!root.contains(e.target)) return;
      var proC = e.target.closest("[data-pro-idx]");
      if (proC) {
        var pi = Number(proC.getAttribute("data-pro-idx"));
        state.prologuePick[state.prologue] = pi;
        var ch = PROLOGUE[state.prologue].choices[pi];
        if (ch.bag) state.bag = ch.bag;
        if (ch.counter) state.counter = ch.counter;
        renderPrologue(); return;
      }
      var doorBtn = e.target.closest(".door[data-counter]");
      if (doorBtn) { openCounter(doorBtn.getAttribute("data-counter")); return; }
      var scBtn = e.target.closest("[data-sc-idx]");
      if (scBtn) {
        var key = tonightCounter(), si = Number(scBtn.getAttribute("data-sc-idx"));
        var scData = buildScene(key, state.scene), chosen = scData.choices[si];
        state.picks[key][state.scene] = chosen;
        state.picks[key] = state.picks[key].slice(0, state.scene + 1);
        renderScene(); return;
      }
      var chip = e.target.closest(".chip");
      if (chip) {
        if (chip.hasAttribute("data-mood")) { state.mood = chip.getAttribute("data-mood"); state.moodChosen = true; root.querySelectorAll("#moodChips .chip").forEach(function (x) { x.classList.toggle("on", x === chip); }); }
        else if (chip.hasAttribute("data-bag")) { state.bag = chip.getAttribute("data-bag"); root.querySelectorAll("#bagChips .chip").forEach(function (x) { x.classList.toggle("on", x === chip); }); }
        else if (chip.hasAttribute("data-gender")) { state.gender = chip.getAttribute("data-gender"); root.querySelectorAll("#genderChips .chip").forEach(function (x) { x.classList.toggle("on", x === chip); }); }
        return;
      }
      var openR = e.target.closest("[data-open-ritual]");
      if (openR) { openRitual(); return; }
      var repB = e.target.closest("[data-rep]");
      if (repB) {
        var idx = repB.getAttribute("data-rep"), sec = $("repSec" + idx);
        if (sec) scrollReportTo(sec);
        return;
      }
      var mn = e.target.closest(".monthNode");
      if (mn) {
        selectedMonthIdx = Number(mn.getAttribute("data-month-idx"));
        var wrap = $("monthCurveWrap"), det = $("monthDetailCard");
        if (wrap) wrap.innerHTML = monthlyCurveSVG(state.chart);
        if (det) det.outerHTML = monthDetailHTML(state.chart, selectedMonthIdx);
        return;
      }
      var act = e.target.closest("[data-day]");
      if (act) {
        var wk = tonightCounter(), dk = wk + "-" + act.getAttribute("data-day");
        state.checkedDays[dk] = !state.checkedDays[dk];
        var on = !!state.checkedDays[dk];
        act.classList.toggle("done", on); act.setAttribute("aria-pressed", on ? "true" : "false");
        act.querySelector(".actBox").textContent = on ? "✓" : "";
        var cnt = countChecked(wk);
        if ($("actProgText")) $("actProgText").textContent = cnt + " / 7";
        if ($("actProgFill")) $("actProgFill").style.width = Math.round((cnt / 7) * 100) + "%";
        saveProgress(); return;
      }
      var pp = e.target.closest("[data-pp-open]");
      if (pp) {
        var pData = loadPassport(), rec = pData.counters && pData.counters[pp.getAttribute("data-pp-open")];
        if (rec && rec.snap) { $("passportModal").classList.remove("show"); restoreSnapshot(rec.snap); }
        return;
      }
      var stTab = e.target.closest("[data-share-tpl]");
      if (stTab) {
        shareTpl = stTab.getAttribute("data-share-tpl") || "boarding";
        root.querySelectorAll("[data-share-tpl]").forEach(function (b) {
          var on2 = b === stTab; b.classList.toggle("on", on2); b.setAttribute("aria-selected", on2 ? "true" : "false");
        });
        renderShareCanvas();
      }
    }, { signal: sig });

    syncBg("/dream/cover.webp", "雲端夢境海關第十三號枕頭入境處", false);
    refreshPassportUI();

    return function cleanup() {
      ac.abort();
      clearInterval(typingTimer);
      clearTimeout(toastTimer);
      if (dustRaf) cancelAnimationFrame(dustRaf);
      if (repSpy) repSpy.disconnect();
      if (audio.ctx) { try { audio.ctx.close(); } catch (e) {} }
    };
  };
})();
