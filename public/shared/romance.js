/* GENSHU 深夜戀愛養成：日常委託 + 情緒對話 + 記憶回收（第 1+2 批）
   劇本資料化：加劇情只加 SCENES 節點，不改引擎。
   紅線：不給判語（沒生辰不判）、好感只進不退、不用數字分數、斷簽不催。 */
(function () {
  "use strict";
  var KEY = "genshu-romance-v1";
  var CHARS = {
    azhao: { name: "阿灶", place: "深夜食堂", img: "/night/host-diner.webp", tag: "嘴硬心軟 · 記得你不吃什麼" },
    xie: { name: "謝觀瀾", place: "夜行列車", img: "/night/host-train.webp", tag: "年上從容 · 收藏舊車票" },
    shen: { name: "沈青瓷", place: "屋頂溫室", img: "/night/host-obs.webp", tag: "安靜準確 · 跟植物說話" }
  };
  var STAGES = ["初見", "熟客", "交心", "特別的人"];
  /* 每幕：line 開場、choices 三情緒（誠實/逞強/沉默）、reply 對應回應、memory 可選記憶旗標 */
  var SCENES = {
    azhao: [
      { id: "rain", line: "你來啦。今天外面雨很大喔，騎樓都積水了。", choices: ["淋濕了", "還好，有傘", "（不說話，把傘靠在門邊）"], replies: ["……坐下。毛巾在那邊，自己拿。湯馬上好。", "傘放門口那個桶，別滴到地板。……算了，滴就滴吧，我拖。", "好，不說話也行。先喝湯，話等湯喝完再說。"] },
      { id: "cilantro", line: "先問清楚，免得我又猜錯：香菜，你吃不吃？", choices: ["不吃，拜託不要", "可以，多一點", "（搖頭）"], replies: ["好，記住了。以後你的碗裡不會出現那個東西，我保證。", "好，多一點。難得遇到同好，今晚的湯多給你一勺。", "搖頭就是不要。記住了，不用解釋。"], memory: ["cilantro-no", "cilantro-yes", "cilantro-no"] },
      { id: "sweet", line: "剛才有個客人說，雨天的蘿蔔比較甜。我覺得是唬爛的。你喝喝看，告訴我是不是真的。", choices: ["真的比較甜", "你被唬了", "再一碗"], replies: ["……真的？那我明天也等下雨再煮。你這句話，我記帳上了。", "我就知道。還是你老實，湯多給你一點。", "……好。這句話比誇我還好聽。"] },
      { id: "salt", line: "跟你說個秘密，我今天把鹽放成糖了。客人還說好吃，我到現在還在想他是不是在安慰我。", choices: ["他是真的覺得好吃", "你也有失手的時候", "（笑出來）"], replies: ["……你這個人，講話怎麼這麼好聽。吃飯吧，我請你一顆滷蛋。", "有啊，失手才像人。你不也一樣，別裝了。", "笑就對了。笑完把湯喝完，不准剩。"] },
      { id: "late", line: "末班捷運都過了你還在外面。……不是管你，是湯還剩一碗，丟掉可惜。", choices: ["那我幫你解決", "其實我睡不著", "（坐下）"], replies: ["好，解決它。吃完我陪你走到巷口，路燈還亮著。", "睡不著就坐著。店裡沒人趕你，天亮再說。", "坐就對了。什麼都不用說，我煮我的，你發你的呆。"] },
      { id: "menu", line: "明天想換菜單。你說，深夜的人最想吃什麼？", choices: ["熱湯麵", "白飯配滷肉", "你煮的都好"], replies: ["湯麵好，明天試。你來試吃，不好吃不收錢。", "滷肉要燉三小時。……行，為了你這句話，我燉。", "……這種話不能亂講，我會當真的。"] },
      { id: "tired", line: "你今天臉色不太好。先說好，我不是關心你，是怕你倒在我店裡我要負責。", choices: ["今天真的很累", "我沒事啦", "（趴在桌上）"], replies: ["累就吃。吃完趴一下，我把燈調暗，不吵你。", "沒事的人不會半夜來喝湯。……好，你說沒事就沒事，湯照喝。", "趴吧。桌子我剛擦過。睡著也沒關係，我打烊前叫你。"] },
      { id: "bowl", line: "打烊後我都一個人吃員工餐，會多擺一副碗筷。……給還沒回來的人。你覺得怪嗎？", choices: ["不怪，很溫柔", "那個人會回來的", "（把碗筷擺正）"], replies: ["……溫柔什麼。吃你的飯，話那麼多。", "借你吉言。今晚這碗，我多放一塊肉。", "……你這個人。好，今晚這副碗筷，是你的了。"] },
      { id: "onigiri", line: "便利商店新出的飯糰你吃了沒？隔壁小弟說超好吃，我不信超商能贏我。", choices: ["吃了，真的不錯", "沒你煮的好吃", "明天買給你吃"], replies: ["……真的？那我明天去買來研究。知己知彼。", "這句話我收下了。今晚的湯，免費。", "買給我？……好，我等你。不要買到過期的。"] },
      { id: "quiet", line: "今晚店裡很安靜。安靜到我聽得到冰箱的聲音。你陪我坐一下，什麼都不用做。", choices: ["好，陪你", "我也喜歡安靜", "（點頭）"], replies: ["……謝謝。這句話我不會說第二次，你記好。", "那我們是同類。安靜的人，湯都喝得比較慢。", "點頭就夠了。有些話，不用說出口也算數。"] }
    ],
    xie: [
      { id: "window", line: "今天不想說話？", choices: ["嗯", "沒有啦", "（看窗外）"], replies: ["好。那我們安靜坐著，站到了我叫你。", "沒有就好。那我說，你聽。剛才那站，有個人抱著一束花跑進來。", "好，那我們看同一邊。……那棟樓的燈，一格一格熄掉，像有人在說晚安。"] },
      { id: "ticket", line: "我收藏舊車票，每張背後寫一句沒說出口的話。這張，寫的是「下次見」。", choices: ["那個人後來見到了嗎", "我也有一句沒說出口", "（把票還給他）"], replies: ["見到了。在三年後的同一班車上。所以票要留著，話也是。", "那就先寫在票背後。說不出口的，先讓紙替你記著。", "謝謝你沒追問。有些票，握著就好。"] },
      { id: "station", line: "下一站是個沒什麼人的小站。我每次經過都想，下車的人是回家，還是逃跑？", choices: ["回家吧", "逃跑也是一種回家", "（聳肩）"], replies: ["嗯，回家。這個答案，我喜歡。", "……這句話，比我收藏的票還好。我記下來了。", "聳肩也是一種答案。車還在走，不急著決定。"] },
      { id: "sleep", line: "剛才我不小心睡著了。……頭有沒有靠到你？", choices: ["有，三秒", "沒有啦", "（笑）"], replies: ["三秒。……那三秒，我夢到你了。不好意思，也謝謝你沒推開。", "沒有就好。……其實有一點失望，這句話你當沒聽到。", "笑什麼。……好吧，我也笑了。"] },
      { id: "rain2", line: "車窗上有雨。每一滴都在往後跑，只有我們往前。你在想什麼？", choices: ["在想明天", "什麼都沒想", "在想你剛才說的話"], replies: ["明天還沒到站。今晚先坐好，茶我幫你倒。", "什麼都沒想，是最難得的狀態。保持住。", "……那我以後說話要更小心了。每一句都有人記著。"] },
      { id: "seat", line: "這個位置靠窗、避風、離門不遠。我每次都留著。……今天起，它有名字了，叫你的位置。", choices: ["那我以後都坐這", "不用啦，太客氣", "（坐下）"], replies: ["好。車票打孔的時候，我會多看一眼這個位置有沒有人。", "客氣什麼。位置留給想留的人，是我的自由。", "坐下就對了。這個位置，從今天起認人了。"] },
      { id: "miss", line: "錯過的站，你會回頭嗎？", choices: ["會，想辦法回去", "不會，往前看", "看那一站值不值得"], replies: ["回頭的人，心裡有放不下的東西。那不是壞事。", "往前看的人，票根通常最乾淨。我羨慕，也替你留一張回程票。", "值得才回頭。……你比我年輕的時候清醒。"] },
      { id: "tea", line: "車上只有粗茶。你喝慣了好茶，可能會嫌。", choices: ["粗茶也好喝", "你泡的都可以", "（雙手接過）"], replies: ["粗茶配夜車，剛剛好。你懂。", "……這種話，在列車上說，會讓人記很久的。", "雙手接茶的人，心是穩的。慢慢喝，不燙了。"] },
      { id: "light", line: "你看，遠處那盞燈。每次經過它都亮著，像在等誰。我猜，等的人就是你這種半夜不睡的。", choices: ["那我今晚被等到了", "它等的是你吧", "（看著燈）"], replies: ["被等到的人，今晚可以安心一點。", "……等我？那我更不能遲到了。謝謝你這句話。", "看著就好。有些燈，不用說話就懂。"] },
      { id: "end", line: "快到終點站了。下車前，有什麼想留下的嗎？", choices: ["留一句話給你", "留個位置給我", "（搖頭，笑）"], replies: ["說吧，我寫在票背後。這張票，我不丟。", "位置本來就是你的。下次上車，直接坐。", "搖頭又笑，是最難忘的道別。明天見。"] }
    ],
    shen: [
      { id: "stars", line: "你今天的星星有點吵。先坐，我泡茶。", choices: ["星星也會吵？", "那就麻煩你了", "（坐下）"], replies: ["會。煩惱多的人，星星就吵。喝口茶，它們會安靜一點。", "不麻煩。茶泡好了，溫度剛好，不燙口。", "坐好。窗邊那盆是你的位置，葉子朝著你。"] },
      { id: "plant", line: "選一盆吧。選了，它就是你的，我幫你照顧，你偶爾來看它。", choices: ["選開花的", "選綠葉的", "你幫我選"], replies: ["開花的要等。你願意等，這很好。我把它放窗邊最好的位置。", "綠葉的耐看，也耐等。像你。……這句話是誇獎。", "那我選這盆。它不吵，慢慢長。跟你很像。"], memory: ["plant-flower", "plant-leaf", "plant-chosen"] },
      { id: "talk", line: "……被你聽到了。我剛才在跟植物說話。它們不會回嘴，是很好的聽眾。", choices: ["我也可以當聽眾", "你都跟它們說什麼", "（假裝沒聽到）"], replies: ["你比植物好，你會回應。……那以後，我也跟你說。", "說天氣，說客人，說……今天有個人，星星很吵但人很好。", "謝謝你的體貼。這杯茶，多給你一片葉子。"] },
      { id: "umbrella", line: "下雨了。我多留了一把傘，傘柄上刻了字。你看看，是不是你的名字縮寫。", choices: ["真的是我的", "你什麼時候刻的", "（握住傘柄）"], replies: ["是你的。下雨天，你不用淋雨回去。", "上次你淋濕來的那天。……我記性很好，尤其是關於你的。", "握好。傘是你的了，雨停了也不用還。"] },
      { id: "moon", line: "今晚月亮很圓。植物在月光下長得比較快，人也是。你最近，有沒有長大一點？", choices: ["有，慢慢在變好", "好像沒有", "（抬頭看月亮）"], replies: ["慢慢變好，就是最快的速度。我看得出來。", "沒有也沒關係。冬天是休息的季節，春天會來的。", "看月亮的人，心會靜下來。陪你看一會兒。"] },
      { id: "water", line: "幫我澆花好嗎？左邊那盆渴了，右邊那盆昨天澆過，別澆錯。", choices: ["澆左邊", "澆右邊", "兩盆都澆一點"], replies: ["對了。你記得我說的話，這比澆對水更讓我開心。", "……澆錯了。不過沒關係，它不會生氣，我也不會。下次記得就好。", "兩邊都照顧的人，心很軟。水量剛好，謝謝你。"] },
      { id: "quiet2", line: "溫室裡很安靜，只有水滴的聲音。你喜歡安靜嗎？", choices: ["喜歡", "太安靜會想太多", "跟你在一起就好"], replies: ["那這裡就是你的地方。隨時來，不用敲門。", "想太多就看植物。它們想得很少，長得很好。", "……這句話，我收進心裡了。今晚的茶，是甜的。"] },
      { id: "seed", line: "這顆種子給你。種不種隨你，種了記得告訴我它發芽沒。", choices: ["我會種", "我怕種不活", "（收進口袋）"], replies: ["好。發芽那天，我泡你喜歡的茶慶祝。", "種不活也沒關係，種子不怪你。我再給你一顆。", "收好。有些東西，放口袋裡也會慢慢發芽。"] },
      { id: "wind", line: "風把葉子吹亂了。像不像你今天的心？", choices: ["有點亂", "已經平靜了", "（幫忙扶正葉子）"], replies: ["亂就亂吧，風會停的。我陪你等。", "平靜就好。今晚的星星，不吵了。", "你扶葉子的樣子很溫柔。植物記得，我也記得。"] },
      { id: "night2", line: "打烊前最後一杯茶。喝完，今晚就好好睡。答應我？", choices: ["答應你", "我盡量", "（點頭）"], replies: ["好。答應了就要做到，我明天檢查你的黑眼圈。", "盡量就夠了。睡不著的時候，想想溫室的燈還亮著。", "點頭算數。晚安，路上小心。"] }
    ]
  };
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function stageOf(n) { return n >= 12 ? 3 : n >= 7 ? 2 : n >= 3 ? 1 : 0; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function dayIndex() { return Math.floor(Date.now() / 86400000); }
  function reduced() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }

  function mount() {
    if (document.getElementById("romanceBtn")) return true;
    var foot = document.getElementById("lobbyFoot");
    if (!foot) return false;
    var btn = document.createElement("button");
    btn.id = "romanceBtn"; btn.type = "button"; btn.className = "romance-entry";
    btn.textContent = "今晚的日常 · 誰還醒著";
    foot.insertBefore(btn, foot.firstChild);
    btn.addEventListener("click", openSheet);
    return true;
  }
  function openSheet() {
    closeSheet();
    var st = load();
    var wrap = document.createElement("div");
    wrap.id = "romanceSheet"; wrap.className = "romance-sheet";
    wrap.innerHTML = '<div class="romance-card" role="dialog" aria-label="今晚的日常">' +
      '<button type="button" class="romance-close" aria-label="關閉">✕</button>' +
      '<p class="romance-kicker">GENSHU · 深夜日常</p><h3>誰還醒著？</h3>' +
      '<p class="romance-sub">不用算命，不用想事情。坐一下，講幾句廢話就好。</p>' +
      '<div class="romance-chars"></div><div class="romance-stage" hidden></div></div>';
    document.body.appendChild(wrap);
    wrap.querySelector(".romance-close").addEventListener("click", closeSheet);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) closeSheet(); });
    var box = wrap.querySelector(".romance-chars");
    Object.keys(CHARS).forEach(function (k) {
      var c = CHARS[k], rec = st[k] || { stamps: 0 };
      var b = document.createElement("button");
      b.type = "button"; b.className = "romance-char";
      b.innerHTML = '<img alt="" src="' + c.img + '"><span><b>' + c.name + '</b><small>' + c.place + " · " + c.tag + '</small><small class="romance-stamps">' +
        "印章 " + "●".repeat(Math.min(rec.stamps || 0, 12)) + "○".repeat(Math.max(0, 3 - (rec.stamps || 0))) + " · " + STAGES[stageOf(rec.stamps || 0)] + "</small></span>";
      b.addEventListener("click", function () { playScene(wrap, k); });
      box.appendChild(b);
    });
  }
  function closeSheet() { var w = document.getElementById("romanceSheet"); if (w) w.remove(); }
  function typeInto(el, text, done) {
    if (reduced()) { el.textContent = text; done && done(); return; }
    var i = 0; el.textContent = "";
    (function step() {
      i++; el.textContent = text.slice(0, i);
      if (i >= text.length) { done && done(); return; }
      var ch = text[i - 1];
      var wait = "。！？…".indexOf(ch) >= 0 ? 260 : "，、；：".indexOf(ch) >= 0 ? 130 : 33;
      el._t = setTimeout(step, wait);
    })();
    el.onclick = function () { clearTimeout(el._t); el.textContent = text; done && done(); };
  }
  function playScene(wrap, key) {
    var st = load(), rec = st[key] || { stamps: 0, memory: {}, last: null };
    var scenes = SCENES[key];
    var sc = scenes[(dayIndex() + (rec.stamps || 0)) % scenes.length];
    var gap = rec.last ? Math.round((Date.now() - rec.last) / 86400000) : null;
    var greet = gap === null ? "" : gap >= 7 ? "好久不見。湯還熱著，不用解釋。" : gap >= 2 ? "你來啦，我還以為你今晚不來了。" : "";
    var memLine = "";
    if (rec.memory && rec.memory["cilantro-no"] && key === "azhao") memLine = "放心，你的碗裡沒有香菜，我記得。";
    if (rec.memory && rec.memory["plant-flower"] && key === "shen") memLine = "你選的那盆，放在窗邊最好的位置，葉子朝著你。";
    if (rec.memory && rec.memory["plant-leaf"] && key === "shen") memLine = "你選的綠葉那盆，又長了一片新葉。";
    var stage = wrap.querySelector(".romance-stage");
    wrap.querySelector(".romance-chars").hidden = true;
    wrap.querySelector("h3").hidden = true;
    wrap.querySelector(".romance-sub").hidden = true;
    stage.hidden = false;
    stage.innerHTML = '<p class="romance-who">' + CHARS[key].name + " · " + CHARS[key].place + '</p>' +
      '<p class="romance-line"></p><div class="romance-choices"></div><p class="romance-foot"></p>';
    var line = stage.querySelector(".romance-line");
    var full = [greet, memLine, sc.line].filter(Boolean).join("");
    typeInto(line, full, function () {
      var box = stage.querySelector(".romance-choices");
      sc.choices.forEach(function (label, idx) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "romance-choice"; b.textContent = label;
        b.addEventListener("click", function () {
          box.innerHTML = "";
          if (sc.memory && sc.memory[idx]) { rec.memory = rec.memory || {}; rec.memory[sc.memory[idx]] = true; }
          rec.stamps = (rec.stamps || 0) + 1; rec.last = Date.now();
          st[key] = rec; save(st);
          typeInto(line, sc.replies[idx], function () {
            stage.querySelector(".romance-foot").textContent =
              "夜間印章 +1 · 現在是「" + STAGES[stageOf(rec.stamps)] + "」· 明天來，有新的日常。";
            var back = document.createElement("button");
            back.type = "button"; back.className = "romance-choice"; back.textContent = "回去選門";
            back.addEventListener("click", closeSheet);
            box.appendChild(back);
          });
        });
        box.appendChild(b);
      });
    });
  }
  var tries = 0;
  var timer = setInterval(function () { if (mount() || ++tries > 60) clearInterval(timer); }, 500);
  window.__genshuRomance = { scenes: SCENES, chars: CHARS, stageOf: stageOf };
})();
