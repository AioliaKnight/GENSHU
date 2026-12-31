/* GENSHU 深夜戀愛養成 v2：一話三幕（鉤子→逗弄→心動/懸念）、選項影響後續台詞、
   記憶回收、明日鉤子、可連看下一話。劇本資料化：加劇情只加 EPISODES。
   紅線：不給判語（沒生辰不判）、好感只進不退、不用數字分數、斷簽不催、沉默永遠是選項。 */
(function () {
  "use strict";
  var KEY = "genshu-romance-v2";
  var CHARS = {
    azhao: { name: "阿灶", place: "深夜食堂", img: "/night/host-diner.webp", tag: "嘴硬心軟 · 記得你不吃什麼" },
    xie: { name: "謝觀瀾", place: "夜行列車", img: "/night/host-train.webp", tag: "年上從容 · 收藏舊車票" },
    shen: { name: "沈青瓷", place: "屋頂溫室", img: "/night/host-obs.webp", tag: "安靜準確 · 跟植物說話" }
  };
  var STAGES = ["初見", "熟客", "交心", "特別的人"];
  var STAGE_UP = ["", "他開始記得你的口味了。", "有些話，他只跟你說。", "這間店打烊後，燈為你多留一盞。"];
  /* 每話三幕。beat: line 開場（或 lineVariants 依上一幕選項變化）、choices、replies、
     spark 心動瞬間（選到才出現）、memory 記憶旗標。end 明日鉤子。 */
  var EPISODES = {
    azhao: [
      { id: "salt", title: "鹽放成糖那天", beats: [
        { line: "跟你說個秘密，我今天把鹽放成糖了。客人還說好吃，我到現在還在想，他是不是在安慰我。",
          choices: ["他是真的覺得好吃", "你也有失手的時候", "（笑出來）"],
          replies: ["……你這個人，講話怎麼這麼好聽。滷蛋請你一顆。", "有啊，失手才像人。你不也一樣，別裝了。", "笑就對了。笑完把湯喝完，不准剩。"] },
        { line: "不信？那你試試這碗，猜猜我放錯了什麼。猜對，今晚免費。猜錯，明天幫我洗碗。",
          choices: ["……是糖，甜的", "是鹽，你騙我", "（喝完，什麼都不說）"],
          replies: ["被你喝出來了。好，免費。但你明天還是要來，我煮正確版給你比。", "錯。這碗是糖的，你輸了。明天洗碗，我在旁邊監工。", "喝完不說話……你這個人，比客人還難猜。算你贏一半。"],
          spark: [null, "他笑著把圍裙解下來，遞給你。", null] },
        { lineVariants: ["正確版明天才有。今晚先委屈你，吃我煮壞的這一碗。", "圍裙先寄放你那邊。明天七點，碗槽見。遲到加一碗。", "贏一半的人，明天來領另一半。我把答案寫在菜單背面。"],
          choices: ["明天見", "我可以天天來嗎", "（點頭）"],
          replies: ["明天見。這句話，我記帳上了。", "……天天來，湯會膩的。……你先來一個禮拜試試。", "點頭算數。路上小心，雨還沒停。"],
          spark: [null, "他耳根紅了，轉身去擦已經很乾淨的桌子。", null] }
      ], end: "明天，正確版的湯在等你。他說不來也沒關係——但他會多煮一碗。" },
      { id: "onigiri", title: "飯糰戰爭", beats: [
        { line: "便利商店新出的飯糰你吃了沒？隔壁小弟說超好吃，我不信超商能贏我。",
          choices: ["吃了，真的不錯", "沒你煮的好吃", "明天買給你吃"],
          replies: ["……真的？那我更要研究了。知己知彼。", "這句話我收下了。今晚的湯，免費。", "買給我？……好，我等你。不要買到過期的。"],
          memory: [null, null, "onigiri-promise"] },
        { line: "（他從冰箱拿出一個飯糰，包裝已經拆了）……我中午買的。研究用。只吃了一口，剩下的，你要不要分？",
          choices: ["分，一人一半", "你根本就喜歡", "（張嘴等他餵）"],
          replies: ["一人一半。……你那半比較大，我故意的，別問。", "喜歡什麼，我這是戰略分析。……好啦，有一點。", "……你這個人。手拿著，自己吃。耳根紅什麼，我才沒有。"],
          spark: [null, null, "他真的掰了一小口，遞到你面前。"] },
        { line: "超商的飯糰是好吃。但它不會記得你不吃什麼，也不會等你到打烊。這點，我贏。",
          choices: ["你贏了", "那你要一直等我", "（把最後一口給他）"],
          replies: ["哼。知道就好。明天菜單我決定，你負責來。", "……等啊。店開著，我就在。", "最後一口給我？……那我明天還你一整碗。"],
          spark: [null, "他把「等你」說得很輕，像怕被聽見。", null] }
      ], end: "飯糰戰爭暫時停火。明天換你帶東西來，他已經在想回禮了。" },
      { id: "cilantro", title: "香菜審判", beats: [
        { line: "先問清楚，免得我又猜錯：香菜，你吃不吃？這是原則問題，答錯沒有第二次機會。",
          choices: ["不吃，拜託不要", "可以，多一點", "（搖頭）"],
          replies: ["好，記住了。以後你的碗裡不會出現那個東西，我保證。", "多一點？難得遇到同好，今晚多給你一勺。", "搖頭就是不要。記住了，不用解釋。"],
          memory: ["cilantro-no", "cilantro-yes", "cilantro-no"] },
        { line: "剛才有個客人說，雨天的蘿蔔比較甜。我覺得是唬爛的。你喝喝看，告訴我是不是真的。",
          choices: ["真的比較甜", "你被唬了", "再一碗"],
          replies: ["……真的？那我明天也等下雨再煮。你這句話，我記帳上了。", "我就知道。還是你老實，湯多給你一點。", "……好。這句話比誇我還好聽。"] },
        { line: "（他把你的碗推過來，裡面多了一塊肉）審判結束，你無罪。獎勵是這個，別跟其他客人說。",
          choices: ["這是偏心嗎", "謝謝老闆", "（把肉分他一半）"],
          replies: ["偏心什麼，是你那碗剛好比較大。……好啦，是偏心。", "叫老闆生分了。……叫阿灶就好。", "分我一半？……行，那我們一人一半，扯平。"],
          spark: ["他承認偏心的時候，看著鍋子，不敢看你。", null, null] }
      ], end: "你的口味，他記在帳本第一頁。明天來，碗會自己找到你。" },
      { id: "lasttrain", title: "末班車之後", beats: [
        { line: "末班捷運都過了你還在外面。……不是管你，是湯還剩一碗，丟掉可惜。",
          choices: ["那我幫你解決", "其實我睡不著", "（坐下）"],
          replies: ["好，解決它。吃完我陪你走到巷口，路燈還亮著。", "睡不著就坐著。店裡沒人趕你，天亮再說。", "坐就對了。什麼都不用說，我煮我的，你發你的呆。"] },
        { line: "你今天臉色不太好。先說好，我不是關心你，是怕你倒在我店裡我要負責。",
          choices: ["今天真的很累", "我沒事啦", "（趴在桌上）"],
          replies: ["累就吃。吃完趴一下，我把燈調暗，不吵你。", "沒事的人不會半夜來喝湯。……好，你說沒事就沒事，湯照喝。", "趴吧。桌子我剛擦過。睡著也沒關係，我打烊前叫你。"] },
        { line: "（打烊了，他鎖門，站在騎樓下）走吧，陪你到巷口。雨停了，月亮出來了，你看。",
          choices: ["你不用陪的", "那走慢一點", "（跟他並肩走）"],
          replies: ["不用陪，我也要走這條路。……順路而已，別多想。", "走慢一點，好。巷子很短，我們走長一點。", "並肩走，影子疊在一起。他沒躲開。"],
          spark: [null, "短短一條巷子，他走了平常三倍的時間。", "影子疊在一起的時候，他偷偷看了你一眼。"] }
      ], end: "巷口到了。他說下次睡不著，直接來，不用先想理由。" },
      { id: "bowl", title: "多擺的那副碗筷", beats: [
        { line: "今晚店裡很安靜。安靜到我聽得到冰箱的聲音。你陪我坐一下，什麼都不用做。",
          choices: ["好，陪你", "我也喜歡安靜", "（點頭）"],
          replies: ["……謝謝。這句話我不會說第二次，你記好。", "那我們是同類。安靜的人，湯都喝得比較慢。", "點頭就夠了。有些話，不用說出口也算數。"] },
        { line: "打烊後我都一個人吃員工餐，會多擺一副碗筷。……給還沒回來的人。你覺得怪嗎？",
          choices: ["不怪，很溫柔", "那個人會回來的", "（把碗筷擺正）"],
          replies: ["……溫柔什麼。吃你的飯，話那麼多。", "借你吉言。今晚這碗，我多放一塊肉。", "……你這個人。好，今晚這副碗筷，是你的了。"],
          spark: [null, null, "他把那副碗筷，輕輕推到你面前。"] },
        { line: "員工餐不好吃，都是剩的。你要是不嫌棄……以後打烊後，留下來吃一碗再走。",
          choices: ["不嫌棄", "這是邀請嗎", "（拿起筷子）"],
          replies: ["不嫌棄就好。明天我多留一碗，不賣的，留給你的。", "是邀請。……只邀請你一個，別跟別人說。", "拿筷子就是答應了。吃吧，涼了就不好吃了。"],
          spark: [null, "「只邀請你一個」，他說完就低頭扒飯。", null] }
      ], end: "打烊後的員工餐，從今晚起多一個人。明天，燈會多留一盞。" }
    ],
    xie: [
      { id: "threesec", title: "三秒的夢", beats: [
        { line: "今天不想說話？",
          choices: ["嗯", "沒有啦", "（看窗外）"],
          replies: ["好。那我們安靜坐著，站到了我叫你。", "沒有就好。那我說，你聽。剛才那站，有個人抱著一束花跑進來。", "好，那我們看同一邊。那棟樓的燈一格一格熄掉，像有人在說晚安。"] },
        { line: "剛才我不小心睡著了。……頭有沒有靠到你？",
          choices: ["有，三秒", "沒有啦", "（笑）"],
          replies: ["三秒。……那三秒，我夢到你了。不好意思，也謝謝你沒推開。", "沒有就好。……其實有一點失望，這句話你當沒聽到。", "笑什麼。……好吧，我也笑了。"],
          spark: ["他說夢到你的時候，耳尖是紅的。", null, null] },
        { line: "這個位置靠窗、避風、離門不遠。我每次都留著。……今天起，它有名字了，叫你的位置。",
          choices: ["那我以後都坐這", "不用啦，太客氣", "（坐下）"],
          replies: ["好。車票打孔的時候，我會多看一眼這個位置有沒有人。", "客氣什麼。位置留給想留的人，是我的自由。", "坐下就對了。這個位置，從今天起認人了。"] }
      ], end: "你的位置留好了。明天這班車，他會先看那個位置，再看時刻表。" },
      { id: "ticket", title: "票背後的字", beats: [
        { line: "我收藏舊車票，每張背後寫一句沒說出口的話。這張，寫的是「下次見」。",
          choices: ["那個人後來見到了嗎", "我也有一句沒說出口", "（把票還給他）"],
          replies: ["見到了。在三年後的同一班車上。所以票要留著，話也是。", "那就先寫在票背後。說不出口的，先讓紙替你記著。", "謝謝你沒追問。有些票，握著就好。"] },
        { line: "（他拿出一張空白票根和一支筆）給你。寫一句你還沒說出口的，不用給我看，寫完折起來。",
          choices: ["寫「謝謝你等我」", "寫「我還想再來」", "（寫完，折好，放進他口袋）"],
          replies: ["你寫的時候，嘴角是笑的。那句話，一定是好話。", "還想再來的人，票根通常留得最久。", "……放我口袋？那我就不打開了。等你哪天想說，再自己拿回去。"],
          memory: ["ticket-word", "ticket-word", "ticket-word"],
          spark: [null, null, "他隔著口袋，輕輕按了一下那張票。"] },
        { line: "快到終點站了。下車前，有什麼想留下的嗎？",
          choices: ["留一句話給你", "留個位置給我", "（搖頭，笑）"],
          replies: ["說吧，我寫在票背後。這張票，我不丟。", "位置本來就是你的。下次上車，直接坐。", "搖頭又笑，是最難忘的道別。明天見。"] }
      ], end: "你的票根在他口袋裡。明天上車，他會假裝不經意地摸一下口袋。" },
      { id: "station", title: "錯過的站", beats: [
        { line: "下一站是個沒什麼人的小站。我每次經過都想，下車的人是回家，還是逃跑？",
          choices: ["回家吧", "逃跑也是一種回家", "（聳肩）"],
          replies: ["嗯，回家。這個答案，我喜歡。", "……這句話，比我收藏的票還好。我記下來了。", "聳肩也是一種答案。車還在走，不急著決定。"] },
        { line: "錯過的站，你會回頭嗎？",
          choices: ["會，想辦法回去", "不會，往前看", "看那一站值不值得"],
          replies: ["回頭的人，心裡有放不下的東西。那不是壞事。", "往前看的人，票根通常最乾淨。我羨慕，也替你留一張回程票。", "值得才回頭。……你比我年輕的時候清醒。"] },
        { line: "你看，遠處那盞燈。每次經過它都亮著，像在等誰。我猜，等的人就是你這種半夜不睡的。",
          choices: ["那我今晚被等到了", "它等的是你吧", "（看著燈）"],
          replies: ["被等到的人，今晚可以安心一點。", "……等我？那我更不能遲到了。謝謝你這句話。", "看著就好。有些燈，不用說話就懂。"],
          spark: [null, "他看著燈笑了，像被說中了心事。", null] }
      ], end: "那盞燈還亮著。明天經過時，他會提醒你看——其實是他想跟你一起看。" },
      { id: "tea", title: "粗茶", beats: [
        { line: "車窗上有雨。每一滴都在往後跑，只有我們往前。你在想什麼？",
          choices: ["在想明天", "什麼都沒想", "在想你剛才說的話"],
          replies: ["明天還沒到站。今晚先坐好，茶我幫你倒。", "什麼都沒想，是最難得的狀態。保持住。", "……那我以後說話要更小心了。每一句都有人記著。"] },
        { line: "車上只有粗茶。你喝慣了好茶，可能會嫌。",
          choices: ["粗茶也好喝", "你泡的都可以", "（雙手接過）"],
          replies: ["粗茶配夜車，剛剛好。你懂。", "……這種話，在列車上說，會讓人記很久的。", "雙手接茶的人，心是穩的。慢慢喝，不燙了。"] },
        { line: "（他把自己的茶杯推過來一點）我的比較濃。你那杯淡了，換著喝？……開玩笑的，別當真。",
          choices: ["換啊", "你剛才是不是心跳加速", "（把杯子推回去，笑）"],
          replies: ["……你還真換。那，間接接吻這種話，我就不說了。", "被你發現了。年紀大了，心跳還是不爭氣。", "推回來還笑，你這個人，越來越壞了。"],
          spark: ["換杯子的時候，手指碰到了。他沒有馬上收回去。", null, null] }
      ], end: "茶杯換過了，明天他會多帶一個杯子——他說是備用的，你信嗎？" },
      { id: "laststop", title: "終點站之前", beats: [
        { line: "這班車，我開了十幾年。乘客來來去去，只有你，會問我累不累。",
          choices: ["那你累嗎", "以後我常問", "（遞給他一顆糖）"],
          replies: ["累。但你坐在那個位置的時候，比較不累。", "常問的人，要常來。說好了。", "糖？……好甜。年紀大了，還是喜歡甜的。謝謝你。"] },
        { line: "如果有一天這班車停駛了，你會去哪裡找我？",
          choices: ["去終點站等你", "你先告訴我你住哪", "（搖頭）不會停駛的"],
          replies: ["終點站見。那我就在那裡，留一盞燈。", "……膽子變大了。好，下次告訴你。", "不會停駛。因為有人還沒下車，我捨不得。"],
          spark: [null, "「下次告訴你」，他說得像一個約定。", null] },
        { line: "到站了。今晚的票，我幫你打了兩個孔。一個是上車，一個是……捨不得你下車。",
          choices: ["那我明天再上車", "兩個孔，記住了", "（把票收好）"],
          replies: ["明天見。位置留好，茶泡好。", "記住就好。這張票，別弄丟。", "收好。弄丟了，我這裡還有你的位置。"] }
      ], end: "票上有兩個孔。明天上車，他會先笑，再打孔。" }
    ],
    shen: [
      { id: "noisystars", title: "星星很吵", beats: [
        { line: "你今天的星星有點吵。先坐，我泡茶。",
          choices: ["星星也會吵？", "那就麻煩你了", "（坐下）"],
          replies: ["會。煩惱多的人，星星就吵。喝口茶，它們會安靜一點。", "不麻煩。茶泡好了，溫度剛好，不燙口。", "坐好。窗邊那盆是你的位置，葉子朝著你。"] },
        { line: "……被你聽到了。我剛才在跟植物說話。它們不會回嘴，是很好的聽眾。",
          choices: ["我也可以當聽眾", "你都跟它們說什麼", "（假裝沒聽到）"],
          replies: ["你比植物好，你會回應。……那以後，我也跟你說。", "說天氣，說客人，說……今天有個人，星星很吵但人很好。", "謝謝你的體貼。這杯茶，多給你一片葉子。"],
          spark: [null, "她說「人很好」的時候，低頭整理一片沒歪的葉子。", null] },
        { line: "溫室裡很安靜，只有水滴的聲音。你喜歡安靜嗎？",
          choices: ["喜歡", "太安靜會想太多", "跟你在一起就好"],
          replies: ["那這裡就是你的地方。隨時來，不用敲門。", "想太多就看植物。它們想得很少，長得很好。", "……這句話，我收進心裡了。今晚的茶，是甜的。"] }
      ], end: "星星安靜下來了。明天來，她會先聽你的星星，再泡茶。" },
      { id: "chooseplant", title: "選一盆", beats: [
        { line: "選一盆吧。選了，它就是你的，我幫你照顧，你偶爾來看它。",
          choices: ["選開花的", "選綠葉的", "你幫我選"],
          replies: ["開花的要等。你願意等，這很好。我把它放窗邊最好的位置。", "綠葉的耐看，也耐等。像你。……這句話是誇獎。", "那我選這盆。它不吵，慢慢長。跟你很像。"],
          memory: ["plant-flower", "plant-leaf", "plant-chosen"] },
        { line: "幫我澆花好嗎？左邊那盆渴了，右邊那盆昨天澆過，別澆錯。這是考試，考你有沒有在聽我說話。",
          choices: ["澆左邊", "澆右邊", "兩盆都澆一點"],
          replies: ["對了。你記得我說的話，這比澆對水更讓我開心。", "……澆錯了。不過沒關係，它不會生氣，我也不會。下次記得就好。", "兩邊都照顧的人，心很軟。水量剛好，謝謝你。"] },
        { line: "這顆種子給你。種不種隨你，種了記得告訴我它發芽沒。這是我們之間的約定，植物作證。",
          choices: ["我會種", "我怕種不活", "（收進口袋）"],
          replies: ["好。發芽那天，我泡你喜歡的茶慶祝。", "種不活也沒關係，種子不怪你。我再給你一顆。", "收好。有些東西，放口袋裡也會慢慢發芽。"],
          memory: ["seed", "seed", "seed"] }
      ], end: "你的植物在窗邊，種子在你口袋。明天來，她會問種子的事。" },
      { id: "umbrella", title: "傘柄上的字", beats: [
        { line: "下雨了。我多留了一把傘，傘柄上刻了字。你看看，是不是你的名字縮寫。",
          choices: ["真的是我的", "你什麼時候刻的", "（握住傘柄）"],
          replies: ["是你的。下雨天，你不用淋雨回去。", "上次你淋濕來的那天。……我記性很好，尤其是關於你的。", "握好。傘是你的了，雨停了也不用還。"],
          spark: [null, "「尤其是關於你的」，她說得很自然，像在說天氣。", null] },
        { line: "雨聲很好聽。植物喜歡雨，人……有時候也需要淋一點，才知道自己還活著。你呢？",
          choices: ["我喜歡雨", "我怕淋濕", "（伸手接雨）"],
          replies: ["喜歡雨的人，心裡有一個小花園。", "怕淋濕就站在我旁邊。這裡，雨淋不到。", "接雨的手，涼涼的。……我幫你擦乾。"],
          spark: [null, null, "她拿手帕擦你的手，擦得很慢。"] },
        { line: "今晚月亮很圓，雨停了。植物在月光下長得比較快，人也是。你最近，有沒有長大一點？",
          choices: ["有，慢慢在變好", "好像沒有", "（抬頭看月亮）"],
          replies: ["慢慢變好，就是最快的速度。我看得出來。", "沒有也沒關係。冬天是休息的季節，春天會來的。", "看月亮的人，心會靜下來。陪你看一會兒。"] }
      ], end: "傘是你的了。明天不下雨，她也會把傘放在門邊——等你來拿。" },
      { id: "wind", title: "風吹亂葉子", beats: [
        { line: "風把葉子吹亂了。像不像你今天的心？",
          choices: ["有點亂", "已經平靜了", "（幫忙扶正葉子）"],
          replies: ["亂就亂吧，風會停的。我陪你等。", "平靜就好。今晚的星星，不吵了。", "你扶葉子的樣子很溫柔。植物記得，我也記得。"] },
        { line: "你知道嗎，植物也會做夢。夢裡它們長得很高，碰到月亮。你昨晚做夢了嗎？",
          choices: ["夢到你了", "夢到一片海", "不記得了"],
          replies: ["……夢到我。那我今晚，要在你的夢裡表現好一點。", "海是心事。夢到海的人，心裡有話沒說。慢慢說，我聽。", "不記得也好。好夢不用記，醒來心情好就夠了。"],
          spark: ["她聽到「夢到你」，把茶杯握得緊了一點。", null, null] },
        { line: "打烊前最後一杯茶。喝完，今晚就好好睡。答應我？",
          choices: ["答應你", "我盡量", "（點頭）"],
          replies: ["好。答應了就要做到，我明天檢查你的黑眼圈。", "盡量就夠了。睡不著的時候，想想溫室的燈還亮著。", "點頭算數。晚安，路上小心。"] }
      ], end: "她說今晚要在你的夢裡表現好一點。明天來，告訴她夢的結果。" },
      { id: "lasttea", title: "最後一杯茶", beats: [
        { line: "你來了。我剛才在想，你今晚會不會來。植物都睡了，只有我還醒著等你。",
          choices: ["我來了", "你等很久嗎", "（坐下）"],
          replies: ["來了就好。茶還是熱的，我算好時間了。", "不久。等人的時間，過得比較慢，也比較甜。", "坐好。今晚不聊星星，聊你。"] },
        { line: "如果溫室有一天關門了，你會記得這裡嗎？記得……我嗎？",
          choices: ["會，一直記得", "不會關門的", "（握住她的手）"],
          replies: ["一直記得。那我就不怕了。", "不會關門。因為有人還想來，我就一直開。", "……手很暖。植物說，這樣就好，不用說話。"],
          spark: [null, null, "她沒有抽回手。窗邊的葉子，輕輕動了一下。"] },
        { line: "最後一杯茶，敬今晚。喝完回家，好好生活。明天……你還會來嗎？",
          choices: ["會，明天見", "你希望我來嗎", "（點頭）"],
          replies: ["明天見。這句話，是我今晚最想聽的。", "希望。……我很少說希望，這次說了。", "點頭算數。晚安，我的人。……我是說，我的客人。"],
          spark: [null, null, "她說漏嘴了，臉紅得像溫室裡的花。"] }
      ], end: "她說漏嘴了。明天來，假裝沒聽到——或者，提醒她。" }
    ]
  };

  /* 第 3 批命盤觸發支線：condition 讀真引擎標籤，{basis} 由標籤依據填入並標來源流派。
     無標籤（沒登記生辰或盤中無此訊號）保持鎖定，只顯示條件白話，不給判語。 */
  var QUESTS = [
    { id: "far-station", char: "xie", tag: "yima", title: "遠方的站",
      lockHint: "命盤裡有遠行訊號的人，列車上會多一站。",
      beats: [
        { line: "今晚這班車，會經過一個地圖上沒有的站。你的盤裡有{basis}（{source}），難怪你總是坐不住，眼睛一直看窗外。",
          choices: ["那站有什麼", "我確實常想出走", "（看窗外）"],
          replies: ["有風，有沒見過的街，還有一個還沒決定的你。下車看看，不用買回程票，我等你。", "想出走不是不安分，是你的命盤在提醒你：換個地方，運就換了。", "看吧。窗外那片燈，就是你下一站的樣子。"] },
        { line: "如果明天就能去一個沒去過的地方，你想去哪？不用想錢，想心。",
          choices: ["靠海的小鎮", "很遠的城市", "有你的地方"],
          replies: ["靠海好。你的遷移運走水邊最順，記得帶外套，海風涼。", "遠一點也好。你這種盤，越遠越有貴人。到了記得寄明信片給我。", "……這句話，我寫進票根裡了。那我們一起去，站名由你取。"],
          spark: [null, null, "他把空白車票遞給你，目的地那欄空著。"] },
        { line: "票給你，目的地你填。填好之前，這班車不會開。……我陪你想，不急。",
          choices: ["填好了，出發", "再想一晚", "（把票收進口袋）"],
          replies: ["好，出發。窗邊位置是你的，茶我泡。", "想一晚也好。明晚來告訴我，我幫你查時刻表。", "收好。想出走的時候，摸摸口袋，記得有人在等你回來。"] }
      ], end: "遠方的站到了。他說下次來，告訴他你去了哪——或者，帶他一起去。" },
    { id: "flower-voice", char: "shen", tag: "taohua", title: "花開的聲音",
      lockHint: "命盤裡有桃花訊號的人，溫室裡有盆花只開給你看。",
      beats: [
        { line: "你聽，花開是有聲音的。你的盤裡有{basis}（{source}），所以這盆花，今晚只開給你看。",
          choices: ["真的開了", "桃花是什麼意思", "（屏住呼吸）"],
          replies: ["開了。有些緣分就是這樣，你不催它，它自己來。", "桃花不是招蜂引蝶，是你身上有讓人想靠近的光。記得把光留給對的人。", "噓，聽到了嗎？那是花開，也是心動的聲音。"] },
        { line: "最近，有沒有一個人，讓你想到就會笑？不用告訴我名字，點頭就好。",
          choices: ["（點頭）", "還沒有", "……是你"],
          replies: ["點頭就好。好好對他，也好好對自己。花開的時候，別忘了澆水。", "還沒有也沒關係。花苞還在，季節到了自然開。我陪你等。", "……這句話，比花開還好聽。今晚的茶，我多放一片花瓣。"],
          spark: [null, null, "她低頭聞花，耳根紅了。"] },
        { line: "這朵花送你。插在書裡，或者放在枕邊。桃花運好的時候，記得先愛自己，再愛別人。",
          choices: ["我會記得", "你幫我插在書裡", "（接過花）"],
          replies: ["記得就好。明天來，告訴我花還香不香。", "好，我幫你。書籤的位置，我選最喜歡的那一頁。", "接好。手不要抖，花會知道的。"] }
      ], end: "花開的聲音，你聽到了。明天來，她會問你，那個人有沒有再讓你笑。" },
    { id: "wallet-hole", char: "azhao", tag: "wealth", title: "錢包的洞",
      lockHint: "登記生辰後，食堂老闆會看你的錢包哪裡漏。",
      beats: [
        { line: "錢包拿來，我看看。……果然有洞。你的盤裡{basis}（{source}），錢進得來，就是留不住，漏在心軟和衝動上。",
          choices: ["被你說中了", "那怎麼辦", "（把錢包藏起來）"],
          replies: ["說中就好，怕的是不知道。洞找到了，就能補。先吃飯，邊吃邊補。", "怎麼辦？三件事：大錢分帳戶、小錢記下來、心軟之前先睡一覺。明天開始。", "藏什麼藏，我都看到了。拿來，我幫你縫，線我出。"] },
        { line: "教你補錢包：每個月先存一筆「不准動」的，像我留員工餐一樣，先留自己的份，剩下的再花。懂嗎？",
          choices: ["懂，先留自己的", "可是我常常忍不住", "你幫我管錢好了"],
          replies: ["對。先餵飽自己，才有力氣餵別人。錢也一樣。", "忍不住就來吃湯，湯比購物車便宜，還暖。", "我管錢？我只管湯。不過你每次想亂花，先來問我，我罵醒你。"],
          spark: [null, null, "他把「罵醒你」說得很兇，眼神卻很軟。"] },
        { line: "縫好了。針腳有點醜，但牢。記住，錢包的洞補好了，心裡的洞也要慢慢補，別用花錢填。",
          choices: ["謝謝你", "針腳很好看", "（摸摸錢包）"],
          replies: ["謝什麼。下次來，告訴我存了多少，我檢查。", "好看？……你這個人，嘴比湯還甜。今晚免費。", "摸吧。摸到針腳，就想起今晚的話。"] }
      ], end: "錢包補好了。他說下次來檢查存款——其實是想再見你一面。" },
    { id: "get-off", char: "xie", tag: "career", title: "要不要下車",
      lockHint: "命盤裡工作訊號強的人，列車上會停一站讓你想清楚。",
      beats: [
        { line: "這一站，車會停久一點。你的盤裡{basis}（{source}），工作這條線，你扛得很重，也走得很認真。",
          choices: ["最近真的很累", "我還想再拚一下", "（靠著椅背）"],
          replies: ["累就先坐著。車停著，不會把你丟下。想清楚再決定下不下車。", "拚可以，但記得吃飯睡覺。你的盤適合長跑，不適合燃燒。", "靠好。肩膀借你，站到了我叫你。"] },
        { line: "問你一句真心的：現在這份工作，是你想要的，還是只是你習慣的？",
          choices: ["是我想要的", "只是習慣了", "我不知道"],
          replies: ["想要就繼續。我幫你看時刻表，陪你坐到那一站。", "習慣最可怕，它會讓人忘記自己還有選擇。今晚先記下這句話，明天慢慢想。", "不知道也沒關係。不知道的時候，先不要做大決定，先把今天過好。"],
          spark: [null, "他把這句話寫在票根上，遞給你。", null] },
        { line: "明天能做的一件小事：把最想做的那件事，寫下來，放在口袋。車開了，你的心就有方向了。",
          choices: ["我會寫", "你陪我寫", "（點頭）"],
          replies: ["好。寫好明天帶來給我看，我幫你打孔留念。", "陪你寫。筆給你，我看著你寫，不偷看。", "點頭算數。明天見，我檢查口袋。"] }
      ], end: "車又開了。他說不管你下不下車，這個位置永遠留給你。" }
  ];
  function chartTags() {
    var keys = ["genshu_night_passport_v1", "genshu_dream_passport_v1"], tags = {};
    keys.forEach(function (k) {
      try {
        var p = JSON.parse(localStorage.getItem(k) || "null");
        var chart = p && p.last && p.last.unlocked && p.last.chart;
        if (!chart) return;
        (chart.romanceTags || []).forEach(function (t) { if (t && t.id && t.basis) tags[t.id] = t; });
        /* 舊護照無 romanceTags 時，只用既有真引擎欄位推導，依據必須存在才解鎖 */
        (chart.shenSha || []).forEach(function (s) {
          if (/驛馬/.test(s.name) && !tags.yima) tags.yima = { id: "yima", basis: s.pillar + "帶" + s.name, source: "八字神煞" };
          if (/桃花|咸池|紅鸞|天喜/.test(s.name) && !tags.taohua) tags.taohua = { id: "taohua", basis: s.pillar + "帶" + s.name, source: "八字神煞" };
        });
        var fp = chart.focusPalaces || {};
        if (!tags.yima && fp.travel && fp.travel.stars && fp.travel.stars.length)
          tags.yima = { id: "yima", basis: "遷移宮" + fp.travel.branch + "宮坐" + fp.travel.stars.join("・"), source: "紫微斗數" };
        if (!tags.taohua && fp.love && fp.love.stars && fp.love.stars.length)
          tags.taohua = { id: "taohua", basis: "夫妻宮" + fp.love.branch + "宮坐" + fp.love.stars.join("・"), source: "紫微斗數" };
        if (!tags.wealth && chart.wealthMode && chart.wealthMode.primaryTenGod)
          tags.wealth = { id: "wealth", basis: "財星主導十神「" + chart.wealthMode.primaryTenGod + "」", source: "八字十神" };
        var top = (chart.tenGodDistribution || []).slice().sort(function (a, b) { return b.pct - a.pct; })[0];
        if (!tags.career && top && /正官|七殺|偏官/.test(top.shortName))
          tags.career = { id: "career", basis: "主導十神「" + top.shortName + "」", source: "八字十神" };
        if (!tags.career && fp.work && fp.work.stars && fp.work.stars.length)
          tags.career = { id: "career", basis: "官祿宮" + fp.work.branch + "宮坐" + fp.work.stars.join("・"), source: "紫微斗數" };
      } catch (e) {}
    });
    return tags;
  }
  function fillBasis(text, tag) {
    return text.replace("{basis}", tag.basis).replace("{source}", tag.source);
  }

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function stageOf(n) { return n >= 12 ? 3 : n >= 7 ? 2 : n >= 3 ? 1 : 0; }
  function dayIndex() { return Math.floor(Date.now() / 86400000); }
  function reduced() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function epIndexFor(key, rec) { return (dayIndex() + (rec.played || 0)) % EPISODES[key].length; }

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
      '<p class="romance-sub">不用算命，不用想事情。今晚有一話故事，講完再走。</p>' +
      '<div class="romance-chars"></div><div class="romance-quests"></div><div class="romance-stage" hidden></div></div>';
    document.body.appendChild(wrap);
    wrap.querySelector(".romance-close").addEventListener("click", closeSheet);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) closeSheet(); });
    var box = wrap.querySelector(".romance-chars");
    Object.keys(CHARS).forEach(function (k) {
      var c = CHARS[k], rec = st[k] || { stamps: 0 };
      var ep = EPISODES[k][epIndexFor(k, rec)];
      var b = document.createElement("button");
      b.type = "button"; b.className = "romance-char";
      b.innerHTML = '<img alt="" src="' + c.img + '"><span><b>' + c.name + '</b><small>' + c.place + " · " + c.tag + '</small>' +
        '<small class="romance-ep">今晚〈' + ep.title + '〉</small>' +
        '<small class="romance-stamps">印章 ' + "●".repeat(Math.min(rec.stamps || 0, 12)) + " · " + STAGES[stageOf(rec.stamps || 0)] + "</small></span>";
      b.addEventListener("click", function () { playEpisode(wrap, k, epIndexFor(k, load()[k] || {})); });
      box.appendChild(b);
    });
    var qbox = wrap.querySelector(".romance-quests");
    var tags = chartTags();
    var qh = document.createElement("p"); qh.className = "romance-qhead";
    qh.textContent = "命盤支線 · 你的命盤寫的故事";
    qbox.appendChild(qh);
    QUESTS.forEach(function (q) {
      var tag = tags[q.tag], done = st.quests && st.quests[q.id];
      var b = document.createElement("button");
      b.type = "button"; b.className = "romance-char romance-quest" + (tag ? "" : " is-locked");
      b.innerHTML = '<img alt="" src="' + CHARS[q.char].img + '"><span><b>〈' + q.title + '〉</b>' +
        '<small>' + CHARS[q.char].name + " · " + (tag ? "依據：" + tag.basis + "（" + tag.source + "）" : q.lockHint) + '</small>' +
        '<small class="romance-stamps">' + (done ? "已完成 · 可再坐一次" : tag ? "已解鎖 · 今晚可走" : "未解鎖 · 先走完一扇門登記生辰") + "</small></span>";
      if (tag) b.addEventListener("click", function () { playEpisode(wrap, q.char, 0, q, tag); });
      else b.disabled = true;
      qbox.appendChild(b);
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
  function greetFor(key, rec) {
    var gap = rec.last ? Math.round((Date.now() - rec.last) / 86400000) : null;
    var g = gap === null ? "" : gap >= 7 ? "好久不見。不用解釋，坐下就好。" : gap >= 2 ? "你來啦，我還以為你今晚不來了。" : "";
    var m = rec.memory || {}, mem = "";
    if (key === "azhao" && m["cilantro-no"]) mem = "放心，你的碗裡沒有香菜，我記得。";
    if (key === "azhao" && m["onigiri-promise"]) mem = "飯糰的約定，我還記著喔。";
    if (key === "xie" && m["ticket-word"]) mem = "你的票根還在我口袋裡，沒打開。";
    if (key === "shen" && m["plant-flower"]) mem = "你選的那盆在窗邊，葉子朝著你。";
    if (key === "shen" && m["plant-leaf"]) mem = "你選的綠葉那盆，又長了一片新葉。";
    if (key === "shen" && m["seed"]) mem = "種子發芽了嗎？慢慢來，不急。";
    return [g, mem].filter(Boolean).join("");
  }
  function playEpisode(wrap, key, epIdx, quest, tag) {
    var st = load(), rec = st[key] || { stamps: 0, played: 0, memory: {}, last: null };
    var ep = quest || EPISODES[key][epIdx % EPISODES[key].length];
    var stage = wrap.querySelector(".romance-stage");
    wrap.querySelector(".romance-chars").hidden = true;
    var qb = wrap.querySelector(".romance-quests"); if (qb) qb.hidden = true;
    wrap.querySelector("h3").hidden = true;
    wrap.querySelector(".romance-sub").hidden = true;
    wrap.querySelector(".romance-kicker").hidden = true;
    stage.hidden = false;
    stage.innerHTML =
      '<div class="romance-hero"><img alt="" src="' + CHARS[key].img + '">' +
      '<div class="romance-hero-meta"><p class="romance-who">' + CHARS[key].name + " · " + CHARS[key].place + '</p>' +
      '<p class="romance-title">〈' + ep.title + '〉</p></div></div>' +
      '<p class="romance-line"></p><p class="romance-spark" hidden></p>' +
      '<div class="romance-choices"></div><p class="romance-foot"></p>';
    var line = stage.querySelector(".romance-line");
    var sparkEl = stage.querySelector(".romance-spark");
    var box = stage.querySelector(".romance-choices");
    var foot = stage.querySelector(".romance-foot");
    var prevChoice = 0;
    function beat(i) {
      var b = ep.beats[i];
      sparkEl.hidden = true; box.innerHTML = ""; foot.textContent = "";
      var text = b.lineVariants ? b.lineVariants[prevChoice] : b.line;
      if (quest && tag) text = fillBasis(text, tag);
      if (i === 0) text = greetFor(key, rec) + text;
      typeInto(line, text, function () {
        b.choices.forEach(function (label, idx) {
          var btn = document.createElement("button");
          btn.type = "button"; btn.className = "romance-choice"; btn.textContent = label;
          btn.style.animationDelay = (idx * 90) + "ms";
          btn.addEventListener("click", function () {
            box.innerHTML = ""; prevChoice = idx;
            if (b.memory && b.memory[idx]) { rec.memory = rec.memory || {}; rec.memory[b.memory[idx]] = true; }
            typeInto(line, b.replies[idx], function () {
              if (b.spark && b.spark[idx]) { sparkEl.textContent = "—— " + b.spark[idx]; sparkEl.hidden = false; }
              var next = document.createElement("button");
              next.type = "button"; next.className = "romance-choice romance-next";
              next.textContent = i + 1 < ep.beats.length ? "（繼續）" : "（今晚的故事講完了）";
              next.addEventListener("click", function () {
                if (i + 1 < ep.beats.length) beat(i + 1); else finish();
              });
              box.appendChild(next);
            });
          });
          box.appendChild(btn);
        });
      });
    }
    function finish() {
      var before = stageOf(rec.stamps || 0);
      rec.stamps = (rec.stamps || 0) + 1; rec.played = (rec.played || 0) + 1; rec.last = Date.now();
      if (quest) { st.quests = st.quests || {}; st.quests[quest.id] = true; }
      st[key] = rec; save(st);
      var after = stageOf(rec.stamps);
      sparkEl.hidden = true; box.innerHTML = "";
      typeInto(line, ep.end, function () {
        foot.textContent = "夜間印章 +1 · 現在是「" + STAGES[after] + "」" +
          (after > before ? "。" + STAGE_UP[after] : "。明天來，有新的一話。");
        var again = document.createElement("button");
        again.type = "button"; again.className = "romance-choice";
        again.textContent = quest ? "再坐一下，聽日常的一話" : "再坐一下，聽下一話";
        again.addEventListener("click", function () { playEpisode(wrap, key, epIdx + 1); });
        var back = document.createElement("button");
        back.type = "button"; back.className = "romance-choice";
        back.textContent = "今晚先到這，回去選門";
        back.addEventListener("click", closeSheet);
        box.appendChild(again); box.appendChild(back);
      });
    }
    beat(0);
  }
  var tries = 0;
  var timer = setInterval(function () { if (mount() || ++tries > 60) clearInterval(timer); }, 500);
  window.__genshuRomance = { episodes: EPISODES, quests: QUESTS, chars: CHARS, stageOf: stageOf, chartTags: chartTags };
})();
