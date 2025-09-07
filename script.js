const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;

// Mostrar slide ativo
function showSlide(i) {
  slides.forEach((slide, idx) => {
    slide.classList.remove("active");
    dots[idx].classList.remove("active");
    if (idx === i) {
      slide.classList.add("active");
      dots[idx].classList.add("active");
    }
  });
}

// Botões de navegação
function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

// Clique nas bolinhas
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;
    showSlide(index);
  });
});

// Eventos setas
next.addEventListener("click", nextSlide);
prev.addEventListener("click", prevSlide);

// Auto play (troca sozinho a cada 5s)
setInterval(nextSlide, 5000);

// Inicializa
showSlide(index);
