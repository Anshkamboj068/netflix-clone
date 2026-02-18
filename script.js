const track = document.getElementById("sliderTrack");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const slides = document.querySelectorAll(".slide");
const faqs = document.querySelectorAll(".faq")

let currentIndex = 0;
const slidesPerClick = 5; // change this to adjust how many move per click

function getSlideWidth() {
  return slides[0].getBoundingClientRect().width + 10; // margin included
}

function updateSliderPosition() {
  const slideWidth = getSlideWidth();
  track.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
}

nextBtn.addEventListener("click", () => {
  if (currentIndex < slides.length - 6) { // still 6 visible at a time
    currentIndex += slidesPerClick;
    if (currentIndex > slides.length - 6) {
      currentIndex = slides.length - 6; // stop at last set
    }
    updateSliderPosition();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= slidesPerClick;
    if (currentIndex < 0) {
      currentIndex = 0;
    }
    updateSliderPosition();
  }
});

// Recalculate position on resize
window.addEventListener("resize", updateSliderPosition);

// Smooth transition
track.style.transition = "transform 0.5s ease";



faqs.forEach((evt)=>{

  const question = evt.querySelector(".question");
  const answer = evt.querySelector(".answer");
  const span  = evt.querySelector(".question span");

  question.addEventListener("click" , ()=>{

    const isActive = answer.classList.contains("active"); // check if current is open

    // Close all FAQs first
    faqs.forEach((item) => {
      item.querySelector(".answer").classList.remove("active");
      item.querySelector(".question span").innerText = "+";
    });

    // If current was NOT active, open it
    if (!isActive) {
      answer.classList.add("active");
      span.innerText = "-";}
  })
})