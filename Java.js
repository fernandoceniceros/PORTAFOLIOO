let current = 0;
let gallery = [];
const totalSlides = 15;
let autoplay;

/* Slider */
function changeSlide(index) {
  const img = document.getElementById("slider-img");
  if (!img) return;

  img.classList.remove("show", "kenburns");
  img.classList.add("fade");

  setTimeout(() => {
    img.src = `foto${index + 1}.jpg`;
    img.classList.add("show");
    setTimeout(() => img.classList.add("kenburns"), 50);
  }, 600);
}

/* Autoplay */
function startAutoplay() {
  autoplay = setInterval(() => {
    current = (current + 1) % totalSlides;
    changeSlide(current);
  }, 6000);
}

/* Click navegación */
const hero = document.querySelector(".hero");

if (hero) {
  hero.addEventListener("click", () => {
    if (current <= 9) window.location.href = "fotografia.html";
    else window.location.href = "estudio.html";
  });

  hero.addEventListener("mouseenter", () => clearInterval(autoplay));
  hero.addEventListener("mouseleave", startAutoplay);
}

/* Teclado */
document.addEventListener("keydown", (e) => {
  if (!document.getElementById("slider-img")) return;

  if (e.key === "ArrowRight") {
    current = (current + 1) % totalSlides;
    changeSlide(current);
  }

  if (e.key === "ArrowLeft") {
    current = (current - 1 + totalSlides) % totalSlides;
    changeSlide(current);
  }
});

/* Galería */
function createImage(src, index, images) {
  const img = document.createElement("img");
  img.src = src;
  img.onclick = () => openModal(index, images);
  return img;
}

/* Modal */
function openModal(index, images) {
  gallery = images;
  current = index;
  document.getElementById("modal").style.display = "block";
  document.getElementById("modal-img").src = gallery[current];
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function nextModal() {
  current = (current + 1) % gallery.length;
  document.getElementById("modal-img").src = gallery[current];
}

function prevModal() {
  current = (current - 1 + gallery.length) % gallery.length;
  document.getElementById("modal-img").src = gallery[current];
}

/* Swipe */
let startX = 0;
document.addEventListener("touchstart", e => startX = e.touches[0].clientX);
document.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;
  if (endX - startX > 50) prevModal();
  if (startX - endX > 50) nextModal();
});

/* Teclado modal */
document.addEventListener("keydown", e => {
  const modal = document.getElementById("modal");

  if (modal && modal.style.display === "block") {
    if (e.key === "ArrowRight") nextModal();
    if (e.key === "ArrowLeft") prevModal();
    if (e.key === "Escape") closeModal();
  }
});

/* Load */
window.onload = () => {
  const slider = document.getElementById("slider-img");

  if (slider) {
    slider.classList.add("fade");

    setTimeout(() => {
      slider.classList.add("show");
      slider.classList.add("kenburns");
    }, 200);

    startAutoplay();
  }

  const foto = document.getElementById("fotografia-gallery");
  const estudio = document.getElementById("estudio-gallery");

  let fotos = [];
  let estudioFotos = [];

  for (let i = 1; i <= 10; i++) fotos.push(`foto${i}.jpg`);
  for (let i = 11; i <= 15; i++) estudioFotos.push(`foto${i}.jpg`);

  if (foto) fotos.forEach((src,i)=>foto.appendChild(createImage(src,i,fotos)));
  if (estudio) estudioFotos.forEach((src,i)=>estudio.appendChild(createImage(src,i,estudioFotos)));
};