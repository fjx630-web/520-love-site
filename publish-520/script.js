const reveals = document.querySelectorAll(".reveal");
const backTop = document.querySelector(".back-top");
const petals = document.querySelector(".petals");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

reveals.forEach((item) => observer.observe(item));

window.addEventListener("scroll", () => {
  backTop.classList.toggle("is-visible", window.scrollY > 560);
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function createPetal() {
  const petal = document.createElement("span");
  const start = Math.random() * 100;
  const duration = 8 + Math.random() * 7;
  const drift = `${Math.random() * 120 - 60}px`;

  petal.className = "petal";
  petal.style.left = `${start}vw`;
  petal.style.animationDuration = `${duration}s`;
  petal.style.setProperty("--drift", drift);
  petal.style.opacity = String(0.32 + Math.random() * 0.4);
  petal.style.transform = `rotate(${Math.random() * 180}deg)`;

  petals.appendChild(petal);
  setTimeout(() => petal.remove(), duration * 1000);
}

setInterval(createPetal, 900);
Array.from({ length: 10 }).forEach((_, index) => {
  setTimeout(createPetal, index * 260);
});
