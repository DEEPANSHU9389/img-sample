const images = [
  "assets/cricket-img.jpg",
  "assets/laptopimg.jpg",
  "assets/pcimg.jpg",
  "assets/phoneimg.jpg",
  "assets/wallpaper.jpg"
];

let current = 0;
const imgElement = document.getElementById("showcase-img");

function showNextImage() {
  gsap.to(imgElement, {
    opacity: 0,
    scale: 0.95,
    duration: 0.3,
    onComplete: () => {
      current = (current + 1) % images.length;
      imgElement.src = images[current];
      gsap.to(imgElement, { opacity: 1, scale: 1, duration: 0.3 });
    }
  });
}

// Rotate every 1.8 seconds
setInterval(showNextImage, 1800);




