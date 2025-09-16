document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "admin" && password === "password123") {
    // Save login state (basic simulation)
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "admin.html";
  } else {
    document.getElementById("error-msg").textContent = "Invalid username or password!";
  }
});

// Protect admin page
if (window.location.pathname.includes("admin.html")) {
  const loggedIn = localStorage.getItem("isLoggedIn");
  if (loggedIn !== "true") {
    window.location.href = "login.html";
  }
}