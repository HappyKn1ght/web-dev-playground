const htmlEditor = document.getElementById("html-editor");
const cssEditor = document.getElementById("css-editor");
const jsEditor = document.getElementById("js-editor");
const livePreview = document.getElementById("live-preview");
const runBtn = document.getElementById("run-btn");
const resetBtn = document.getElementById("reset-btn");
const consoleOutput = document.getElementById("console-output");
const clearConsoleBtn = document.getElementById("clear-console-btn");

let debounceTimer;

function handleAutoRun() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    updatePreview();
  }, 400);
}

htmlEditor.addEventListener("input", handleAutoRun);
cssEditor.addEventListener("input", handleAutoRun);
jsEditor.addEventListener("input", handleAutoRun);

//updatePreview function
function updatePreview() {
  consoleOutput.innerHTML = "";
  const html = htmlEditor.value;
  const css = cssEditor.value;
  const js = jsEditor.value;

  livePreview.srcdoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>${css}</style>
         <script>
          console.log = (...args) => {
            const formatted = args
              .map(item => typeof item === "object" ? JSON.stringify(item) : String(item))
              .join(" ");
            window.parent.postMessage({ type: "log", message: formatted }, "*");
          };
        <\/script>
      </head>
      <body>
        ${html}
        <script>${js}<\/script>
      </body>
    </html>
  `;
}

window.addEventListener("message", (event) => {
  if (event.data && event.data.type === "log") {
    const logLine = document.createElement("div");
    logLine.textContent = "> " + event.data.message;
    consoleOutput.appendChild(logLine);
  }
});
runBtn.addEventListener("click", () => updatePreview());
resetBtn.addEventListener("click", () => {
  htmlEditor.value = "";
  cssEditor.value = "";
  jsEditor.value = "";
  updatePreview();
});
clearConsoleBtn.addEventListener("click", () => {
  consoleOutput.innerHTML = "";
});
