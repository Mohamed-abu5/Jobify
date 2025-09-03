// Simple greeting functionality
const btn = document.getElementById("btn");
const output = document.getElementById("output");

btn.addEventListener("click", () => {
  const name = document.getElementById("name").value || "friend";
  output.textContent = `Hello, ${name}! 👋`;
});

// Register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js');
}
