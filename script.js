const PROJECTS = {
  dexdeck: {
    tag: "OPEN SOURCE · DESKTOP UTILITY",
    title: "DexDeck",
    subtitle: "Two-device local control surface for Samsung DeX",
    paragraphs: [
      "DexDeck turns a secondary phone into a dedicated fullscreen control deck for a tablet running standalone Samsung DeX over a local connection.",
      "It gives you immediate hardware-style access to live system telemetry, media playback controls, custom navigation tiles, and one-tap app launchers without leaving your workflow."
    ],
    linkText: "View on GitHub ↗",
    linkUrl: "https://github.com/ceonandi"
  },
  dexplus: {
    tag: "PROTOTYPE · SYSTEM EXTENSION",
    title: "DexPlus",
    subtitle: "Workflow enhancements for Classic DeX",
    paragraphs: [
      "DexPlus is an experimental add-on built to expand Classic DeX on older One UI devices with deeper desktop-style window management.",
      "Planned capabilities include persistent window memory, quartile screen snapping, customizable taskbar limits, display-off support, legacy widget injection, and native pairing with DexDeck."
    ],
    linkText: "Follow Updates on GitHub ↗",
    linkUrl: "https://github.com/ceonandi"
  },
  nurva: {
    tag: "OPEN SOURCE · RELEASING JANUARY 5TH",
    title: "Nurva",
    subtitle: "Minimalist open-source expense tracker for everyday clarity",
    paragraphs: [
      "Nurva is a lightweight, open-source expense tracker designed to remove the friction and clutter found in bloated finance apps.",
      "Built around speed and daily practicality, it lets you log spending in seconds, organize recurring costs, and keep full local ownership of your financial data—launching January 5th."
    ],
    linkText: "Explore on GitHub ↗",
    linkUrl: "https://github.com/ceonandi"
  }
};

const modal = document.getElementById("projectModal");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalBody = document.getElementById("modalBody");
const modalFooter = document.getElementById("modalFooter");
const modalClose = document.getElementById("modalClose");

function openProjectModal(projectKey) {
  const project = PROJECTS[projectKey];
  if (!project || !modal) return;

  modalTag.textContent = project.tag;
  modalTitle.textContent = project.title;
  modalSubtitle.textContent = project.subtitle;

  modalBody.replaceChildren(
    ...project.paragraphs.map((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    })
  );

  modalFooter.replaceChildren();
  if (project.linkUrl) {
    const link = document.createElement("a");
    link.href = project.linkUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "modal-link";
    link.textContent = project.linkText;
    modalFooter.appendChild(link);
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose?.focus();
}

function closeProjectModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".project-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    openProjectModal(button.dataset.project);
  });
});

modalClose?.addEventListener("click", closeProjectModal);

modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeProjectModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("is-open")) {
    closeProjectModal();
  }
});
