const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const opened = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(opened));
    menuButton.innerHTML = opened
      ? '<i class="bi bi-x-lg"></i>'
      : '<i class="bi bi-list"></i>';
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.innerHTML = '<i class="bi bi-list"></i>';
    });
  });
}

const form = document.querySelector("#contactForm");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#formMessage");
    status.textContent = "پیام شما در نسخه نمایشی ثبت شد. برای دریافت واقعی پیام، فرم باید به سرور متصل شود.";
    status.classList.add("is-success");
    form.reset();
  });
}

// Reveal elements gently as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".field-tile, .news-card, .values-grid article, .field-detail-card, .gallery-item, .story-image, .split-copy"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("visible"));
}
