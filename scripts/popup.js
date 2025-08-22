// Alert Popup Function
function showAlert() {
  alert(
    "Wow! You clicked the Alert button. This is a simple alert popup. How cool is that?"
  );
}

// Confirm Popup Function
function showConfirm() {
  const userConfirmed = confirm("Do you like interactive JavaScript popups?");
  if (userConfirmed) {
    alert("You clicked 'OK'. Great choice!");
  } else {
    alert("You clicked 'Cancel'. Maybe next time!");
  }
}

// Prompt Popup Function
function showPrompt() {
  const userResponse = prompt(" What's your favorite JavaScript feature?");
  if (userResponse) {
    alert("Awesome! You said: " + userResponse);
  } else {
    alert("You didn't respond, but that's okay!");
  }
}
