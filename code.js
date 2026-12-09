// ---------- CODING THEORY (C, C++, Python, Java, JS) ----------
const codeTheory = [
  // C
  { keys: ["pointer", "pointers"], reply: "🧭 Pointer: a variable that stores the memory address of another variable.\nint x = 5; int *p = &x; → p holds x's address, *p gives 5." },
  { keys: ["struct"], reply: "🧱 Struct: groups different data types under one name.\nstruct Student { char name[20]; int marks; };" },
  { keys: ["malloc", "free"], reply: "💾 malloc(size) asks for memory at runtime and returns a pointer. Always free(ptr) when done to avoid memory leaks." },
  { keys: ["array", "arrays"], reply: "📦 Array: fixed-size collection of same-type items stored in continuous memory. int a[5]; → indexes 0 to 4." },
  { keys: ["variable", "variables"], reply: "📦 Variable: a named box in memory that stores a value. int age = 19; The type (int) decides what it can hold." },
  { keys: ["loop", "loops"], reply: "🔁 Loops repeat code. for (int i = 0; i < 5; i++) runs 5 times. while runs while a condition is true." },
  { keys: ["function", "functions"], reply: "🧩 Function: a reusable block of code with a name, inputs (parameters) and an optional return value." },

  // C++
  { keys: ["oop"], reply: "🏛️ OOP has 4 pillars: Encapsulation (hide data inside classes), Inheritance (reuse code from a parent class), Polymorphism (same function, different behavior), Abstraction (show only what's needed)." },
  { keys: ["class", "classes", "object", "objects"], reply: "🏛️ Class is a blueprint, object is a real instance of it.\nclass Car { public: string brand; void honk() { cout << \"Beep\"; } };\nCar c1; c1.brand = \"Tata\";" },
  { keys: ["inheritance"], reply: "🧬 Inheritance: a child class gets the members of a parent class. class Dog : public Animal { };" },
  { keys: ["polymorphism", "virtual"], reply: "🎭 Polymorphism: one interface, many behaviors. A virtual function lets a child class override a parent's function and it's picked at runtime." },
  { keys: ["vector"], reply: "📚 std::vector is a dynamic array that grows automatically.\nvector<int> v; v.push_back(10); v.size(); v[0] gives 10." },
  { keys: ["stl"], reply: "📚 STL (Standard Template Library) has ready-made containers (vector, map, set), algorithms (sort, find) and iterators. Learn it, it saves tons of time in LeetCode." },

  // PYTHON
  { keys: ["indentation", "indent"], reply: "🐍 Python uses indentation (spaces) instead of { } to define blocks. Wrong indentation = IndentationError." },
  { keys: ["python list"], reply: "🐍 Python list: nums = [1, 2, 3]; nums.append(4); mutable and can hold mixed types." },
  { keys: ["dictionary", "dict"], reply: "🐍 Dictionary stores key-value pairs: marks = {\"Ravi\": 90}; marks[\"Ravi\"] gives 90." },

  // JAVA
  { keys: ["jvm"], reply: "☕ JVM (Java Virtual Machine) runs Java bytecode on any OS. That's why Java is 'write once, run anywhere'." },
  { keys: ["compiler", "interpreter"], reply: "⚙️ Compiler translates the whole code at once (C, C++, Java). Interpreter runs it line by line (Python, JavaScript)." },

  // JAVASCRIPT
  { keys: ["closure", "closures"], reply: "🔒 Closure: a function that remembers variables from the scope where it was created, even after that scope ends." },
  { keys: ["let", "const"], reply: "🟦 let and const are block-scoped. Use const by default, let when the value changes. Avoid var in modern code." },

  // GENERAL
  { keys: ["coding", "programming", "languages"], reply: "💻 Coding topics: C, C++, Python, Java, JavaScript. Try: pointer, oop, vector, indentation, jvm, closure, or type 'run' to run JS." }
];

// Runs basic JavaScript and captures console.log output
function runJS(code) {
  const logs = [];
  const originalLog = console.log;
  console.log = (...args) => {
    logs.push(args.map(a => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" "));
  };
  try {
    const result = new Function(code)();
    if (result !== undefined) logs.push("→ " + result);
  } catch (err) {
    logs.push("❌ " + err.message);
  } finally {
    console.log = originalLog;
  }
  return logs.length ? logs.join("\n") : "✅ Ran with no output. Use console.log(...) to print.";
}