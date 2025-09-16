// Dropdown toggle
const adminBtn = document.querySelector(".admin-btn");
const dropdown = document.querySelector(".dropdown");

adminBtn.addEventListener("click", () => {
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
});

// Close dropdown if clicked outside
window.addEventListener("click", (e) => {
  if (!e.target.closest(".admin-panel")) {
    dropdown.style.display = "none";
  }
});

// Sidebar toggle for mobile
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// Smooth scroll for sidebar links
document.querySelectorAll(".sidebar a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    window.scrollTo({ top: target.offsetTop - 60, behavior: "smooth" });
    sidebar.classList.remove("active"); // auto close on mobile
  });
});

// Approve / Deny actions
document.addEventListener("click", e => {
  if (e.target.classList.contains("approve") || e.target.classList.contains("accept")) {
    e.target.closest("tr").style.background = "#c8e6c9"; // green highlight
    alert("Approved ✅");
  }
  if (e.target.classList.contains("deny")) {
    e.target.closest("tr").style.background = "#ffcdd2"; // red highlight
    alert("Denied ❌");
  }
});

// Login handler (for login.html)
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "password123") {
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "admin.html"; // redirect to dashboard
    } else {
      document.getElementById("error-msg").textContent = "Invalid username or password!";
    }
  });
}

if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "password123") {
      localStorage.setItem("isLoggedIn", "true");
      window.location.href = "admin.html";
      document.getElementById("error-msg").textContent = "Invalid username or password!";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();

      // remove any existing loader first
      const existingLoader = document.querySelector(".logout-loader");
      if (existingLoader) existingLoader.remove();

      // create the loader
      const loader = document.createElement("div");
      loader.className = "logout-loader";
      loader.innerHTML = `
        <div class="loader-box">
          <div class="spinner"></div>
          <p>Logging out...</p>
        </div>
      `;
      document.body.appendChild(loader);

      // wait 2s before redirect
      setTimeout(() => {
        localStorage.removeItem("isLoggedIn");
        window.location.href = "index.html";
      }, 2000);
    });
  }
});

// Handle Book Service form
document.getElementById("bookForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let clients = JSON.parse(localStorage.getItem("clients")) || [];

  clients.push({
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    service: document.getElementById("service").value,
    date: document.getElementById("date").value,
    submitted: new Date().toLocaleString()
  });

  localStorage.setItem("clients", JSON.stringify(clients));

  alert("✅ Booking submitted successfully!");

  this.reset();

  // Close modal (if using Bootstrap)
  const modal = bootstrap.Modal.getInstance(document.getElementById("bookModal"));
  modal.hide();
});


// Handle Job Application form
document.getElementById("applyForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let applications = JSON.parse(localStorage.getItem("applications")) || [];

  const fileInput = document.getElementById("cvInput");
  let fileName = fileInput.files.length > 0 ? fileInput.files[0].name : "Not uploaded";

  applications.push({
    name: this.name.value,
    email: this.email.value,
    phone: this.phone.value,
    position: this.position.value,
    cv: fileName,
    submitted: new Date().toLocaleString()
  });

  localStorage.setItem("applications", JSON.stringify(applications));

  alert("✅ Application submitted successfully!");

  this.reset();

  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById("applyModal"));
  modal.hide();
});

function loadClients() {
  const clients = JSON.parse(localStorage.getItem("clients")) || [];
  const tbody = document.querySelector("#clientsTable tbody");
  tbody.innerHTML = "";
  clients.forEach(c => {
    tbody.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.email}</td>
        <td>${c.phone}</td>
        <td>${c.service}</td>
        <td>${c.date}</td>
        <td>${c.submitted}</td>
      </tr>
    `;
  });
}

function loadApplications() {
  const apps = JSON.parse(localStorage.getItem("applications")) || [];
  const tbody = document.querySelector("#applicationsTable tbody");
  tbody.innerHTML = "";
  apps.forEach(a => {
    tbody.innerHTML += `
      <tr>
        <td>${a.name}</td>
        <td>${a.email}</td>
        <td>${a.phone}</td>
        <td>${a.position}</td>
        <td>${a.cv}</td>
        <td>${a.submitted}</td>
      </tr>
    `;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadClients();
  loadApplications();
});

