/* ==========================================================================
   1. PROFILE PHOTO COMMENT SLOT
   ========================================================================== */
const PROFILE_PHOTO_URL = ""; // <-- ඔයාගේ Photo Link එක මෙතන දාන්න (උදා: "assets/me.png" හෝ "https://...")

/* ==========================================================================
   2. SOCIAL MEDIA, BINANCE & EMAIL LINKS
   ========================================================================== */
const SOCIAL_LINKS = {
  github: "https://github.com/Prasanna-Perera",
  linkedin: "https://www.linkedin.com/in/prasanna-perera-a4352a20a?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  instagram: "https://www.instagram.com/___praza._.boy___?lqvp=MXBlbTltaGM5c3drOQ%3D%3D&utm_source=qr",
  facebook: "https://www.facebook.com/share/1Fbq9PSURD/?mibextid=wwXIfr",
  youtube: "", // <-- YouTube Link එක මෙතන දාන්න
  tiktok: "https://www.tiktok.com/@prasannamadhuranga?_r=1&_t=ZS-9BmDCi3oFsO",
  twitter: "https://x.com/praza_boy?s=11",
  binance: "https://account.binance.com/register?registerChannel=user_center&ref=512157875",
  email: "prasannamadhuranga16@gmail.com"
};

/* ==========================================================================
   3. GITHUB REPOSITORY SLOTS (01–08 Populated, 09–10 Reserved for Later)
   ========================================================================== */
const GITHUB_REPOS_10 = [
  { name: "Weather-App", url: "https://github.com/Prasanna-Perera/Weather-App" },
  { name: "DEFENCE-SYSTEM", url: "https://github.com/Prasanna-Perera/DEFENCE-SYSTEM" },
  { name: "epic-media", url: "https://github.com/Prasanna-Perera/epic-media" },
  { name: "PRF-Final", url: "https://github.com/Prasanna-Perera/PRF-Final" },
  { name: "Repository 05", url: "https://github.com/Prasanna-Perera" },
  { name: "Repository 06", url: "https://github.com/Prasanna-Perera" },
  { name: "Repository 07", url: "https://github.com/Prasanna-Perera" },
  { name: "Repository 08", url: "https://github.com/Prasanna-Perera" },
  { name: "Repository 09", url: "" },
  { name: "Repository 10", url: "" }
];

/* ==========================================================================
   4. 5 PROJECTS DATA (Box 01 = Weather App + Boxes 02–05)
   ========================================================================== */
const PROJECTS_DATA = [
  {
    id: 1,
    category: "dev",
    title: "Weather App",
    summary: "Live weather web app deployed on GitHub Pages showing real-time weather details.",
    readme: "# Weather App\n\n- Live Demo: https://prasanna-perera.github.io/Weather-App/\n- Repository: https://github.com/Prasanna-Perera/Weather-App\n- Interactive forecast interface built for quick weather checks.",
    stack: ["HTML", "CSS", "JavaScript", "Weather API"],
    repoUrl: "https://github.com/Prasanna-Perera/Weather-App",
    demoUrl: "https://prasanna-perera.github.io/Weather-App/"
  },
  {
    id: 2,
    category: "dev",
    title: "DEFENCE-SYSTEM",
    summary: "System/security software project hosted on GitHub — add live demo link when ready.",
    readme: "# DEFENCE-SYSTEM\n\n- Repository: https://github.com/Prasanna-Perera/DEFENCE-SYSTEM\n- Update this README and summary with specific modules, features, and run steps.",
    stack: ["Software", "Security", "GitHub"],
    repoUrl: "https://github.com/Prasanna-Perera/DEFENCE-SYSTEM",
    demoUrl: ""
  },
  {
    id: 3,
    category: "creative",
    title: "epic-media",
    summary: "Media & creative project repository — add short notes and demo link when available.",
    readme: "# epic-media\n\n- Repository: https://github.com/Prasanna-Perera/epic-media\n- Add media tools, assets, and production details here.",
    stack: ["Media", "Creative", "GitHub"],
    repoUrl: "https://github.com/Prasanna-Perera/epic-media",
    demoUrl: ""
  },
  {
    id: 4,
    category: "dev",
    title: "PRF-Final",
    summary: "Programming Fundamentals final project build & implementation on GitHub.",
    readme: "# PRF-Final\n\n- Repository: https://github.com/Prasanna-Perera/PRF-Final\n- Add program logic, features, and usage instructions here.",
    stack: ["Programming", "Logic", "GitHub"],
    repoUrl: "https://github.com/Prasanna-Perera/PRF-Final",
    demoUrl: ""
  },
  {
    id: 5,
    category: "creative",
    title: "Project 05 — Upcoming Build",
    summary: "Reserved slot for your next software, AI, audio, or media release.",
    readme: "# Project 05\n\n- Add title, summary, stack, repoUrl, and demoUrl when ready.",
    stack: ["Web", "AI / Media", "Tools"],
    repoUrl: "",
    demoUrl: ""
  }
];

/* ==========================================================================
   5. INTERACTIVE SYSTEM ARCHITECTURE NODES
   ========================================================================== */
const SYSTEM_NODES = [
  {
    code: "NODE_01 / 04",
    badge: "CORE STACK // ENGINEERING & SECURITY",
    status: "STATUS: ACTIVE",
    title: "Software Engineering, Databases, Cybersecurity, IT & Networking",
    summary:
      "Building software and web applications, managing relational databases, and applying practical knowledge across cybersecurity, IT infrastructure, and computer networking.",
    bullets: [
      "Software Engineering & Full-Stack / App Development",
      "Database design, SQL queries & relational data handling",
      "Cybersecurity, IT operations & networking fundamentals"
    ]
  },
  {
    code: "NODE_02 / 04",
    badge: "AUDIO LAB // STUDIO & LIVE",
    status: "STATUS: ACTIVE",
    title: "Music Production, Studio & Live Mix and Mastering",
    summary:
      "Producing music tracks and handling both studio and live mixing & mastering across DAWs, audio tools, and AI music workflows.",
    bullets: [
      "Studio & Live Mix and Mastering workflows",
      "Cubase, Pro Tools, FL Studio, Logic Pro, Ableton & BandLab",
      "Suno AI, Melody Studio & Prism audio tools"
    ]
  },
  {
    code: "NODE_03 / 04",
    badge: "BROADCAST & FILM // VOICE + DIRECTION",
    status: "STATUS: ACTIVE",
    title: "Announcing, Sports Commentary, Dubbing & Film Direction",
    summary:
      "Delivering live announcing, sports commentary, character dubbing, film directing & production, and end-to-end media & visual workflows.",
    bullets: [
      "Announcer, Sports Commentator & Dubbing Artist",
      "Film Directing, Film Production & overall media operations",
      "Premiere Pro, After Effects, Photoshop, Illustrator & OBS"
    ]
  },
  {
    code: "NODE_04 / 04",
    badge: "HUMAN SYSTEMS // MIND & GUIDANCE",
    status: "STATUS: ACTIVE",
    title: "Psychology & Counseling Perspective",
    summary:
      "Combining technical and creative execution with psychology and counseling insight to understand human behavior, communication, and support.",
    bullets: [
      "Psychology background & counseling approach",
      "Clear communication & audience/user empathy",
      "Structured problem-solving across technical & creative work"
    ]
  }
];

/* ==========================================================================
   6. THEME (Dark / Light / Brown) + CUSTOM ACCENT COLOR PICKER
   ========================================================================== */
const htmlEl = document.documentElement;
const modeButtons = document.querySelectorAll(".mode-btn");
const accentPicker = document.getElementById("customAccentPicker");

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

function applyAccentColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  htmlEl.style.setProperty("--accent", hex);
  htmlEl.style.setProperty("--accent-soft", `rgba(${r}, ${g}, ${b}, 0.16)`);
  htmlEl.style.setProperty("--accent-glow", `rgba(${r}, ${g}, ${b}, 0.48)`);
  htmlEl.style.setProperty("--aura-sweep", `rgba(${r}, ${g}, ${b}, 0.30)`);
  localStorage.setItem("praza_accent", hex);
}

function applyThemeMode(mode) {
  htmlEl.setAttribute("data-theme", mode);
  localStorage.setItem("praza_theme", mode);
  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyThemeMode(btn.dataset.mode));
});

accentPicker.addEventListener("input", (e) => applyAccentColor(e.target.value));

const savedTheme = localStorage.getItem("praza_theme") || "dark";
const savedAccent = localStorage.getItem("praza_accent") || "#ff6a00";
applyThemeMode(savedTheme);
applyAccentColor(savedAccent);
accentPicker.value = savedAccent;

/* ==========================================================================
   7. MOBILE NAV & TYPING ROLES
   ========================================================================== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const rolePhrases = [
  "Software Engineering Undergraduate & Full-Stack Developer",
  "Cybersecurity, IT & Networking Specialist",
  "Music Producer & Live / Studio Mix & Mastering Engineer",
  "Announcer, Sports Commentator, Dubbing Artist & Film Director",
  "Psychology Background, Counselor & Freelancer"
];

const typingEl = document.getElementById("typingRole");
let phraseIdx = 0;
let charIdx = rolePhrases[0].length;
let deleting = false;

setInterval(() => {
  const current = rolePhrases[phraseIdx];
  if (!deleting) {
    charIdx++;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
    }
  } else {
    charIdx--;
    typingEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % rolePhrases.length;
    }
  }
}, 55);

/* ==========================================================================
   8. INTERACTIVE SYSTEM NODE INSPECTOR
   ========================================================================== */
const nodeTabs = document.querySelectorAll(".node-tab");
const activeNodeCode = document.getElementById("activeNodeCode");
const nodeBadge = document.getElementById("nodeBadge");
const nodeStatus = document.getElementById("nodeStatus");
const nodeTitle = document.getElementById("nodeTitle");
const nodeSummary = document.getElementById("nodeSummary");
const nodeBullets = document.getElementById("nodeBullets");

function renderNode(index) {
  const item = SYSTEM_NODES[index] || SYSTEM_NODES[0];
  activeNodeCode.textContent = item.code;
  nodeBadge.textContent = item.badge;
  nodeStatus.textContent = item.status;
  nodeTitle.textContent = item.title;
  nodeSummary.textContent = item.summary;
  nodeBullets.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join("");

  nodeTabs.forEach((tab) => {
    tab.classList.toggle("active", Number(tab.dataset.node) === index);
  });
}

nodeTabs.forEach((tab) => {
  tab.addEventListener("click", () => renderNode(Number(tab.dataset.node)));
});

/* ==========================================================================
   9. PROFILE PHOTO, SOCIAL LINKS & 10 REPO SLOTS RENDERING
   ========================================================================== */
const profilePhoto = document.getElementById("profilePhoto");
if (PROFILE_PHOTO_URL.trim() !== "") {
  profilePhoto.src = PROFILE_PHOTO_URL.trim();
  profilePhoto.classList.add("has-photo");
}

function bindLink(elId, labelId, url, placeholderText) {
  const el = document.getElementById(elId);
  const label = document.getElementById(labelId);
  if (!el || !label) return;
  if (url && url.trim() !== "") {
    el.href = url.trim();
    label.textContent = url.trim();
  } else {
    el.href = "#contact";
    label.textContent = placeholderText;
  }
}

bindLink("githubProfileLink", "githubProfileLabel", SOCIAL_LINKS.github, "Add GitHub URL");
bindLink("linkedinLink", "linkedinLabel", SOCIAL_LINKS.linkedin, "Add LinkedIn URL");
bindLink("instagramLink", "instagramLabel", SOCIAL_LINKS.instagram, "Add Instagram URL");
bindLink("facebookLink", "facebookLabel", SOCIAL_LINKS.facebook, "Add Facebook URL");
bindLink("youtubeLink", "youtubeLabel", SOCIAL_LINKS.youtube, "Add YouTube URL");
bindLink("tiktokLink", "tiktokLabel", SOCIAL_LINKS.tiktok, "Add TikTok URL");
bindLink("twitterLink", "twitterLabel", SOCIAL_LINKS.twitter, "Add Twitter/X URL");
bindLink("binanceLink", "binanceLabel", SOCIAL_LINKS.binance, "Add Binance URL");

const emailLink = document.getElementById("emailLink");
const emailLabel = document.getElementById("emailLabel");
if (SOCIAL_LINKS.email && SOCIAL_LINKS.email.trim() !== "") {
  const cleanEmail = SOCIAL_LINKS.email.trim();
  const defaultSub = encodeURIComponent("Portfolio Inquiry — Prasanna Perera");
  const defaultBody = encodeURIComponent("Hello Prasanna,\n\nI would like to connect regarding...");
  emailLink.href = `mailto:${cleanEmail}?subject=${defaultSub}&body=${defaultBody}`;
  emailLabel.textContent = cleanEmail;
} else {
  emailLink.href = "#contact";
  emailLabel.textContent = "Add Email Address";
}

// Render 10 GitHub Repository Slots
const repoSlotsGrid = document.getElementById("repoSlotsGrid");
GITHUB_REPOS_10.slice(0, 10).forEach((repo, index) => {
  const hasUrl = repo.url && repo.url.trim() !== "";
  const a = document.createElement("a");
  a.className = `repo-slot ${hasUrl ? "has-link" : ""}`;
  a.href = hasUrl ? repo.url.trim() : "#contact";
  if (hasUrl) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  const slotNum = String(index + 1).padStart(2, "0");
  a.innerHTML = `
    <strong>${slotNum}. ${repo.name}</strong>
    <small>${hasUrl ? repo.url.trim() : "Reserved slot (add URL later)"}</small>
  `;
  repoSlotsGrid.appendChild(a);
});

/* ==========================================================================
   10. PROJECTS RENDERING + FILTER + README MODAL
   ========================================================================== */
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const readmeModal = document.getElementById("readmeModal");
const modalTitle = document.getElementById("modalTitle");
const modalReadmeContent = document.getElementById("modalReadmeContent");
const modalRepoBtn = document.getElementById("modalRepoBtn");
const modalDemoBtn = document.getElementById("modalDemoBtn");
const modalClose = document.getElementById("modalClose");

function openReadmeModal(project) {
  modalTitle.textContent = `${project.title} — README`;
  modalReadmeContent.innerHTML = `<pre>${project.readme}</pre>`;

  if (project.repoUrl && project.repoUrl.trim() !== "") {
    modalRepoBtn.href = project.repoUrl.trim();
    modalRepoBtn.style.display = "inline-flex";
  } else {
    modalRepoBtn.style.display = "none";
  }

  if (project.demoUrl && project.demoUrl.trim() !== "") {
    modalDemoBtn.href = project.demoUrl.trim();
    modalDemoBtn.style.display = "inline-flex";
  } else {
    modalDemoBtn.style.display = "none";
  }

  readmeModal.classList.add("open");
  readmeModal.setAttribute("aria-hidden", "false");
}

modalClose.addEventListener("click", () => {
  readmeModal.classList.remove("open");
  readmeModal.setAttribute("aria-hidden", "true");
});

readmeModal.addEventListener("click", (e) => {
  if (e.target === readmeModal) {
    readmeModal.classList.remove("open");
    readmeModal.setAttribute("aria-hidden", "true");
  }
});

function attachTiltToCard(card) {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    const mxPct = ((x / rect.width) * 100).toFixed(1);
    const myPct = ((y / rect.height) * 100).toFixed(1);

    card.style.setProperty("--mx", `${mxPct}%`);
    card.style.setProperty("--my", `${myPct}%`);
    card.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
}

function renderProjects(filter = "all") {
  projectsGrid.innerHTML = "";
  const list = PROJECTS_DATA.slice(0, 5).filter((p) => filter === "all" || p.category === filter);

  list.forEach((proj) => {
    const card = document.createElement("article");
    card.className = "glass-card project-card tilt-card";

    const hasRepo = proj.repoUrl && proj.repoUrl.trim() !== "";
    const hasDemo = proj.demoUrl && proj.demoUrl.trim() !== "";

    card.innerHTML = `
      <div>
        <div class="project-top">
          <span class="project-num mono-tag">PROJECT 0${proj.id} // ${proj.category.toUpperCase()}</span>
        </div>
        <h3>${proj.title}</h3>
        <p>${proj.summary}</p>
        <div class="project-stack">
          ${proj.stack.map((tech) => `<span class="stack-tag">${tech}</span>`).join("")}
        </div>
      </div>
      <div class="project-actions">
        <button type="button" class="btn btn-glass btn-sm readme-btn">View README</button>
        <a
          href="${hasRepo ? proj.repoUrl.trim() : "#projects"}"
          ${hasRepo ? 'target="_blank" rel="noopener noreferrer"' : ""}
          class="btn btn-glass btn-sm"
        >${hasRepo ? "GitHub Repo" : "Add Repo Link"}</a>
        <a
          href="${hasDemo ? proj.demoUrl.trim() : "#projects"}"
          ${hasDemo ? 'target="_blank" rel="noopener noreferrer"' : ""}
          class="btn btn-primary btn-sm"
        >${hasDemo ? "Live Demo" : "Add Demo Link"}</a>
      </div>
    `;

    card.querySelector(".readme-btn").addEventListener("click", () => openReadmeModal(proj));
    attachTiltToCard(card);
    projectsGrid.appendChild(card);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects("all");

/* ==========================================================================
   11. INQUIRY DISPATCH & COPY BRIEF
   ========================================================================== */
const inquiryForm = document.getElementById("inquiryForm");
const inquiryStatus = document.getElementById("inquiryStatus");
const copyBriefBtn = document.getElementById("copyBriefBtn");

function buildBriefText() {
  const name = document.getElementById("senderName").value.trim() || "Visitor";
  const email = document.getElementById("senderEmail").value.trim() || "Not provided";
  const scope = document.getElementById("inquiryScope").value;
  const msg = document.getElementById("inquiryMessage").value.trim();
  return `Name: ${name}\nEmail: ${email}\nScope: ${scope}\nMessage: ${msg}`;
}

inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const targetEmail = (SOCIAL_LINKS.email || "").trim();
  const subject = encodeURIComponent(`Portfolio Inquiry — ${document.getElementById("inquiryScope").value}`);
  const body = encodeURIComponent(buildBriefText());

  if (targetEmail) {
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    inquiryStatus.textContent = "OPENED MAIL CLIENT";
  } else {
    inquiryStatus.textContent = "ADD EMAIL IN SOCIAL_LINKS.email";
  }
});

copyBriefBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(buildBriefText());
    inquiryStatus.textContent = "BRIEF COPIED";
  } catch {
    inquiryStatus.textContent = "COPY READY";
  }
});

/* ==========================================================================
   12. 3D TILT + BEHIND-CARD LIGHT AURA TRACKING + CUSTOM CURSOR
   ========================================================================== */
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
});

function animateCursorRing() {
  ringX += (mouseX - ringX) * 0.16;
  ringY += (mouseY - ringY) * 0.16;
  cursorRing.style.left = `${ringX}px`;
  cursorRing.style.top = `${ringY}px`;
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

window.addEventListener("mousedown", () => document.body.classList.add("cursor-down"));
window.addEventListener("mouseup", () => document.body.classList.remove("cursor-down"));

document.querySelectorAll("a, button, input, select, textarea, label, .chip, .repo-slot, .node-tab").forEach((el) => {
  el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
  el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
});

document.querySelectorAll(".tilt-card").forEach((card) => {
  if (!card.closest("#projectsGrid")) {
    attachTiltToCard(card);
  }
});