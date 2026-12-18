const video = document.getElementById("bouquetVideo");

video.addEventListener("error", () => {
  console.error(
    "Video could not be loaded. Make sure lily_bouquet.mp4 is beside index.html."
  );
});

video.addEventListener("loadedmetadata", () => {
  console.log("Bouquet video loaded successfully.");
});
