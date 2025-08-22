// Scrolling Text
const scrollingText = document.getElementById("scrolling-text");
let scrollingMessage =
  "This is a scrolling text. Welcome to the future of innovation!";
let scrollingIndex = 0;

function scrollText() {
  scrollingText.textContent =
    scrollingMessage.slice(scrollingIndex) +
    " " +
    scrollingMessage.slice(0, scrollingIndex);
  scrollingIndex = (scrollingIndex + 1) % scrollingMessage.length;
}
setInterval(scrollText, 200);

// Image Swap
const swappingImage = document.getElementById("swapping-image");
const images = [
  "image1.jpg",
  "image2.jpg",
  "image3.jpg",
  "image4.jpg",
  "image5.jpg",
];
let imageIndex = 0;

function swapImage() {
  swappingImage.src = images[imageIndex];
  imageIndex = (imageIndex + 1) % images.length;
}
setInterval(swapImage, 3000);
// Contact Form Submission
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form from refreshing the page
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    alert(
      `Thank you, ${name}! Your message has been sent. We'll get back to you at ${email}.`
    );
    contactForm.reset(); // Clear the form
  });
}

// Pop-ups Demo
document.addEventListener("DOMContentLoaded", () => {
  const alertBtn = document.getElementById("alert-btn");
  const confirmBtn = document.getElementById("confirm-btn");
  const promptBtn = document.getElementById("prompt-btn");

  if (alertBtn) {
    alertBtn.addEventListener("click", () => {
      alert(
        "This is an alert pop-up. It displays a simple message to the user."
      );
    });
  }

  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      const userConfirmed = confirm("This is a confirm pop-up. Do you agree?");
      if (userConfirmed) {
        alert("You agreed!");
      } else {
        alert("You disagreed.");
      }
    });
  }

  if (promptBtn) {
    promptBtn.addEventListener("click", () => {
      const userInput = prompt(
        "This is a prompt pop-up. Please enter your name:"
      );
      if (userInput) {
        alert(`Hello, ${userInput}!`);
      } else {
        alert("No input provided.");
      }
    });
  }
});
// Scrolling Text Message (Optional Dynamic Update)
document.addEventListener("DOMContentLoaded", () => {
  const scrollingMessage = document.getElementById("scrolling-message");
  if (scrollingMessage) {
    scrollingMessage.textContent =
      "Welcome to [Company Name]! Providing innovative solutions for your needs.";
  }
});

// Image Swap Functionality
document.addEventListener("DOMContentLoaded", () => {
  const image = document.getElementById("swap-image");
  const images = [
    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg",
    "images/image4.jpg",
    "images/image5.jpg",
  ];
  let currentIndex = 0;

  // Automatic Image Swap Every 3 Seconds
  setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length; // Cycle through images
    image.src = images[currentIndex];
  }, 3000);

  // Optional: Image Swap on Hover
  image.addEventListener("mouseover", () => {
    currentIndex = (currentIndex + 1) % images.length;
    image.src = images[currentIndex];
  });
});
