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
    year: "2026",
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
    caseStudy: {
      metrics: [
        ["Course", "BADM 554"],
        ["Analysis context", "CDOT 2025 service coordination analysis"],
        ["Hourly fact", "fact_mobility_hourly · 1,331,272 rows"],
        ["Daily fact", "fact_mobility_daily · 95,585 rows"],
        ["Dimensions", "dim_date · 365 dates; dim_community_area · 77 areas; dim_mode · 4 modes"],
        ["CTA mapping", "124 of 144 stations mapped; 20 unmapped stations represent 6.32M entries and 7,300 source rows"]
      ],
      overview: "A star-schema warehouse supporting CDOT 2025 service coordination analysis. The model separates hourly counts for Divvy, Taxi, and TNP from daily CTA ride totals, then connects both facts to shared date, community area, and mode dimensions.",
      methodology: [
        "Modeled fact_mobility_hourly with COUNT(*) for Divvy, Taxi, and TNP.",
        "Modeled fact_mobility_daily with SUM(rides) for CTA.",
        "Joined the facts to dim_date, dim_community_area, and dim_mode.",
        "Mapped CTA stations through a lookup and compared hourly with daily Divvy totals."
      ],
      findings: [
        ["CTA", "The Loop led with 23.9% of entries, or 26,534,554."],
        ["Divvy", "Near North Side led with 14.8% of rides, or 1,131,245. The Loop ranked second with 650,997."],
        ["Taxi", "Near North Side led with 20.7% of trips, or 1,535,416."],
        ["TNP", "Near North Side led with 23.1% of trips, or 12,496,938."],
        ["Peak hours", "Recorded peaks across analyzed modes fell between 4 PM and 7 PM. CTA was excluded from hourly analysis."]
      ],
      takeaways: [
        "CTA station lookup mapped 124 of 144 stations. The unmatched stations account for 6.32M entries and 7,300 source rows.",
        "TNP and Taxi coverage expanded from M6, with 31 observed TNP dates, to 365 dates in M7.",
        "Divvy passed hourly-to-daily reconciliation with 0 mismatches across 24,221 checks.",
        "Recorded activity describes observed use, not unmet demand."
      ],
      attribution: "Individual contribution within AN1 Team 10: Jisu An, Yifan Dong, Yongli Sun, and Emma Szponder. Dec 8, 2026. AI tools ChatGPT and Codex assisted with SQL, integration, and documentation; the team verified outputs."
    },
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
    caseStudy: {
      metrics: [
        ["Course", "BADM 550"],
        ["Category scope", "13 household and non-food categories"],
        ["Comparable items", "89 Best Choice items across 10 categories"],
        ["Set aside", "25 items classified as non-comparable"],
        ["AWG comparison", "919 items"]
      ],
      overview: "An analysis of private-label price gaps, cost pass-through, and price response in grocery wholesaling. The work compares Best Choice items with matched national brands and examines how same-quarter cost changes relate to observed prices.",
      methodology: [
        "Compared Best Choice prices with matched national-brand items.",
        "Measured same-quarter pass-through separately for cost increases and cuts.",
        "Estimated Paper/Plastic own-price elasticity and compared it with the unadjusted standard-formula result.",
        "Reviewed Always Save prices against list cost."
      ],
      findings: [
        ["Best Choice price gap", "Typical prices were 28% below matched national brands, with a 27.5% mean. 18 of 89 items fell in the 15% to 25% range. The AWG comparison was 23% across 919 items."],
        ["Shelf variation", "Variation between items outweighed category averages: Disposable Dishes were at 4% versus storage bags at 40%, and Pellets at 8% versus charcoal bags at 36%."],
        ["Cost pass-through", "Same-quarter pass-through occurred on 198 of 291 cost changes, or 68%, versus 32% for AWG. Pass-through was 73% on increases (180 of 246) and 40% on cuts (18 of 45)."],
        ["Paper/Plastic elasticity", "Own-price elasticity was -1.07, ranging from -1.77 to -0.38 across 136 price changes, versus -1.59 from the unadjusted 1,716-row standard formula."],
        ["Always Save", "Only 1 of 40 items, Plastic Wrap, was typically below list cost, at 26% below."]
      ],
      takeaways: [
        "Audit price gaps at the shelf level rather than relying only on category averages.",
        "Run small price tests on storage bags and verify competitor benchmarks for Pellets.",
        "Review cost-cut pass-through rules."
      ],
      attribution: "Group report AWG 6 by Jia-Yun Liu, Kethan Naidu, Emma Elizabeth Szponder, and Wendy Zhang. BADM 550."
    },
    art: "pricing"
  },
  {
    slug: "business-school-vision-study",
    title: "Business School Instagram Computer Vision Study",
    year: "2026",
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
    caseStudy: {
      metrics: [
        ["Course", "BDI 513"],
        ["Schools", "8 Big Ten business schools"],
        ["LinkedIn", "252 original posts"],
        ["Instagram", "322 posts"],
        ["Study period", "Aug 24 to Nov 10, 2026"]
      ],
      overview: "An executive summary examining post content and engagement across Gies, Kelley, Ross, Broad, Kellogg, Fisher, Daniels, and Wisconsin. Log-linear models included school fixed effects; all shown model results had p < 0.05.",
      methodology: [
        "Analyzed original LinkedIn posts and Instagram posts across the eight schools.",
        "Compared engagement by post format, content type, caption length, account size, posting day, faces, and hashtags.",
        "Estimated log-linear models with school fixed effects."
      ],
      findings: [
        ["Achievement posts", "Earned about 1.8 times typical engagement, while representing 15% of LinkedIn and 9% of Instagram posts."],
        ["Format and copy", "Carousels outperformed single photos by 55% on LinkedIn and 94% on Instagram. LinkedIn link posts trailed by 45%; Instagram CTAs trailed by 43%, with platform interaction p = 0.006. Instagram captions under 30 words were up 33%."],
        ["Research content", "Research posts trailed overall by 49% on the chart, while recognition and personal stories were near typical, with indices from 86 to 93."],
        ["Account size", "Larger LinkedIn accounts showed lower engagement rates, with rho = -0.79. Faces, posting day, and hashtags showed no clear link."]
      ],
      takeaways: [
        "Achievement content showed strong engagement but represented a minority of posts on both platforms.",
        "Illinois Gies published 2 to 3 times more research content than peers, at 27% of LinkedIn and 31% of Instagram posts. Research indices were 36 on LinkedIn and 21 on Instagram, compared with achievement indices of 150 and 274, respectively.",
        "The Gies comparison uses small exploratory samples."
      ],
      attribution: "Team Connect 4 executive summary for BDI 513. The analysis covered Gies, Kelley, Ross, Broad, Kellogg, Fisher, Daniels, and Wisconsin."
    },
    art: "vision"
  },
  {
    slug: "early-childhood-nutrition",
    title: "Early Childhood Nutrition and Long-Term Cognitive Performance Proposal",
    year: "2026",
    category: "Research & Strategy",
    group: "research",
    description: "An individual research proposal for a decade-long study of early nutrition and cognitive performance across childhood. The proposed design combines repeated dietary measures and age-appropriate cognitive assessments, with planned analyses that account for family and environmental factors.",
    caseStudy: {
      metrics: [
        ["Course", "PSYC 363: Developmental Child Psychology Lab, UIUC"],
        ["Instructor and date", "Dr. Christine Shenouda · August 2, 2026"],
        ["Study design", "Proposed 10-year quasi-experimental longitudinal study"],
        ["Participants", "N = 300 parent-child dyads recruited at 1 to 5 months, with oversampling in high-poverty Illinois communities"],
        ["Developmental scope", "Seven milestones spanning 6 months to 10 years"],
        ["Dietary measures", "Automated Multiple-Pass Method (AMPM) 24-hour dietary recalls and Food Frequency Questionnaires (FFQs)"],
        ["Cognitive assessments", "Bayley-IV, WPPSI-IV, and WISC-V"],
        ["Planned analysis", "Hierarchical linear modeling (HLM) and hierarchical multiple regression"],
        ["Controls", "Income-to-needs ratio, caregiver education, and environmental threat"]
      ],
      overview: "The proposal examines the relationship between early nutrient deprivation and cognitive performance over childhood. It outlines a quasi-experimental longitudinal approach with repeated dietary and developmental assessments. The proposal's projected model values are hypothetical and are not collected study data.",
      methodology: [
        "Recruit parent-child dyads at 1 to 5 months, with oversampling in high-poverty Illinois communities.",
        "Assess dietary intake using AMPM 24-hour dietary recalls and FFQs.",
        "Assess cognition with Bayley-IV, WPPSI-IV, and WISC-V measures across seven milestones from 6 months to 10 years.",
        "Plan HLM and hierarchical multiple regression, controlling for income-to-needs ratio, caregiver education, and environmental threat."
      ],
      findings: [
        ["Expected or hypothetical model, not collected data", "Step 1 covariates: R² change .32; Income-to-Needs B = 3.42, Caregiver Education B = 2.15, and Environmental Threat B = -4.10. Step 2 Early Nutrient Deprivation: projected R² change .14, B = -6.85, SE = 1.45, beta = -0.42."]
      ],
      takeaways: [
        "The proposal highlights potential relevance to SNAP and WIC policy.",
        "Interpretation must account for sample attrition, caregiver reporting bias, and the non-causal limits of a quasi-experimental design.",
        "Projected model values are illustrative only; they are not results from collected data."
      ],
      attribution: "Individual research proposal for PSYC 363: Developmental Child Psychology Lab at UIUC. Prepared by Emma Szponder for Instructor Dr. Christine Shenouda, August 2, 2026."
    },
    art: "nutrition"
  },
  {
    slug: "urban-green-space-well-being",
    title: "Urban Public Green Space and Well-Being: Group Debate Synthesis",
    year: "Year not listed",
    category: "Research & Strategy",
    group: "research",
    description: "An essay synthesizing a class debate on whether urban development should provide public green space to support human health and well-being. It brings theoretical perspectives and practical considerations together without naming individual classmates.",
    caseStudy: {
      metrics: [
        ["Format", "Class debate synthesis essay"],
        ["Central question", "Whether urban developments must provide public green space to promote human health and well-being"],
        ["Frameworks", "Attention Restoration Theory and Stress Reduction Theory"]
      ],
      overview: "The essay synthesizes arguments about the health and well-being implications of public green space in urban development. It weighs proposed mental and physical health benefits against the limitations of uniform definitions and the practical conditions that shape access and use.",
      methodology: [
        "Synthesize perspectives raised in a class debate without identifying individual classmates.",
        "Use Attention Restoration Theory and Stress Reduction Theory to frame potential benefits.",
        "Consider critiques of rigid green-space definitions across different climates and cultures, including Li et al. (2023).",
        "Assess practical considerations and risks described in Bosch and Meyer-Lindenberg (2019), Nieuwenhuijsen et al. (2017), and Manzo (2018)."
      ],
      findings: [
        ["Potential benefits", "The synthesis covers mental and physical health benefits associated with urban green space."],
        ["Context matters", "A rigid definition of green space may not fit varied climates and cultures."],
        ["Implementation factors", "Neighborhood safety, maintenance capacity, income, and equity shape practical considerations."],
        ["Potential risks", "Pollen and ticks are included among the concerns weighed in the debate."]
      ],
      takeaways: [
        "Prioritize restorative natural environments while adapting their form to local context.",
        "Consider maintenance capacity and community equity when evaluating green-space provision."
      ],
      attribution: "Group debate synthesis essay. Individual classmates are not named."
    },
    art: "governance"
  },
  {
    slug: "radio-communications-human-factors",
    title: "Radio Communications System Human Factors Critique",
    year: "Year not listed",
    category: "Research & Strategy",
    group: "research",
    description: "An individual course presentation examining radio wave communications through cognitive and perceptual psychology. The critique considers how signal conditions and workload interact with attention, interpretation, and response.",
    caseStudy: {
      metrics: [
        ["Course", "EPSY 456"],
        ["Format", "Individual course presentation"],
        ["Perspective", "Cognitive and perceptual psychology"]
      ],
      overview: "The presentation critiques radio wave communications through the effects of noise and high workload on human performance. It applies cognitive and perceptual frameworks to consider how operators detect, interpret, and attend to interrupted or competing signals.",
      methodology: [
        "Apply Signal Detection Theory to misses and false alarms.",
        "Consider perceptual sensitivity and vigilance decrement under signal noise and high workload.",
        "Use Gestalt continuity to examine how listeners may fill in interrupted transmissions from context.",
        "Apply cognitive load concepts, including selective attention and inattentional deafness."
      ],
      findings: [
        ["Signal detection", "Signal noise and workload can be examined in relation to misses, false alarms, and perceptual sensitivity."],
        ["Vigilance and continuity", "The critique considers vigilance decrement and the role of context in interpreting interrupted transmissions."],
        ["Attention and workload", "Selective attention and inattentional deafness are relevant to how messages are noticed and processed."]
      ],
      takeaways: [
        "Reduce noise and the conditions that contribute to false alarms and misses.",
        "Introduce multimodal cues. An air traffic control and aircraft distress-alert concept illustrates distinguishing aircraft types and alerting operators.",
        "Simplify interfaces through message chunking and cognitive offloading, including the option to review saved messages later."
      ],
      attribution: "Individual EPSY 456 course presentation by Emma Szponder."
    },
    art: "classroom"
  },
  {
    slug: "las-profile-awards-records",
    title: "Profile and External Awards Record Updates in LAS Records",
    year: "Year not listed",
    category: "Data & Business Analytics",
    group: "analytics",
    description: "Work in LAS records updating profile information and external awards records. The process centers on careful verification, consistent record conventions, and clear documentation while protecting private and confidential information.",
    caseStudy: {
      metrics: [
        ["Work context", "LAS records"],
        ["Record types", "Profile information and external awards records"],
        ["Operating standards", "Accuracy, consistency, clear documentation, and privacy"]
      ],
      overview: "This work updates institutional profile information and external awards records in LAS records. Dependable updates require verified details, consistent conventions, and careful handling of information.",
      methodology: [
        "Verify details before updating records.",
        "Maintain consistent formatting and naming conventions.",
        "Document updates clearly.",
        "Avoid exposing private or confidential record data."
      ],
      findings: [
        ["Record quality", "Verification and consistent conventions support accurate, dependable institutional profiles and recognition tracking."],
        ["Responsible handling", "Clear documentation and privacy-conscious practices are part of reliable record maintenance."]
      ],
      takeaways: [
        "Apply quality checks before and during record updates.",
        "Protect private and confidential information while maintaining institutional records."
      ],
      attribution: "Work in LAS records updating profile information and external awards records. No private or confidential record details are included."
    },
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

function renderCaseStudy(caseStudy) {
  return `
    <h3>Overview</h3>
    <p>${caseStudy.overview}</p>
    <h3>Summary metrics</h3>
    <dl class="case-metrics">${caseStudy.metrics.map(([label, value]) => `
      <div><dt>${label}</dt><dd>${value}</dd></div>
    `).join("")}</dl>
    <h3>Methodology</h3>
    <ul class="case-list">${caseStudy.methodology.map(item => `<li>${item}</li>`).join("")}</ul>
    <h3>Key findings</h3>
    <div class="finding-list">${caseStudy.findings.map(([label, detail]) => `
      <article><h4>${label}</h4><p>${detail}</p></article>
    `).join("")}</div>
    <h3>Takeaways</h3>
    <ul class="case-list">${caseStudy.takeaways.map(item => `<li>${item}</li>`).join("")}</ul>
    <p class="dialog-credit">${caseStudy.attribution}</p>
  `;
}

function openProject(slug, trigger) {
  const project = projects.find(item => item.slug === slug);
  if (!project) return;
  lastFocusedElement = trigger;
  const projectDetails = project.caseStudy
    ? renderCaseStudy(project.caseStudy)
    : `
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
    `;
  dialogContent.innerHTML = `
    <div class="dialog-topline"><span>${project.category.toUpperCase()}</span><span aria-hidden="true">/</span><span>${project.year}</span></div>
    <h2 id="dialog-title">${project.title}</h2>
    <p class="dialog-lede">${project.description}</p>
    ${projectDetails}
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
