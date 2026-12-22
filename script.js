// Typing effect for the hero role
const roles = [
  "Associate Software Engineer",
  "Full-Stack MERN Developer",
  "Python & Flask Developer",
  "Snowflake | Demand Forecasting",
];
const typed = document.getElementById("typed");
let r = 0, c = roles[0].length, deleting = true;

function tick() {
  const word = roles[r];
  if (deleting) {
    c--;
    if (c === 0) { deleting = false; r = (r + 1) % roles.length; }
  } else {
    c++;
    if (c === roles[r].length) { deleting = true; typed.textContent = roles[r]; return setTimeout(tick, 1800); }
  }
  typed.textContent = (deleting ? word : roles[r]).slice(0, c);
  setTimeout(tick, deleting ? 40 : 80);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(tick, 2200);

// Reveal on scroll (staggered)
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => {
  const siblings = [...el.parentElement.children].filter((n) => n.classList.contains("reveal"));
  el.style.transitionDelay = `${Math.min(siblings.indexOf(el) * 90, 450)}ms`;
  io.observe(el);
});

// Active dock icon follows the section in view
const links = document.querySelectorAll(".dock a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      links.forEach((l) => l.classList.toggle("active", l.dataset.sec === e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach((s) => spy.observe(s));

document.getElementById("year").textContent = new Date().getFullYear();

// Scroll progress bar + gentle hero parallax (rAF-throttled, cheap on slow devices)
const bar = document.getElementById("progress");
const arch = document.querySelector(".arch");
const avatar = document.querySelector(".avatar");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  if (!reduce && y < innerHeight * 1.2) {
    arch.style.setProperty("--py", `${y * -0.08}px`);
    avatar.style.setProperty("--av", `${Math.min(y * 0.12, 60)}px`);
  }
  ticking = false;
}
addEventListener("scroll", () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
onScroll();

// Subtle 3D tilt of the arch following the mouse (desktop only)
if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const wrap = document.querySelector(".arch-wrap");
  wrap.addEventListener("mousemove", (e) => {
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const yy = (e.clientY - r.top) / r.height - 0.5;
    arch.style.setProperty("--ry", `${x * 10}deg`);
    arch.style.setProperty("--rx", `${yy * -8}deg`);
  });
  wrap.addEventListener("mouseleave", () => {
    arch.style.setProperty("--ry", "0deg");
    arch.style.setProperty("--rx", "0deg");
  });
}
