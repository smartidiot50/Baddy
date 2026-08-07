const giftBtn = document.getElementById("giftBtn");
const startScreen = document.getElementById("startScreen");
const mainContent = document.getElementById("mainContent");
const wishText = document.getElementById("wishText");
const partyBox = document.getElementById("partyBox");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const sparkles = document.getElementById("sparkles");

// Gift opening animation
giftBtn.onclick = () => {
  giftBtn.innerText = "✨ Opening...";
  giftBtn.style.transform = "scale(1.2)";
  
  setTimeout(() => {
    startScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
  }, 1200);

  setTimeout(() => {
    partyBox.classList.remove("hidden");
  }, 5000);
};

// Show wishes
function showWish(text) {
  wishText.innerText = text;
}

// YES → Sparkle explosion ✨
yesBtn.onclick = () => {
  for (let i = 0; i < 80; i++) {
    const sp = document.createElement("div");
    sp.classList.add("sparkle");

    sp.style.left = Math.random() * window.innerWidth + "px";
    sp.style.top = Math.random() * window.innerHeight + "px";

    sparkles.appendChild(sp);

    setTimeout(() => sp.remove(), 1000);
  }

  alert("🎉 Party confirmed! Let's celebrate 🔥");
};

// NO button runs away 😈
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});
