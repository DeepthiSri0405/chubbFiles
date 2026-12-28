const registerForm = document.getElementById("registerForm");
registerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let cpassword = document.getElementById("password2").value.trim();
  let message = document.getElementById("message");

  if (password.length < 6) {
    message.innerText = "Password must have 6 chars";
    message.style.color = "red";
    return;
  }
  if (password !== cpassword) {
    message.innerText = "Passwords do not match";
    message.style.color = "red";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) ||[];
  let existingUser = users.find((user) => user.email === email);
  if (existingUser) {
    message.innerText = "Email already registered";
    message.style.color = "red";
    return;
  }

  let user = { name, email, password };
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  message.innerText = "Email registered";
  message.style.color = "green";
  registerForm.reset();
});