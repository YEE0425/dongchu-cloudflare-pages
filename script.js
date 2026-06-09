const slides = Array.from(document.querySelectorAll(".hero-slide"));
const controls = Array.from(document.querySelectorAll("[data-target-slide]"));

if (slides.length && controls.length) {
  let activeIndex = 0;
  let timer;

  const showSlide = (index) => {
    activeIndex = index;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    controls.forEach((control, i) => control.classList.toggle("active", i === index));
  };

  const startTimer = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      showSlide((activeIndex + 1) % slides.length);
    }, 6200);
  };

  controls.forEach((control, index) => {
    control.addEventListener("click", () => {
      showSlide(index);
      startTimer();
    });
  });

  startTimer();
}
