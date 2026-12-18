(() => {
  const dialog = document.getElementById("lightbox");
  const dialogImg = dialog.querySelector("img");
  const closeBtn = dialog.querySelector(".lightbox-close");

  document.querySelectorAll(".shot").forEach((btn) => {
    btn.addEventListener("click", () => {
      dialogImg.src = btn.dataset.full;
      dialogImg.alt = btn.querySelector("img").alt;
      dialog.showModal();
    });
  });

  closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
