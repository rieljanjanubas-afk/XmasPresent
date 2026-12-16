// Add your own memories in memories.js. One photo = one gift.
const screens = [...document.querySelectorAll(".screen")];
const giftArea = document.getElementById("giftArea");
const openGiftBtn = document.getElementById("openGiftBtn");
const giftHint = document.getElementById("giftHint");
let selectedGift = 0;
let currentMemory = 0;
let gifts = Array.isArray(window.MEMORIES) ? window.MEMORIES : [];

const sampleMemories = [
  { image: "", caption: "If I could wrap up a moment, it would be one of the many ordinary days that became special because of you." },
  { image: "", caption: "A little reminder that my favorite place will always be wherever you are." },
  { image: "", caption: "Thank you for making even the simplest moments feel like something worth remembering." },
  { image: "", caption: "Here's to every chapter we've shared, and all the beautiful ones still ahead." }
];
if (!gifts.length) gifts = sampleMemories;

function showScreen(id) {
  screens.forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderGifts() {
  giftArea.innerHTML = "";
  gifts.forEach((memory, i) => {
    const gift = document.createElement("button");
    gift.className = "gift" + (memory.opened ? " opened" : "") + (i === selectedGift ? " selected" : "");
    gift.setAttribute("aria-label", `Select gift ${i+1}`);
    gift.title = `Gift ${i+1}`;
    gift.addEventListener("click", () => {
      selectedGift = i;
      [...giftArea.children].forEach((el, n) => el.classList.toggle("selected", n === i));
      openGiftBtn.disabled = false;
      giftHint.textContent = `Gift ${i+1} is waiting for you ♡`;
    });
    giftArea.appendChild(gift);
  });
  openGiftBtn.disabled = gifts.length === 0;
  if (gifts.length === 0) giftHint.textContent = "Add your photos in memories.js to create gifts.";
}
function showMemory(index) {
  currentMemory = index;
  const item = gifts[index];
  document.getElementById("memoryCount").textContent = `MEMORY ${String(index+1).padStart(2,"0")} / ${String(gifts.length).padStart(2,"0")}`;
  document.getElementById("memoryMessage").textContent = item.caption || "Another little moment I want to keep forever.";
  const photo = document.getElementById("memoryPhoto");
  const placeholder = document.getElementById("photoPlaceholder");
  if (item.image) {
    photo.src = item.image;
    photo.hidden = false;
    placeholder.hidden = true;
  } else {
    photo.hidden = true;
    photo.removeAttribute("src");
    placeholder.hidden = false;
  }
  document.getElementById("prevMemory").style.visibility = index === 0 ? "hidden" : "visible";
  document.getElementById("nextMemory").textContent = index === gifts.length - 1 ? "Finish ♥" : "Next gift ♥";
}
document.getElementById("startBtn").addEventListener("click", () => { showScreen("gifts"); renderGifts(); });
document.getElementById("backHome").addEventListener("click", () => showScreen("hero"));
openGiftBtn.addEventListener("click", () => {
  if (!gifts.length) return;
  gifts[selectedGift].opened = true;
  showMemory(selectedGift);
  showScreen("memory");
});
document.getElementById("memoryBack").addEventListener("click", () => { showScreen("gifts"); renderGifts(); });
document.getElementById("prevMemory").addEventListener("click", () => { if (currentMemory > 0) showMemory(currentMemory - 1); });
document.getElementById("nextMemory").addEventListener("click", () => {
  if (currentMemory < gifts.length - 1) {
    selectedGift = currentMemory + 1;
    showMemory(selectedGift);
  } else showScreen("finale");
});
document.getElementById("againBtn").addEventListener("click", () => {
  selectedGift = 0; gifts.forEach(g => g.opened = false); showScreen("gifts"); renderGifts();
});

// Gentle snowfall and floating hearts.
const snow = document.getElementById("snow");
for (let i=0;i<42;i++) {
  const flake=document.createElement("span"); flake.className="snowflake";
  flake.textContent=["•","✦","❄"][i%3];
  flake.style.left=Math.random()*100+"%";
  flake.style.animationDuration=(8+Math.random()*12)+"s";
  flake.style.animationDelay=(-Math.random()*18)+"s";
  flake.style.fontSize=(7+Math.random()*12)+"px";
  snow.appendChild(flake);
}
const hearts=document.getElementById("hearts");
for(let i=0;i<9;i++){
  const h=document.createElement("span");h.className="heart-float";h.textContent="♥";
  h.style.left=(Math.random()*100)+"%";h.style.animationDuration=(12+Math.random()*12)+"s";
  h.style.animationDelay=(-Math.random()*20)+"s";h.style.fontSize=(12+Math.random()*16)+"px";
  hearts.appendChild(h);
}
