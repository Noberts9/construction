document.addEventListener("scroll", function() {
    const tiles = document.querySelectorAll(".slide-in");
    tiles.forEach(tile => {
        const position = tile.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (position < windowHeight - 50) {
            tile.classList.add("active");
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
  // Back to Top
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Chatbot toggle
  const chatbot = document.getElementById("chatbot");
  const toggleBtn = document.getElementById("chatbot-toggle");
  const sendBtn = document.getElementById("chatbot-send");
  const input = document.getElementById("chatbot-input");
  const messages = document.getElementById("chatbot-messages");

  toggleBtn.addEventListener("click", () => {
    chatbot.style.display = chatbot.style.display === "flex" ? "none" : "flex";
  });

  // Chatbot responses
  const responses = {
    "services": "We offer building, renovation, and design services.",
    "contact": "You can reach us at +254 700 000 000 or info@constructco.com.",
    "quote": "Click 'Get Quote' on the homepage and our team will assist you.",
    "projects": "We have completed 500+ projects across Kenya.",
    "default": "I'm here to help! Ask me about services, projects, or contact details."
  };

  function addMessage(sender, text) {
    const msg = document.createElement("div");
    msg.textContent = sender + ": " + text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  sendBtn.addEventListener("click", () => {
    const question = input.value.toLowerCase().trim();
    if (!question) return;

    addMessage("You", question);

    let reply = responses["default"];
    for (let key in responses) {
      if (question.includes(key)) {
        reply = responses[key];
        break;
      }
    }
    setTimeout(() => addMessage("Bot", reply), 500);

    input.value = "";
  });
});

// Timeline pop-up on scroll
const timelineItems = document.querySelectorAll(".timeline-item");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

timelineItems.forEach(item => {
  observer.observe(item);
});

// Scroll Animation using Intersection Observer
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".service-card, .process-step").forEach(el => {
    el.classList.add("hidden"); // add hidden initially
    observer.observe(el);
  });
});

// Animate Process Steps
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".process-step").forEach(step => {
    step.classList.add("hidden");
    observer.observe(step);
  });
});

// Contact form validation + animation
document.addEventListener("DOMContentLoaded", () => {
  // Scroll reveal
  const sections = document.querySelectorAll("#contact, #contact-info");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });
  
  sections.forEach(section => observer.observe(section));
  
  // Form submission (demo only)
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    form.reset();
  });
});

 document.getElementById("liveChatBtn").addEventListener("click", () => {
    const chatbot = document.getElementById("chatbot");
    if (chatbot) {
      chatbot.style.display = "block"; // show chatbot
    } else {
      alert("Chatbot feature is not available on this page yet.");
    }
  });

document.addEventListener("DOMContentLoaded", () => {
  const bookBtn = document.querySelector("#book-btn");
  const quoteBtn = document.querySelector("#quote-btn");

  if (bookBtn) {
    bookBtn.addEventListener("click", () => {
      const bookModal = new bootstrap.Modal(document.getElementById("bookModal"));
      bookModal.show();
    });
  }

  if (quoteBtn) {
    quoteBtn.addEventListener("click", () => {
      const quoteModal = new bootstrap.Modal(document.getElementById("quoteModal"));
      quoteModal.show();
    });
  }
});

