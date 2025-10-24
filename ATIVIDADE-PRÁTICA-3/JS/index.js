// ====== SLIDES DE DEPOIMENTOS ====== 
      const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let current = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    slide.setAttribute('aria-hidden', 'true');
    if (i === index) {
      slide.classList.add('active');
      slide.setAttribute('aria-hidden', 'false');
    }
  });
}

prevBtn.addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});

nextBtn.addEventListener('click', () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});

// Alternância automática
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 8000); // troca a cada 8 segundos

