/* 《夜間營業》Space 定版互動原樣搬運；僅改：真引擎橋接、收款誠實不假解鎖、性別 chips、作用域。勿手改文案，改版先改 Space 再搬。 */

/* =====================================================================
   夜間營業 · 架構地圖（單一狀態機，一條主線）
   封面 → 序章一 選煩惱 → 序章二 選門 → 對話五幕（選擇）
        → 登記生辰 → 判語揭曉（免費）→ 小票／報告 → 天亮收尾
   大廳 = 換門／回訪；付費牆與啟封儀式 = 覆蓋層，不改變主線位置。
   判語原則：生辰＋選擇齊了才說。序章、大廳、對話中一律不先給判語。
   ===================================================================== */

/* ---------- 1. 資料 ---------- */
var WORLDS={
diner:{name:"第一扇門 · 深夜食堂",img:"/night/diner.svg",alt:"深夜食堂裡，阿靜在櫃檯後盛湯",stamp:"湯",color:"#b57a28",host:"阿靜",cls:"diner",
scenes:[
{focus:[50,42,1.12],who:"旁白",cls:"narr",text:"門一推開，熱氣和湯的香味一起湧出來。\n櫃檯後的阿靜把一碗湯推到空位前，像早就知道你會來。\n「傘放那邊。先坐下，今晚先輪到你。」",choices:[
{label:"「我還好，先讓別人坐吧。」",tag:"習慣先讓",replyWho:"阿靜",reply:"阿靜看了你一眼，把椅子又拉開一點。\n「這句話你一天要說幾次？在這裡，空位就是留給你的。坐。」"},
{label:"放下包，坐下來，肩膀先鬆一口氣",tag:"允許自己坐下",replyWho:"阿靜",reply:"「對，就這樣。」他把湯匙遞給你。\n「不用先解釋今天發生什麼事。先喝口熱的，人回來了再說。」"}]},
{focus:[46,38,1.35],who:"阿靜",cls:"diner",text:"「這碗湯，熬的是你今天吞回去的話。」\n他擦著櫃檯，語氣很平常。\n「工作裡、關係裡、家裡——今天最想說、最後沒說的是哪一句？」",choices:[
{label:"「其實我已經很累了，可不可以不要都找我？」",tag:"說出累",replyWho:"阿靜",reply:"「這句不難聽，這句叫誠實。」\n他往湯裡加了一點蔥花，「能幹的人最容易被當成不用休息。你不是機器，也不是誰的備用方案。」"},
{label:"「我想要的不是安慰，我想要被認真對待。」",tag:"想要被認真對待",replyWho:"阿靜",reply:"阿靜點點頭：「那就別再用開玩笑把需求包起來。」\n「你值得一句清楚的回答，也值得不用猜。」"}]},
{focus:[58,55,1.5],who:"旁白",cls:"narr",text:"湯喝到一半，手機在包裡震動。\n你下意識想拿，阿靜卻把一小碟醃蘿蔔推過來。\n「世界不會因為你晚回十分鐘就塌掉。先把這一口吃完。」",choices:[
{label:"把手機翻面，專心吃完這一餐",tag:"十分鐘給自己",replyWho:"阿靜",reply:"「很好。」他笑了，「界線不用一次劃到天邊。先從一餐飯開始，你的時間也是時間。」"},
{label:"「可是我怕別人覺得我難相處。」",tag:"怕被討厭",replyWho:"阿靜",reply:"「難相處跟有界線，是兩回事。」\n「真正珍惜你的人，不會因為你休息十分鐘就離開。」"}]},
{focus:[40,30,1.3],who:"阿靜",cls:"diner",text:"夜更深了。阿靜開始收拾，邊收邊說：\n「店規你看了吧？帶走一樣，留下一樣。\n湯的溫度你帶走。那——你要把什麼留在這裡？」",choices:[
{label:"「把『我沒事』留下來。累了，我就說累。」",tag:"留下硬撐",replyWho:"阿靜",reply:"「好。」他在你手背上蓋了一個「湯」字，暖暖的。\n「『我沒事』我收下了。往後你要說的是：我需要休息。」"},
{label:"「把『先照顧所有人』留下來。我也算一個人。」",tag:"把自己算進去",replyWho:"阿靜",reply:"「這句我喜歡。」他在你手背上蓋了一個「湯」字。\n「照顧別人之前，先確認自己有沒有被照顧。你也算一個人。」"}]},
{focus:[50,48,1.05],who:"阿靜",cls:"diner",text:"你起身要付錢，阿靜擺擺手。\n「這裡不收錢，收的是你剛剛留下的東西，已經付清了。\n回去路上，記得給自己買一份早餐，不要只買咖啡。」",choices:[
{label:"「阿靜，明天還開嗎？」",tag:"約定",replyWho:"阿靜",reply:"「下雨的夜裡，巷子裡燈亮著，就是開著。」\n他揮揮手，「不過最好是吃飽了再來。你不是來求救的，你是來坐坐的。」"},
{label:"點點頭，推門走回大廳",tag:"道別",replyWho:"旁白",reply:"門在身後輕輕合上，湯的香氣還留在外套上。\n你摸了摸手背上的「湯」字，心裡有一小塊地方，暖了起來。"}]}],
endingTitle:"帶走：一碗湯的溫度",endingText:"阿靜的湯不治百病，但它提醒你——\n餓了要吃，累了要說，想要被認真對待，就清楚地說。\n你也算一個人，值得好好休息。"},
train:{name:"第二扇門 · 夜行列車",img:"/night/train.svg",alt:"夜行列車車廂，車掌站在窗邊",stamp:"票",color:"#4f9a8a",host:"阿嵐",cls:"train",
scenes:[
{focus:[50,45,1.12],who:"旁白",cls:"narr",text:"門後傳來規律的「匡噹、匡噹」。\n你跨進一節復古車廂，窗外是月光下的海。\n車掌阿嵐站在走道上，手裡拿著一張票。",choices:[
{label:"「這班車……要開去哪裡？」",tag:"先問清楚",replyWho:"阿嵐",reply:"「只停一站。」他把票遞給你，票面沒有站名，只有一行小字：\n『你最想重來的那一天』。"},
{label:"先坐下，靠窗的位置，看看海",tag:"先坐下",replyWho:"阿嵐",reply:"阿嵐在你對面坐下，把票放在桌上。\n「不急。先看看窗外，再決定要不要回頭看那一天。」"}]},
{focus:[68,40,1.4],who:"阿嵐",cls:"train",text:"「規矩先說清楚。」阿嵐豎起一根手指。\n「到了那一天，你只能站在旁邊看，不能出聲，不能改變。\n看完，車就開回來。還要去嗎？」",choices:[
{label:"「去。我想再看一次那一天。」",tag:"回去看一眼",replyWho:"阿嵐",reply:"「好。」喀嚓一聲，票上多了一個小小的月亮形狀的孔。\n「記住，看，不是改。看完，就把那一天放回過去。」"},
{label:"「不能改變，看了不會更難過嗎？」",tag:"遲疑",replyWho:"阿嵐",reply:"「會有一點。」阿嵐很老實。\n「但很多人難過，是因為把那一天記成了自己的錯。親眼看一次，記憶會變得比較公平。」"}]},
{focus:[75,35,1.55],who:"旁白",cls:"narr",text:"列車減速，窗外的海退去，換成你熟悉的街道。\n那一天正在窗外重演——過去的你站在那裡，\n正要做出那個你後悔了很久的選擇。",choices:[
{label:"貼著窗，仔細看過去的自己",tag:"看清自己",replyWho:"旁白",reply:"你看見了：那時的你其實很累、很慌，也很想把事情做好。\n原來你一直責怪的，是一個已經很努力的自己。"},
{label:"看向那天身邊的人",tag:"看清別人",replyWho:"旁白",reply:"你看見了當時沒注意到的事：有人伸手、有人欲言又止，也有人其實沒有那麼在乎。\n那一天，不只有遺憾。"}]},
{focus:[35,42,1.35],who:"阿嵐",cls:"train",text:"列車重新加速，窗外又變回月光和海。\n阿嵐給你倒了一杯熱茶：「看完了。\n店規你知道的——帶走一樣，留下一樣。你要留下什麼？」",choices:[
{label:"「把『如果當初』留下來。」",tag:"留下如果",replyWho:"阿嵐",reply:"「好。」他收走票根，在你手背上蓋了一個「票」字。\n「『如果當初』這站，以後不停了。你的人生，往前開。」"},
{label:"「把跟別人進度的比較留下來。」",tag:"留下比較",replyWho:"阿嵐",reply:"「好。」他收走票根，在你手背上蓋了一個「票」字。\n「別人的車有別人的站。你這班，準時抵達你自己就好。」"}]},
{focus:[50,50,1.05],who:"阿嵐",cls:"train",text:"列車緩緩停下，車門外就是大廳。\n阿嵐扶了扶帽子：「這班車每夜都開。\n但下次來，記得是為了看海，不是為了回去。」",choices:[
{label:"「阿嵐，謝謝你載我這一程。」",tag:"道謝",replyWho:"阿嵐",reply:"他笑著敬了個禮。\n「乘客平安下車，是車掌的本分。晚安，往前走。」"},
{label:"下車前，回頭再看一眼窗外的月亮",tag:"看月亮",replyWho:"旁白",reply:"月亮還在海面上，碎成一片銀光。\n你忽然覺得，明天好像可以期待一下。"}]}],
endingTitle:"帶走：一張看過的票根",endingText:"過去不能改，但看過一次之後，\n它就從「傷口」變成了「故事」。\n故事，是可以帶著往前走的。"},
obs:{name:"第三扇門 · 屋頂溫室",img:"/night/obs.svg",alt:"屋頂溫室裡的望遠鏡與銀河",stamp:"星",color:"#687fb8",host:"阿星",cls:"obs",
scenes:[
{focus:[50,42,1.12],who:"旁白",cls:"narr",text:"樓梯比想像中長。推開頂樓的門，植物的香氣撲面而來——\n玻璃穹頂外，整條銀河橫在天上。\n短髮的阿星正調整一架黃銅望遠鏡，腳邊睡著一隻貓。",choices:[
{label:"「哇……這裡看得到銀河？」",tag:"驚嘆",replyWho:"阿星",reply:"「城市裡唯一看得到的地方。」阿星得意地拍拍望遠鏡。\n「不過今晚的規矩是：先不看望遠鏡，先用眼睛看。」"},
{label:"輕手輕腳走進去，怕吵醒貓",tag:"輕手輕腳",replyWho:"阿星",reply:"阿星笑了：「你很懂嘛。」\n貓翻了個身，繼續睡。「它叫小滿。今晚它先睡，你先看星星。」"}]},
{focus:[42,28,1.4],who:"阿星",cls:"obs",text:"「來，躺下看。」他指指地上的軟墊。\n「你現在看到的光，有些出發的時候你還沒出生。\n它們趕了這麼久的路，就為了今晚被你看見。」",choices:[
{label:"「那我是不是也……不用那麼急？」",tag:"慢下來",replyWho:"阿星",reply:"「對啊。」阿星抱著膝蓋坐下。\n「星星都不急，你急什麼。你的光，也在路上。」"},
{label:"「可是我想要的答案，好像一直沒來。」",tag:"等答案",replyWho:"阿星",reply:"「答案跟星光一樣，來的路上需要時間。」\n「你看不到，不代表它沒在趕路。」"}]},
{focus:[62,55,1.5],who:"阿星",cls:"obs",text:"「現在可以用望遠鏡了。」阿星讓出位置。\n「不過先說好，今晚只能許一個願，而且要許給自己。\n不許給別人，也不許是『希望一切順利』這種偷懶的。」",choices:[
{label:"湊上望遠鏡，認真許一個給自己的願",tag:"許願給自己",replyWho:"旁白",reply:"鏡頭裡的星雲像一朵緩緩綻放的花。\n你把願望說得很小、很具體——小到明天就能開始。"},
{label:"「我好像很久沒為自己許過願了……」",tag:"想起自己",replyWho:"阿星",reply:"「那今晚就是第一次。」阿星把望遠鏡轉向最亮的那顆星。\n「不用想太久。星星在等你，但它很有耐心。」"}]},
{focus:[50,35,1.3],who:"阿星",cls:"obs",text:"一顆流星劃過穹頂，快得來不及許願，你們卻一起笑了。\n阿星說：「店規你知道吧？帶走一樣，留下一樣。\n星光你帶走——你要留下什麼？」",choices:[
{label:"「把『一定要馬上有答案』留下來。」",tag:"留下焦急",replyWho:"阿星",reply:"「成交。」他在你手背上蓋了一個「星」字，涼涼的，像夜風。\n「答案會來的。在那之前，先好好過日子。」"},
{label:"「把『我是不是來不及了』留下來。」",tag:"留下進度焦慮",replyWho:"阿星",reply:"「成交。」他在你手背上蓋了一個「星」字。\n「每顆星亮的時間都不一樣。你沒有遲到，你在自己的軌道上。」"}]},
{focus:[50,50,1.05],who:"阿星",cls:"obs",text:"下樓前，阿星遞給你一小包種子。\n「溫室的規矩：帶走星光的人，要種一點東西。\n不用大，窗台上一盆就好。長出來的那天，你會想起今晚。」",choices:[
{label:"「好，我會種的。謝謝你，阿星。」",tag:"收下種子",replyWho:"阿星",reply:"「小滿也謝謝你沒吵醒它。」他揮揮手，\n「下次晴天再來，我教你認星座。」"},
{label:"把種子放進口袋，摸摸小滿的頭再走",tag:"摸摸貓",replyWho:"旁白",reply:"小滿呼嚕了兩聲，算是道別。\n你走下樓梯，口袋裡的種子輕輕地響，像一句小小的約定。"}]}],
endingTitle:"帶走：一包種子與星光",endingText:"星星不急，種子不急。\n你想要的，正在路上——\n在那之前，先把今天過好，也把自己照顧好。"}
};
var MOODS={tired:{label:"有點累",line:"今晚你說自己有點累。那就先不解決人生，先坐下來喘口氣。",epi:"累的時候，不用急著變好；先休息，答案會比較清楚。"},
stuck:{label:"心裡有事",line:"今晚你心裡有事。三位掌櫃會慢慢問，你可以慢慢答。",epi:"心裡的事說出來一半，就輕了一半。"},
decide:{label:"正在做決定",line:"今晚你正在做決定。這裡不替你選，只陪你把自己聽清楚。",epi:"做決定之前，先確認那是你想要的，不是別人期待的。"},
held:{label:"只想安靜一下",line:"今晚你只想安靜一下。那就什麼都不用解釋，先坐下。",epi:"安靜不是逃避，是讓心先歸位。"} };
var WORRY={
love:{label:"感情與關係",short:"那段關係",question:"「他到底在不在乎我？還是我一直在等一個答案？」",order:["train","diner","obs"],
verdict:{diner:"你不是等不到愛，你是總把自己排在最後一個吃飯。從今晚起，愛你的人，要先看見你坐下。",
train:"上一站的他，留在上一站了。你要等的不是回頭的人，是下一站願意陪你看海的人。",
obs:"你的光先照自己。照亮了，適合的人才找得到你——不用再站在暗處，等誰發現你。"},
teaser:{diner:"阿靜把命盤攤在櫃檯上，湯勺停在半空，輕聲說：「你這段關係的火候，我看見了——」",
train:"阿嵐翻過票根，背面印著這段關係的下一站。他用手指輕輕壓著，像怕你還沒準備好——",
obs:"阿星把星圖攤開，你感情的那顆星被圈了起來，旁邊寫滿了小字——"}},
work:{label:"工作與抉擇",short:"那個抉擇",question:"「該留下、該離開，還是該換一條路？」",order:["train","diner","obs"],
verdict:{diner:"你不缺本事，你缺的是把力氣花在對得起自己的地方。湯要熬給值得的鍋，力氣也是。",
train:"你正在換軌，慢不是退步，是在對準方向。別人的班次再快，也到不了你要去的站。",
obs:"你的光是長距離的，亮得慢，也亮得久。不用拿同齡人的進度，來催自己的星星。"},
teaser:{diner:"阿靜把命盤攤在櫃檯上，湯勺停在半空，輕聲說：「你這鍋湯的火候，我看見了——」",
train:"阿嵐翻過票根，背面印著未來三年的站名。他用手指輕輕壓著，像怕你還沒準備好——",
obs:"阿星把星圖攤開，你事業的那顆星被圈了起來，旁邊寫滿了小字——"}},
money:{label:"金錢與底氣",short:"金錢的底氣",question:"「錢總是留不住，是我不夠努力，還是方法不對？」",order:["diner","train","obs"],
verdict:{diner:"財像湯，火候到了才濃。你自己賺、自己存、自己決定——這份底氣，誰都拿不走。",
train:"這幾年是累積站，不是揮霍站。帳算清、票根留好，選擇權就會慢慢回到你手上。",
obs:"種子埋下去，就別每天挖出來看。你的錢和你的願望一樣，需要時間，不需要焦慮。"},
teaser:{diner:"阿靜把命盤攤在櫃檯上，湯勺停在半空，輕聲說：「你這鍋湯的火候，我看見了——」",
train:"阿嵐翻過票根，背面印著你的財運站牌。他用手指輕輕壓著，像怕你還沒準備好——",
obs:"阿星把星圖攤開，你金錢的那顆星被圈了起來，旁邊寫滿了小字——"}},
body:{label:"身心與休息",short:"身心的休息",question:"「我是不是太脆弱？為什麼休息了還是累？」",order:["diner","obs","train"],
verdict:{diner:"身體比命盤誠實：累了就坐下。湯涼了可以再熱，人不行——今晚，先把自己餵回來。",
train:"長途車都要靠站休息，你也是。下一站請下車伸個懶腰——休息不是偷懶，是準點抵達的方法。",
obs:"星星也要等天黑才亮。你不用時時刻刻堅強，暗下來的時候，也是在發光的路上。"},
teaser:{diner:"阿靜把命盤攤在櫃檯上，湯勺停在半空，輕聲說：「你這鍋湯的火候，我看見了——」",
train:"阿嵐翻過票根，背面印著你該靠站休息的那一站。他用手指輕輕壓著，像怕你還沒準備好——",
obs:"阿星把星圖攤開，照著你的那顆星被圈了起來，旁邊寫滿了小字——"}}};
var FOCUS={
love:{label:"感情與關係",diner:"你問的是感情與關係。湯要慢火，急不得——先把自己餵飽，才有力氣分辨，誰是真的珍惜你，誰只是路過喝湯。",train:"你問的是感情與關係。上一站的人，就留在上一站；下一站上車的人，看的是現在的你。你不用為誰，把自己縮小。",obs:"你問的是感情與關係。你的星光先照自己，照亮了，適合的人自然看得見——這不是自私，是讓愛找得到你。"},
work:{label:"工作與抉擇",diner:"你問的是工作與抉擇。先吃飽，再拚。你的命盤不缺能力，缺的是把力氣用在會被看見、也對得起自己的地方。",train:"你問的是工作與抉擇。列車正在換軌的路段，慢一點不是退步，是在對準方向——方向對了，速度才有意義。",obs:"你問的是工作與抉擇。你的光是長距離的，不用跟流星比快，也不用跟同齡人比進度；亮得久的，才走得遠。"},
money:{label:"金錢與底氣",diner:"你問的是金錢與底氣。財像湯，火候到了才濃。自己賺、自己存、自己決定，這份底氣誰都拿不走。",train:"你問的是金錢與底氣。這幾站是累積站，不是揮霍站；票根留好，帳算清，選擇權就在你手上。",obs:"你問的是金錢與底氣。種子先埋土裡，別每天挖出來看。複利跟發芽一樣，需要的是時間，不是焦慮。"},
body:{label:"身心與休息",diner:"你問的是身心與休息。身體比命盤誠實，累了就坐下。湯涼了可以再熱，人不行——先照顧人，再談其他。",train:"你問的是身心與休息。長途車要靠站休息，你也是。下一站，請你下車伸個懶腰，看看窗外的海。",obs:"你問的是身心與休息。星星也要等天黑才亮，你不用時時刻刻發光，也不用時時刻刻堅強。"}};
var PROLOGUE=[
{img:"/night/city.svg",alt:"雨夜路口，撐著透明傘的人看著手機，城市燈光倒映在濕地面",focus:[42,42,1.08],chapter:"序章 · 一",time:"23:47 — 還沒回家",title:"今晚，你帶著哪一件事？",
text:"手機又亮起來。今天你回了工作、回了別人、回了所有「在嗎？」——\n唯獨心裡那一件事，沒人問，你也沒說。\n巷子盡頭有一間店，只在雨夜開門。進門之前，先選一件：\n今晚最放不下的，是哪一件？",
choices:[
{label:"感情與關係 — 他到底在不在乎我？",tag:"問感情與關係",focus:"love",reply:"好，今晚就帶著「那段關係」進門。\n先選一扇門慢慢聊；走完、報上生辰，掌櫃才照你的命盤給判語。\n不先猜，才說得準。"},
{label:"工作與抉擇 — 留下，還是換路？",tag:"問工作與抉擇",focus:"work",reply:"好，今晚就帶著「那個抉擇」進門。\n先選一扇門慢慢聊；走完、報上生辰，掌櫃才照你的命盤給判語。\n不先猜，才說得準。"},
{label:"金錢與底氣 — 錢為何留不住？",tag:"問金錢與底氣",focus:"money",reply:"好，今晚就帶著「金錢的底氣」進門。\n先選一扇門慢慢聊；走完、報上生辰，掌櫃才照你的命盤給判語。\n不先猜，才說得準。"},
{label:"身心與休息 — 為什麼還是累？",tag:"問身心與休息",focus:"body",reply:"好，今晚就帶著「身心的休息」進門。\n先選一扇門慢慢聊；走完、報上生辰，掌櫃才照你的命盤給判語。\n不先猜，才說得準。"}],
next:"沿著雨聲走進巷子"},
{img:"/night/hall.svg",alt:"店內大廳並排三扇門：湯的熱氣、列車圓窗與星空植物",focus:[50,45,1.06],chapter:"序章 · 二",time:"23:58 — 今晚一扇門",title:"帶走一樣，留下一樣",
text:"轉進巷子，雨聲忽然變小了。店裡的燈亮著，櫃檯上有一杯還冒著熱氣的茶，\n像是專程為你留的。看不見人，卻聽見一個溫和的聲音：\n「傘放那邊，先坐下——今晚，先輪到你。」\n簾子後面有三扇門，牆上寫著店規：「一晚一件事，帶走一樣，也留下一樣。」\n今晚只推開一扇，其他留給下一個雨夜。哪一種聲音，先叫住你？",
choices:[
{label:"湯滾的聲音 — 深夜食堂 · 阿靜",tag:"先聽見湯聲",door:"diner",reply:"熱氣從門縫裡鑽出來，帶著一點蔥花的香。\n門後有人說：「坐下。今晚，先輪到你。」\n判語先不說——等你走完這一門、報上生辰，我照你的命盤，慢慢說給你聽。"},
{label:"列車的聲音 — 夜行列車 · 阿嵐",tag:"先聽見列車聲",door:"train",reply:"匡噹、匡噹，節奏很穩，像心跳慢下來。\n門後有人說：「票拿好，你的人生不用趕別人那班。」\n判語先不說——等你走完這一門、報上生辰，我照你的命盤，慢慢說給你聽。"},
{label:"夜風與植物 — 屋頂溫室 · 阿星",tag:"先聽見夜風",door:"obs",reply:"涼涼的風帶著葉子的味道，門縫裡漏出一點星光。\n門後有人說：「你的光，不用跟任何人比快。」\n判語先不說——等你走完這一門、報上生辰，我照你的命盤，慢慢說給你聽。"}],
next:"推開這扇門"}];
var BADGE_LABEL={diner:"八字 · 五行湯方",train:"紫微 · 人生站牌",obs:"占星 · 星盤種子"};
var SRC_LABEL={diner:"八字流派",train:"紫微流派",obs:"占星流派"};
var SCENE_CLOCKS=["00:22","00:41","01:00","01:18","01:36"];

/* ---------- 2. 狀態（單一來源，reset 一次清乾淨） ---------- */
function freshState(){return{
  focus:"love",mood:"tired",moodChosen:false,gender:"female",          /* 今晚那件事與狀態 */
  door:null,world:null,scene:0,tags:{diner:[],train:[],obs:[]},done:false, /* 今晚這一門 */
  prologue:0,prologuePick:{},prologueTags:[],
  chart:null,verdictRevealed:false,                    /* 生辰與判語 */
  unlocked:false,live:false,paid:0,                    /* 今晚這一份報告 */
  returnTo:null,lastFocus:null,birthOrigin:null,payOrigin:null,paidChanged:false, /* 返回點 */
  typing:null,typingActive:false,choosing:false,doorOpening:false,paying:false,
  payPlan:"single",bgToken:0,run:0}}
var state=freshState();
var $=function(id){return document.getElementById(id)};
function worry(){return WORRY[state.focus]||WORRY.love}
function tonightDoor(){return state.door||worry().order[0]}
function verdictLine(world){return worry().verdict[world||tonightDoor()]}
function cleanTags(k){return state.tags[k].slice()}
function moodEpi(){return state.moodChosen?MOODS[state.mood].epi:"今晚帶進門的那件事，已經比進門時清楚一點了。"}

/* ---------- 3. 舞台：背景、時鐘、提示 ---------- */
var bg=$("bg");
var SAVE_DATA=!!(navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||"")));
function imgVariant(src){if(SAVE_DATA)return src.replace(".svg","-s.svg");if(window.innerWidth<=900)return src.replace(".svg","-m.svg");return src}
var prefetched={};
function prefetchImg(src){if(SAVE_DATA||!src)return;var v=imgVariant(src);if(prefetched[v])return;prefetched[v]=true;var im=new Image();im.decoding="async";im.src=v}
bg.dataset.cur=imgVariant("/night/cover.svg");
function applyFocus(f){if(!f)f=[50,50,1.02];bg.style.transformOrigin=f[0]+"% "+f[1]+"%";bg.style.transform="scale("+f[2]+")"}
function setBg(src,alt,focus,dawn){state.bgArgs={src:src,alt:alt,focus:focus,dawn:!!dawn};var v=imgVariant(src),tok=++state.bgToken;bg.alt=alt;bg.classList.toggle("dawn",!!dawn);
if(bg.dataset.cur===v){applyFocus(focus);bg.style.opacity=1;return}
bg.style.opacity=0;setTimeout(function(){if(tok!==state.bgToken)return;bg.removeAttribute("srcset");
bg.onload=function(){if(tok===state.bgToken)bg.style.opacity=1};
bg.onerror=function(){if(tok===state.bgToken)bg.style.opacity=1};
bg.src=v;bg.dataset.cur=v;applyFocus(focus);
if(bg.complete&&bg.naturalWidth)bg.style.opacity=1},90)}
/* 捲動還原：前進到新一步回頂端，返回上一頁回到離開的位置 */
var screenScroll={},currentScreen="coverScreen";
function show(id,opts){opts=opts||{};
if(currentScreen&&currentScreen!==id&&$(currentScreen))screenScroll[currentScreen]=$(currentScreen).scrollTop;
document.querySelectorAll(".screen").forEach(function(x){x.classList.toggle("active",x.id===id)});
var el=$(id);el.classList.toggle("noAnim",!!opts.restore);
el.scrollTop=opts.restore?(currentScreen===id?el.scrollTop:(screenScroll[id]||0)):0;
currentScreen=id;var __root=document.querySelector(".nightSpace");if(__root)__root.dataset.screen=id;window.scrollTo(0,0)}
function setClock(t){state.clockText=t;$("clock").textContent=t}
function reveal(el){if(!el)return;var r=el.getBoundingClientRect(),vh=window.innerHeight;
if(r.bottom>vh-8||r.top<0)el.scrollIntoView({block:"nearest",behavior:reducedMotion()?"auto":"smooth"})}
/* 手機鍵盤／瀏覽器工具列：舞台高度跟著可視範圍走，底部按鈕不被蓋住 */
(function(){function fit(){var h=window.visualViewport?window.visualViewport.height:window.innerHeight;
var __r=document.querySelector(".nightSpace");if(__r)__r.style.setProperty("--vvh",Math.round(h)+"px")}
fit();window.addEventListener("resize",fit);window.addEventListener("orientationchange",function(){setTimeout(fit,120)});
if(window.visualViewport)window.visualViewport.addEventListener("resize",fit);
document.addEventListener("focusin",function(e){var t=e.target;
if(t&&(t.tagName==="INPUT"||t.tagName==="SELECT"))setTimeout(function(){reveal(t)},320)})})();
/* 覆蓋層：鎖住背景互動；瀏覽器返回鍵先關彈窗，不離開這一夜 */
var overlayHistory=false;
function setOverlayLock(on){document.querySelectorAll(".screen,#topbar").forEach(function(el){
if(on){el.setAttribute("inert","");el.setAttribute("aria-hidden","true")}
else{el.removeAttribute("inert");el.removeAttribute("aria-hidden")}})}
function pushOverlay(name){try{history.pushState({overlay:name},"");overlayHistory=true}catch(e){overlayHistory=false}}
function replaceOverlay(name){try{history.replaceState({overlay:name},"")}catch(e){}}
function consumeOverlayHistory(){if(overlayHistory){overlayHistory=false;try{history.back()}catch(e){}}}
window.addEventListener("popstate",function(){overlayHistory=false;
if($("ritual").classList.contains("show"))closeRitual("restore");
else if($("paywall").classList.contains("show"))closePaywall()});
var SCREEN_LABEL={coverScreen:"返回封面",prologueScreen:"返回序章",lobbyScreen:"返回大廳",storyScreen:"返回對話",birthScreen:"返回登記簿",verdictScreen:"返回判語",receiptScreen:"返回小票",epiScreen:"返回天亮小票"};
var toastTimer=null;
function showToast(msg){var t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show")},3400)}
function reducedMotion(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}
function buzz(ms){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}

/* ---------- 4. 選項互動（燈光跟著指尖、印章落下） ---------- */
function makeChoice(label,idx){var b=document.createElement("button");b.className="choice";b.style.setProperty("--i",idx);
b.setAttribute("aria-label",label);
b.innerHTML='<span class="cText"></span><span class="cKey" aria-hidden="true">'+(idx+1)+'</span><span class="cSeal" aria-hidden="true">選</span>';
b.querySelector(".cText").textContent=label;return b}
(function(){var ticking=false;
function lightAt(t,e){var r=t.getBoundingClientRect();if(!r.width)return;
t.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
t.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%")}
document.addEventListener("pointermove",function(e){if(ticking||e.pointerType==="touch")return;
var t=e.target.closest?e.target.closest(".choice,.chip,.plan"):null;if(!t)return;
ticking=true;requestAnimationFrame(function(){lightAt(t,e);ticking=false})},{passive:true});
document.addEventListener("pointerdown",function(e){
var t=e.target.closest?e.target.closest(".choice,.chip,.plan"):null;if(!t||t.disabled)return;
lightAt(t,e);if(reducedMotion())return;
var r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*1.7,rip=document.createElement("span");
rip.className="ripple";rip.style.width=rip.style.height=s+"px";
rip.style.left=(e.clientX-r.left)+"px";rip.style.top=(e.clientY-r.top)+"px";
t.appendChild(rip);setTimeout(function(){rip.remove()},600)},{passive:true})})();
document.addEventListener("keydown",function(e){
var tag=(e.target&&e.target.tagName)||"";if(tag==="INPUT"||tag==="SELECT"||tag==="TEXTAREA")return;
if(["ArrowDown","ArrowUp","ArrowRight","ArrowLeft"].indexOf(e.key)>=0){
var cur=document.activeElement;
if(!cur||cur.tagName!=="BUTTON"||!cur.parentElement)return;
var par=cur.parentElement,okPar=["choices","proChoices","pwPlans","moodChips","focusChips","genderChips"].indexOf(par.id)>=0||par.classList.contains("doors")||par.classList.contains("regBtns")||par.classList.contains("sheetBtns");
if(!okPar)return;
var group=Array.prototype.slice.call(par.querySelectorAll(":scope > button")).filter(function(x){return !x.disabled});
if(group.length<2)return;
var i=group.indexOf(cur),fwd=(e.key==="ArrowDown"||e.key==="ArrowRight");
e.preventDefault();group[(i+(fwd?1:-1)+group.length)%group.length].focus();return}
if(/^[1-9]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
if($("paywall").classList.contains("show")||$("ritual").classList.contains("show"))return;
var box=null;
if($("prologueScreen").classList.contains("active"))box=$("proChoices");
else if($("storyScreen").classList.contains("active"))box=$("choices");
else if($("lobbyScreen").classList.contains("active"))box=document.querySelector(".doors");
if(!box)return;var kids=Array.prototype.slice.call(box.children);
if(box.classList&&box.classList.contains("doors"))kids.sort(function(a,b){var ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();return Math.abs(ra.top-rb.top)>8?ra.top-rb.top:ra.left-rb.left});
var btn=kids[+e.key-1];if(btn&&!btn.disabled){e.preventDefault();btn.click()}}});
var STEMS=["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
var BRANCHES=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
var STEM_EL=["木","木","火","火","土","土","金","金","水","水"];
var BRANCH_EL=["水","土","木","木","土","火","火","土","金","金","土","水"];
var ANIMALS=["鼠","牛","虎","兔","龍","蛇","馬","羊","猴","雞","狗","豬"];
var SIGNS=["牡羊座","金牛座","雙子座","巨蟹座","獅子座","處女座","天秤座","天蠍座","射手座","摩羯座","水瓶座","雙魚座"];
var SIGN_EL=["火","土","風","水","火","土","風","水","火","土","風","水"];
function gz(i){return STEMS[i%10]+BRANCHES[i%12]}
function yearGzIndex(y,m,d){var yy=(m<2||(m===2&&d<4))?y-1:y;return ((yy-4)%60+60)%60}
function sunSignIndex(m,d){var starts=[[1,20,10],[2,19,11],[3,21,0],[4,20,1],[5,21,2],[6,21,3],[7,23,4],[8,23,5],[9,23,6],[10,23,7],[11,22,8],[12,22,9]];var idx=9;for(var i=0;i<starts.length;i++){if(m>starts[i][0]||(m===starts[i][0]&&d>=starts[i][1]))idx=starts[i][2]}return idx}
/* 真引擎橋接：盤面由 GENSHU 既有引擎計算（八字／紫微／占星），
   本檔只組裝敘事，不排盤、不改演算法。 */
function calcChartAsync(dateStr,timeStr,place,gender){
  if(!window.__genshuNightChart)return Promise.reject(new Error("engine-not-ready"));
  return window.__genshuNightChart({date:dateStr,time:timeStr||"",place:place,gender:gender||"female"});
}

/* ---------- 5. 主線流程 ---------- */
$("enterBtn").addEventListener("pointerdown",function(){prefetchImg("/night/city.svg");prefetchImg("/night/hall.svg")},{passive:true});
$("enterBtn").addEventListener("click",function(){buzz(8);startPrologue(0)});

function startPrologue(i){state.prologue=i;var c=PROLOGUE[i];
setClock(c.time.slice(0,5));setBg(c.img,c.alt,c.focus);
$("proChapter").textContent=c.chapter+" / 二";
var dots=$("proDots");dots.innerHTML="";
PROLOGUE.forEach(function(_,j){var d=document.createElement("i");if(j<=i)d.className="on";dots.appendChild(d)});
$("proTime").textContent=c.time;$("proTitle").textContent=c.title;
var txt=c.text;
if(i===1)txt+="\n你帶進門的那件事——"+worry().question+"今晚選一扇門，陪你慢慢看它。";
$("proSkip").style.visibility=i===0?"hidden":"visible";
$("proSkip").textContent="跳過，進大廳";
$("proText").textContent=txt;
$("proReply").className="";$("proReply").textContent="";
$("proNextRow").className="";
$("proMetaBack").setAttribute("aria-label",i===0?"返回封面":"返回上一幕");
$("proChangeHint").textContent=i===0?"選一件就好，之後還能改。":"選一扇門就好，之後還能改。";
$("proChangeHint").className="show";
var box=$("proChoices");box.innerHTML="";
function applyPick(ch,b,silent){
  var prev=state.prologuePick[i];
  if(prev&&prev.tag!==ch.tag){
    var stillUsed=Object.keys(state.prologuePick).some(function(k){return +k!==i&&state.prologuePick[k].tag===prev.tag});
    if(!stillUsed)state.prologueTags=state.prologueTags.filter(function(t){return t!==prev.tag})}
  state.prologuePick[i]={tag:ch.tag,door:ch.door||null};
  if(state.prologueTags.indexOf(ch.tag)<0)state.prologueTags.push(ch.tag);
  if(ch.focus)state.focus=ch.focus;
  if(ch.door)state.door=ch.door;
  box.querySelectorAll(".choice").forEach(function(x){var mine=x===b;
    x.classList.toggle("picked",mine);x.classList.toggle("notPicked",!mine);
    x.setAttribute("aria-pressed",mine?"true":"false")});
  if(ch.door){var dw=WORLDS[ch.door];setBg(dw.img,dw.alt,[50,45,1.1]);
    $("proNext").textContent="推開「"+dw.name.split("· ")[1]+"」的門 →"}
  else{applyFocus([c.focus[0],c.focus[1],c.focus[2]+0.06]);$("proNext").textContent=c.next}
  var r=$("proReply");r.className="";void r.offsetWidth;r.textContent=ch.reply;r.className="show";
  $("proNextRow").className="show";
  $("proChangeHint").textContent="選錯也沒關係，點另一個就好——掌櫃不催你。";
  $("proChangeHint").className="show";
  if(!silent){buzz(10);chime();setTimeout(function(){reveal($("proNextRow"))},60)}}
c.choices.forEach(function(ch,ci){var b=makeChoice(ch.label,ci);b.setAttribute("aria-pressed","false");
  b.addEventListener("click",function(e){applyPick(ch,b,b.classList.contains("picked"));
    if(e.detail===0)$("proNext").focus({preventScroll:true})});
  box.appendChild(b)});
var saved=state.prologuePick[i];
if(saved){var si=c.choices.findIndex(function(ch){return ch.tag===saved.tag});
  if(si>=0)applyPick(c.choices[si],box.children[si],true)}
show("prologueScreen");$("proCard").focus({preventScroll:true})}
$("proNext").addEventListener("click",function(){buzz(8);
  if(state.prologue<PROLOGUE.length-1){prefetchImg("/night/hall.svg");startPrologue(state.prologue+1)}
  else startWorld(tonightDoor())});           /* 選完門直入對話，不在大廳重選一次 */
$("proMetaBack").addEventListener("click",function(){buzz(6);
  if(state.prologue>0)startPrologue(state.prologue-1);
  else{setBg("/night/cover.svg","雨夜巷子盡頭亮著溫暖燈光的三扇門",[50,50,1.02]);setClock("23:47");show("coverScreen",{restore:true})}});
$("proSkip").addEventListener("click",function(){goLobby()});

/* 大廳：換門／回訪。點哪扇就進哪扇；走完後其他門留給下一個雨夜。 */
function syncDoors(){var rec=tonightDoor();
["diner","train","obs"].forEach(function(k){
  var d=document.querySelector('.door[data-world="'+k+'"]'),b=$("badge-"+k),isTonight=k===rec;
  d.classList.toggle("recommended",isTonight);
  d.classList.toggle("futureDoor",!isTonight);
  d.classList.toggle("done",state.done&&isTonight);
  b.textContent=BADGE_LABEL[k]+(state.done?(state.unlocked&&isTonight?" · 報告已啟封":isTonight?" · 今晚這一扇":" · 留給下一個雨夜"):(isTonight?" · 掌櫃建議這一扇":""));
  b.classList.toggle("unlocked",!!(state.unlocked&&isTonight));
  d.querySelector(".doorCta").textContent=state.done&&isTonight?"再走一次 →":state.done?"留給下一個雨夜 · 下次再推":"推門進去 →";
  d.querySelector(".recTag").textContent=state.done?"今晚這一扇":"掌櫃建議";
  d.setAttribute("aria-label",WORLDS[k].name+"，"+BADGE_LABEL[k]+(state.done?(isTonight?"，今晚這一扇":"，留給下一個雨夜"):(isTonight?"，掌櫃建議這一扇":"，今晚也可以推這扇"))+(state.done&&isTonight?"，已走完，可再走一次":""))})}
function goLobby(restore){setBg("/night/hall.svg","店內大廳並排三扇門：湯的熱氣、列車圓窗與星空植物",[50,45,1.08]);
show("lobbyScreen",{restore:!!restore});setClock(state.done?"02:58":"00:05");
$("lobbyBack").textContent=state.done?"← 返回天亮小票":"← 返回序章";
$("dawnBtn").classList.toggle("show",state.done);
var wt=$("worryThread");
wt.innerHTML="今晚你帶進門的，是<b>"+worry().short+"</b>——"+worry().question+
  (state.done?"<br>這一門走完了。其他兩扇，留給下一個雨夜。":"<br>推開一扇門慢慢聊；判語，要等走完、報上生辰才說。");
wt.className="show";
renderChartPills();syncDoors();
document.querySelector(".lobbyHead h2").textContent=state.done?"今晚這一門，走完了":"今晚一扇門";
$("journey").innerHTML=state.done?'<span>選一件事 ✓</span><i>→</i><span>選一扇門 ✓</span><i>→</i><span>走完對話 ✓</span><i>→</i><span class="now">判語與小票</span>':'<span>選一件事</span><i>→</i><span class="now">選一扇門</span><i>→</i><span>走完對話</span><i>→</i><span>判語與小票</span>';
if(!state.done)setTimeout(function(){prefetchImg(WORLDS[tonightDoor()].img)},700)}
$("lobbyBack").addEventListener("click",function(){buzz(6);
if(state.done)epilogue(true);else startPrologue(state.prologue)});
document.querySelectorAll(".door").forEach(function(d){
d.addEventListener("pointerdown",function(){prefetchImg(WORLDS[d.getAttribute("data-world")].img)},{passive:true});
d.addEventListener("click",function(){var key=d.getAttribute("data-world");
  if(state.done&&key!==tonightDoor()){buzz(6);showToast("這扇門留給下一個雨夜——今晚先把這一件事說完");return}
  if(state.doorOpening)return;state.doorOpening=true;buzz(12);
  document.querySelectorAll(".door").forEach(function(x){x.classList.toggle("opening",x===d);x.classList.toggle("dimmedDoor",x!==d)});
  setTimeout(function(){state.doorOpening=false;
    document.querySelectorAll(".door").forEach(function(x){x.classList.remove("opening","dimmedDoor")});
    startWorld(key)},reducedMotion()?0:430)})});

/* 對話五幕：只收集選擇，不給判語 */
function startWorld(key){state.door=key;state.world=key;state.scene=0;state.run++;
state.done=false;state.verdictRevealed=false;state.tags[key]=[];
var w=WORLDS[key];$("worldName").textContent=w.name;
setBg(w.img,w.alt,w.scenes[0].focus);show("storyScreen");renderScene()}
var backArmed=false,backTimer=null;
function resetBackBtn(){backArmed=false;clearTimeout(backTimer);var b=$("backBtn");b.textContent="← 回大廳";b.classList.remove("armed")}
$("backBtn").addEventListener("click",function(){
if(state.scene>0&&state.tags[state.world].length&&!backArmed){backArmed=true;var b=$("backBtn");
  b.textContent="確定離開？再按一次，進度不保留";b.classList.add("armed");
  backTimer=setTimeout(resetBackBtn,3200);return}
resetBackBtn();state.run++;clearInterval(state.typing);state.typingActive=false;goLobby(true)});
function syncChoiceState(){var dis=!!state.typingActive;
document.querySelectorAll("#choices .choice").forEach(function(b){b.disabled=!!state.choosing;
  if(dis){b.classList.add("waiting");b.classList.remove("ready")}
  else if(!b.classList.contains("ready")){b.classList.remove("waiting");b.classList.add("ready")}});
$("nextBtn").disabled=dis;$("typeHint").style.display=dis?"block":"none"}
var finishTyping=null;
function typeLine(text,instant){var el=$("line");clearInterval(state.typing);
el.style.minHeight="";el.textContent=text;
el.style.minHeight=el.offsetHeight+"px";   /* 先量好整段高度，打字時版面不跳 */
function done(){clearInterval(state.typing);state.typingActive=false;finishTyping=null;el.textContent=text;
  var sr=$("srLine");if(sr)sr.textContent=text;syncChoiceState()}
finishTyping=done;
if(instant||reducedMotion()){done();return}
state.typingActive=true;el.textContent="";syncChoiceState();var i=0;
state.typing=setInterval(function(){i++;el.textContent=text.slice(0,i);if(i>=text.length)done()},11)}
$("dialog").addEventListener("click",function(e){
if(state.typingActive&&finishTyping&&!e.target.closest("button"))finishTyping()});
function renderScene(instant){var w=WORLDS[state.world],sc=w.scenes[state.scene];
applyFocus(sc.focus);setClock(SCENE_CLOCKS[state.scene]);
var st=$("storyThread");
st.innerHTML="今晚這一件事：<b>"+worry().short+"</b> "+worry().question;
st.className="show";
resetBackBtn();
$("sceneCount").textContent="第 "+(state.scene+1)+" / "+w.scenes.length+" 幕";
var dots=$("dots");dots.innerHTML="";
w.scenes.forEach(function(_,i){var d=document.createElement("i");if(i<=state.scene)d.className="on";dots.appendChild(d)});
var sp=$("speaker");sp.textContent=sc.who;sp.className=sc.cls;
var prev=$("scenePrev");prev.hidden=state.scene===0;prev.textContent="← 上一幕";
typeLine(sc.text,instant);$("nextRow").className="";
var box=$("choices");box.innerHTML="";box.classList.remove("gone");
sc.choices.forEach(function(c,ci){var b=makeChoice(c.label,ci);
  b.addEventListener("click",function(){choose(c,b)});box.appendChild(b)});
syncChoiceState()}
function pickThen(btn,proceed){
if(state.choosing)return;state.choosing=true;
var box=$("choices"),world=state.world,scene=state.scene,run=state.run;
box.querySelectorAll(".choice").forEach(function(x){x.disabled=true;
  x.classList.toggle("picked",x===btn);x.classList.toggle("dimmed",x!==btn)});
buzz(14);chime();
var sc=WORLDS[world].scenes[scene];
if(sc&&sc.focus)applyFocus([sc.focus[0],sc.focus[1],sc.focus[2]+0.05]);
setTimeout(function(){box.classList.add("gone");
  setTimeout(function(){state.choosing=false;box.classList.remove("gone");
    if(state.run!==run||state.world!==world||state.scene!==scene||!$("storyScreen").classList.contains("active"))return;
    proceed()},reducedMotion()?0:180)},reducedMotion()?0:460)}
function choose(c,btn){if(state.typingActive&&finishTyping)finishTyping();
pickThen(btn,function(){var w=WORLDS[state.world];
state.tags[state.world].push(c.tag);
var sp=$("speaker");sp.textContent=c.replyWho;sp.className=(c.replyWho==="旁白")?"narr":w.cls;
var prev=$("scenePrev");prev.hidden=false;prev.textContent="改選這一幕";
$("choices").innerHTML="";typeLine(c.reply);
var last=state.scene>=w.scenes.length-1;
$("nextBtn").textContent=last?"走完這一門 · 去登記簿":"繼續";
$("nextRow").className="show";syncChoiceState();
$("dialog").focus({preventScroll:true});
setTimeout(function(){reveal($("nextRow"))},60)})}
$("scenePrev").addEventListener("click",function(){buzz(6);
clearInterval(state.typing);state.typingActive=false;state.run++;
var tags=state.tags[state.world];
if($("nextRow").classList.contains("show")){tags.pop();renderScene(true)}        /* 回覆階段：改選這一幕 */
else if(state.scene>0){state.scene--;tags.pop();renderScene(true)}              /* 提問階段：回上一幕重選 */
setTimeout(function(){reveal($("dialog"))},60)});
$("nextBtn").addEventListener("click",function(){buzz(8);
if(state.scene<WORLDS[state.world].scenes.length-1){state.scene++;renderScene();
  setTimeout(function(){reveal($("dialog"))},60)}
else finishWorld()});
function finishWorld(){state.done=true;prefetchImg("/night/threshold.svg");prefetchImg("/night/dawn.svg");
if(state.chart)showVerdict();else goBirth("verdict")}

/* 登記生辰：判語的門檻。入口只有三處——走完對話、小票、天亮頁。 */
function syncBirthUI(){var w=WORLDS[tonightDoor()];
$("birthErr").style.display="none";
$("regTitle").innerHTML=state.chart?"登記簿上，<br>要改一下嗎？":"這一門走完了，<br>報上生辰吧";
$("regLead").innerHTML="你今晚的選擇，"+w.host+"都記下來了。<br>"+
  "判語不先猜——報上生辰，"+w.host+"照你的命盤、配上你剛剛親手選的路，"+
  "把「"+worry().short+"」說成<b>只屬於你</b>的那一句。<br>"+
  "判語免費。不想填也沒關係，只是那句話，會先留在登記簿裡。";
$("birthGo").textContent=state.chart?"寫進登記簿 · 更新判語":"寫進登記簿 · 聽我的判語";
$("birthSkip").textContent=state.chart?"不改了，回去":"先不填，判語先留著";
document.querySelectorAll("#focusChips .chip").forEach(function(ch){var on=ch.getAttribute("data-focus")===state.focus;
  ch.classList.toggle("on",on);ch.setAttribute("aria-pressed",on?"true":"false")});
document.querySelectorAll("#moodChips .chip").forEach(function(ch){var on=state.moodChosen&&ch.getAttribute("data-mood")===state.mood;
  ch.classList.toggle("on",on);ch.setAttribute("aria-pressed",on?"true":"false")})}
function goBirth(returnTo){state.returnTo=returnTo||"verdict";
if(currentScreen!=="birthScreen")state.birthOrigin=currentScreen;
syncBirthUI();
$("birthBack").textContent="← "+(SCREEN_LABEL[state.birthOrigin]||"返回");
setBg("/night/threshold.svg","門內櫃檯上攤著登記簿與一杯熱茶",[58,45,1.1]);show("birthScreen")}
function afterBirth(){var mode=state.returnTo;state.returnTo=null;
if(state.chart&&state.done&&(!state.verdictRevealed||mode==="verdict"))showVerdict({restore:mode==="verdict"&&state.verdictRevealed,quiet:mode==="verdict"&&state.verdictRevealed});
else if(mode==="epi")epilogue(true);
else if(mode==="receipt")showReceipt(false,true);
else if(state.done)showReceipt();
else goLobby(true)}
$("birthBack").addEventListener("click",function(){buzz(6);var o=state.birthOrigin;
if(o==="storyScreen"){var w=WORLDS[state.world];
  $("storyThread").innerHTML="今晚這一件事：<b>"+worry().short+"</b> "+worry().question;
  setBg(w.img,w.alt,w.scenes[state.scene].focus);setClock(SCENE_CLOCKS[state.scene]);
  show("storyScreen",{restore:true})}
else if(o==="verdictScreen")showVerdict({restore:true,quiet:true});
else if(o==="receiptScreen")showReceipt(false,true);
else if(o==="epiScreen")epilogue(true);
else if(o==="lobbyScreen")goLobby(true);
else{setBg("/night/cover.svg","雨夜巷子盡頭亮著溫暖燈光的三扇門",[50,50,1.02]);setClock("23:47");show("coverScreen",{restore:true})}});
function chipGroup(sel,apply){document.querySelectorAll(sel+" .chip").forEach(function(ch){
ch.setAttribute("aria-pressed",ch.classList.contains("on")?"true":"false");
ch.addEventListener("click",function(){var wasOn=ch.classList.contains("on");
  document.querySelectorAll(sel+" .chip").forEach(function(x){x.classList.remove("on");x.setAttribute("aria-pressed","false")});
  ch.classList.add("on");ch.setAttribute("aria-pressed","true");
  if(!wasOn)buzz(6);apply(ch)})})}
chipGroup("#focusChips",function(ch){state.focus=ch.getAttribute("data-focus");syncBirthUI()});
chipGroup("#genderChips",function(ch){state.gender=ch.getAttribute("data-gender")});
chipGroup("#moodChips",function(ch){state.mood=ch.getAttribute("data-mood");state.moodChosen=true});
(function(){var t=new Date(),iso=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");
$("birthDate").max=iso})();
$("birthGo").addEventListener("click",function(){var date=$("birthDate").value,err=$("birthErr");
if(!date){err.textContent="先填出生日期，掌櫃才翻得到你的那一頁。";err.style.display="block";$("birthDate").focus();return}
var y=+date.split("-")[0];
if(y<1900||date>$("birthDate").max){err.textContent="這個日期好像不太對，再確認一下出生日期。";err.style.display="block";$("birthDate").focus();return}
err.style.display="none";
var goBtn=$("birthGo");goBtn.disabled=true;var goText=goBtn.textContent;goBtn.textContent="開盤中…";
calcChartAsync(date,$("birthTime").value,$("birthPlace").value,state.gender).then(function(chart){
  state.chart=chart;goBtn.disabled=false;goBtn.textContent=goText;chime();afterBirth();
}).catch(function(){
  goBtn.disabled=false;goBtn.textContent=goText;
  err.textContent="排盤時出了點狀況，確認日期時間後再試一次。";err.style.display="block";
});
});
$("birthSkip").addEventListener("click",function(){afterBirth()});
function renderChartPills(){var box=$("chartPills"),c=state.chart;
if(!c){box.className="";box.innerHTML="";return}
box.className="show";
box.innerHTML=(state.moodChosen?'<span class="cpill">今晚 · <b>'+MOODS[state.mood].label+'</b></span>':"")+
'<span class="cpill">日主 <b>'+c.dayMaster+'</b></span><span class="cpill">'+c.pillars.join(" · ")+'</span>'+
'<span class="cpill">太陽 <b>'+c.sun+'</b></span><span class="cpill">屬<b>'+c.animal+'</b> · 問'+FOCUS[state.focus].label+'</span>'}

/* ---------- 6. 判語揭曉（生辰＋選擇齊了才說） ---------- */
var RBRAND='<div class="rBrand" aria-label="GENSHU 玄樞"><svg class="gMark" aria-hidden="true"><use href="#genshuMark"/></svg><b>GENSHU</b><span>玄樞</span></div>';
function plateHTML(w,caption){return '<figure class="reportPlate"><img src="'+w.img.replace(".svg","-s.svg")+'" srcset="'+w.img.replace(".svg","-s.svg")+' 480w, '+w.img.replace(".svg","-m.svg")+' 828w" sizes="(max-width:760px) 240px, 640px" loading="lazy" decoding="async" alt="'+w.alt+'" /><span class="plateSeal" style="color:'+w.color+';border-color:'+w.color+'">'+w.stamp+'</span><figcaption>'+caption+'</figcaption></figure>'}
function verdictBasis(world){var c=state.chart,w=WORLDS[world],tags=cleanTags(world);
var picked=tags.length?"你今晚親手選了「"+tags[0]+"」，也選了「"+tags[tags.length-1]+"」——":"";
var basis;
if(world==="diner")basis="你的四柱是 "+c.pillars.join("／")+"，日主"+c.dayMaster+"，五行"+c.strong+"旺、"+c.weak+"弱。阿靜說，這鍋湯要加"+TASTE[c.weak]+"，把"+c.weak+"慢慢補回來。";
else if(world==="train")basis="你屬"+c.animal+"，今年是"+c.curGz+"年"+(c.ming?"，命宮落在"+c.ming+"宮":"")+"，列車正行駛在你 "+Math.floor(c.age/10)*10+" 歲這十年的路段上。阿嵐說，這一站的功課，要慢慢來。";
else basis="你的太陽在"+c.sun+(c.rising?"，上升"+c.rising:"")+"。阿星把望遠鏡轉了一個角度，說找到了——今晚這顆星，就是照你的。";
return basis+"<br>"+picked+"這句判語不是猜的，是照你的命盤、配上你今晚走過的路，一句一句為你寫的。"}
function showVerdict(opts){opts=opts||{};var key=tonightDoor(),w=WORLDS[key];
state.verdictRevealed=true;setClock("02:58");
$("verdictCard").innerHTML=RBRAND+'<div class="rShop">夜間營業</div><div class="rSub">'+w.name+' · '+w.host+'親手給你的判語</div><hr>'
+plateHTML(w,w.name+' · '+w.host+'為你留的這一頁')
+'<p class="verdictKicker">判 語 · 照 你 的 命 盤 說</p>'
+'<p class="verdictQuote">「'+verdictLine(key)+'」</p>'
+'<p class="verdictBasis">'+verdictBasis(key)+'</p><hr>'
+'<p class="bridgeLine">判語不是判決，是有人把你看懂了一點。<br>剩下的來龍去脈、今年的節奏與七日小事，'+w.host+'都寫在今晚這一份報告裡。</p><hr>'
+'<p class="rFoot">這一句，免費送你 · 雨夜裡，留一盞燈給自己</p>';
$("verdictDeep").textContent=state.unlocked?"翻開今晚報告":"把判語說完 · 啟封今晚報告 NT$399";
setBg(w.img,w.alt,[50,50,1.02]);show("verdictScreen",{restore:!!opts.restore});
if(!opts.quiet)chime()}
$("verdictBack").addEventListener("click",function(){buzz(6);goBirth("verdict")});
$("verdictDeep").addEventListener("click",function(){buzz(8);
if(state.unlocked)showReceipt(true);else openPaywall()});
$("verdictReceipt").addEventListener("click",function(){buzz(8);showReceipt()});

/* ---------- 7. 小票／報告與天亮收尾 ---------- */
function threadHTML(world){var w=worry();
return '<p class="threadLine">今晚你帶進門的，是<b>'+w.short+'</b>——'+w.question+'<br>'+
(state.verdictRevealed?WORLDS[world].host+'照你的命盤給的判語：「'+verdictLine(world)+'」'
:"判語還留在登記簿裡——報上生辰，"+WORLDS[world].host+"就照你的命盤說給你聽。")+'</p>'}
function renderReceipt(){var key=tonightDoor(),w=WORLDS[key];
var rows=cleanTags(key).map(function(t,i){return "<li><span>第 "+(i+1)+" 個選擇</span><span>"+t+"</span></li>"}).join("");
$("receiptCard").innerHTML=RBRAND+'<div class="rShop">夜間營業</div><div class="rSub">'+w.name+' · 給自己的小票</div><hr>'
+plateHTML(w,w.name+' · '+w.host+'為你留的這一頁')
+'<div class="rStamp" style="color:'+w.color+';border-color:'+w.color+'">'+w.stamp+'</div>'
+"<h2>"+w.endingTitle+"</h2>"
+'<p class="rText">'+w.endingText.replace(/\n/g,"<br>")+"</p><hr>"+threadHTML(key)+"<hr>"
+'<ul class="rList">'+rows+"</ul><hr>"+deepHTML(key)+"<hr>"+(state.live?liveHTML()+"<hr>":"")
+'<p class="bridgeLine">今晚這一件事，說到這裡。其他兩扇門留給下一個雨夜——<br>櫃檯那邊，燈已經調亮，天快亮了。</p><hr>'
+'<p class="rFoot">謝謝你今晚來坐坐 · 雨夜再見<br>免費的已經給你了，深的那頁自己決定</p>';
$("downloadBtn").style.display=state.unlocked?"":"none";
$("copyBtn").textContent="複製給自己的話";
$("receiptBack").textContent=state.verdictRevealed?"← 返回判語":"← 回大廳"}
function showReceipt(scrollDeep,restore){var w=WORLDS[tonightDoor()];
renderReceipt();setBg(w.img,w.alt,[50,50,1.02]);show("receiptScreen",{restore:!!restore&&!scrollDeep});
if(scrollDeep){var d=document.querySelector("#receiptCard .deepBox");
  if(d)setTimeout(function(){d.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"start"})},80)}}
$("receiptBack").addEventListener("click",function(){buzz(6);
if(state.verdictRevealed)showVerdict({restore:true,quiet:true});else goLobby(true)});
$("receiptNext").addEventListener("click",function(){epilogue()});
$("dawnBtn").addEventListener("click",function(){epilogue()});
$("epiLobbyBtn").addEventListener("click",function(){buzz(8);goLobby(true)});
$("epiBack").addEventListener("click",function(){buzz(6);showReceipt(false,true)});
function futureDoorsHTML(){var names={diner:"深夜食堂 · 阿靜",train:"夜行列車 · 阿嵐",obs:"屋頂溫室 · 阿星"};
var rest=["diner","train","obs"].filter(function(k){return k!==tonightDoor()});
return '<div class="futureBox"><div class="lbHead">其他門 · 留給下一個雨夜</div>'+
'<p>今晚只說一件事、一份報告。<b>'+rest.map(function(k){return names[k]}).join("、")+'</b>還亮著燈，但不急著今晚走完。</p>'+
'<p>下一個雨夜，帶著新的煩惱再來推另一扇——每扇門，都照你的命盤慢慢說。</p></div>'}
function epiStatusHTML(key){var w=WORLDS[key];
if(state.unlocked)return '<div class="deepBox"><div class="lbHead">今晚這一份報告 · 已啟封</div>'+
'<p>'+w.host+'把「'+worry().short+'」寫完了，六章都在你的小票裡，隨時可以回去慢慢看。</p>'+
(state.live?"<p>活盤也啟動了，明早開始，每天一句陪你走 30 天。</p>":"")+'</div>';
if(!state.chart)return '<div class="lockedBox"><div class="lbHead">判語還留在登記簿裡</div>'+
'<p class="lbTeaser">'+w.host+'說：「判語不先猜。報上生辰，我照你的命盤，配上你今晚的選擇，說給你聽——免費。」</p>'+
'<button class="unlockBtn alt" data-birth="epi">報上生辰 · 聽我的判語</button></div>';
return '<div class="lockedBox"><div class="lbHead">今晚這一份報告 · 還封著</div>'+
'<p class="lbTeaser">'+worry().teaser[key]+'<br>判語你已經聽到了，剩下的來龍去脈，都寫在這一頁裡。</p>'+
'<button class="unlockBtn" data-unlock="1">把判語說完 · 啟封今晚報告 NT$399</button></div>'}
function renderEpi(){var names={diner:"深夜食堂",train:"夜行列車",obs:"屋頂溫室"};
var k=tonightDoor(),w=WORLDS[k];
var rows="<li><span>"+names[k]+"</span><span>"+cleanTags(k).join(" · ")+"</span></li>";
$("epiCard").innerHTML=RBRAND+'<div class="rShop">夜間營業</div><div class="rSub">今晚的小票 · 一件事 · 一扇門 · 一份報告</div><hr>'
+plateHTML(w,w.name+' · '+w.host+'今晚為你留的這一頁')
+threadHTML(k)+"<hr>"
+'<ul class="rList">'+rows+"</ul><hr>"
+'<p class="rText">'+w.endingText.replace(/\n/g,"<br>")+'<br>'+moodEpi()+'</p><hr>'
+epiStatusHTML(k)+"<hr>"+futureDoorsHTML()+"<hr>"
+'<p class="rFoot">看完這一夜，關掉頁面，好好生活。<br>下一個雨夜，巷子裡燈亮著，就是開著。</p>';
$("copyEpiBtn").textContent="複製今晚的小票";
$("downloadEpiBtn").style.display=state.unlocked?"":"none"}
function epilogue(restore){setClock("05:47");renderEpi();
setBg("/night/dawn.svg","雨停後清晨的巷子，人走向晨光",[50,45,1.05],true);
show("epiScreen",{restore:!!restore})}
var againArmed=false,againTimer=null;
$("againBtn").addEventListener("click",function(){
if(!againArmed){againArmed=true;this.textContent="確定重新開始？解鎖與生辰會清除";
  var b=this;againTimer=setTimeout(function(){againArmed=false;b.textContent="再逛一次"},3600);return}
clearTimeout(againTimer);againArmed=false;this.textContent="再逛一次";
clearInterval(state.typing);state=freshState();
$("birthDate").value="";$("birthTime").value="";$("birthPlace").selectedIndex=0;
$("birthErr").style.display="none";
$("paywall").classList.remove("show");$("ritual").classList.remove("show");
setOverlayLock(false);consumeOverlayHistory();screenScroll={};
syncDoors();setClock("23:47");
setBg("/night/cover.svg","雨夜巷子盡頭亮著溫暖燈光的三扇門",[50,50,1.02]);show("coverScreen")});

/* 複製／下載（判語只在揭曉後出現） */
function copyText(text,btn,doneLabel){
function ok(){btn.textContent=doneLabel;setTimeout(function(){btn.textContent=doneLabel.replace("已複製","複製")},2200)}
function fallback(){var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
  document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");ok()}catch(e){btn.textContent="複製失敗，請截圖保存"}
  document.body.removeChild(ta)}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(ok).catch(fallback);
else fallback()}
function htmlText(html){var d=document.createElement("div");d.innerHTML=html;
return d.textContent.replace(/\n{3,}/g,"\n\n").trim()}
function reportText(){var k=tonightDoor(),w=WORLDS[k];
var t="GENSHU 玄樞 · 夜間營業 · "+w.name+"\n今晚帶進門的："+worry().short+" "+worry().question+"\n"+
(state.verdictRevealed?w.host+"照我的命盤給的判語：「"+verdictLine(k)+"」\n":"")+
w.endingTitle+"\n"+w.endingText+"\n我的選擇："+cleanTags(k).join(" · ");
if(state.unlocked)t+="\n\n—— 今晚這一份報告 ——\n"+htmlText(deepHTML(k));
return t}
function epiText(){var k=tonightDoor(),w=WORLDS[k];
var t="GENSHU 玄樞 · 夜間營業 · 今晚的小票\n今晚帶進門的："+worry().short+" "+worry().question+"\n"+
(state.verdictRevealed?w.host+"照我的命盤給的判語：「"+verdictLine(k)+"」\n":"")+
w.name+"："+cleanTags(k).join(" · ")+"\n"+moodEpi();
if(state.unlocked)t+="\n\n—— 今晚這一份報告 ——\n"+htmlText(deepHTML(k));
if(state.live)t+="\n\n—— 活盤 ——\n"+htmlText(liveHTML());
return t+"\n\n其他門留給下一個雨夜。\n\n看完這一夜，關掉頁面，好好生活。"}
function downloadText(name,text){var blob=new Blob([text],{type:"text/plain;charset=utf-8"});
var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
document.body.appendChild(a);a.click();
setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400)}
$("copyBtn").addEventListener("click",function(){copyText(reportText(),this,"已複製給自己的話")});
$("downloadBtn").addEventListener("click",function(){
downloadText("夜間營業-"+WORLDS[tonightDoor()].name.split("· ")[1]+"-今晚報告.txt",reportText())});
$("copyEpiBtn").addEventListener("click",function(){copyText(epiText(),this,"已複製今晚的小票")});
$("downloadEpiBtn").addEventListener("click",function(){downloadText("夜間營業-今晚這一份報告.txt",epiText())});
var TAG_NOTE={"習慣先讓":"你太習慣把位置讓給別人——這一頁要你把自己也算進去。","允許自己坐下":"你已經開始允許自己休息，這是今晚最重要的一步。","說出累":"能說出累，就不用再用身體抗議。","想要被認真對待":"你的需求很清楚：不是安慰，是認真。記住這個標準。","十分鐘給自己":"界線從十分鐘開始，不必一次劃到天邊。","怕被討厭":"怕被討厭的背後，是太珍惜關係；珍惜你的人不會因此離開。","留下硬撐":"「我沒事」留在店裡了，往後說真話。","把自己算進去":"照顧名單裡有你自己，這句話要一直算數。","回去看一眼":"你願意回頭看，而不是一直逃——這需要勇氣。","遲疑":"遲疑不是軟弱，是你在保護自己。","看清自己":"你看見過去的自己其實很努力，責怪可以停了。","看清別人":"那一天不只有遺憾，這個發現會慢慢鬆開你。","留下如果":"「如果當初」這站，以後不停了。","留下比較":"別人的進度不是你的時刻表。","驚嘆":"你還看得見美，這是你的天賦，不要弄丟。","輕手輕腳":"你天生體貼別人，記得也這樣對自己。","慢下來":"星星都不急，你的光也在路上。","等答案":"答案在趕路，你先把日子過好。","許願給自己":"願望許給自己，是今晚的轉折。","想起自己":"很久沒為自己許願——從今晚開始補回來。","留下焦急":"不用馬上有答案，日子本身就是答案的一部分。","留下進度焦慮":"你沒有遲到，你在自己的軌道上。","收下種子":"種下去的東西，會在你忘記的時候發芽。","摸摸貓":"溫柔道別，也是好好生活的一部分。","先問清楚":"先問清楚再上車，你的謹慎保護過你很多次。","先坐下":"先坐下看海——你已經開始允許自己停下來。","約定":"你願意再回來坐坐，代表今晚有被好好接住。","道別":"好好道別的人，會好好往前走。","道謝":"記得道謝的人，也值得被溫柔對待。","看月亮":"下車前還看月亮——你心裡還有期待，這很好。"};

/* ---------- 8. 報告六章（照命盤與今晚選擇寫） ---------- */
var TASTE={"木":"一點酸","火":"一點苦","土":"一點甘","金":"一點辛","水":"一點鹹"};
var EL_ADVICE={"木":"多往有樹的地方走，早上曬曬太陽，把計畫寫下來再動手","火":"把話說出口、把燈打開，別一個人悶著想","土":"作息先穩住，一日三餐準時，錢包也會跟著穩","金":"學會說不、把界線劃清，斷捨離先從一個抽屜開始","水":"多喝水、早點睡，重要的決定睡一覺再說"};
var REPORT_TOC={
diner:["掌櫃親筆 · 給今晚的你","命盤留下的線索 · 四柱與五行湯方","你今晚親手選的路","接下來一年的天氣 · 四季節奏","七日小事 · 一天把自己餵回來一點","封緘 · 帶走這一句"],
train:["車掌親筆 · 給今晚的你","命盤留下的線索 · 命宮與未來三站","你今晚親手選的路","接下來一年的天氣 · 換軌與靠站","七日小事 · 一天整理一件行李","封緘 · 帶走這一句"],
obs:["守夜人親筆 · 給今晚的你","命盤留下的線索 · 太陽、上升與你的光","你今晚親手選的路","接下來一年的天氣 · 發芽之前","七日小事 · 一天澆一點水","封緘 · 帶走這一句"]};
function repSec(no,title,body){var idx=["一","二","三","四","五","六"].indexOf(no);
return '<section class="repSec" id="repSec'+idx+'"><h3 class="repH"><span class="repNo">'+no+'</span>'+title+'</h3>'+body+'</section>'}
function repNavHTML(world){var names=["親筆信","命盤線索","親手選的路","一年天氣","七日小事","封緘一句"];
return '<nav class="repNav" aria-label="報告章節">'+names.map(function(n,i){
return '<button type="button" data-rep="'+i+'">'+["一","二","三","四","五","六"][i]+' · '+n+'</button>'}).join("")+'</nav>'}
function tocHTML(items){return '<ul class="tocList">'+items.map(function(t,i){
return '<li><b>'+["一","二","三","四","五","六"][i]+'</b><span>'+t+'</span></li>'}).join("")+'</ul>'}
function choicesHTML(world){var tags=cleanTags(world);
var items=tags.map(function(t){return '<li><b>'+t+'</b><span>'+(TAG_NOTE[t]||"這一步，是你今晚親手選的方向，掌櫃都記在登記簿上了。")+'</span></li>'}).join("");
var pro=state.prologueTags.length?'<p>還沒推開任何一扇門之前，你是這樣走進來的：<b>'+state.prologueTags.join("、")+'</b>。其實那時候，你已經做了今晚最重要的選擇——先照顧自己。</p>':"";
return pro+(items?'<ul class="repTimeline">'+items+'</ul>':'<p>你還沒在這一扇門裡做選擇，掌櫃先把位置留著。</p>')}
function seasonsHTML(world){var c=state.chart,f=FOCUS[state.focus].label;
var rows={
diner:[["春 · 開火","把計畫寫下來，先做最小的一步。"+f+"的事，春天適合開口談、先試水溫。"],["夏 · 慢燉","力氣最旺的季節，也最容易硬撐。記得吃飽睡好，別把自己熬乾。"],["秋 · 收味","整理與收成：把夏天的產出變成選擇權，該談的條件，秋天慢慢談。"],["冬 · 養湯","收火養身，少做重大決定。冬天存下來的底氣，是明年的湯底。"]],
train:[["春 · 出站","新路段開始，方向先對準再加速。"+f+"的事，春天適合上車。"],["夏 · 長途","行駛最遠的一段，記得靠站休息，別在疲倦時做決定。"],["秋 · 換軌","檢視行李：該道別的道別，該留下的留好。換軌慢一點，沒關係。"],["冬 · 靠站","停下來清點票根。今年走過的路，都是明年的底氣。"]],
obs:[["春 · 播種","把願望種下去，具體到明天就能開始。"+f+"的種子，春天埋土。"],["夏 · 澆水","看不見發芽的日子最難熬——澆水就好，不要一直挖出來看。"],["秋 · 抽芽","會有一次明顯的動靜。接住它，別因為太小就看輕。"],["冬 · 守星","天黑得早，星星亮得清楚。冬天適合確認方向，明年再加速。"]]}[world];
if(c&&world==="diner")rows[1][1]+="你的五行"+c.strong+"旺，夏天尤其要補"+c.weak+"，湯裡記得加"+TASTE[c.weak]+"。";
return '<p>一年有四種天氣，你也有四種走法。不用每一天都拚，順著季節用力氣，比較不累。</p><ul class="repTimeline">'+
rows.map(function(r){return '<li><b>'+r[0]+'</b><span>'+r[1]+'</span></li>'}).join("")+'</ul>'}
function actionsHTML(world){var f=FOCUS[state.focus].label;
var acts={
diner:["好好吃一頓飯，手機翻面，專心吃完。","把一句吞回去的話寫下來，不用寄出，先寫給自己看。","為「"+f+"」做一件最小的事：傳一則訊息、查一個資料、約一個時間。","拒絕一件其實不想做的事，理由只說「我需要休息」。","買一份早餐給自己，不只買咖啡。","整理一個抽屜，把不屬於你的責任還回去。","睡前對自己說一句：我也算一個人。"],
train:["把「如果當初」寫下來，然後把紙收進抽屉最深處。","整理一件舊行李：一段關係、一筆帳、一個未回的訊息，選一件處理。","為「"+f+"」確認下一站：寫下你真正想去的地方，不是別人期待的。","刪掉一個讓你一直比較的帳號或群組，至少靜音一週。","規劃一次真正的靠站休息，排進行事曆，不可取消。","給過去的自己寫三行字：謝謝你那麼努力。","睡前看一次月亮，或想像窗外的海。"],
obs:["把種子種下去，或買一盆窗台植物。","許一個具體的願，小到明天就能開始，寫在紙上貼起來。","為「"+f+"」澆一次水：做一件五分鐘就能完成的小事。","今晚提早半小時放下手機，看窗外或天花板發呆。","拒絕跟別人的進度比較，今天只看自己的軌道。","記錄一件今天發生的小好事，星光一樣小也可以。","睡前對自己說：我的光，在路上。"]}[world];
return '<p>不用一次改變人生。七天，一天一件小事，像每天給自己留一盞燈。</p><ol class="actionList">'+
acts.map(function(a){return '<li><span>'+a+'</span></li>'}).join("")+'</ol><p>不用全做完。七天裡做到三件，這一頁就沒有白翻。</p>'}
function basisHTML(world){var c=state.chart;
if(world==="diner"){var labels=["年柱","月柱","日柱","時柱"];
var grid='<div class="chartGrid">'+[0,1,2,3].map(function(i){
return '<div><small>'+labels[i]+'</small><b>'+(c.pillars[i]||"未填")+'</b></div>'}).join("")+'</div>';
var bars=["木","火","土","金","水"].map(function(e){var n=c.counts[e];
return '<div class="elRow"><span>'+e+'</span><span class="elBar"><i style="width:'+Math.min(100,n*28)+'%"></i></span><span>'+n+'</span></div>'}).join("");
return grid+bars+'<p>日主<b>'+c.dayMaster+'</b>，五行<b>'+c.strong+'旺、'+c.weak+'弱</b>。阿靜的湯方是<b>補'+c.weak+'、收'+c.strong+'</b>：湯裡加'+TASTE[c.weak]+'，日子裡'+EL_ADVICE[c.weak]+'。</p>'+
'<p>'+c.strong+'太旺的時候，你容易用硬撐解決一切；'+c.weak+'補回來，力氣才會用在產出，而不是消耗。今年'+c.curGz+'年，先把自己餵飽，再談條件——順序不要顛倒。</p>'}
if(world==="train"){var ming=c.ming?("命宮落在<b>"+c.ming+"宮</b>"):"生時未填，命宮先空著，站牌照十年路段走";
return '<p>你屬<b>'+c.animal+'</b>，'+ming+'。今年 '+c.curYear+'（'+c.curGz+'年），列車行駛在你 <b>'+Math.floor(c.age/10)*10+' 歲這十年</b>的路段上。</p>'
+'<ul class="repTimeline"><li><b>'+c.nextYears[0]+' · '+c.nextGz[0]+'</b><span>整理行李站——清掉舊帳與消耗你的關係，先輕裝。</span></li>'
+'<li><b>'+c.nextYears[1]+' · '+c.nextGz[1]+'</b><span>換軌站——方向對了再加速，這一年適合做選擇。</span></li>'
+'<li><b>'+c.nextYears[2]+' · '+c.nextGz[2]+'</b><span>靠站收成——把前兩年的累積，變成選擇權與底氣。</span></li></ul>'
+'<p>換軌的年份不要硬衝。車到站自然會停，你要做的是把行李整理好，該道別的，好好道別。</p>'}
var kw=c.sunEl==="火"?"點燃型——先行動，答案在路上":c.sunEl==="土"?"累積型——慢，但每一步都算數":c.sunEl==="風"?"連結型——機會多半來自人與對話":"感受型——直覺是你的羅盤";
var lesson=c.sunEl==="火"?"收火":c.sunEl==="土"?"鬆土":c.sunEl==="風"?"定錨":"上岸";
return '<div class="chartGrid"><div><small>太陽</small><b>'+c.sun.replace("座","")+'</b></div><div><small>元素</small><b>'+c.sunEl+'象</b></div><div><small>上升</small><b>'+(c.rising?c.rising.replace("座",""):"未填")+'</b></div><div><small>關鍵字</small><b>'+lesson+'</b></div></div>'
+'<p>你的光是<b>'+kw+'</b>。'+c.sun+'的課題，是學會'+lesson+'——不是變成別人，是把自己的光，用對方向。</p>'
+'<p>今年行運推你的方向，是播種而不是收成；明年春天前後，會有一次明顯的發芽。種子方向朝'+(c.sunEl==="火"?"南":c.sunEl==="土"?"東":c.sunEl==="風"?"西":"北")+'的窗台，每天澆一點水就好。</p>'}
function letterHTML(world){var c=state.chart,f=FOCUS[state.focus],
mood=state.moodChosen?MOODS[state.mood].label:null;
var who={diner:"日主"+c.dayMaster+"的人",train:"屬"+c.animal+"的乘客",obs:"太陽"+c.sun+"的你"}[world];
var body={diner:'<p>'+who+'，'+(mood?'你進門的時候說自己「'+mood+'」，':'你進門的時候沒多說自己，')+'問的是「'+f.label+'」。阿靜把命盤攤在櫃檯上，湯勺停在半空——他看見的不是問題，是你太久沒好好吃一頓飯、沒把自己算進去。</p><p>所以他先給你那一句：「'+verdictLine(world)+'」</p><p>'+f.diner+'</p><p>這碗湯的火候是：先餵飽自己，再談其他。你的能力從來不是問題，問題是你總把力氣花在證明自己值得。從今晚起，順序換過來——先坐下，先吃飽，先輪到你。</p>',
train:'<p>'+who+'，'+(mood?'你上車的時候說自己「'+mood+'」，':'你上車的時候沒多說自己，')+'問的是「'+f.label+'」。阿嵐檢票時多看了一眼——你的票根上，舊站的印章蓋得太深了。</p><p>所以他先給你那一句：「'+verdictLine(world)+'」</p><p>'+f.train+'</p><p>這一站的功課不是忘記過去，是把過去放回過去。看過的那一天，已經從傷口變成故事；故事，是可以帶著往前走的。車還在開，你也在往前。</p>',
obs:'<p>'+who+'，'+(mood?'你上樓的時候說自己「'+mood+'」，':'你上樓的時候沒多說自己，')+'問的是「'+f.label+'」。阿星把望遠鏡轉向你——他說，你的光沒有問題，只是你一直拿它跟流星比快。</p><p>所以他先給你那一句：「'+verdictLine(world)+'」</p><p>'+f.obs+'</p><p>星星不急，種子不急。你想要的正在路上；在那之前，先把今天過好，也把自己照顧好。你的光，值得被慢慢看見。</p>'}[world];
return body}
var SEAL_QUOTE={diner:"餓了要吃，累了要說。<br>你也算一個人，值得好好休息。",
train:"過去是故事，不是判決。<br>你的人生，往前開。",
obs:"你的光不用跟流星比快。<br>種子埋下去，就別一直挖。"};
var LOCK_SVG='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
function deepHTML(world){var w=WORLDS[world];
if(!state.unlocked){
  if(!state.chart)return '<div class="lockedBox"><div class="lbHead">'+LOCK_SVG+'判語與報告 · 都在登記簿裡</div>'+
  '<p class="lbTeaser">'+w.host+'說：「判語不先猜，報告也不亂寫。報上生辰，我照你的命盤、配上你今晚的選擇，先免費給你一句判語，再由你決定要不要翻開報告。」</p>'+
  tocHTML(REPORT_TOC[world])+
  '<button class="unlockBtn alt" data-birth="receipt">報上生辰 · 聽我的判語</button></div>';
  return '<div class="lockedBox"><div class="lbHead">'+LOCK_SVG+'今晚這一份報告 · 一煩惱一報告</div>'+
  '<p class="lbTeaser"><b>'+w.host+'給你的判語：</b>「'+verdictLine(world)+'」<br>'+worry().teaser[world]+'</p>'+
  tocHTML(REPORT_TOC[world])+
  '<p class="blurText" aria-hidden="true">判語的來龍去脈、命盤依據、今年節奏與七日小事，都寫在這一頁裡，照你的命盤與今晚的選擇一句一句寫的。</p>'+
  '<button class="unlockBtn" data-unlock="1">把判語說完 · 啟封今晚報告 NT$399</button></div>'}
var year=state.chart?state.chart.curYear:new Date().getFullYear();
return '<div class="deepBox"><div class="lbHead">'+LOCK_SVG+'今晚這一份報告 · 已啟封</div>'+repNavHTML(world)
+repSec("一",REPORT_TOC[world][0],letterHTML(world))
+repSec("二",REPORT_TOC[world][1],basisHTML(world))
+repSec("三",REPORT_TOC[world][2],choicesHTML(world))
+repSec("四",REPORT_TOC[world][3],seasonsHTML(world))
+repSec("五",REPORT_TOC[world][4],actionsHTML(world))
+repSec("六",REPORT_TOC[world][5],'<p class="sealQuote">'+SEAL_QUOTE[world]+'</p><p class="signLine">— '+w.host+' · GENSHU 玄樞 夜間營業 · '+year+' 年雨夜</p>')
+'<p class="evSrc2">依據：'+SRC_LABEL[world]+'（GENSHU 真引擎計算，生辰只在這台裝置上排盤）。報告是陪你想清楚的燈，不是替你做決定的手。</p>'
+(!state.live?'<button class="unlockBtn alt" data-unlock="1">加活盤 30 天 · 補差價 NT$100（合計 NT$499）</button>':"")+'</div>'}
function liveHTML(){if(!state.live)return "";
var c=state.chart,f=FOCUS[state.focus];
var first=c?("明早第一句，照你的日主"+c.dayMaster+"與「"+f.label+"」走：「先把自己放回中心，今天只做一件小事就好。」")
:("明早第一句，照你今晚帶進門的「"+worry().short+"」走：「先把自己放回中心，今天只做一件小事就好。」");
return '<div class="liveBox"><div class="lbHead">活盤 · 已啟動（30 天）</div><p>'+first+'</p>'+
'<p>每天一句，時間自選、可全關，斷簽不催——活盤陪你把今晚的答案，慢慢活進日常。</p></div>'}

/* ---------- 9. 付費牆與啟封儀式（覆蓋層） ---------- */
function planList(){var w=WORLDS[tonightDoor()];
if(state.paid>=399&&!state.live)return[{id:"live",name:"加活盤 30 天",price:100,tag:"補差價",
desc:"今晚報告已啟封，再加 30 天活盤：每天一句照你的節奏走的提醒，時間自選、可全關，斷簽不催。合計 NT$499。"}];
return[{id:"single",name:"今晚這一份報告",price:399,tag:"一煩惱一報告",
desc:"把「"+worry().short+"」慢慢說完："+w.host+"親筆、命盤依據、你親手選的路、一年天氣、七日小事、封緘一句（六章）。一次買斷，可下載。"},
{id:"live",name:"今晚報告 + 活盤 30 天",price:499,tag:"陪你走完",
desc:"今晚報告全開，再加 30 天活盤：每天一句提醒，時間自選、可全關，斷簽不催。"}]}
function openPaywall(){if(!state.chart){goBirth("receipt");return}
if($("paywall").classList.contains("show"))return;
state.paying=false;state.payPlan=(state.paid>=399&&!state.live)?"live":"single";
state.payOrigin=currentScreen;
var w=WORLDS[tonightDoor()];
$("pwTitle").textContent="把那句話，慢慢說完";
$("pwLead").innerHTML=w.host+"說：「判語已經免費給你了。"+
"今晚這一份報告，會把「"+worry().short+"」的來龍去脈、今年的節奏與七日小事，一頁一頁寫給你。<b>其他門，留給下一個雨夜。</b>」";
$("pwBack").textContent="← "+(SCREEN_LABEL[state.payOrigin]||"返回查看");
$("pwBack").setAttribute("aria-label",(SCREEN_LABEL[state.payOrigin]||"返回上一頁")+"查看，方案選項會留在這裡");
renderPlans();
$("pwMain").style.display="block";$("pwSuccess").style.display="none";$("pwFoot").style.display="";
var sheet=$("paySheet");sheet.style.transform="";sheet.style.transition="";
$("pwDim").style.opacity="";
state.lastFocus=document.activeElement;
$("paywall").classList.add("show");pushOverlay("paywall");
$("pwScroll").scrollTop=0;                 /* 每次打開都從方案頂端看起 */
requestAnimationFrame(function(){$("pwScroll").scrollTop=0});
sheet.focus({preventScroll:true});setOverlayLock(true)}
function syncPlanUI(){var cur=planList().filter(function(x){return x.id===state.payPlan})[0];
if(!cur)return;
$("pwPay").textContent="即將開放收款 NT$"+cur.price;
$("pwSummary").textContent="已選："+cur.name+" · NT$"+cur.price}
function renderPlans(){var box=$("pwPlans");box.innerHTML="";
planList().forEach(function(pl,pi){var b=document.createElement("button");
b.className="plan"+(state.payPlan===pl.id?" on":"");b.style.setProperty("--i",pi);
b.setAttribute("role","radio");
b.setAttribute("aria-checked",state.payPlan===pl.id?"true":"false");
b.innerHTML='<span class="radio"></span><span class="pMain"><span class="pName">'+pl.name+'</span>'+
(pl.tag?'<span class="pTag">'+pl.tag+'</span>':"")+'<span class="pDesc">'+pl.desc+'</span></span>'+
'<span class="pPrice"><b>NT$'+pl.price+'</b></span>';
b.addEventListener("click",function(){if(state.payPlan===pl.id)return;state.payPlan=pl.id;buzz(6);
  box.querySelectorAll(".plan").forEach(function(x){var mine=x===b;
    x.classList.toggle("on",mine);x.setAttribute("aria-checked",mine?"true":"false")});
  syncPlanUI()});
box.appendChild(b)});
syncPlanUI()}
/* 返回查看：關閉彈窗，回到打開它的那一頁，捲動位置原封不動；
   若剛付完款，先把那一頁更新成已啟封的樣子再回去。 */
function closePaywall(){if(!$("paywall").classList.contains("show"))return;
state.paying=false;
$("paywall").classList.remove("show");setOverlayLock(false);
var focusBack=state.lastFocus;
if(state.paidChanged){state.paidChanged=false;
  if(state.payOrigin==="receiptScreen"){var y=$("receiptScreen").scrollTop;
    renderReceipt();$("receiptScreen").scrollTop=y;focusBack=$("receiptCard")}
  else if(state.payOrigin==="epiScreen"){var y2=$("epiScreen").scrollTop;
    renderEpi();$("epiScreen").scrollTop=y2;focusBack=$("epiCard")}
  else if(state.payOrigin==="verdictScreen"){
    $("verdictDeep").textContent="翻開今晚報告"}
  showToast("報告已啟封 · 隨時回來慢慢看")}
if(focusBack&&focusBack.focus&&document.contains(focusBack))focusBack.focus({preventScroll:true})}
function requestClosePaywall(){closePaywall();consumeOverlayHistory()}
document.addEventListener("keydown",function(e){
var ritualOpen=$("ritual").classList.contains("show"),payOpen=$("paywall").classList.contains("show");
if(ritualOpen&&e.key==="Escape"){requestCloseRitual("restore");return}
if(payOpen&&e.key==="Escape"){requestClosePaywall();return}
if(e.key!=="Tab"||(!ritualOpen&&!payOpen))return;
var scope=ritualOpen?$("ritualCard"):$("paySheet");
var vis=[];scope.querySelectorAll("button:not([disabled])").forEach(function(b){
  if(b.offsetParent!==null&&b.id!=="ritualGo"||b.classList.contains("show"))vis.push(b)});
vis=vis.filter(function(b){return getComputedStyle(b).display!=="none"});
if(!vis.length)return;var first=vis[0],last=vis[vis.length-1];
if(e.shiftKey&&(document.activeElement===first||document.activeElement===scope)){e.preventDefault();last.focus()}
else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
$("pwBack").addEventListener("click",requestClosePaywall);
$("pwCloseX").addEventListener("click",requestClosePaywall);
$("pwDim").addEventListener("click",requestClosePaywall);
/* 抓手／表頭往下拖：放開超過門檻就返回，沒超過彈回來 */
(function(){var head=$("pwHead"),sheet=$("paySheet"),drag=null;
head.addEventListener("pointerdown",function(e){
if(e.target.closest("button"))return;
drag={y:e.clientY,dy:0};sheet.style.transition="none";
try{head.setPointerCapture(e.pointerId)}catch(err){}});
head.addEventListener("pointermove",function(e){if(!drag)return;
drag.dy=Math.max(0,e.clientY-drag.y);
sheet.style.transform="translateY("+drag.dy+"px)";
$("pwDim").style.opacity=String(Math.max(.25,1-drag.dy/320))});
function endDrag(){if(!drag)return;var dy=drag.dy;drag=null;
if(dy>90){sheet.style.transition=reducedMotion()?"none":"transform .22s ease";
  sheet.style.transform="translateY(105%)";
  setTimeout(requestClosePaywall,reducedMotion()?0:200)}
else{sheet.style.transition=reducedMotion()?"none":"transform .28s cubic-bezier(.22,.9,.3,1)";
  sheet.style.transform="";$("pwDim").style.opacity=""}}
head.addEventListener("pointerup",endDrag);
head.addEventListener("pointercancel",endDrag)})();
$("pwPay").addEventListener("click",function(){if(state.paying)return;state.paying=true;
chime();buzz(12);
$("pwMain").style.display="none";$("pwFoot").style.display="none";
$("pwSuccessText").innerHTML=WORLDS[tonightDoor()].host+"把今晚這一份報告留好了。<br>"+
"收款通道還在審核，尚未開放付款——現在不會扣款，也不會假裝解鎖。<br>"+
"免費判語與小票你已經完整拿到了；開放那天，這一頁等你親手啟封。";
$("pwSuccess").style.display="block";$("pwScroll").scrollTop=0;
$("pwSuccessGo").focus({preventScroll:true})});
$("pwSuccessGo").addEventListener("click",function(){openRitual()});
$("pwSuccessBack").addEventListener("click",requestClosePaywall);
function openRitual(){var w=WORLDS[tonightDoor()];
$("paywall").classList.remove("show");state.paying=false;
$("ritualImg").src=imgVariant(w.img);$("ritualImg").alt=w.alt;
$("ritualTitle").textContent=w.host+"的今晚報告，為你留好了";
$("ritualText").innerHTML="親筆判語、命盤依據、你今晚親手選的路、接下來一年的天氣、七日小事——<br>"+
"一煩惱一報告，都寫在這一頁裡。"+(state.live?"<br>活盤也啟動了，明早開始陪你走。":"")+"收款開放後，輕按印章，親手翻開。";
var seal=$("sealBtn");seal.className="";seal.textContent=w.stamp;seal.style.display="";
$("ritualHint").textContent="收款開放後，輕按印章把這一頁翻開";
$("ritualGo").className="bigBtn";$("ritualGo").textContent="先回小票查看";
$("ritual").classList.add("show");replaceOverlay("ritual");setOverlayLock(true);
$("ritualCard").scrollTop=0;
seal.focus({preventScroll:true})}
function closeRitual(dest){if(!$("ritual").classList.contains("show"))return;
$("ritual").classList.remove("show");setOverlayLock(false);
state.paidChanged=false;
showReceipt(dest==="deep",dest!=="deep");
setTimeout(function(){$("receiptCard").focus({preventScroll:true})},60)}
function requestCloseRitual(dest){closeRitual(dest);consumeOverlayHistory()}
$("sealBtn").addEventListener("click",function(){if(this.classList.contains("opened"))return;
this.classList.add("opened");chime();buzz(12);
$("ritualHint").textContent="印章先落下——收款開放那天，這一頁就是你的了。";
var go=$("ritualGo");go.className="bigBtn show";go.focus({preventScroll:true});
setTimeout(function(){reveal(go)},60)});
$("ritualGo").addEventListener("click",function(){requestCloseRitual("restore")});
$("ritualBack").addEventListener("click",function(){requestCloseRitual("restore")});
$("ritualX").addEventListener("click",function(){requestCloseRitual("restore")});
document.addEventListener("click",function(e){
var t=e.target.closest?e.target.closest("[data-unlock]"):null;
if(t){openPaywall();return}
var b=e.target.closest?e.target.closest("[data-birth]"):null;
if(b){goBirth(b.getAttribute("data-birth"));return}
var rn=e.target.closest?e.target.closest("[data-rep]"):null;
if(rn){var sec=$("repSec"+rn.getAttribute("data-rep"));
if(sec)sec.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"start"})}});

/* ---------- 10. 雨聲與環境音 ---------- */
(function(){var cv=$("rainFx"),ctx=cv.getContext("2d"),drops=[],W,H;
function resize(){W=cv.width=window.innerWidth;H=cv.height=window.innerHeight}
resize();window.addEventListener("resize",resize);
var dropN=SAVE_DATA?0:(window.innerWidth<=760?34:80);
for(var i=0;i<dropN;i++)drops.push({x:Math.random(),y:Math.random(),l:.02+Math.random()*.035,s:.011+Math.random()*.018});
var raf=null;
function frame(){ctx.clearRect(0,0,W,H);ctx.strokeStyle="rgba(190,220,228,.30)";ctx.lineWidth=1;ctx.beginPath();
drops.forEach(function(d){var x=d.x*W,y=d.y*H;ctx.moveTo(x,y);ctx.lineTo(x-3,y+d.l*H);
  d.y+=d.s;d.x-=.0012;if(d.y>1){d.y=-0.05;d.x=Math.random()}});
ctx.stroke();raf=requestAnimationFrame(frame)}
function startRain(){if(reducedMotion()||SAVE_DATA||raf)return;raf=requestAnimationFrame(frame)}
document.addEventListener("visibilitychange",function(){
if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=null}else startRain()});
startRain()})();
var audio={ctx:null,on:false,gain:null};
$("soundBtn").addEventListener("click",function(){var btn=this;
if(!audio.ctx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio.ctx=new AC();
var len=audio.ctx.sampleRate*2,buf=audio.ctx.createBuffer(1,len,audio.ctx.sampleRate),data=buf.getChannelData(0),last=0;
for(var i=0;i<len;i++){var white=Math.random()*2-1;last=(last+.02*white)/1.02;data[i]=last*3.2}
var src=audio.ctx.createBufferSource();src.buffer=buf;src.loop=true;
var filter=audio.ctx.createBiquadFilter();filter.type="lowpass";filter.frequency.value=850;
audio.gain=audio.ctx.createGain();audio.gain.gain.value=0;
src.connect(filter);filter.connect(audio.gain);audio.gain.connect(audio.ctx.destination);src.start()}
audio.ctx.resume();audio.on=!audio.on;
audio.gain.gain.linearRampToValueAtTime(audio.on?.15:0,audio.ctx.currentTime+.8);
btn.classList.toggle("on",audio.on);
btn.setAttribute("aria-pressed",audio.on?"true":"false");
btn.setAttribute("aria-label",audio.on?"關閉雨聲":"開啟雨聲");
btn.querySelector(".wave").setAttribute("opacity",audio.on?"1":".35")});
function chime(){if(!audio.ctx||!audio.on)return;var t=audio.ctx.currentTime;
[880,1318].forEach(function(freq,i){var o=audio.ctx.createOscillator(),g=audio.ctx.createGain();
o.type="sine";o.frequency.value=freq;
g.gain.setValueAtTime(0,t+i*.09);
g.gain.linearRampToValueAtTime(.05,t+i*.09+.02);
g.gain.exponentialRampToValueAtTime(.0001,t+i*.09+1.1);
o.connect(g);g.connect(audio.ctx.destination);o.start(t+i*.09);o.stop(t+i*.09+1.2)})}
syncDoors();
