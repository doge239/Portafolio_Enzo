const filters = document.querySelector(".filters");
const buttons = [...filters.querySelectorAll("button")];
const cards = [...document.querySelectorAll(".project-card")];
const status = document.querySelector("#filter-status");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function animateEntrance(element, delay = 0) {
  if (reduceMotion.matches || !element.animate) return;

  element.getAnimations().forEach(animation => animation.cancel());
  element.animate(
    [
      { opacity: .62, transform: "translateY(7px)" },
      { opacity: 1, transform: "none" },
    ],
    { duration: 325, delay, easing: "cubic-bezier(.2,.7,.25,1)", fill: "backwards" },
  );
}

let revealObserver;
if ("IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver((entries, observer) => {
    let index = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      observer.unobserve(entry.target);
      animateEntrance(entry.target, Math.min(index * 65, 195));
      index += 1;
    }
  }, { threshold: .13 });

  document.querySelectorAll("[data-reveal]").forEach(element => revealObserver.observe(element));
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;

    const filter = button.dataset.filter;
    let count = 0;

    for (const card of cards) {
      const matches = filter === "todos" || card.dataset.types.split(" ").includes(filter);
      card.hidden = !matches;

      if (matches) {
        revealObserver?.unobserve(card);
        animateEntrance(card, Math.min(count * 55, 165));
        count += 1;
      }
    }

    for (const option of buttons) {
      option.setAttribute("aria-pressed", String(option === button));
    }

    status.textContent = count === 1 ? "1 proyecto visible." : count + " proyectos visibles.";
  });
}

filters.hidden = false;


const captureDialog = document.querySelector(".capture-dialog");

if (captureDialog?.showModal) {
  const captureTitle = captureDialog.querySelector("#capture-title");
  const captureDescription = captureDialog.querySelector("#capture-description");
  const captureImage = captureDialog.querySelector(".capture-image");
  let opener;
  let startedOnBackdrop = false;

  for (const link of document.querySelectorAll(".preview-link")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const figure = link.closest("figure");
      const thumbnail = link.querySelector("img");
      const image = new Image(Number(thumbnail.getAttribute("width")), Number(thumbnail.getAttribute("height")));
      image.src = link.href;
      image.alt = thumbnail.alt;

      captureTitle.textContent = figure.closest("article").querySelector("h3").textContent;
      captureDescription.textContent = figure.querySelector("figcaption").textContent;
      captureImage.replaceChildren(image);
      opener = link;
      captureDialog.showModal();
    });
  }

  captureDialog.addEventListener("pointerdown", event => {
    startedOnBackdrop = event.target === captureDialog;
  });

  captureDialog.addEventListener("click", event => {
    if (startedOnBackdrop && event.target === captureDialog) captureDialog.close();
    startedOnBackdrop = false;
  });

  captureDialog.addEventListener("close", () => {
    captureImage.replaceChildren();
    opener?.focus({ preventScroll: true });
    opener = null;
  });
}

