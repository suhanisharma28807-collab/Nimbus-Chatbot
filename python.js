// ---------- PYTHON RUNNER (Pyodide: real Python in the browser) ----------
let pyodideReady = null;

function loadPython() {
  if (!pyodideReady) pyodideReady = loadPyodide();
  return pyodideReady;
}

async function runPython(code) {
  const py = await loadPython();
  const out = [];
  py.setStdout({ batched: (s) => out.push(s) });
  py.setStderr({ batched: (s) => out.push("❌ " + s) });
  try {
    await py.runPythonAsync(code);
  } catch (err) {
    out.push("❌ " + err.message);
  }
  return out.length ? out.join("\n") : "✅ Ran with no output. Use print(...) to show something.";
}