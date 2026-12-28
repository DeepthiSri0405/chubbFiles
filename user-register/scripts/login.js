const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let message = document.getElementById("message");

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  let user = users.find((u) => u.email === email);

  if (!user) {
    message.innerText = "Email not registered";
    message.style.color = "red";
    return;
  }

  if (user.password !== password) {
    message.innerText = "Incorrect password";
    message.style.color = "red";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  message.innerText = "Login successful";
  message.style.color = "green";

  window.location.href = "userdetails.html";
});