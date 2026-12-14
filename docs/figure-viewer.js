const viewer = document.querySelector(".figure-viewer");

if (viewer && typeof viewer.showModal === "function") {
  const viewport = viewer.querySelector(".figure-viewport");
  const image = viewport.querySelector("img");
  const title = viewer.querySelector("#figure-title");
  const controls = [...viewer.querySelectorAll("[data-scale]")];
  let opener;
  let scale = "fit";

  function setScale(nextScale) {
    scale = nextScale;
    image.style.width = scale === "fit" || !image.naturalWidth
      ? "100%"
      : image.naturalWidth + "px";
    controls.forEach((control) => {
      control.setAttribute("aria-pressed", String(control.dataset.scale === scale));
    });
    viewport.scrollTo(0, 0);
  }

  for (const link of document.querySelectorAll("[data-figure]")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.dataset.figure;
      image.alt = link.querySelector("img").alt;
      image.src = link.href;
      viewer.showModal();
      setScale("fit");
    });
  }

  controls.forEach((control) => {
    control.addEventListener("click", () => setScale(control.dataset.scale));
  });
  image.addEventListener("load", () => {
    if (viewer.open) setScale(scale);
  });
  viewer.querySelector("[data-close]").addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", () => opener?.focus());
}
