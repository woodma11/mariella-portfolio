const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("mw-theme");
if (savedTheme) {
  document.documentElement.dataset.theme = savedTheme;
}
function syncThemeButton() {
  themeToggle.textContent = document.documentElement.dataset.theme === "light" ? "Dark" : "Light";
}
syncThemeButton();
themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("mw-theme", next);
  syncThemeButton();
});

// Scroll progress + active nav
const progressBar = document.getElementById("progressBar");
const navLinks = [...document.querySelectorAll(".nav a")];
const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  let current = sections[0];
  for (const s of sections) {
    if (s.getBoundingClientRect().top <= 140) current = s;
  }
  navLinks.forEach(a => a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Rotating role text
const roles = [
  "backend leaning software engineer",
  "Django and React builder",
  "data driven problem solver",
  "SWiC Treasurer and cheer captain"
];
const roleText = document.getElementById("roleText");
if (!reducedMotion) {
  let roleIndex = 0, charIndex = roles[0].length, deleting = true;
  (function type() {
    const word = roles[roleIndex];
    roleText.textContent = word.slice(0, charIndex);
    let delay = deleting ? 34 : 58;
    if (!deleting && charIndex === word.length) { delay = 1500; deleting = true; }
    else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 260; }
    charIndex += deleting ? -1 : 1;
    setTimeout(type, delay);
  })();
}

// Reveal on scroll + counters + skill bars
const revealObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll("[data-count]").forEach(el => {
      const target = Number(el.dataset.count);
      if (reducedMotion) { el.textContent = target; return; }
      let n = 0;
      const step = () => { n += 1; el.textContent = n; if (n < target) setTimeout(step, 160); };
      step();
    });
    entry.target.querySelectorAll(".bar i").forEach(bar => { bar.style.width = bar.dataset.level + "%"; });
    revealObserver.unobserve(entry.target);
  }
}, { threshold: 0.16 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Photo tilt
const photoCard = document.getElementById("photoCard");
if (!reducedMotion && matchMedia("(pointer:fine)").matches) {
  photoCard.addEventListener("mousemove", e => {
    const r = photoCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    photoCard.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  });
  photoCard.addEventListener("mouseleave", () => { photoCard.style.transform = ""; });
}

// Compare slider
const range = document.getElementById("compareRange");
const afterPane = document.getElementById("afterPane");
const handle = document.getElementById("compareHandle");
function setCompare(v) {
  afterPane.style.clipPath = `inset(0 0 0 ${v}%)`;
  handle.style.left = v + "%";
}
range.addEventListener("input", () => setCompare(range.value));
setCompare(range.value);

// Commit timeline
const commitMsg = document.getElementById("commitMsg");
const commitMeta = document.getElementById("commitMeta");
const commitNote = document.getElementById("commitNote");
document.querySelectorAll(".commit").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".commit").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    commitMsg.textContent = btn.dataset.msg;
    commitMeta.textContent = `${btn.dataset.author} · ${btn.dataset.date} · ${btn.dataset.sha}`;
    commitNote.textContent = btn.dataset.note;
  });
});

// Project filters + details
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.classList.toggle("hide", f !== "all" && !card.dataset.tags.split(" ").includes(f));
    });
  });
});
document.querySelectorAll(".detail-toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const detail = btn.nextElementSibling;
    const open = detail.hidden;
    detail.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  });
});

// Copy email + toast
const toast = document.getElementById("toast");
async function copyEmail() {
  try {
    await navigator.clipboard.writeText("mariellawood1@gmail.com");
    toast.textContent = "Email copied: mariellawood1@gmail.com";
  } catch {
    toast.textContent = "Email: mariellawood1@gmail.com";
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}
document.getElementById("copyEmail").addEventListener("click", copyEmail);
document.getElementById("copyEmail2").addEventListener("click", copyEmail);
