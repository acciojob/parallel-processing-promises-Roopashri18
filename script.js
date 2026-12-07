//your JS code here. If required.
const output = document.getElementById("output");
const btn = document.getElementById("download-images-button");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" },
];

// Resolves with the loaded <img>, rejects with a descriptive error
function downloadImage(image) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(`Failed to load image's URL: ${image.url}`);
    img.src = image.url;
  });
}

function downloadImages() {
  // Reset the page and show the loading spinner
  output.innerHTML = "";
  error.textContent = "";
  loading.style.display = "block";

  Promise.all(images.map(downloadImage))
    .then((loadedImages) => {
      loadedImages.forEach((img) => output.appendChild(img));
    })
    .catch((message) => {
      error.textContent = message;
    })
    .finally(() => {
      loading.style.display = "none";
    });
}

btn.addEventListener("click", downloadImages);