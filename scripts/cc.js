// JavaScript to trigger flip effect when clicking "Signup" or "Login"
const flipButtons = document.querySelectorAll(".flip");
const flipContainer = document.querySelector(".flip-container");

flipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    flipContainer.classList.toggle("flip");
  });
});
