const PROJECTS = [
  {
    id: "data-center-ongoing",
    title: "Data Center Facilities (Ongoing)",
    structure: "Mission-Critical Structural BIM & Steel Detailing",
    tonnage: "Ongoing",
    platform: "Tekla & Revit",
    sector: "Data Centers",
    categories: ["datacenter", "tekla", "revit"],
    scopeCodes: ["Structural BIM", "Tekla Detailing", "MEP Clash", "GA", "FAB"],
    deliverables: [
      "Dual-platform Structural Modelling (Revit Structure) & Steel Detailing (Tekla Structures)",
      "Main Steel Framing, Heavy Equipment Supports & Pipe/Cable Tray Racks",
      "Connection Detailing, Anchor Bolt Plans & Loading Plans",
      "Cross-Discipline Clash Detection (Architectural, Structural & MEP)",
      "GA, Erection & Fabrication Drawing Packages with Advanced BOM"
    ],
    highlights:
      "Currently leading both structural BIM drafting and steel detailing aspects for mission-critical Data Center facilities—coordinating heavy MEP/structural interfaces and fabrication-ready packages."
  },
  {
    id: "rebar-detailing-2026",
    title: "Reinforced Concrete & Rebar Packages (2026)",
    structure: "Footings, Slabs, Foundations & Bar Bending Schedules",
    tonnage: "2026 Expansion",
    platform: "Rebar Detailing",
    sector: "Concrete & Foundations",
    categories: ["rebar", "revit"],
    scopeCodes: ["Rebar", "Footings", "Slabs", "BBS", "Concrete"],
    deliverables: [
      "Detailed Rebar Modelling & Placement Drawings for Footings, Slabs & Concrete Elements",
      "Bar Bending Schedules (BBS), Lap/Splice Detailing & General Notes",
      "Foundation Loading Plans & Concrete Interface Coordination",
      "Client-Ready QA/QC Checked Reinforcement Packages"
    ],
    highlights:
      "Expanded into Rebar Detailing in 2026, combining deep knowledge of footings, slabs, and concrete loading requirements to deliver accurate, constructible reinforcement packages."
  },
  {
    id: "chemical-industry",
    title: "Chemical Industry Plant",
    structure: "Structural Steel & Industrial Pipe Racks",
    tonnage: "2,800 Tons",
    platform: "Tekla Structures",
    sector: "Industrial",
    categories: ["tekla", "healthcare"],
    scopeCodes: ["MS", "BOM", "CN", "GA", "FAB"],
    deliverables: [
      "3D Main Steel & Multi-Tier Pipe Rack Modelling (Tekla Structures)",
      "Complex Steel Connection Detailing to CISC / AISC standards",
      "Advanced Bills of Material (BOM) for procurement",
      "General Arrangement (GA) & Erection Drawings",
      "Fabrication & Shop Drawing Packages"
    ],
    highlights:
      "Largest industrial steel package in portfolio (2,800 MT), integrating heavy structural framing with multi-tier pipe rack supports and full fabrication-ready deliverables."
  },
  {
    id: "hospital-modular-1",
    title: "Multistorey Hospital (Phase I)",
    structure: "Modular Steel Building with Sin Beam & Transition Plates",
    tonnage: "2,500 Tons",
    platform: "Tekla Structures",
    sector: "Hospital",
    categories: ["tekla", "healthcare"],
    scopeCodes: ["MS", "BOM", "CN", "GA", "FAB"],
    deliverables: [
      "3D Modular Steel Framing & Sin-Beam Modelling",
      "Transition Plate & Moment/Shear Connection Detailing",
      "Advanced Bills of Material (BOM)",
      "GA, Erection & Fabrication Drawing Packages"
    ],
    highlights:
      "High-tonnage modular healthcare facility requiring tight dimensional tolerances at module-to-module transition plates and clash-free coordination prior to shop release."
  },
  {
    id: "hospital-modular-2",
    title: "Multistorey Hospital (Phase II)",
    structure: "Modular Steel Building with Sin Beam & Transition Plates",
    tonnage: "2,000 Tons",
    platform: "Tekla Structures",
    sector: "Hospital",
    categories: ["tekla", "healthcare"],
    scopeCodes: ["MS", "BOM", "CN", "GA", "FAB"],
    deliverables: [
      "3D Main Steel & Modular Structural Framing",
      "Connection Detailing & Transition Plate Assemblies",
      "Advanced Bills of Material & Material Lists",
      "Consultant Approval GA & Fabrication Drawings"
    ],
    highlights:
      "Delivered complete modular hospital structural steel detailing package with rigorous QA/QC model checks to support rapid on-site modular erection."
  },
  {
    id: "entertainment-truss",
    title: "Entertainment & Gaming Complex",
    structure: "Long-Span Structural Steel & Trusses",
    tonnage: "1,000 Tons",
    platform: "Tekla Structures",
    sector: "Commercial",
    categories: ["tekla"],
    scopeCodes: ["MS", "CN", "GA"],
    deliverables: [
      "3D Long-Span Truss & Main Steel Modelling",
      "Truss Node & Heavy Steel Connection Detailing",
      "General Arrangement (GA) & Erection Drawings"
    ],
    highlights:
      "Complex commercial venue featuring long-span steel trusses, requiring precise geometry control, camber coordination, and constructible truss-to-column connections."
  },
  {
    id: "commercial-revit-building",
    title: "Commercial Building (Structural BIM)",
    structure: "Multi-Discipline Structural Steel & Concrete Drafting",
    tonnage: "1,000 Tons",
    platform: "Revit Structure",
    sector: "Commercial",
    categories: ["revit"],
    scopeCodes: ["MS", "General Notes", "Loading Plans", "Anchor Bolts"],
    deliverables: [
      "Revit Structural 3D Model, General Notes & Typical Details",
      "Main Steel Framing & Structural Schedules",
      "Foundation Loading Plans, Footings & Anchor Bolt Plans",
      "Architectural & MEP Clash Resolution"
    ],
    highlights:
      "Executed comprehensive Revit Structure coordination, raising detailing questions at the drafting stage to accelerate downstream steel production."
  },
  {
    id: "multi-storage-tekla",
    title: "Multi-Storey Commercial Storage",
    structure: "Commercial Storage Steel Structure",
    tonnage: "900 Tons",
    platform: "Tekla Structures",
    sector: "Storage",
    categories: ["tekla"],
    scopeCodes: ["MS", "BOM", "CN", "GA", "FAB"],
    deliverables: [
      "Full 3D Commercial Storage Steel Modelling",
      "Standardized & Custom Steel Connections",
      "Advanced Bills of Material (BOM)",
      "GA & Fabrication Shop Drawings"
    ],
    highlights:
      "Delivered high-efficiency commercial storage steel package optimized for repetitive bay fabrication and streamlined erection sequencing."
  },
  {
    id: "self-storage-revit",
    title: "Multi-Storey Self-Storage Facility",
    structure: "Commercial Self-Storage Structural Drafting",
    tonnage: "800 Tons",
    platform: "Revit Structure",
    sector: "Storage",
    categories: ["revit"],
    scopeCodes: ["Structural Drafting", "Splice Schedules", "BIM"],
    deliverables: [
      "Complete Structural Drafting in Revit Structure",
      "Column Splice Schedules & Structural Framing Plans",
      "Quantity Take-Offs & Material Lists",
      "RFI Support & Consultant Coordination"
    ],
    highlights:
      "Produced complete Revit structural documentation package including detailed column splice schedules and coordinated construction drawings."
  },
  {
    id: "commercial-aframe",
    title: "Commercial Multistorey Building",
    structure: "Structural Steel A-Frame System",
    tonnage: "800 Tons",
    platform: "Tekla Structures",
    sector: "Commercial",
    categories: ["tekla"],
    scopeCodes: ["MS", "BOM", "CN", "GA", "FAB"],
    deliverables: [
      "3D A-Frame Steel Modelling & Connections",
      "Advanced Bills of Material",
      "GA, Erection & Fabrication Drawings"
    ],
    highlights:
      "Engineered angled A-frame geometry and skewed connection details in Tekla Structures, ensuring error-free shop fabrication."
  },
  {
    id: "data-storage",
    title: "Data Storage Facility",
    structure: "Commercial Data Storage Steel Structure",
    tonnage: "600 Tons",
    platform: "Tekla Structures",
    sector: "Data Centers & Storage",
    categories: ["datacenter", "tekla"],
    scopeCodes: ["MS", "BOM", "CN", "GA", "FAB"],
    deliverables: [
      "Main Steel 3D Modelling & Connection Detailing",
      "Advanced BOM & Material Take-Offs",
      "GA & Fabrication Packages"
    ],
    highlights:
      "High-reliability commercial data facility framing detailed with strict adherence to equipment load zones and fabrication schedules."
  },
  {
    id: "commercial-b1-b2",
    title: "Commercial Buildings (Twin Blocks)",
    structure: "Structural Steel with Precast Concrete Panels",
    tonnage: "500 Tons",
    platform: "Tekla Structures",
    sector: "Commercial",
    categories: ["tekla"],
    scopeCodes: ["MS", "BOM", "CN", "GA", "FAB"],
    deliverables: [
      "3D Steel Framing & Precast Panel Interface Modelling",
      "Embed & Connection Detailing",
      "BOM, GA & Fabrication Drawings"
    ],
    highlights:
      "Coordinated steel-to-precast concrete panel interfaces and embedment tolerances across twin commercial buildings."
  },
  {
    id: "warehouse-school-pool",
    title: "Food Warehouse, School & Pool Complex",
    structure: "Metal Panel Warehouse (300T), Hollow Core School (300T) & Gable Roof Pool (70T)",
    tonnage: "670 Tons",
    platform: "Tekla Structures",
    sector: "Warehouse & Institutional",
    categories: ["tekla"],
    scopeCodes: ["MS", "BOM", "CN", "GA", "FAB"],
    deliverables: [
      "3D Structural Steel Modelling (Warehouse, Hollow Core Slab & Gable Roof)",
      "Connection Detailing & Bills of Material",
      "GA & Fabrication Drawing Packages"
    ],
    highlights:
      "Demonstrated versatility across industrial metal-panel warehouse framing, hollow-core slab institutional buildings, and gable-roof natatorium structures."
  }
];

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

function renderProjects(filter = "all") {
  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card" data-id="${project.id}" tabindex="0" role="button" aria-label="View details for ${project.title}">
        <div>
          ${project.image ? `<img class="project-thumb" src="${project.image}" alt="${project.title}" loading="lazy" />` : ""}
          <div class="project-top">
            <span class="project-badge">${project.platform}</span>
            <span class="project-tonnage">${project.tonnage}</span>
          </div>
          <h3>${project.title}</h3>
          <p class="project-structure">${project.structure}</p>
        </div>
        <div>
          <div class="project-tags">
            ${project.scopeCodes.map((code) => `<span class="scope-tag">${code}</span>`).join("")}
          </div>
          <div class="project-action">Inspect Scope &rarr;</div>
        </div>
      </article>
    `
    )
    .join("");
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  const modalImg = document.getElementById("modalImage");
  if (project.image) {
    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalImg.hidden = false;
  } else {
    modalImg.hidden = true;
    modalImg.removeAttribute("src");
  }

  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalSubtitle").textContent = project.structure;
  document.getElementById("modalTonnage").textContent = project.tonnage;
  document.getElementById("modalPlatform").textContent = project.platform;
  document.getElementById("modalSector").textContent = project.sector;
  document.getElementById("modalHighlights").textContent = project.highlights;

  document.getElementById("modalBadges").innerHTML = project.scopeCodes
    .map((code) => `<span class="project-badge">${code}</span>`)
    .join("");

  document.getElementById("modalDeliverables").innerHTML = project.deliverables
    .map((item) => `<li>${item}</li>`)
    .join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
    projectsGrid.scrollTo({ left: 0, behavior: "smooth" });
  });
});

document.getElementById("prevSlide").addEventListener("click", () => {
  projectsGrid.scrollBy({ left: -360, behavior: "smooth" });
});

document.getElementById("nextSlide").addEventListener("click", () => {
  projectsGrid.scrollBy({ left: 360, behavior: "smooth" });
});

projectsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (card) openProjectModal(card.dataset.id);
});

projectsGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".project-card");
    if (card) {
      e.preventDefault();
      openProjectModal(card.dataset.id);
    }
  }
});

modalClose.addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeProjectModal();
});

// Four Pillars interactive highlight
const pillarPills = document.querySelectorAll(".pillar-pill");
pillarPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pillarPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
  });
});

// Expandable Technical Specs Accordion
document.querySelectorAll(".spec-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const row = trigger.closest(".spec-row");
    const isOpen = row.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
});

// Print / Export PDF
document.getElementById("printPortfolioBtn").addEventListener("click", () => {
  window.print();
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

menuToggle.addEventListener("click", () => {
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Contact / Inquiry Form Submission -> POST /api/contact
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");
const contactSubmitBtn = document.getElementById("contactSubmitBtn");

function setContactStatus(type, message) {
  contactStatus.className = `contact-status is-${type}`;
  contactStatus.textContent = message;
  contactStatus.hidden = false;
}

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      country: String(formData.get("country") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim()
    };

    if (!payload.name || !payload.email || !payload.message) {
      setContactStatus("error", "Please fill in your name, email, and project or role details.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setContactStatus("error", "Please enter a valid email address.");
      return;
    }

    contactSubmitBtn.disabled = true;
    contactSubmitBtn.textContent = "Sending...";
    setContactStatus("loading", "Submitting your inquiry...");

    try {
      const isLocalServer =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1";

      const endpoint = isLocalServer
        ? "/api/contact"
        : "https://formsubmit.co/ajax/surya.palamalai@outlook.com";

      const bodyPayload = isLocalServer
        ? payload
        : {
            ...payload,
            _subject: `Portfolio Inquiry from ${payload.name} (${payload.company || "Direct"})`,
            _template: "table"
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(bodyPayload)
      });

      let result = {};
      try {
        result = await response.json();
      } catch {
        result = {};
      }

      const isSuccess = isLocalServer
        ? response.ok && result.ok
        : response.ok && (result.success === "true" || result.success === true);

      if (!isSuccess) {
        throw new Error(result.error || result.message || "Unable to submit inquiry.");
      }

      setContactStatus("success", "Thank you! Your inquiry has been sent to Surya P.");
      contactForm.reset();
    } catch (err) {
      setContactStatus(
        "error",
        err.message && err.message !== "Failed to fetch"
          ? err.message
          : "Could not reach the server. Please email surya.palamalai@outlook.com directly."
      );
    } finally {
      contactSubmitBtn.disabled = false;
      contactSubmitBtn.textContent = "Send Inquiry →";
    }
  });
}

// Initialize
renderProjects("all");
document.getElementById("yearNow").textContent = new Date().getFullYear();
