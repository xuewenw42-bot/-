const curriculum = [
  {
    theme: "打招呼",
    words: [
      ["hello", "/həˈloʊ/", "感叹词", "你好；喂", "Hello, how are you?", "你好，你怎么样？"],
      ["name", "/neɪm/", "名词", "名字", "My name is Anna.", "我叫安娜。"],
      ["nice", "/naɪs/", "形容词", "令人愉快的；友好的", "Nice to meet you.", "很高兴认识你。"],
      ["meet", "/miːt/", "动词", "认识；遇见", "Where can we meet?", "我们可以在哪里见面？"],
      ["from", "/frəm/", "介词", "来自", "I am from Beijing.", "我来自北京。"]
    ],
    phrase: ["Hi, I'm Alex. Nice to meet you.", "嗨，我是 Alex。很高兴认识你。", "初次见面时介绍自己。"]
  },
  {
    theme: "礼貌表达",
    words: [
      ["please", "/pliːz/", "副词", "请", "A coffee, please.", "请给我一杯咖啡。"],
      ["thanks", "/θæŋks/", "感叹词", "谢谢", "Thanks for your help.", "谢谢你的帮助。"],
      ["sorry", "/ˈsɑːri/", "感叹词", "抱歉；对不起", "Sorry, I'm late.", "抱歉，我迟到了。"],
      ["excuse", "/ɪkˈskjuːz/", "动词", "原谅；打扰", "Excuse me, is this seat free?", "打扰一下，这个座位有人吗？"],
      ["welcome", "/ˈwelkəm/", "感叹词", "不客气；欢迎", "You're welcome!", "不客气！"]
    ],
    phrase: ["Excuse me, could you help me?", "打扰一下，你能帮帮我吗？", "用礼貌的方式向别人寻求帮助。"]
  },
  {
    theme: "认识新朋友",
    words: [
      ["work", "/wɜːrk/", "名词/动词", "工作；工作", "Where do you work?", "你在哪里工作？"],
      ["live", "/lɪv/", "动词", "居住", "I live near the station.", "我住在车站附近。"],
      ["city", "/ˈsɪti/", "名词", "城市", "This city is beautiful.", "这座城市很漂亮。"],
      ["friend", "/frend/", "名词", "朋友", "She is my friend.", "她是我的朋友。"],
      ["family", "/ˈfæməli/", "名词", "家人；家庭", "My family is very kind.", "我的家人都很友善。"]
    ],
    phrase: ["Where do you live? I live nearby.", "你住在哪里？我住在附近。", "聊聊住处，开启轻松的对话。"]
  },
  {
    theme: "咖啡与点餐",
    words: [
      ["coffee", "/ˈkɔːfi/", "名词", "咖啡", "I'd like a coffee.", "我想要一杯咖啡。"],
      ["water", "/ˈwɔːtər/", "名词", "水", "Can I have some water?", "可以给我一些水吗？"],
      ["menu", "/ˈmenjuː/", "名词", "菜单", "Could I see the menu?", "我可以看看菜单吗？"],
      ["want", "/wɑːnt/", "动词", "想要", "I want a small tea.", "我想要一杯小杯茶。"],
      ["bill", "/bɪl/", "名词", "账单", "Could I have the bill?", "可以给我账单吗？"]
    ],
    phrase: ["Could I have a coffee, please?", "请问可以给我一杯咖啡吗？", "点单时可以用这句话，语气自然又礼貌。"]
  },
  {
    theme: "日常安排",
    words: [
      ["today", "/təˈdeɪ/", "副词/名词", "今天", "Are you free today?", "你今天有空吗？"],
      ["tomorrow", "/təˈmɑːroʊ/", "副词/名词", "明天", "See you tomorrow.", "明天见。"],
      ["time", "/taɪm/", "名词", "时间", "What time is it?", "现在几点？"],
      ["early", "/ˈɜːrli/", "副词/形容词", "早；提早", "I get up early.", "我起得很早。"],
      ["busy", "/ˈbɪzi/", "形容词", "忙碌的", "I'm busy this afternoon.", "我今天下午很忙。"]
    ],
    phrase: ["Are you free tomorrow afternoon?", "你明天下午有空吗？", "询问对方是否有空时使用。"]
  },
  {
    theme: "问路出行",
    words: [
      ["where", "/wer/", "副词", "哪里", "Where is the station?", "车站在哪里？"],
      ["left", "/left/", "名词/副词", "左边；向左", "Turn left here.", "在这里向左转。"],
      ["right", "/raɪt/", "名词/副词", "右边；向右", "The bank is on the right.", "银行在右边。"],
      ["street", "/striːt/", "名词", "街道", "This street is very busy.", "这条街很繁忙。"],
      ["near", "/nɪr/", "介词/形容词", "在附近", "Is there a cafe near here?", "这附近有咖啡馆吗？"]
    ],
    phrase: ["Excuse me, where is the nearest station?", "打扰一下，最近的车站在哪里？", "问路时先礼貌地引起对方注意。"]
  },
  {
    theme: "表达感受",
    words: [
      ["happy", "/ˈhæpi/", "形容词", "开心的", "I'm happy to be here.", "我很高兴来到这里。"],
      ["tired", "/ˈtaɪərd/", "形容词", "疲倦的", "I'm a little tired.", "我有一点累。"],
      ["hungry", "/ˈhʌŋɡri/", "形容词", "饿的", "Are you hungry?", "你饿了吗？"],
      ["good", "/ɡʊd/", "形容词", "好的；不错的", "The food is really good.", "食物真的很不错。"],
      ["feel", "/fiːl/", "动词", "感觉", "I feel much better now.", "我现在感觉好多了。"]
    ],
    phrase: ["How are you feeling today? I'm good, thanks.", "你今天感觉怎么样？我很好，谢谢。", "用简单的问候关心朋友。"]
  },
  {
    theme: "购物付款",
    words: [
      ["price", "/praɪs/", "名词", "价格", "What's the price?", "价格是多少？"],
      ["small", "/smɔːl/", "形容词", "小的；小号的", "Do you have a smaller size?", "有小一点的尺码吗？"],
      ["cheap", "/tʃiːp/", "形容词", "便宜的", "This one is cheaper.", "这个更便宜。"],
      ["card", "/kɑːrd/", "名词", "卡；银行卡", "Can I pay by card?", "我可以刷卡吗？"],
      ["cash", "/kæʃ/", "名词", "现金", "I don't have any cash.", "我没有现金。"]
    ],
    phrase: ["Can I pay by card?", "我可以刷卡吗？", "结账时询问能否使用银行卡。"]
  },
  {
    theme: "聊聊兴趣",
    words: [
      ["like", "/laɪk/", "动词", "喜欢", "I like this song.", "我喜欢这首歌。"],
      ["music", "/ˈmjuːzɪk/", "名词", "音乐", "What kind of music do you like?", "你喜欢什么类型的音乐？"],
      ["read", "/riːd/", "动词", "阅读", "I like to read at night.", "我喜欢晚上阅读。"],
      ["movie", "/ˈmuːvi/", "名词", "电影", "Let's watch a movie.", "我们一起看电影吧。"],
      ["weekend", "/ˌwiːkˈend/", "名词", "周末", "What do you do on weekends?", "你周末通常做什么？"]
    ],
    phrase: ["What do you like to do on weekends?", "你周末喜欢做什么？", "聊兴趣爱好，让交流更自然。"]
  },
  {
    theme: "继续交流",
    words: [
      ["because", "/bɪˈkɔːz/", "连词", "因为", "I'm learning because I enjoy it.", "我在学习，因为我喜欢。"],
      ["maybe", "/ˈmeɪbi/", "副词", "也许；可能", "Maybe we can meet later.", "也许我们可以晚点见。"],
      ["understand", "/ˌʌndərˈstænd/", "动词", "理解；明白", "I understand what you mean.", "我明白你的意思。"],
      ["again", "/əˈɡen/", "副词", "再一次", "Could you say that again?", "你可以再说一次吗？"],
      ["slowly", "/ˈsloʊli/", "副词", "慢慢地", "Could you speak more slowly?", "你可以说慢一点吗？"]
    ],
    phrase: ["Could you say that again, a little more slowly?", "你可以再说一次吗？稍微慢一点就好。", "没听清时可以礼貌地请对方重复。"]
  }
];

const STORAGE_KEY = "slowly-english-v1";
const dateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
const today = dateKey();
const emptyState = () => ({ startDate: today, days: {}, mastered: [] });
let state;
try {
  state = { ...emptyState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  if (!state.days || typeof state.days !== "object" || !Array.isArray(state.mastered)) state = emptyState();
} catch {
  state = emptyState();
}
if (!state.startDate) state.startDate = today;
if (!state.days[today]) state.days[today] = { answers: {} };

const $ = (selector) => document.querySelector(selector);
const dayDiff = Math.max(0, Math.floor((Date.parse(`${today}T00:00:00`) - Date.parse(`${state.startDate}T00:00:00`)) / 86400000));
const lessonIndex = dayDiff % curriculum.length;
const lesson = curriculum[lessonIndex];
const dailyWords = lesson.words;
const currentDay = state.days[today];
let currentIndex = dailyWords.findIndex((_, index) => !currentDay.answers[index]);
if (currentIndex === -1) currentIndex = dailyWords.length - 1;
let meaningVisible = true;

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function completedDays() {
  return Object.entries(state.days).filter(([, day]) =>
    day.answers && Object.keys(day.answers).length >= 5
  ).map(([date]) => date).sort();
}

function streakCount() {
  const completed = new Set(completedDays());
  const cursor = new Date();
  if (!completed.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (completed.has(dateKey(cursor))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function announceSpeech(text) {
  if (!("speechSynthesis" in window)) {
    alert("当前浏览器暂不支持语音朗读，请尝试 Android Chrome。");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}

function renderHeader() {
  const options = { weekday: "long", month: "long", day: "numeric" };
  $("#today-date").textContent = new Intl.DateTimeFormat("zh-CN", options).format(new Date());
  $("#header-streak").textContent = `🔥 ${streakCount()} 天`;
  $("#lesson-title").textContent = `第 ${dayDiff + 1} 天 · ${lesson.theme}`;
  const phrase = lesson.phrase;
  $("#phrase-text").textContent = phrase[0];
  $("#phrase-translation").textContent = phrase[1];
  $("#phrase-tip").textContent = phrase[2];
}

function renderProgress() {
  const answered = Object.keys(currentDay.answers).length;
  const complete = answered >= dailyWords.length;
  $("#progress-label").textContent = `${Math.min(answered, 5)} / 5`;
  $("#progress-fill").style.width = `${Math.min(answered, 5) * 20}%`;
  $("#progress-bar").setAttribute("aria-valuenow", String(Math.min(answered, 5)));
  $("#word-card").classList.toggle("hidden", complete);
  $("#word-actions").classList.toggle("hidden", complete);
  $("#lesson-done").classList.toggle("hidden", !complete);
  $("#done-copy").textContent = Object.values(currentDay.answers).includes("review")
    ? "已完成今日打卡，别忘了回头复习标记的单词。"
    : "5 个单词都记住了，明天继续保持！";
}

function renderWord() {
  const word = dailyWords[currentIndex];
  $("#word-number").textContent = `WORD ${String(currentIndex + 1).padStart(2, "0")}`;
  $("#word-text").textContent = word[0];
  $("#word-pronunciation").firstChild.textContent = `${word[1]} `;
  $("#word-type").textContent = word[2];
  $("#word-meaning").textContent = word[3];
  $("#word-example").textContent = word[4];
  $("#word-example-translation").textContent = word[5];
  $("#word-details").classList.toggle("hidden", !meaningVisible);
  $("#toggle-meaning").textContent = meaningVisible ? "隐藏释义" : "显示释义";
  renderProgress();
}

function answerWord(answer) {
  currentDay.answers[currentIndex] = answer;
  if (answer === "known" && !state.mastered.includes(dailyWords[currentIndex][0])) {
    state.mastered.push(dailyWords[currentIndex][0]);
  }
  save();
  const next = dailyWords.findIndex((_, index) => !currentDay.answers[index]);
  if (next !== -1) currentIndex = next;
  renderWord();
  renderHeader();
  renderWordList($("#word-search").value);
  renderStats();
}

function renderWordList(query = "") {
  const list = $("#word-list");
  const normalized = query.trim().toLowerCase();
  const allWords = curriculum.flatMap((item) => item.words);
  const matches = allWords.filter((word) => word[0].includes(normalized) || word[3].includes(normalized));
  $("#word-list-summary").textContent = `已记住 ${state.mastered.length} / ${allWords.length} 个单词`;
  $("#word-empty").classList.toggle("hidden", matches.length > 0);
  list.replaceChildren();
  matches.forEach((word) => {
    const row = document.createElement("article");
    row.className = "vocab-row";
    const main = document.createElement("div");
    main.className = "vocab-main";
    const line = document.createElement("div");
    line.className = "vocab-wordline";
    const title = document.createElement("strong");
    title.textContent = word[0];
    const phonetic = document.createElement("span");
    phonetic.textContent = word[1];
    line.append(title, phonetic);
    const meaning = document.createElement("p");
    meaning.className = "vocab-meaning";
    meaning.textContent = word[3];
    const example = document.createElement("p");
    example.className = "vocab-example";
    example.textContent = `${word[4]} · ${word[5]}`;
    main.append(line, meaning, example);
    const status = document.createElement("span");
    const known = state.mastered.includes(word[0]);
    status.className = `vocab-status${known ? "" : " unlearned"}`;
    status.textContent = known ? "已记住" : "待学习";
    const speak = document.createElement("button");
    speak.className = "icon-button";
    speak.type = "button";
    speak.setAttribute("aria-label", `播放 ${word[0]} 的发音`);
    speak.textContent = "🔊";
    speak.addEventListener("click", () => announceSpeech(word[0]));
    row.append(main, status, speak);
    list.append(row);
  });
}

function renderPhraseList() {
  const list = $("#phrase-list");
  list.replaceChildren();
  curriculum.forEach((item, index) => {
    const row = document.createElement("article");
    row.className = "phrase-row";
    const top = document.createElement("div");
    top.className = "phrase-row-top";
    const copy = document.createElement("div");
    const label = document.createElement("p");
    label.className = "eyebrow";
    label.textContent = item.theme;
    const text = document.createElement("p");
    text.className = "phrase-text";
    text.textContent = item.phrase[0];
    const translation = document.createElement("p");
    translation.className = "phrase-translation";
    translation.textContent = item.phrase[1];
    copy.append(label, text, translation);
    const speak = document.createElement("button");
    speak.className = "icon-button";
    speak.type = "button";
    speak.setAttribute("aria-label", `播放第 ${index + 1} 天短句`);
    speak.textContent = "🔊";
    speak.addEventListener("click", () => announceSpeech(item.phrase[0]));
    top.append(copy, speak);
    const tip = document.createElement("p");
    tip.className = "phrase-tip";
    tip.textContent = item.phrase[2];
    row.append(top, tip);
    list.append(row);
  });
}

function renderStats() {
  $("#stat-streak").textContent = String(streakCount());
  $("#stat-days").textContent = String(completedDays().length);
  $("#stat-words").textContent = String(state.mastered.length);
}

function showPage(name) {
  document.querySelectorAll(".page").forEach((page) => {
    const active = page.id === `page-${name}`;
    page.hidden = !active;
    page.classList.toggle("active", active);
  });
  document.querySelectorAll(".nav-item").forEach((item) => {
    const active = item.dataset.page === name;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("#speak-word").addEventListener("click", () => announceSpeech(dailyWords[currentIndex][0]));
$("#speak-phrase").addEventListener("click", () => announceSpeech(lesson.phrase[0]));
$("#mark-known").addEventListener("click", () => answerWord("known"));
$("#mark-review").addEventListener("click", () => answerWord("review"));
$("#toggle-meaning").addEventListener("click", () => {
  meaningVisible = !meaningVisible;
  $("#word-details").classList.toggle("hidden", !meaningVisible);
  $("#toggle-meaning").textContent = meaningVisible ? "隐藏释义" : "显示释义";
});
$("#word-search").addEventListener("input", (event) => renderWordList(event.target.value));
document.querySelectorAll(".nav-item").forEach((item) => item.addEventListener("click", () => showPage(item.dataset.page)));

save();
renderHeader();
renderWord();
renderWordList();
renderPhraseList();
renderStats();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.error("离线缓存注册失败：", error);
  }));
}
