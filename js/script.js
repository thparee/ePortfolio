// Interactive examples on the JavaScript page.
const demoButton = document.querySelector("#demoButton");
const demoMessage = document.querySelector("#demoMessage");
if (demoButton && demoMessage) {
  demoButton.addEventListener("click", function () {
    demoMessage.textContent = "The button was clicked! JavaScript changed this text without reloading the page.";
  });
}
const greetButton = document.querySelector("#greetButton");
const nameInput = document.querySelector("#nameInput");
const greeting = document.querySelector("#greeting");
if (greetButton && nameInput && greeting) {
  greetButton.addEventListener("click", function () {
    const enteredName = nameInput.value.trim();
    if (enteredName === "") {
      greeting.textContent = "Please enter your name first.";
    } else {
      greeting.textContent = `Hello, ${enteredName}! Welcome to my portfolio.`;
    }
  });
}