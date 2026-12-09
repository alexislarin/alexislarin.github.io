(() => {
  const addHomeBlocks = () => {
    const portfolio = document.querySelector(".portfolio");
    if (!portfolio || portfolio.querySelector(".pet-projects-home")) return;

    const feature = document.createElement("section");
    feature.className = "designosaurus-feature home-slide-item";
    feature.setAttribute("aria-labelledby", "designosaurus-title");
    feature.innerHTML = `
      <a class="designosaurus-link" href="https://alexislarin.com/saurus/" target="_blank" rel="noopener noreferrer" aria-labelledby="designosaurus-title">
        <h2 id="designosaurus-title" class="designosaurus-title" aria-label="Designosaurus"><span class="designosaurus-initial"><img src="./assets/designosaurus/D.webp" width="360" height="353" alt=""><img class="designosaurus-initial-closed" src="./assets/designosaurus/D-closed.png" width="494" height="485" alt=""></span>esignosaurus</h2>
        <p class="flying-description designosaurus-description">An experiment in making AI better at interface design by extending existing design systems with design knowledge and workflows. <span class="designosaurus-more">Learn more <span aria-hidden="true"></span></span></p>
      </a>
    `;

    const project = document.createElement("aside");
    project.className = "pet-projects-home home-slide-item";
    project.innerHTML = `
      <a class="pet-project" href="https://alexislarin.com/trip/" target="_blank" rel="noreferrer" aria-label="Open Fancy a Trip in a new tab">
        <span class="pet-project-copy">Pet project to experiment with shadcn styling across Figma and code simultaneously using AI</span>
        <span class="pet-project-preview"><img src="./assets/fancy-a-trip-previewoptimised.webp" alt="Fancy a Trip interface" /></span>
      </a>
      <a class="pet-project" href="https://alexislarin.com/epic-cars/" target="_blank" rel="noreferrer" aria-label="Open Epic Cars in a new tab">
        <span class="pet-project-copy">Pet project to build a small product having only components in Figma</span>
        <span class="pet-project-preview"><img src="./assets/epic-cars-previewoptimised.webp" alt="Epic Cars gallery and mini-game" /></span>
      </a>
    `;
    const layout = document.createElement("div");
    layout.className = "home-project-layout";
    layout.append(feature, project);
    portfolio.append(layout);
  };

  const mount = () => {
    if (!document.querySelector(".portfolio")) {
      requestAnimationFrame(mount);
      return;
    }
    addHomeBlocks();
  };

  document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(mount));

  window.addEventListener("wheel", (event) => {
    if (event.deltaY <= 0) return;

    if (!document.querySelector('.project.current[data-project-id="track-mode-hmi"]')) return;

    const items = document.querySelectorAll(".home-slide-item");
    items.forEach((item) => item.classList.add("is-returning"));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => items.forEach((item) => item.classList.add("is-arriving")));
    });
    window.setTimeout(() => {
      items.forEach((item) => item.classList.remove("is-returning", "is-arriving"));
    }, 550);
  }, { passive: true });
})();
