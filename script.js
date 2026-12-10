const projects = [
  {
    title: "SolveNest",
    description: "A community Q&A platform where users share problems, collect solutions, and react to answers. Built with React, Express, and MongoDB, with authentication, search, category filters, and notifications.",
    tags: ["JavaScript"],
    link: "https://problem-solver-vert.vercel.app/"
  },
  {
    title: "Staybnb",
    description: "A full-stack Airbnb clone for listing, searching, and booking stays. Built with React, Node/Express, and MongoDB, with secure authentication and Cloudinary image uploads.",
    tags: ["JavaScript"],
    link: "https://airbnb-clone-ten-henna.vercel.app/"
  },
  {
    title: "Portfolio Website",
    description: "A responsive personal portfolio built with semantic HTML and CSS, with JavaScript-powered project cards and category filters.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "#top"
  }
];

const projectCards = document.querySelector("#project-cards");
const filterButtons = document.querySelectorAll(".filter-button");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
const themeToggle = document.querySelector("#theme-toggle");
const repoCards = document.querySelector("#repo-cards");
const repoStatus = document.querySelector("#repo-status");
const heroRole = document.querySelector("#hero-role");

if (heroRole && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const roles = ["web developer", "problem solver", "curious builder"];
  let roleIndex = 0;

  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    heroRole.classList.remove("is-changing");
    heroRole.textContent = roles[roleIndex];
    void heroRole.offsetWidth;
    heroRole.classList.add("is-changing");
  }, 3200);
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.innerHTML = isDark
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"/></svg>';
  const actionLabel = isDark ? "Switch to light theme" : "Switch to dark theme";
  themeToggle.setAttribute("aria-label", actionLabel);
  themeToggle.title = actionLabel;
}

try {
  applyTheme(localStorage.getItem("theme") === "dark" ? "dark" : "light");
} catch {
  applyTheme("light");
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("theme", nextTheme);
  } catch {
    // The theme still changes for this page view when storage is unavailable.
  }
});

async function loadRepos() {
  repoStatus.textContent = "Loading repositories...";
  repoCards.replaceChildren();

  try {
    const response = await fetch("https://api.github.com/users/tushargouda05/repos?per_page=100&sort=updated", {
      headers: { Accept: "application/vnd.github+json" }
    });

    if (!response.ok) {
      throw new Error(`GitHub returned status ${response.status}`);
    }

    const repos = await response.json();
    if (!Array.isArray(repos)) {
      throw new Error("GitHub returned an unexpected response");
    }

    repos.sort((a, b) => b.stargazers_count - a.stargazers_count);

    if (repos.length === 0) {
      repoStatus.textContent = "No public repositories were found for this account.";
      return;
    }

    const fragment = document.createDocumentFragment();
    repos.forEach((repo) => {
      const row = document.createElement("a");
      row.className = "repo-row";
      row.href = repo.html_url;
      row.target = "_blank";
      row.rel = "noopener noreferrer";

      const heading = document.createElement("div");
      heading.className = "repo-heading";
      const title = document.createElement("h3");
      title.className = "repo-name";
      title.textContent = repo.name;

      const visibility = document.createElement("span");
      visibility.className = "repo-visibility";
      visibility.textContent = "Public";
      heading.append(title, visibility);

      const description = document.createElement("p");
      description.className = "repo-description";
      description.textContent = repo.description || "No description yet.";

      const meta = document.createElement("div");
      meta.className = "repo-meta";

      const language = document.createElement("span");
      language.className = "repo-language";
      const languageDot = document.createElement("span");
      languageDot.className = "language-dot";
      languageDot.setAttribute("aria-hidden", "true");
      const languageColors = {
        JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572a5",
        HTML: "#e34c26", CSS: "#663399", Java: "#b07219", "C++": "#f34b7d",
        "C#": "#178600", Ruby: "#701516", Go: "#00add8", PHP: "#4f5d95"
      };
      languageDot.style.backgroundColor = languageColors[repo.language] || "#8b949e";
      language.textContent = repo.language || "Language not specified";
      language.prepend(languageDot);

      const stars = document.createElement("span");
      stars.textContent = `★ ${repo.stargazers_count} stars`;

      const updated = document.createElement("span");
      const updatedDate = new Date(repo.updated_at);
      updated.textContent = `Updated ${Number.isNaN(updatedDate.valueOf()) ? "recently" : updatedDate.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;

      meta.append(language, stars, updated);
      row.append(heading, description, meta);
      fragment.append(row);
    });

    repoCards.append(fragment);
    repoStatus.textContent = `Showing ${repos.length} public ${repos.length === 1 ? "repository" : "repositories"}, sorted by stars.`;
  } catch (error) {
    console.warn("Unable to load GitHub repositories:", error);
    repoStatus.textContent = "Sorry, repositories could not be loaded right now. Please try again later.";
  }
}

loadRepos();

const contactForm = document.querySelector("#contact-form");
const formSuccess = document.querySelector("#form-success");
const formFields = [
  {
    input: document.querySelector("#contact-name"),
    error: document.querySelector("#name-error"),
    validate(value) {
      return value.trim() ? "" : "Please enter your name.";
    }
  },
  {
    input: document.querySelector("#contact-email"),
    error: document.querySelector("#email-error"),
    validate(value) {
      if (!value.trim()) return "Please enter your email address.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? ""
        : "Enter a valid email address, such as name@example.com.";
    }
  },
  {
    input: document.querySelector("#contact-message"),
    error: document.querySelector("#message-error"),
    validate(value) {
      if (!value.trim()) return "Please enter a message.";
      return value.trim().length >= 20 ? "" : "Your message must be at least 20 characters.";
    }
  }
];

function validateField(field) {
  const message = field.validate(field.input.value);
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.textContent = "";

  const invalidFields = formFields.filter((field) => !validateField(field));
  if (invalidFields.length > 0) {
    invalidFields[0].input.focus();
    return;
  }

  formSuccess.textContent = "Thanks! Your message passed validation. Email sending is not connected in this demo yet.";
  contactForm.reset();
  formFields.forEach((field) => {
    field.error.textContent = "";
    field.input.setAttribute("aria-invalid", "false");
  });
});

formFields.forEach((field) => {
  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true") validateField(field);
    formSuccess.textContent = "";
  });
});

function renderProjects(filter = "All") {
  const visibleProjects = filter === "All"
    ? projects
    : projects.filter((project) => project.tags.includes(filter));

  projectCards.innerHTML = visibleProjects.map((project) => `
    <a class="card" href="${project.link}"${project.link.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""} aria-label="Open ${project.title} project">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="card-tags" aria-label="Project technologies">
        ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
    </a>
  `).join("");

  // Track project clicks
  projectCards.querySelectorAll(".card").forEach((card, index) => {
    card.addEventListener("click", () => {
      const project = visibleProjects[index];

      if (typeof gtag === "function") {
        gtag("event", "project_click", {
          project_name: project.title
        });
      }
    });
  });
}
renderProjects();

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderProjects(button.dataset.filter);
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});


const githubLink = document.querySelector("#github-link");
const linkedinLink = document.querySelector("#linkedin-link");

if (githubLink) {
  githubLink.addEventListener("click", () => {
    if (typeof gtag === "function") {
      gtag("event", "github_click");
    }
  });
}

if (linkedinLink) {
  linkedinLink.addEventListener("click", () => {
    if (typeof gtag === "function") {
      gtag("event", "linkedin_click");
    }
  });
}

const contactDialog = document.querySelector("#contact-dialog");
const openPopupButton = document.querySelector("#openPopup");
const closePopupButton = document.querySelector("#closePopup");

openPopupButton.addEventListener("click", () => {
  formSuccess.textContent = "";
  contactDialog.showModal();
  formFields[0].input.focus();
});

closePopupButton.addEventListener("click", () => contactDialog.close());

contactDialog.addEventListener("click", (event) => {
  if (event.target === contactDialog) contactDialog.close();
});

contactDialog.addEventListener("close", () => openPopupButton.focus());
