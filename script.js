const form = document.getElementById("form");
const email = document.getElementById("email");
const error = document.getElementById("error");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  if (!email.value.includes("@")) {
    error.textContent = "Please enter a valid email";
  } else {
    error.textContent = "Submitted successfully!";
  }
});