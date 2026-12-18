const video = document.getElementById("bouquetVideo");

function ensurePlaying() {
  if (video.paused) {
    video.play().catch(() => {});
  }
}

video.addEventListener("error", () => {
  console.error(
    "Video could not be loaded. Make sure lily_bouquet.mp4 is beside index.html."
  );
});

video.addEventListener("loadedmetadata", () => {
  console.log("Bouquet video loaded successfully.");
  ensurePlaying();
});

document.addEventListener("touchstart", ensurePlaying, { once: true, passive: true });
document.addEventListener("click", ensurePlaying, { once: true });
