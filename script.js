// ===== スライダー =====
let current = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
}

// 3秒ごとに切り替え
setInterval(nextSlide, 3000);

// ===== スクロールアニメーション =====
const elements = document.querySelectorAll('.fade-up');

function fadeInOnScroll() {
    const trigger = window.innerHeight * 0.85;

    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < trigger) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', fadeInOnScroll);
fadeInOnScroll();
