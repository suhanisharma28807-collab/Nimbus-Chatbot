// ---------- AI BRAIN (Google Gemini, free tier) ----------
// If Google retires this model, change the name here to a current one from AI Studio.
const AI_MODEL = "gemini-flash-latest";
let aiKey = localStorage.getItem("nimbus-ai-key") || "";

function setAIKey(key) {
  aiKey = key;
  localStorage.setItem("nimbus-ai-key", key);
}

async function askAI(question) {
  if (!aiKey) {
    return "I don't know that yet 🤔 To let me answer anything, get a free key from Google AI Studio and type:\nkey YOUR_KEY_HERE";
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${AI_MODEL}:generateContent?key=${aiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: "You are Nimbus, a friendly study companion for a 19-year-old Indian engineering student. Keep answers short, clear and simple. Use bullet points only when they help." }]
          },
          contents: [{ parts: [{ text: question }] }]
        })
      }
    );

    if (!res.ok) throw new Error("HTTP " + res.status);

    const data = await res.json();
    return data.candidates[0].content.parts[0].text;
  } catch (err) {
    return "Couldn't reach the AI right now 😕 (" + err.message + "). Check your key and internet, then try again.";
  }
}