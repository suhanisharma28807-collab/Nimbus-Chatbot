const CACHE = "nimbus-v1";
const FILES = [
  "chat.html", "style.css", "script.js", "knowledge.js", "knowledge2.js",
  "knowledge3.js", "code.js", "quiz.js", "ai.js", "python.js", "logo.svg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});