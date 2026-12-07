const projects = {
  farmer: { number: "PROJECT / 01", title: "Farmer Buyer Marketplace", description: "A project focused on connecting farmers and buyers. Add a short explanation of the features you personally implemented, and link the exact repository when you are ready." },
  late: { number: "PROJECT / 02", title: "Late Entry System", description: "A student-focused system project. You can expand this description with the problem it solves and the technologies you used." },
  portfolio: { number: "PROJECT / 03", title: "Portfolio Website", description: "A personal website project for presenting your work, interests and progress. This portfolio can become that showcase." },
  todo: { number: "PROJECT / 04", title: "Todo App", description: "A simple productivity project for organising tasks. Add the exact features and repository link that match your version." }
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalNumber = document.getElementById("modalNumber");

document.querySelectorAll("[data-project]").forEach(card => {
  card.addEventListener("click", () => {
    const item = projects[card.dataset.project];
    if (!item) return;
    modalNumber.textContent = item.number;
    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

// Subtle pointer glow on devices with a mouse.
const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", e => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// Let the 3D cube respond gently to pointer movement while keeping its rotation.
const cube = document.querySelector(".cube");
let pointerX = 0, pointerY = 0;
window.addEventListener("pointermove", e => {
  if (window.innerWidth < 850) return;
  pointerX = (e.clientX / window.innerWidth - 0.5) * 12;
  pointerY = (e.clientY / window.innerHeight - 0.5) * -12;
  cube.style.animationPlayState = "paused";
  cube.style.transform = `rotateX(${pointerY - 24}deg) rotateY(${pointerX + 34}deg)`;
});
window.addEventListener("pointerleave", () => {
  cube.style.animationPlayState = "running";
  cube.style.transform = "";
});
