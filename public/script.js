
const modal = document.getElementById("loginModal");
const closeBtn = document.querySelector(".close");
const catImages = document.querySelectorAll(".cat-img");

catImages.forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
