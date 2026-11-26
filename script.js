
const profile = {
  github: "https://github.com/kushumkali25-art",
  linkedin: "https://www.linkedin.com/in/kushum-kali-maurya-0244453b6/",
  email: "kushumkali25@navgurukul.org",
  phone: "+91 7497924688",
};

const REPOS = profile.github + "?tab=repositories";

const projects = [
  {
    name: "CampusMess",
    desc: "A campus mess management web application designed to make mess-related information and services easier for students to access.",
    tags: ["Web Development", "Campus Management", "Frontend"],
    live: "https://campusmess1-frontend.onrender.com",
    github: REPOS,
    image: "",
  },
  {
    name: "FinanceFlow",
    desc: "A personal finance tracker to add income and expenses, monitor balances, and understand spending through a simple dashboard.",
    tags: ["React", "Redux Toolkit", "Node.js", "MongoDB"],
    live: "https://finance-frontend-sigma-eight.vercel.app/",
    github: "https://github.com/kushumkali25-art/financeflow-app",
    image: "",
  },
  {
    name: "Movie App",
    desc: "A movie website where users can browse movies and explore movie details through a clean interface.",
    tags: ["React", "API", "CSS"],
    live: "https://movie-app-62xd.vercel.app/",
    github: "https://github.com/kushumkali25-art/movie-app",
    image: "",
  },
  {
    name: "Ask Gemini",
    desc: "An AI-powered web application where users ask questions and receive answers using the Gemini API.",
    tags: ["Node.js", "Express", "Gemini API"],
    live: "https://ask-gemini-project.onrender.com/",
    github: "https://github.com/kushumkali25-art/ask-gemini-project",
    image: "",
  },
  {
    name: "AI Fun Facts API",
    desc: "A backend REST API that provides AI-generated fun facts.",
    tags: ["Node.js", "Express", "REST API"],
    live: "https://ai-fun-facts-api-1.onrender.com/",
    github: "https://github.com/kushumkali25-art/AI-Fun-Facts-API",
    image: "",
  },
  {
    name: "Student Feedback Manager",
    desc: "A full-stack application to collect and manage student feedback with CRUD operations and database integration.",
    tags: ["Node.js", "Express", "MongoDB", "Mongoose"],
    live: "https://student-feedback-frontend-pogw.onrender.com/",
    github: "https://github.com/kushumkali25-art/student-feedback-manager",
    image: "",
  },
  {
    name: "E-commerce UI",
    desc: "A shopping website interface with product listings, cart, login, search, filtering, pagination, and protected routes.",
    tags: ["React", "Redux Toolkit", "React Router"],
    live: "",
    github: REPOS,
    image: "",
  },
];

const certificates = [
  {
    title: "YFS Virtual Internship Program 2026",
    issuer: "Young Founders School",
    link: "https://drive.google.com/file/d/1qlWeHr3vPJAvEyhI_W_ukR6emOb6gLfi/view?usp=drive_link",
  },
  {
    title: "Front-End Development",
    issuer: "Coursera",
    link: "https://coursera.org/share/112932f82210a59d07e7fd2c3d098d73",
  },
  {
    title: "AI Certificate",
    issuer: "Coursera",
    link: "https://drive.google.com/file/d/14sPwgK1eD59K4vOgQGBmY5f0A7P3L6AE/view?usp=drive_link",
  },
  {
    title: "React Certificate",
    issuer: "Unstop",
    link: "https://drive.google.com/file/d/1YuQIy7wN8CMnPJ142EeZOAiJ1UCS0KKT/view?usp=drive_link",
  },
  {
    title: "CodeChef Certificate",
    issuer: "CodeChef",
    link: "https://drive.google.com/file/d/1pDm6bMo9SvQXn-a6WxQ7s7Melks8Y-E8/view?usp=drive_link",
  },
];

const skillsStrip = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Redux Toolkit",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Mongoose",
  "REST API",
  "Git",
  "GitHub",
  "Gemini API",
  "Problem Solving",
];

document.getElementById("year").textContent =
  new Date().getFullYear();

const themeBtn = document.getElementById("themeBtn");
const rootEl = document.documentElement;

function applyTheme(theme) {
  rootEl.setAttribute("data-theme", theme);

  if (themeBtn) {
    themeBtn.innerHTML = theme === "dark" ? "&#9728;" : "&#9790;";
  }
}

let currentTheme = rootEl.getAttribute("data-theme") || "light";
applyTheme(currentTheme);

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(currentTheme);

    try {
      localStorage.setItem("theme", currentTheme);
    } catch (e) {}
  });
}

const photoImg = document.querySelector(".photo-circle img");

function showPhotoFallback() {
  if (!photoImg) return;

  const box = document.createElement("div");
  box.className = "photo-fallback";
  box.textContent = "KM";
  photoImg.replaceWith(box);
}

if (photoImg) {
  photoImg.addEventListener("error", showPhotoFallback);

  if (photoImg.complete && photoImg.naturalWidth === 0) {
    showPhotoFallback();
  }
}

const marquee = document.getElementById("marquee");

if (marquee) {
  const oneRound = skillsStrip
    .map((s) => `<span>${s}</span><i>&#10033;</i>`)
    .join("");

  marquee.innerHTML = oneRound + oneRound;
}

const grid = document.getElementById("projectGrid");

if (grid) {
  projects.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const image = p.image
      ? `<img class="proj-img" src="${p.image}" alt="${p.name} screenshot" />`
      : "";

    const liveBtn = p.live
      ? `<a class="btn btn-solid btn-sm" href="${p.live}" target="_blank" rel="noopener">Live Demo</a>`
      : "";

    const gitBtn = p.github
      ? `<a class="btn btn-line btn-sm" href="${p.github}" target="_blank" rel="noopener">GitHub</a>`
      : "";

    card.innerHTML = `
      ${image}
      <div class="proj-body">
        <p class="proj-num">Project ${String(i + 1).padStart(2, "0")}</p>
        <h3>${p.name}</h3>
        <p class="proj-desc">${p.desc}</p>
        <div class="tags">
          ${p.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
        <div class="proj-links">${liveBtn}${gitBtn}</div>
      </div>
    `;

    grid.appendChild(card);
  });
}

const certSection = document.createElement("section");
certSection.id = "certificates";
certSection.className = "container";

certSection.innerHTML = `
  <div class="section-head">
    <h2>Certificates<span class="dot">.</span></h2>
  </div>
  <div class="cert-grid">
    ${certificates
      .map(
        (c) => `
      <a class="cert-card" href="${c.link}" target="_blank" rel="noopener">
        <small>${c.issuer}</small>
        <h3>${c.title}</h3>
        <span>View Certificate</span>
        <i>&#8599;</i>
      </a>`
      )
      .join("")}
  </div>
`;

const projectsSection = document.getElementById("projects");

if (projectsSection && !document.getElementById("certificates")) {
  projectsSection.after(certSection);
}

const projectsNavLink = document.querySelector(
  '#navLinks a[href="#projects"]'
);

if (
  projectsNavLink &&
  !document.querySelector('#navLinks a[href="#certificates"]')
) {
  projectsNavLink.insertAdjacentHTML(
    "afterend",
    '<a href="#certificates">Certificates</a>'
  );
}

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

const revealItems = document.querySelectorAll(
  ".section-head, .about-grid, .skill-col, .project-card, .cert-card, .timeline-item, .contact-card"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      el.classList.add("show");

      setTimeout(() => el.classList.remove("reveal", "show"), 800);
      revealObserver.unobserve(el);
    });
  },
  { threshold: 0.1 }
);

revealItems.forEach((el) => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

const navAll = document.querySelectorAll("#navLinks a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAll.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

document.querySelectorAll("main section").forEach((section) => {
  sectionObserver.observe(section);
});
