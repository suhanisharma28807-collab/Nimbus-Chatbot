// ---------- KNOWLEDGE BASE ----------
const topics = [
  { keys: ["hi", "hello", "hey"], replies: ["Hey! 👋 What do you want to do today?", "Hello! Type 'help' to see what I can do."] },
  { keys: ["your name", "who are you"], replies: ["I'm Nimbus, a chatbot built by you! 🤖"] },
  { keys: ["how are you"], replies: ["Running smoothly, thanks! How about you?"] },
  { keys: ["joke"], replies: [
    "Why do programmers prefer dark mode? Because light attracts bugs 🐛",
    "Why did the C++ pointer break up? Too many issues 💔",
    "Why do Java devs wear glasses? They can't C# 😎"
  ]},
  { keys: ["fact"], replies: [
    "The first computer bug was an actual moth found in a relay in 1947 🦋",
    "Python is named after Monty Python, not the snake 🐍",
    "The first 1GB hard drive weighed over 250 kg in 1980 💽"
  ]},
  { keys: ["c"], replies: ["C teaches you memory: pointers, arrays, structs. Master these and every language gets easier 💪"] },
  { keys: ["c++", "cpp"], replies: ["C++ adds OOP, STL (vector, map, sort), and templates. Practice classes and STL daily 🔥"] },
  { keys: ["python"], replies: ["Python is easy to write and huge for AI, data, and automation. Perfect for your 2nd year 🐍"] },
  { keys: ["java"], replies: ["Java is the king of backend and Spring Boot. Learn OOP well before jumping in ☕"] },
  { keys: ["dsa"], replies: ["DSA order: arrays, strings, two pointers, hashing, linked lists, stacks, trees, graphs, DP. Go step by step 📚"] },
  { keys: ["leetcode"], replies: ["Solve 1 easy daily, then mediums. Track patterns, not just answers. Consistency wins 🔥"] },
  { keys: ["github", "git"], replies: ["Git basics: init, add, commit, push, pull, branch, merge. Commit small with clear messages. Recruiters check GitHub! 🐙"] },
  { keys: ["project", "projects"], replies: ["Good first projects: expense tracker, chatbot, chat-with-PDF, todo app. Finish them, host them, and put them on your resume 🛠️"] },
  { keys: ["internship"], replies: ["Checklist: 2 projects on GitHub, DSA (100+ LeetCode), a clean resume, and a LinkedIn profile. Apply early, apply often 💼"] },
  { keys: ["ai", "machine learning", "ml"], replies: ["Path: Python basics → NumPy/pandas → simple ML (scikit-learn) → a chat-with-PDF app. Strong first AI project 🤖"] },
  { keys: ["sad", "stressed", "tired", "bored"], replies: ["Take a short break, drink water, then come back. Small wins count 💙", "Try a 5-minute walk, then solve one tiny problem. You've got this 🌱"] },
  { keys: ["thanks", "thank you"], replies: ["Anytime! 🙌"] },
  { keys: ["bye"], replies: ["Bye! Come back anytime 👋"] }
];

const roadmap = `🗺️ Your 1st-year plan:
1. C/C++ + pointers (now)
2. DSA + 1 easy LeetCode daily
3. Project 1: expense tracker ✅
4. Project 2: chatbot ✅
5. Python + AI basics
6. Project 3: chat-with-PDF
7. Apply for internships 💼`;

const helpText = `Here's what I can do:
• Chat about C, C++, Python, Java, DSA, Git, LeetCode
• 🧮 Math: "12 * 4" or "100 / 5"
• ✅ Tasks: "add task buy milk", "show tasks", "done 1", "clear tasks"
• ⏰ Timer: "timer 10" (seconds)
• 🎲 "flip", "dice", "random 1 100"
• 🕒 "time", "date"
• 😂 "joke", "fact", "roadmap"`;

const fallback = ["Hmm, I don't know that yet 🤔", "Try 'help' to see what I can do!"];

// ---------- STATE ----------
let tasks = JSON.parse(localStorage.getItem("mybot-tasks")) || [];
const saveTasks = () => localStorage.setItem("mybot-tasks", JSON.stringify(tasks));

// ---------- DOM ----------
const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");
const clearBtn = document.getElementById("clearBtn");
const themeBtn = document.getElementById("themeBtn");


// ---------- SOUND (generated in code, no files) ----------
let soundOn = localStorage.getItem("nimbus-sound") !== "off";
let audioCtx = null;

function playPing() {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.15);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  } catch (e) {
    // Browser blocked audio, just stay silent
  }
}
// ---------- HELPERS ----------
function timeNow() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function addMessage(text, who) {
      try { recordMessage(text, who); } catch (e) { console.warn("History error:", e); }
  const div = document.createElement("div");
  div.className = "msg " + who;

  if (who === "bot") {
    div.innerHTML = renderMarkdown(text); // bot replies get bold, bullets, etc.
  } else {
    div.textContent = text;               // your own messages stay plain
  }

  const t = document.createElement("div");
  t.className = "time";
  t.textContent = timeNow();
  div.appendChild(t);

  chat.appendChild(div);
  if (who === "bot") playPing();
  chat.scrollTop = chat.scrollHeight;
}
function showTyping() {
  const el = document.createElement("div");
  el.className = "typing";
  el.innerHTML = "<span></span><span></span><span></span>";
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
  return el;
}

// Whole-word match so "c" doesn't match "cat"
function hasWord(text, key) {
  const cleaned = " " + text.toLowerCase().replace(/[^a-z0-9+#.\s]/g, " ").replace(/\s+/g, " ") + " ";
  return cleaned.includes(" " + key + " ");
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function tryMath(text) {
  const m = text.match(/^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*$/);
  if (!m) return null;
  const a = parseFloat(m[1]), b = parseFloat(m[3]), op = m[2];
  if (op === "+") return `${a} + ${b} = ${a + b}`;
  if (op === "-") return `${a} - ${b} = ${a - b}`;
  if (op === "*") return `${a} × ${b} = ${a * b}`;
  if (op === "/") return b === 0 ? "Can't divide by zero 😅" : `${a} ÷ ${b} = ${a / b}`;
}

// ---------- COMMANDS ----------
// Returns a reply string, or null if the message is not a command
function handleCommand(raw) {
  const text = raw.trim();
  const lower = text.toLowerCase();

  if (lower === "help") return helpText;
  if (lower === "roadmap") return roadmap;
    if (isOriginQuestion(lower)) return originReply;
    if (lower === "py") return "🐍 Type: py print(2 + 3)\nKeep it to one line, like py print('hi').";
    if (lower.startsWith("key ")) {
    const key = text.slice(4).trim();
    if (key === "clear") {
      setAIKey("");
      return "🔑 AI key removed from this browser.";
    }
    setAIKey(key);
    return "🔑 Key saved in this browser. Now ask me anything!";
  }
    if (lower === "sound on" || lower === "sound off") {
    soundOn = lower === "sound on";
    localStorage.setItem("nimbus-sound", soundOn ? "on" : "off");
    return soundOn ? "🔔 Sound on" : "🔕 Sound off";
  }
    if (lower === "run") return "▶️ Type: run console.log(2 + 3)";
  if (lower.startsWith("run ")) return "▶️ Output:\n" + runJS(text.slice(4));
    if (lower === "subjects") return subjectsText;
    if (lower === "dark mode" || lower === "light mode") {
    const wanted = lower.startsWith("dark") ? "dark" : "light";
    if (root.getAttribute("data-theme") !== wanted) toggleTheme();
    return wanted === "dark" ? "🌙 Dark mode on" : "☀️ Light mode on";
  }
  if (lower === "time") return "🕒 It's " + timeNow();
  if (lower === "date") return "📅 Today is " + new Date().toDateString();
  if (lower === "flip") return Math.random() < 0.5 ? "🪙 Heads!" : "🪙 Tails!";
  if (lower === "dice") return "🎲 You rolled a " + (Math.floor(Math.random() * 6) + 1);

  const rnd = lower.match(/^random\s+(-?\d+)\s+(-?\d+)$/);
  if (rnd) {
    const lo = Math.min(+rnd[1], +rnd[2]), hi = Math.max(+rnd[1], +rnd[2]);
    return "🎯 Random number: " + (Math.floor(Math.random() * (hi - lo + 1)) + lo);
  }

  if (lower.startsWith("add task ")) {
    const task = text.slice(9).trim();
    if (!task) return "Write something after 'add task' 🙂";
    tasks.push({ text: task, done: false });
    saveTasks();
    return `✅ Added: "${task}"`;
  }

  if (lower === "show tasks" || lower === "tasks") {
    if (tasks.length === 0) return "No tasks yet. Try 'add task solve 2 LeetCode problems' 📝";
    const list = tasks.map((t, i) => `${i + 1}. ${t.done ? "✅" : "⬜"} ${t.text}`).join("\n");
    return "📝 Your tasks:\n" + list + "\n\nType 'done <number>' to tick one off.";
  }

  const done = lower.match(/^done\s+(\d+)$/);
  if (done) {
    const task = tasks[+done[1] - 1];
    if (!task) return "That task number doesn't exist 🤷";
    task.done = !task.done;
    saveTasks();
    return task.done ? `🎉 Nice! Done: "${task.text}"` : `↩️ Marked as not done: "${task.text}"`;
  }

  if (lower === "clear tasks") {
    tasks = [];
    saveTasks();
    return "🧹 All tasks cleared!";
  }

  const timer = lower.match(/^timer\s+(\d+)$/);
  if (timer) {
    const secs = +timer[1];
    if (secs < 1 || secs > 3600) return "Pick between 1 and 3600 seconds ⏱️";
    setTimeout(() => addMessage(`⏰ Time's up! (${secs}s)`, "bot"), secs * 1000);
    return `⏱️ Timer set for ${secs} seconds. I'll ping you!`;
  }

  return null;
}

function getReply(message) {
    const quizReply = handleQuiz(message);
  if (quizReply) return quizReply;
  const cmd = handleCommand(message);
  if (cmd) return cmd;

  const math = tryMath(message);
  if (math) return math;

  for (const topic of topics) {
    if (topic.keys.some(k => hasWord(message, k))) return pick(topic.replies);
  }
    for (const item of schoolKnowledge) {
    if (item.keys.some(k => hasWord(message, k))) return item.reply;
  }
    for (const item of codeTheory) {
    if (item.keys.some(k => hasWord(message, k))) return item.reply;
  }
    return null; // not known: send() will ask the AI
}

// ---------- SEND ----------
async function send(message) {
  message = message.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  const typing = showTyping();

  // Python runs in the background, so it's handled here
  if (message.toLowerCase().startsWith("py ")) {
    const output = await runPython(message.slice(3));
    typing.remove();
    addMessage("🐍 Output:\n" + output, "bot");
    return;
  }
   const guessed = guessCommand(message);
  if (guessed) message = guessed;
  const reply = getReply(message);
  if (reply !== null) {
        setTimeout(() => {
      typing.remove();
      addMessage(reply, "bot");
    }, 600);
    return;
  }

  const aiReply = await askAI(message);
  typing.remove();
  addMessage(aiReply, "bot");
}

  

form.addEventListener("submit", (e) => {
  e.preventDefault();
  send(input.value);
});

document.querySelectorAll(".chip").forEach(btn => {
  btn.addEventListener("click", () => send(btn.dataset.q));
});


addMessage("Hey! Nimbus ✨ Tap a chip below or type 'help' to see everything I can do.", "bot");
// ---------- TYPING EFFECT ----------
function typeMessage(text, who = "bot") {
  return new Promise((resolve) => {
    const div = document.createElement("div");
    div.className = "msg " + who;
    const body = document.createElement("div");
    body.className = "body";
    div.appendChild(body);
    const t = document.createElement("div");
    t.className = "time";
    t.textContent = timeNow();
    div.appendChild(t);
    chat.appendChild(div);

    // Split into words so it types word by word
    const words = text.split(/(\s+)/);
    let i = 0;
    const timer = setInterval(() => {
      body.textContent += words[i] || "";
      i++;
      chat.scrollTop = chat.scrollHeight;
      if (i >= words.length) {
        clearInterval(timer);
        playPing();
        resolve();
      }
    }, 35);
  });
}
// ---------- MARKDOWN RENDERER (bold, bullets, code) ----------
function renderMarkdown(raw) {
  // Escape HTML first so nothing unsafe gets through
  const esc = raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const inline = (t) => t
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");

  const out = [];
  let inList = false;

  for (const line of esc.split("\n")) {
    const bullet = line.match(/^\s*(?:[*\-•]|\d+\.)\s+(.*)$/);
    if (bullet) {
      if (!inList) { out.push("<ul>"); inList = true; }
      out.push("<li>" + inline(bullet[1]) + "</li>");
      continue;
    }
    if (inList) { out.push("</ul>"); inList = false; }
    if (line.trim() === "") out.push('<div class="gap"></div>');
    else out.push("<p>" + inline(line) + "</p>");
  }
  if (inList) out.push("</ul>");
  return out.join("");
}
// ---------- UNDERSTAND NATURAL WORDS ----------
function guessCommand(message) {
  const t = message.toLowerCase().trim();
  if (quizState) return null; // don't interfere while a quiz is running
  if (t.startsWith("add ") || t.startsWith("done") || t.startsWith("timer") ||
      t.startsWith("py ") || t.startsWith("run ") || t.startsWith("key ")) return null;

  if (/\btasks?\b/.test(t)) return "show tasks";
  if (/\bquiz\b/.test(t)) return "quiz";
  if (/\bjokes?\b/.test(t)) return "joke";
  if (/\broadmap\b/.test(t)) return "roadmap";
  if (/\bsubjects?\b/.test(t)) return "subjects";
  if (/\bfun facts?\b/.test(t)) return "fact";
  if (/\bhelp\b/.test(t)) return "help";
  return null;
}
// ---------- ORIGIN / CREATOR INFO ----------
const originReply = "👋 Nimbus was built by Suhani Sharma, a 1st-year engineering student. She created this study companion to help with school subjects, coding, and everyday tasks, and it's open on her GitHub as Nimbus-Chatbot. ☁️";

function isOriginQuestion(text) {
  return /suhani|founder|creator|who (built|made|created|developed|designed)|who('s| is) behind|who made nimbus|who is nimbus|origin of (this|nimbus)/i.test(text);
}
// ---------- THEME: LIGHT / DARK / AUTO (follows time of day) ----------
const THEME_MODES = ["light", "dark", "auto"];
const THEME_ICONS = { light: "☀️", dark: "🌙", auto: "🕒" };
const THEME_NAMES = {
  light: "Light mode",
  dark: "Dark mode",
  auto: "Auto: light from 6 AM to 6 PM, dark at night"
};

function timeBasedTheme() {
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? "light" : "dark";
}

function applyTheme(mode) {
  const actual = mode === "auto" ? timeBasedTheme() : mode;
  document.documentElement.setAttribute("data-theme", actual);
  themeBtn.textContent = THEME_ICONS[mode];
  themeBtn.title = THEME_NAMES[mode] + " (click to change)";
}

function cycleTheme() {
  const current = localStorage.getItem("nimbus-theme-mode") || "auto";
  const next = THEME_MODES[(THEME_MODES.indexOf(current) + 1) % THEME_MODES.length];
  localStorage.setItem("nimbus-theme-mode", next);
  applyTheme(next);
}

themeBtn.addEventListener("click", cycleTheme);
applyTheme(localStorage.getItem("nimbus-theme-mode") || "auto");

// In Auto mode, check the time every minute so the switch happens on its own
setInterval(() => {
  if ((localStorage.getItem("nimbus-theme-mode") || "auto") === "auto") applyTheme("auto");
}, 60000);
// ---------- CHAT HISTORY ----------
const CHATS_KEY = "nimbus-chats";
let currentChatId = null;

function getChats() {
  return JSON.parse(localStorage.getItem(CHATS_KEY) || "[]");
}

function saveChats(chats) {
  localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
}

// Save every message. A chat is only created once the user sends something.
function recordMessage(text, who) {
  const chats = getChats();
  let entry = chats.find(c => c.id === currentChatId);

  if (!entry) {
    if (who !== "user") return; // don't save the greeting on its own
    entry = { id: Date.now().toString(), title: "New chat", messages: [] };
    currentChatId = entry.id;
    chats.unshift(entry);
  }

  entry.messages.push({ text, who, time: timeNow() });
  if (who === "user" && entry.title === "New chat") {
    entry.title = text.length > 32 ? text.slice(0, 32) + "…" : text;
  }
  if (chats.length > 30) chats.length = 30; // keep the latest 30 chats

  saveChats(chats);
  renderHistory();
}

// Build one message bubble, the same way addMessage does
function buildBubble(text, who, time) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  if (who === "bot") div.innerHTML = renderMarkdown(text);
  else div.textContent = text;

  const t = document.createElement("div");
  t.className = "time";
  t.textContent = time || timeNow();
  div.appendChild(t);
  return div;
}

function renderHistory() {
    if (!document.getElementById("historyList")) return;
  const list = document.getElementById("historyList");
  const chats = getChats();
  list.innerHTML = "";

  if (chats.length === 0) {
    list.innerHTML = '<div class="history-empty">No chats yet</div>';
    return;
  }

  chats.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "history-item" + (c.id === currentChatId ? " active" : "");
    btn.textContent = c.title;
    btn.title = c.title;
    btn.addEventListener("click", () => openChat(c.id));
    list.appendChild(btn);
  });
}

function openChat(id) {
  const saved = getChats().find(c => c.id === id);
  if (!saved) return;

  currentChatId = id;
  clearHistory(); // start the AI memory fresh for the reopened chat
  chat.innerHTML = "";
  saved.messages.forEach(m => chat.appendChild(buildBubble(m.text, m.who, m.time)));
  chat.scrollTop = chat.scrollHeight;
  renderHistory();
}

function startNewChat() {
  currentChatId = null;
  clearHistory();
  chat.innerHTML = "";
  chat.appendChild(buildBubble("Chat cleared! What's next? 🙂", "bot"));
  renderHistory();
}

clearBtn.addEventListener("click", startNewChat);
renderHistory();