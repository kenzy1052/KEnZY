const passInput = document.querySelector(".password");
const showButton = document.querySelector(".show");

showButton.addEventListener("click", () => {
  if (passInput.type === "password") {
    passInput.type = "text";
    showButton.innerHTML = "HIDE";
    showButton.style.color = "#ee3a57";
  } else {
    passInput.type = "password";
    showButton.textContent = "SHOW";
    showButton.style.color = "#f0ffff";
  }
});
