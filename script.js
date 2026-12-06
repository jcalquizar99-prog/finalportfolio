const MY_EMAIL = "jcalquizar99@gmail.com";


/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const navEl = document.querySelector(".navs nav");
const navLinks = document.querySelectorAll(".nav-links a");

function setMenu(open) {
  navEl.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuBtn.innerHTML = open
    ? '<i class="fas fa-xmark"></i>'
    : '<i class="fas fa-bars"></i>';
}

menuBtn.addEventListener("click", () => {
  setMenu(!navEl.classList.contains("open"));
});


navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("click", (e) => {
  if (!e.target.closest(".navs")) setMenu(false);
});


/* ---------- Highlight the nav link for the section on screen ---------- */
const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((section) => sectionObserver.observe(section));


/* ---------- Animate skill bars and rings when they scroll into view ---------- */
/* ---------- Animate skill bars and rings ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const skillItems = document.querySelectorAll(".bar, .ring");

function fillSkill(el) {
  const percent = Number(el.dataset.percent) || 0;

  if (el.classList.contains("bar")) {
    el.querySelector(".fill").style.width = percent + "%";
  }

  if (el.classList.contains("ring")) {
    el.querySelector(".ring-outer").style.setProperty("--p", percent);
  }
}

const skillsSection = document.getElementById("skills");

if (reduceMotion) {
  skillItems.forEach(fillSkill);
} else {
  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        skillItems.forEach(fillSkill);
        skillsObserver.disconnect();
      }
    });
  }, { threshold: 0.1 });

  skillsObserver.observe(skillsSection);
}


/* ---------- Contact form: check the fields, then open the visitor's email app ---------- */
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

function showError(input, message) {
  const field = input.closest(".field");
  field.classList.toggle("invalid", Boolean(message));
  field.querySelector(".error").textContent = message || "";
}

function validate() {
  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();
  const message = form.elements["message"].value.trim();
  let ok = true;

  if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(name)) {
    showError(form.elements["name"], "Enter your name using letters only.");
    ok = false;
  } else showError(form.elements["name"], "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError(form.elements["email"], "Enter a valid email, like name@example.com.");
    ok = false;
  } else showError(form.elements["email"], "");

  if (message.length < 10) {
    showError(form.elements["message"], "Write at least 10 characters.");
    ok = false;
  } else showError(form.elements["message"], "");

  return ok;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.textContent = "";
  if (!validate()) return;

  const subject = encodeURIComponent("Portfolio message from " + form.elements["name"].value.trim());
  const body = encodeURIComponent(
    "Name: " + form.elements["name"].value.trim() + "\n" +
    "Email: " + form.elements["email"].value.trim() + "\n\n" +
    form.elements["message"].value.trim()
  );

  window.location.href = "mailto:" + MY_EMAIL + "?subject=" + subject + "&body=" + body;
  statusEl.textContent = "Opening your email app. Send the email there to finish.";
  form.reset();
});

// Clear an error as soon as the visitor starts fixing it
form.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("input", () => {
    if (input.closest(".field").classList.contains("invalid")) validate();
  });
});


/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
