// Testimonial slider
const testimonials = document.querySelectorAll(".testimonial");
const prevBtn = document.querySelector(".testimonial-controls .prev");
const nextBtn = document.querySelector(".testimonial-controls .next");
let currentIndex = 0;

function showTestimonial(idx) {
  testimonials.forEach((el, i) => {
    el.classList.toggle("active", i === idx);
  });
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
});

// Auto-slide every 7 seconds
setInterval(() => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
}, 7000);

// Smooth scroll for CTA buttons
const ctaLinks = document.querySelectorAll(".cta-buttons a");
ctaLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: "smooth" });
    }
  });
});

// On load, show first testimonial
showTestimonial(currentIndex);

// Promo Banner close button
const closeBannerBtn = document.getElementById('closeBannerBtn');
const promoBanner = document.getElementById('promoBanner');
if (closeBannerBtn && promoBanner) {
  closeBannerBtn.addEventListener('click', () => {
    promoBanner.style.display = 'none';
  });
}
