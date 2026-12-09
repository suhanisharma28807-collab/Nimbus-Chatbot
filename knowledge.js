// ---------- SCHOOL KNOWLEDGE (Class 1 to 12, Indian syllabus basics) ----------
const schoolKnowledge = [
  // MATHS
  { keys: ["pythagoras", "pythagorean"], reply: "📐 Pythagoras theorem: in a right triangle, a² + b² = c², where c is the hypotenuse (the longest side)." },
  { keys: ["quadratic"], reply: "📐 Quadratic formula: for ax² + bx + c = 0, x = (-b ± √(b² - 4ac)) / 2a" },
  { keys: ["prime"], reply: "🔢 A prime number has exactly two factors: 1 and itself. Examples: 2, 3, 5, 7, 11." },
  { keys: ["hcf", "lcm"], reply: "🔢 HCF × LCM = product of the two numbers. HCF is the largest common factor, LCM is the smallest common multiple." },
  { keys: ["percentage"], reply: "🔢 Percentage = (part ÷ whole) × 100. Example: 45 out of 60 is (45/60) × 100 = 75%." },
  { keys: ["circle area", "area of circle"], reply: "⭕ Area of circle = πr², circumference = 2πr (π ≈ 3.14159)." },
  { keys: ["trigonometry", "sin", "cos", "tan"], reply: "📐 sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent. Also sin²θ + cos²θ = 1." },
  { keys: ["derivative"], reply: "📈 Derivative of xⁿ is n·xⁿ⁻¹. Derivative of a constant is 0. (Class 11-12 calculus)" },
  { keys: ["maths", "math", "mathematics"], reply: "🧮 Maths topics: Number system, algebra, geometry, trigonometry, statistics, probability, calculus. Ask about any one!" },

  // SCIENCE
  { keys: ["photosynthesis"], reply: "🌿 Photosynthesis: 6CO₂ + 6H₂O + sunlight → C₆H₁₂O₆ + 6O₂. Plants make food using sunlight, water and carbon dioxide." },
  { keys: ["newton", "newtons"], reply: "🍎 Newton's laws:\n1st: A body stays at rest or in uniform motion unless a force acts on it.\n2nd: F = ma.\n3rd: Every action has an equal and opposite reaction." },
  { keys: ["ohm", "ohms law"], reply: "⚡ Ohm's law: V = IR (Voltage = Current × Resistance)." },
  { keys: ["atom"], reply: "⚛️ An atom has a nucleus (protons + neutrons) with electrons moving around it. Protons are positive, electrons are negative, neutrons are neutral." },
  { keys: ["cell"], reply: "🔬 The cell is the basic unit of life. Plant cells have a cell wall and chloroplasts. Animal cells don't." },
  { keys: ["acid", "base", "ph"], reply: "🧪 Acids turn blue litmus red, bases turn red litmus blue. pH below 7 is acidic, 7 is neutral, above 7 is basic." },
  { keys: ["speed of light"], reply: "💡 Speed of light in vacuum ≈ 3 × 10⁸ m/s (3,00,000 km/s)." },
  { keys: ["h2o", "water formula"], reply: "💧 Water is H₂O: 2 hydrogen atoms bonded with 1 oxygen atom." },
  { keys: ["science"], reply: "🔬 Science topics: Physics (motion, light, electricity), Chemistry (atoms, acids, reactions), Biology (cells, plants, human body). Ask about any one!" },

  // GENERAL KNOWLEDGE
  { keys: ["capital of india"], reply: "🇮🇳 The capital of India is New Delhi." },
  { keys: ["national animal"], reply: "🐯 India's national animal is the Bengal tiger." },
  { keys: ["national bird"], reply: "🦚 India's national bird is the peacock." },
  { keys: ["national flower"], reply: "🪷 India's national flower is the lotus." },
  { keys: ["national anthem"], reply: "🎶 India's national anthem is 'Jana Gana Mana', written by Rabindranath Tagore." },
  { keys: ["father of nation", "gandhi"], reply: "🕊️ Mahatma Gandhi is called the Father of the Nation." },
  { keys: ["first prime minister"], reply: "🇮🇳 Jawaharlal Nehru was the first Prime Minister of India." },
  { keys: ["independence day"], reply: "🇮🇳 India's Independence Day is 15 August (1947). Republic Day is 26 January (1950)." },
  { keys: ["largest planet"], reply: "🪐 Jupiter is the largest planet in our solar system." },
  { keys: ["longest river"], reply: "🌊 The Ganga is the longest river in India. The Nile is the longest river in the world." },
  { keys: ["largest ocean"], reply: "🌊 The Pacific Ocean is the largest ocean on Earth." },
  { keys: ["gk", "general knowledge"], reply: "🌍 GK topics: India, world geography, science facts, national symbols, important days. Ask about any one!" },

  // HINDI
  { keys: ["swar"], reply: "📖 हिंदी में 13 स्वर हैं: अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः" },
  { keys: ["ras"], reply: "📖 हिंदी में 9 रस हैं: श्रृंगार, हास्य, करुण, रौद्र, वीर, भयानक, वीभत्स, अद्भुत, शांत।" },
  { keys: ["visheshan"], reply: "📖 विशेषण वह शब्द है जो संज्ञा की विशेषता बताता है। जैसे: सुंदर लड़का, लाल फूल।" },
  { keys: ["hindi"], reply: "📖 Hindi topics: स्वर, व्यंजन, संज्ञा, सर्वनाम, विशेषण, क्रिया, रस, अलंकार। Ask about any one!" },

  // ENGLISH
  { keys: ["noun"], reply: "📝 A noun is a naming word for a person, place, thing or idea. Examples: Rahul, Delhi, book, honesty." },
  { keys: ["synonym"], reply: "📝 A synonym is a word with the same meaning. Example: big → large." },
  { keys: ["antonym"], reply: "📝 An antonym is a word with the opposite meaning. Example: hot → cold." },
  { keys: ["passive voice", "active voice"], reply: "📝 Active: Ravi wrote the letter.\nPassive: The letter was written by Ravi.\nIn passive voice, the subject receives the action." },
  { keys: ["tense", "tenses"], reply: "📝 There are 3 main tenses: present, past and future. Each has 4 forms: simple, continuous, perfect and perfect continuous." },
  { keys: ["english", "grammar"], reply: "📝 English topics: Noun, verb, adjective, tenses, active/passive voice, synonyms, antonyms, comprehension. Ask about any one!" }
];

const subjectsText = `📚 I can help with school subjects (Class 1 to 12):
• 🧮 Maths: pythagoras, quadratic, prime, percentage, trigonometry
• 🔬 Science: photosynthesis, newton, ohm, atom, cell, acid
• 🌍 GK: capital of india, national animal, national anthem, independence day
• 📖 Hindi: swar, ras, visheshan
• 📝 English: noun, synonym, antonym, passive voice, tenses`;