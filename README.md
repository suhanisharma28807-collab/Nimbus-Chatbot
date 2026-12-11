# ☁️ Nimbus

A minimal AI study companion built with HTML, CSS and JavaScript.

**Live demo:** https://suhanisharma28807-collab.github.io/Nimbus-Chatbot/

You can also install it as an app on your laptop or phone from the live link.

## Features
- Animated start screen with glow effects
- Light and dark mode
- Sidebar with quick options (Tasks, Quiz, Subjects, Roadmap, Fun Facts, Help)
- School knowledge (Class 1 to 12): Maths, Science, GK, Hindi, English
- Coding theory for C, C++, Python, Java and JavaScript
- Quiz on C and C++ basics with saved best score
- Run JavaScript and Python directly in the chat (`run ...` and `py ...`)
- Task manager and timer
- AI answers for anything outside the knowledge base, powered by Google Gemini
- Installable as a Progressive Web App (PWA)

## Try it
Open the live demo and type:
- `what is a car` (AI answer)
- `quiz`
- `py print(2 + 3)`
- `run console.log(2 + 3)`
- `who is Suhani Sharma`

No API key is needed to use the app. The AI runs through a secure Cloudflare Worker, so the key is never shown to visitors.

## Run it on your own computer
1. Download or clone this repo.
2. Open `chat.html` in your browser, or use the live demo.
3. Click **Start chatting**.

## How the AI works
Nimbus sends questions to a Cloudflare Worker, which forwards them to Google Gemini with a secret key stored on the Worker. The browser never sees the key.

## Built with
HTML, CSS, JavaScript, Pyodide (Python in the browser), Google Gemini API, Cloudflare Workers, GitHub Pages