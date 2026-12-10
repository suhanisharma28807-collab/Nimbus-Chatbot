// ---------- AI BRAIN (Google Gemini, with conversation memory) ----------
const AI_MODEL = "gemini-flash-latest";
let aiKey = localStorage.getItem("nimbus-ai-key") || "";

const MAX_TURNS = 10;      // remember the last 10 questions and answers
let chatHistory = [];      // [{ role: "user" | "model", text }]

function setAIKey(key) {
  aiKey = key;
  localStorage.setItem("nimbus-ai-key", key);
}

function clearHistory() {
  chatHistory = [];
}

async function askAI(question) {
  if (!aiKey) {
    return "I can't answer that yet 🙂 To unlock AI answers, get a free key from Google AI Studio and type:\nkey YOUR_KEY_HERE";
  }

  chatHistory.push({ role: "user", text: question });

  let contents = chatHistory.slice(-MAX_TURNS * 2).map(m => ({
    role: m.role,
    parts: [{ text: m.text }]
  }));
  while (contents.length && contents[0].role !== "user") contents.shift();

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${AI_MODEL}:generateContent?key=${aiKey}`;
  const body = JSON.stringify({
    systemInstruction: {
      parts: [{ text: "You are Nimbus, a friendly study companion for a 19-year-old Indian engineering student. Format answers like ChatGPT: start with a one-line summary, use **bold** for key terms, use bullet points for lists, and keep it short and clear." }]
    },
    contents
  });

  const MAX_TRIES = 3;
  let problem = "";

  for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60000);

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        signal: controller.signal
      });

      // Google is busy: wait a bit, then try again
      if (res.status === 503 || res.status === 429) {
        problem = "busy";
        clearTimeout(timer);
        await new Promise(r => setTimeout(r, attempt * 3000));
        continue;
      }

      // Key is wrong or blocked: tell the user exactly that
      if (res.status === 400 || res.status === 403) {
        problem = "key";
        break;
      }

      if (!res.ok) throw new Error("HTTP " + res.status);

      const data = await res.json();
      const answer = data.candidates[0].content.parts[0].text;
      chatHistory.push({ role: "model", text: answer });
      return answer;
    } catch (err) {
      problem = err.name === "AbortError" ? "slow" : "network";
      await new Promise(r => setTimeout(r, attempt * 2000));
    } finally {
      clearTimeout(timer);
    }
  }

  chatHistory.pop(); // remove the question that didn't get an answer

  if (problem === "busy") {
    return "Google's AI is busy right now 😊 This is normal and only lasts a few minutes. Wait a minute, then ask me again. Nothing is wrong with your setup.";
  }
  if (problem === "key") {
    return "Your AI key doesn't seem to work 🔑 Create a new key in Google AI Studio, then type:\nkey YOUR_NEW_KEY";
  }
  if (problem === "slow") {
    return "This answer is taking longer than usual ⏳ Try the same question again in a minute.";
  }
  return "I couldn't connect just now 📶 Check that your internet is working, then ask again.";
}