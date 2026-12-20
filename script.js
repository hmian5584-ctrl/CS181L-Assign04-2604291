// Password Strength Checker - CS-181L Assignment 04
// Author: Muhammad Haseeb | Roll No: 2604291

document.getElementById("checkBtn").addEventListener("click", function () {
  // 1. Read inputs
  var name = document.getElementById("studentName").value;
  var password = document.getElementById("passwordInput").value;
  var result = document.getElementById("resultMessage");

  // 2. Empty check
  if (name === "" || password === "") {
    result.style.color = "red";
    result.textContent = "Please enter both your name and a password.";
  }
  // 3. Weak password check
  else if (password.length < 8) {
    result.style.color = "orange";
    result.textContent = "Weak Password: Use at least 8 characters.";
  }
  // 4. Strong password check
  else {
    result.style.color = "green";
    result.textContent = "Strong Password! Good job, " + name + ".";
  }
});
