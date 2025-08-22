const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function changeSlide() {
  const slider = document.querySelector(".slider");
  slider.style.transform = `translateX(-${currentSlide * 100}%)`;
  currentSlide = (currentSlide + 1) % slides.length;
}

setInterval(changeSlide, 2000); // Change slide every 4 seconds

const images = [
  "../images/business6.jpeg",
  "../images/business5.jpeg",
  "../images/business4.jpeg",
  "../images/business3.jpeg",
  "../images/business2.jpeg", // Add more images if needed
];

const slide1 = document.getElementById("slide1");

let index1 = 0,
  index2 = 1,
  index3 = 2,
  index4 = 3;

function changeSlide1() {
  slide1.src = images[index1];
  index1 = (index1 + 1) % images.length;
  setTimeout(changeSlide1, 2000); // Change every 2 seconds
}
changeSlide1();
