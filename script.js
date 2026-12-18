const nav = document.querySelector("#mainNav");
const banner = document.querySelector("#banner2");
const background = banner.querySelector(".banner-bg");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let ticking = false;

document.querySelectorAll("[data-img]").forEach((el) => {
  if (!el.dataset.img) return;
  el.style.backgroundImage = `url("${el.dataset.img}")`;
  el.classList.add("has-img");
  el.textContent = "";
});

const update = () => {
  nav.classList.toggle("scrolled", scrollY > 40);
  if (reduceMotion) return;
  const { top, height } = banner.getBoundingClientRect();
  background.style.transform = `translate3d(0,${((top + height / 2 - innerHeight / 2) * -.15).toFixed(1)}px,0)`;
};

addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { update(); ticking = false; });
}, { passive: true });
addEventListener("resize", update, { passive: true });
document.querySelectorAll("#navLinks .nav-link").forEach((link) => link.addEventListener("click", () => {
  const menu = document.querySelector("#navLinks");
  if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));
document.querySelector("#year").textContent = new Date().getFullYear();
update();
