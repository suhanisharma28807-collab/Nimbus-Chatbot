// ---------- QUIZ MODE (C / C++ basics) ----------
const quizBank = [
  { q: "Which operator gets the value stored at a pointer?", options: ["&", "*", "->", "%"], answer: 2 },
  { q: "What does sizeof(int) usually return on a 64-bit system?", options: ["2", "4", "8", "16"], answer: 2 },
  { q: "Which keyword lets a base-class pointer call the child's version of a function at runtime?", options: ["static", "virtual", "const", "friend"], answer: 2 },
  { q: "What is the index of the first element of an array in C?", options: ["1", "-1", "0", "It depends on size"], answer: 3 },
  { q: "Which STL container grows automatically?", options: ["array", "vector", "int[]", "struct"], answer: 2 },
  { q: "Which function frees memory allocated by malloc?", options: ["delete", "free", "remove", "clear"], answer: 2 },
  { q: "What does Encapsulation mean in OOP?", options: ["Reusing parent code", "Hiding data inside a class", "Many forms of a function", "Ignoring details"], answer: 2 },
  { q: "What is the output of: int x = 7 / 2; ?", options: ["3.5", "3", "4", "Error"], answer: 2 }
];

let quizState = null; // { order, pos, score } when a quiz is running

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function questionText() {
  const item = quizBank[quizState.order[quizState.pos]];
  const opts = item.options.map((o, i) => `${i + 1}. ${o}`).join("\n");
  return `Q${quizState.pos + 1}/${quizState.order.length}: ${item.q}\n${opts}`;
}

// Returns a reply if the quiz handled the message, otherwise null
function handleQuiz(message) {
  const text = message.trim().toLowerCase();

  if (!quizState) {
    if (text === "quiz") {
      quizState = { order: shuffle(quizBank.map((_, i) => i)), pos: 0, score: 0 };
      return "🧠 Quiz started! Type the number of your answer. Type 'quit' to stop.\n\n" + questionText();
    }
    return null;
  }

  if (text === "quit") {
    const result = `🏁 Quiz stopped. Score: ${quizState.score}/${quizState.pos}`;
    quizState = null;
    return result;
  }

  const item = quizBank[quizState.order[quizState.pos]];
  const choice = Number(text);
  if (!Number.isInteger(choice) || choice < 1 || choice > item.options.length) {
    return `Type a number from 1 to ${item.options.length}, or 'quit' to stop 🙂`;
  }

  let reply;
  if (choice === item.answer) {
    quizState.score++;
    reply = "✅ Correct!";
  } else {
    reply = `❌ Not quite. The answer is ${item.answer}. ${item.options[item.answer - 1]}`;
  }

  quizState.pos++;
  if (quizState.pos >= quizState.order.length) {
    const result = `🎉 Quiz finished! Score: ${quizState.score}/${quizState.order.length}`;
    quizState = null;
    return reply + "\n\n" + result;
  }
  return reply + "\n\n" + questionText();
}