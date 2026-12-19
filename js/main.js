// 305BlackGrit Technologies: shared site script (no dependencies).
// Company enquiries go to the official company inbox. The contact form uses mailto only:
// it opens the visitor's email app and does not send anything from the website.
const CONTACT_EMAIL = "blackgrid305twch@gmail.com";

document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile menu
const menu = document.querySelector(".menu"), nav = document.getElementById("site-nav");
function setMenu(open) {
  if (!menu || !nav) return;
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
if (menu) menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
if (nav) nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// Service pre-selection (from ?service= or a data-service button)
const service = document.getElementById("service");
function preselect(name) {
  if (!service || !name) return;
  [...service.options].some(o => o.value === name && (service.value = name));
}
preselect(new URLSearchParams(location.search).get("service"));
document.querySelectorAll("[data-service]").forEach(a =>
  a.addEventListener("click", () => preselect(a.dataset.service)));

// Contact form (mailto)
const form = document.getElementById("contact-form");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const msg = document.getElementById("formmsg"), d = new FormData(form);
  const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nOrganisation: ${d.get("org")}\nService: ${d.get("service")}\n\n${d.get("message")}`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(body)}`;
  msg.textContent = "Your email app should open with the message ready to send. Nothing is sent until you send it from your email app.";
});

// Header glow once the page is scrolled
const hdr = document.querySelector("header");
const onScroll = () => hdr && hdr.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Scroll-triggered reveal (content stays visible if IntersectionObserver is unavailable)
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length) {
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(el => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(el => io.observe(el));
  }
}

// Highlight the nav link for the section being viewed (homepage only)
if (nav && "IntersectionObserver" in window) {
  const links = new Map();
  nav.querySelectorAll('a[href^="index.html#"], a[href^="#"]').forEach(a => {
    const id = a.getAttribute("href").split("#")[1];
    if (id && document.getElementById(id)) links.set(id, a);
  });
  if (links.size) {
    const spy = new IntersectionObserver(entries => entries.forEach(en => {
      const a = links.get(en.target.id);
      if (!a) return;
      if (en.isIntersecting) {
        links.forEach(l => l.removeAttribute("aria-current"));
        a.setAttribute("aria-current", "true");
      }
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((_, id) => spy.observe(document.getElementById(id)));
  }
}
