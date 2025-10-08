const images = document.querySelectorAll(".content-image");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const currentIndex = document.querySelector("#currentIndex");
let i = 0;

document.addEventListener("keydown", (event) => {
  let key = event.key;

  switch (key) {
    case "ArrowRight":
      nextImage();
      break;

    case "ArrowLeft":
      previousImage();

    default:
      console.log(key);
      break;
  }
});

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);

function nextImage() {
  i = (i + 1) % images.length;
  showImage(i);
}

function previousImage() {
  i = (i - 1 + images.length) % images.length;
  showImage(i);
}

function showImage(index) {
  images.forEach((img) => img.classList.remove("active"));
  images[i].classList.add("active");
  currentIndex.textContent = i + 1;
}
