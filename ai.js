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
    return "I don't know that yet 🤔 To let me answer anything, get a free key from Google AI Studio and type:\nkey YOUR_KEY_HERE";
  }

  chatHistory.push({ role: "user", text: question });

  // Send only the recent part of the conversation
  let contents = chatHistory.slice(-MAX_TURNS * 2).map(m => ({
    role: m.role,
    parts: [{ text: m.text }]
  }));
  // The conversation must start with a user message
  while (contents.length && contents[0].role !== "user") contents.shift();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${AI_MODEL}:generateContent?key=${aiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: "You are Nimbus, a friendly study companion for a 19-year-old Indian engineering student. Format answers like ChatGPT: start with a one-line summary, use **bold** for key terms, use bullet points for lists of points, and keep it short and clear." }]
          },
          contents
        }),
        signal: controller.signal
      }
    );

    if (!res.ok) throw new Error("HTTP " + res.status);

    const data = await res.json();
    const answer = data.candidates[0].content.parts[0].text;
    chatHistory.push({ role: "model", text: answer });
    return answer;
  } catch (err) {
    chatHistory.pop(); // drop the question that failed, so it isn't sent again
    if (err.name === "AbortError") {
      return "Took too long 😕 Try again in a moment.";
    }
    return "Couldn't reach the AI right now 😕 (" + err.message + "). Check your key and internet, then try again.";
  } finally {
    clearTimeout(timer);
  }
}