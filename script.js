// Script untuk interaksi tambahan (misalnya pencarian, filter menu, dll)
console.log("Menu Botan Cafe loaded.");

// Contoh: Scroll ke atas dengan tombol
const toTopBtn = document.createElement("button");
toTopBtn.textContent = "⬆️ Back to Top";
toTopBtn.id = "backToTop";
document.body.appendChild(toTopBtn);

toTopBtn.style.position = "fixed";
toTopBtn.style.bottom = "20px";
toTopBtn.style.right = "20px";
toTopBtn.style.padding = "10px 15px";
toTopBtn.style.display = "none";
toTopBtn.style.border = "none";
toTopBtn.style.borderRadius = "5px";
toTopBtn.style.background = "#6b4226";
toTopBtn.style.color = "#fff";
toTopBtn.style.cursor = "pointer";

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    toTopBtn.style.display = "block";
  } else {
    toTopBtn.style.display = "none";
  }
});

toTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});