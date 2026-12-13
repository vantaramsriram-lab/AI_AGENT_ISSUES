const themes = [
  { bg: "linear-gradient(135deg, #ff9a9e, #fad0c4)", accent: "#d6336c" },
  { bg: "linear-gradient(135deg, #a1c4fd, #c2e9fb)", accent: "#1c7ed6" },
  { bg: "linear-gradient(135deg, #d4fc79, #96e6a1)", accent: "#2f9e44" },
  { bg: "linear-gradient(135deg, #fbc2eb, #a6c1ee)", accent: "#7048e8" },
  { bg: "linear-gradient(135deg, #ffecd2, #fcb69f)", accent: "#e8590c" },
];

let current = 0;

document.getElementById("color-btn").addEventListener("click", () => {
  current = (current + 1) % themes.length;
  const { bg, accent } = themes[current];
  document.body.style.background = bg;
  document.querySelector("h1").style.color = accent;
  document.getElementById("color-btn").style.background = accent;
});
