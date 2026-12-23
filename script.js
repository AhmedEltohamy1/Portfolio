// 1. Scroll Reveal Animation using IntersectionObserver
const revealTargets = document.querySelectorAll(
  ".hero-content, .hero-visual, .section-heading, .project-card, .course-card, .about-content, .about-visual, .contact-form"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// 2. Header shadow & Active nav link on scroll
const header = document.querySelector(".site-header");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);

  let currentId = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) {
      currentId = sec.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentId}`
    );
  });
});

// 3. Contact Form submission
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const submitBtn = form.querySelector('button[type="submit"]');
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  status.style.color = "#828282";
  status.textContent = "Sending your message...";

  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/aeltohamy291@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `New Portfolio Message from ${name}`,
        }),
      }
    );

    if (response.ok) {
      status.style.color = "#15803d";
      status.textContent = `Thank you, ${name}! Your message has been sent.`;
      form.reset();
    } else {
      throw new Error("Failed to send");
    }
  } catch (err) {
    status.style.color = "#dc2626";
    status.textContent =
      "Could not send message. Please try again or email aeltohamy291@gmail.com directly.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send";
  }
});

// 4. Certificate Lightbox Modal
const certModal = document.getElementById("certModal");
const certModalImg = document.getElementById("certModalImg");
const certModalTitle = document.getElementById("certModalTitle");
const certModalClose = document.getElementById("certModalClose");

document.querySelectorAll(".course-thumb, .view-cert-btn").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    certModalImg.src = trigger.dataset.cert;
    certModalTitle.textContent = trigger.dataset.title;
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
  });
});

certModalClose.addEventListener("click", () => {
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
});

certModal.addEventListener("click", (e) => {
  if (e.target === certModal) {
    certModal.classList.remove("open");
    certModal.setAttribute("aria-hidden", "true");
  }
});
