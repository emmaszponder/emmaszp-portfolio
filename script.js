const projects = [
  {
    slug: "college-town-home-sales",
    title: "College-Town Home Sales Data Report",
    year: "Year not listed",
    category: "Data & Business Analytics",
    group: "analytics",
    course: "Independent report",
    focus: "A market overview of home sales in a university-centered community.",
    description: "A public-facing report exploring how to make local home-sales information easier to scan and compare. The work organizes property characteristics and sale details into a clear, approachable market view.",
    question: "How can home-sale records be turned into a useful snapshot of a college-town housing market?",
    method: ["Data preparation", "Exploratory analysis", "Market reporting"],
    metrics: [
      ["Analysis focus", "Sale prices, property characteristics, and patterns across the market"],
      ["Deliverable", "Interactive, browser-based report with visual comparisons"],
      ["Numerical findings", "See the linked report for the source data and reported results"]
    ],
    credit: "Independent project. Report and analysis by Emma E. Szponder.",
    link: "https://emmaszponder.github.io/campustown-home-sales-type/",
    linkText: "Open the live home sales report",
    art: "homes"
  },
  {
    slug: "chicago-mobility-warehouse",
    title: "Chicago Multimodal Mobility Data Warehouse",
    year: "Year not listed",
    category: "Data & Business Analytics",
    group: "analytics",
    course: "BADM 554",
    focus: "Designing an analytical foundation for multimodal transportation data.",
    description: "A data warehousing project centered on the challenge of bringing different modes of urban mobility into a consistent analytical model. The design supports exploration across transportation modes, time, and place.",
    question: "How can mobility data from different sources be organized for consistent analysis?",
    method: ["DuckDB", "BigQuery", "Dimensional modeling", "Data integration"],
    metrics: [
      ["Warehouse layers", "Source data, modeled tables, and query-ready views"],
      ["Analysis dimensions", "Mode, time, and geography"],
      ["Evaluation measures", "Coverage, completeness, and query suitability"]
    ],
    credit: "BADM 554 course project. Tools: DuckDB and BigQuery. Team contributions are represented at a project-summary level.",
    art: "mobility"
  },
  {
    slug: "grocery-cost-pass-through",
    title: "Grocery Wholesaling Cost Pass-Through Analysis",
    year: "Year not listed",
    category: "Data & Business Analytics",
    group: "analytics",
    course: "BADM 550",
    focus: "Examining AWG pricing mechanics and the path from costs to prices.",
    description: "An applied business analysis of cost pass-through in grocery wholesaling. The project frames pricing as a sequence of mechanisms and considers what evidence is needed to understand how input-cost changes can appear in downstream prices.",
    question: "What factors shape the relationship between wholesale costs and observed prices?",
    method: ["Pricing mechanics", "Cost decomposition", "Business analysis"],
    metrics: [
      ["Case context", "Associated Wholesale Grocers (AWG) pricing mechanics"],
      ["Measures of interest", "Cost changes, pricing components, and pass-through"],
      ["Interpretation", "Distinguish observed price movement from causal attribution"]
    ],
    credit: "BADM 550 course project. AWG is the case context named in the project brief.",
    art: "pricing"
  },
  {
    slug: "business-school-vision-study",
    title: "Business School Instagram Computer Vision Study",
    year: "Year not listed",
    category: "Data & Business Analytics",
    group: "analytics",
    course: "BDI 513",
    focus: "Using visual computing to examine patterns in social media imagery.",
    description: "A computer vision study that applies image-processing tools to a business school's Instagram content. The workflow offers a structured way to describe visual elements while keeping interpretation distinct from automated detection.",
    question: "What visual patterns can be systematically described in institutional social posts?",
    method: ["Python", "OpenCV", "MediaPipe", "Image feature review"],
    metrics: [
      ["Input", "Instagram images selected for the course study"],
      ["Processing", "Image-level computer vision and visual feature extraction"],
      ["Quality checks", "Detection coverage, false positives, and manual review"]
    ],
    credit: "BDI 513 course project. Tools: Python, OpenCV, and MediaPipe.",
    art: "vision"
  },
  {
    slug: "ai-governance-analysis",
    title: "Corporate AI Governance Policy & Empirical Exposure Analysis",
    year: "Year not listed",
    category: "Research & Strategy",
    group: "research",
    course: "Research & strategy",
    focus: "Connecting organizational AI policies with a disciplined exposure framework.",
    description: "A policy and empirical analysis concept examining how organizations describe and govern AI use. It pairs a structured review of governance commitments with a framework for assessing potential exposure, highlighting the difference between stated policy and measured practice.",
    question: "How can AI governance commitments be compared with evidence of organizational exposure?",
    method: ["Policy review", "Exposure framework", "Evidence mapping", "Governance analysis"],
    metrics: [
      ["Policy dimensions", "Accountability, transparency, risk oversight, and data practices"],
      ["Exposure lens", "Documented indicators, scope, and evidence strength"],
      ["Reporting principle", "Separate disclosed commitments from independently measured outcomes"]
    ],
    credit: "Research analysis. Specific organizations, sample size, and empirical estimates are not supplied in this portfolio summary.",
    art: "governance"
  },
  {
    slug: "early-childhood-nutrition",
    title: "Early Childhood Nutrition & Cognitive Performance Research Proposal",
    year: "Year not listed",
    category: "Research & Strategy",
    group: "research",
    course: "Research proposal",
    focus: "A research design exploring nutrition and cognitive performance in early childhood.",
    description: "A proposal that brings nutrition science and developmental questions together. The design focuses on careful measurement, age-appropriate assessment, and responsible interpretation of the relationship between dietary factors and cognitive performance.",
    question: "How might early childhood nutrition relate to measures of cognitive performance?",
    method: ["Literature synthesis", "Research question design", "Measurement planning", "Ethics considerations"],
    metrics: [
      ["Population", "Early childhood, with eligibility to be defined by study protocol"],
      ["Constructs", "Nutrition-related measures and age-appropriate cognitive outcomes"],
      ["Status", "Proposal; no participant data or results are represented here"]
    ],
    credit: "Research proposal. This portfolio summary describes a study design, not completed human-subjects research.",
    art: "nutrition"
  },
  {
    slug: "child-development-observation",
    title: "Child Development Lab Classroom Observational Study",
    year: "Year not listed",
    category: "Research & Strategy",
    group: "research",
    course: "Observational study",
    focus: "A structured observation of classroom experiences in a child development lab.",
    description: "An observational study focused on classroom context and child development. The approach emphasizes clear operational definitions, consistent observation, and respectful handling of information in a learning environment.",
    question: "What can structured observation reveal about classroom interactions and context?",
    method: ["Observation protocol", "Behavioral coding", "Context notes", "Ethical practice"],
    metrics: [
      ["Unit of observation", "Classroom interactions defined by the study protocol"],
      ["Process checks", "Protocol consistency and coding agreement"],
      ["Reporting", "Contextual observations, not causal claims"]
    ],
    credit: "Child Development Lab observational study. Identifiable participant details are intentionally omitted.",
    art: "classroom"
  },
  {
    slug: "platos-closet-campaign",
    title: "Brand Campaign & Social Media Copywriting Portfolio",
    year: "Year not listed",
    category: "Research & Strategy",
    group: "research",
    course: "Plato's Closet",
    focus: "Brand-aware campaign concepts and social copy for a resale retailer.",
    description: "A creative portfolio of campaign thinking and social media copy for Plato's Closet. The work balances recognizable brand voice with concise, audience-aware messages designed for fast-moving social formats.",
    question: "How can short-form copy make a resale message feel relevant and on-brand?",
    method: ["Brand voice", "Audience framing", "Campaign concepts", "Social copywriting"],
    metrics: [
      ["Creative outputs", "Campaign concepts and platform-ready copy"],
      ["Review criteria", "Voice consistency, clarity, and audience relevance"],
      ["Measurement plan", "Engagement and action metrics depend on campaign deployment"]
    ],
    credit: "Brand campaign and copywriting work for Plato's Closet. This summary does not imply live campaign performance.",
    art: "campaign"
  }
];

const palettes = {
  homes: { bg: "#e9e9e3", accent: "#bd785d", dark: "#393a36" },
  mobility: { bg: "#e5e9e8", accent: "#71918b", dark: "#384744" },
  pricing: { bg: "#ece7df", accent: "#c19859", dark: "#51483b" },
  vision: { bg: "#e7e5eb", accent: "#867e9e", dark: "#403d4c" },
  governance: { bg: "#e5e9e6", accent: "#7b927f", dark: "#3d4940" },
  nutrition: { bg: "#eee9df", accent: "#bb8b51", dark: "#514538" },
  classroom: { bg: "#e9e7e1", accent: "#82928a", dark: "#464943" },
  campaign: { bg: "#eee5e0", accent: "#c66e50", dark: "#4c3b35" }
};

function artwork(type) {
  const p = palettes[type];
  const drawings = {
    homes: `<path d="M56 155 119 95l63 60v49H56z" fill="${p.bg}" stroke="${p.dark}" stroke-width="1.5"/><path d="m43 157 76-72 76 72" fill="none" stroke="${p.accent}" stroke-width="3"/><path d="M104 204v-39h29v39M72 166h19v18H72zm75 0h19v18h-19z" fill="none" stroke="${p.dark}" stroke-width="1.5"/><path d="M42 219h156M69 65h101" stroke="${p.dark}" stroke-width="1" opacity=".4"/><circle cx="170" cy="63" r="13" fill="${p.accent}" opacity=".72"/>`,
    mobility: `<path d="M42 191c41-76 76 2 117-74s48-42 71-66" fill="none" stroke="${p.accent}" stroke-width="3"/><path d="M39 209c49-66 77 25 133-55s38-30 55-55" fill="none" stroke="${p.dark}" stroke-width="1.5" stroke-dasharray="4 5"/><circle cx="60" cy="170" r="6" fill="${p.dark}"/><circle cx="131" cy="128" r="7" fill="${p.accent}"/><circle cx="205" cy="79" r="6" fill="${p.dark}"/><path d="M44 70h56v35H44zm107 93h52v35h-52z" fill="none" stroke="${p.dark}" stroke-width="1.4"/><path d="M51 78h42m65 93h34" stroke="${p.accent}" stroke-width="2"/>`,
    pricing: `<path d="M52 77h139v129H52z" fill="none" stroke="${p.dark}" stroke-width="1.5"/><path d="M69 97h105M69 118h74M69 139h89" stroke="${p.dark}" stroke-width="1" opacity=".55"/><path d="m68 181 29-20 23 10 34-40 24 11" fill="none" stroke="${p.accent}" stroke-width="3"/><circle cx="97" cy="161" r="3" fill="${p.dark}"/><circle cx="120" cy="171" r="3" fill="${p.dark}"/><circle cx="154" cy="131" r="3" fill="${p.dark}"/><path d="M179 62v23m-11-11h22" stroke="${p.accent}" stroke-width="2"/>`,
    vision: `<rect x="51" y="61" width="145" height="145" rx="3" fill="none" stroke="${p.dark}" stroke-width="1.5"/><circle cx="122" cy="127" r="40" fill="none" stroke="${p.accent}" stroke-width="2"/><path d="M82 127h80M122 87v80M94 99l56 56M150 99l-56 56" stroke="${p.dark}" stroke-width="1" opacity=".55"/><circle cx="122" cy="127" r="8" fill="${p.accent}"/><path d="M66 76h20m-20 103h20m100-103h-20m20 103h-20" stroke="${p.dark}" stroke-width="2"/>`,
    governance: `<path d="M124 54 191 80v47c0 43-27 68-67 88-40-20-67-45-67-88V80z" fill="none" stroke="${p.dark}" stroke-width="1.5"/><path d="m91 128 22 22 46-49" fill="none" stroke="${p.accent}" stroke-width="4"/><path d="M124 73v12m-48 12 11 7m74-7-11 7" stroke="${p.dark}" stroke-width="1" opacity=".6"/>`,
    nutrition: `<path d="M124 198c-48 0-68-39-56-80 22 0 42 13 56 33 14-20 34-33 56-33 12 41-8 80-56 80z" fill="none" stroke="${p.dark}" stroke-width="1.5"/><path d="M124 197c-3-33-2-60 0-93" fill="none" stroke="${p.accent}" stroke-width="2"/><path d="M123 140c-17-24-34-31-48-31m50 20c19-20 35-27 49-27" fill="none" stroke="${p.dark}" stroke-width="1"/><circle cx="124" cy="83" r="11" fill="${p.accent}" opacity=".72"/>`,
    classroom: `<path d="M50 83h148v85H50z" fill="none" stroke="${p.dark}" stroke-width="1.5"/><path d="M61 94h126v62H61z" fill="${p.accent}" opacity=".22" stroke="${p.dark}" stroke-width="1"/><circle cx="103" cy="122" r="10" fill="none" stroke="${p.dark}" stroke-width="1.5"/><circle cx="150" cy="122" r="10" fill="none" stroke="${p.dark}" stroke-width="1.5"/><path d="M87 148c4-13 28-13 32 0m15 0c4-13 28-13 32 0M75 186h100m-87-18v18m73-18v18" fill="none" stroke="${p.accent}" stroke-width="2"/><path d="M71 72h106" stroke="${p.dark}" stroke-width="1"/>`,
    campaign: `<rect x="58" y="60" width="130" height="155" rx="2" fill="none" stroke="${p.dark}" stroke-width="1.5"/><path d="M71 76h104v75H71z" fill="${p.accent}" opacity=".3"/><path d="m91 132 26-35 22 20 17-17 19 29" fill="none" stroke="${p.dark}" stroke-width="1.5"/><path d="M75 170h94m-94 12h67" stroke="${p.dark}" stroke-width="1" opacity=".55"/><circle cx="165" cy="78" r="5" fill="${p.accent}"/>`
  };
  return `<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false"><rect width="240" height="240" fill="${p.bg}"/>${drawings[type]}</svg>`;
}

const projectGrid = document.querySelector("#project-grid");
const dialog = document.querySelector(".project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
let lastFocusedElement = null;

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter(project => filter === "all" || project.group === filter);
  projectGrid.innerHTML = visibleProjects.map(project => `
    <article class="project-card">
      <a class="project-open" href="#${project.slug}" data-project="${project.slug}" aria-label="Read project: ${project.title}">
        <span class="project-art" style="--art-bg:${palettes[project.art].bg}">
          ${artwork(project.art)}
          <span class="art-label">CASE ${String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
        </span>
        <div class="project-meta">
          <div><h3>${project.title}</h3><p class="project-category">${project.category}</p></div>
          <span class="project-year">${project.year}</span>
        </div>
      </a>
    </article>
  `).join("");
}

function openProject(slug, trigger) {
  const project = projects.find(item => item.slug === slug);
  if (!project) return;
  lastFocusedElement = trigger;
  dialogContent.innerHTML = `
    <div class="dialog-topline"><span>${project.category.toUpperCase()}</span><span aria-hidden="true">/</span><span>${project.year}</span></div>
    <h2 id="dialog-title">${project.title}</h2>
    <p class="dialog-lede">${project.description}</p>
    <div class="dialog-callout">
      <div><span class="dialog-label">CONTEXT</span><span class="dialog-value">${project.course}</span></div>
      <div><span class="dialog-label">PROJECT FOCUS</span><span class="dialog-value">${project.focus}</span></div>
    </div>
    <h3>The question</h3>
    <p>${project.question}</p>
    <h3>Approach &amp; methodology</h3>
    <ul class="method-list">${project.method.map(item => `<li>${item}</li>`).join("")}</ul>
    <h3>Summary &amp; measures</h3>
    <table class="summary-table">
      <tbody>${project.metrics.map(([label, value]) => `<tr><th scope="row">${label}</th><td>${value}</td></tr>`).join("")}</tbody>
    </table>
    <p class="dialog-credit">${project.credit}</p>
    ${project.link ? `<a class="dialog-external" href="${project.link}" target="_blank" rel="noreferrer">${project.linkText} <span aria-hidden="true">↗</span></a>` : ""}
  `;
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("dialog-open");
  dialog.querySelector(".dialog-close").focus();
}

document.querySelector(".filter-bar").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter-pill").forEach(pill => {
    const selected = pill === button;
    pill.classList.toggle("is-selected", selected);
    pill.setAttribute("aria-pressed", String(selected));
  });
  renderProjects(button.dataset.filter);
});

projectGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-project]");
  if (!button) return;
  event.preventDefault();
  openProject(button.dataset.project, button);
});

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
});

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  siteNav.classList.toggle("is-open", !expanded);
});
siteNav.addEventListener("click", event => {
  if (!event.target.closest("a")) return;
  siteNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
});

const navLinks = [...document.querySelectorAll(".nav-link")];
const observedSections = [...document.querySelectorAll("#home, #projects, #experience, #about")];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => {
      const active = link.hash === `#${visible.target.id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, .2, .5] });
  observedSections.forEach(section => observer.observe(section));
}

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProjects();
