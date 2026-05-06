const canvas = document.getElementById("starfield");
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelectorAll("[data-nav-link]");
const reveals = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-project-category]");

function setActiveNav() {
  const page = window.location.pathname.split("/").pop() || "index.html";
  navLinks.forEach((link) => {
    const target = link.getAttribute("href");
    const isActive = target === page;
    link.classList.toggle("active-link", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function setupMobileMenu() {
  if (!navToggle || !mobileMenu) return;
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.classList.toggle("hidden");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileMenu.classList.add("hidden");
    });
  });
}

function setupRevealObserver() {
  if (!reveals.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -20px 0px" }
  );

  reveals.forEach((element) => observer.observe(element));
}

function setupProjectFilters() {
  if (!filterButtons.length || !projectCards.length) return;
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      const selected = button.dataset.filter;

      projectCards.forEach((card) => {
        const category = card.dataset.projectCategory;
        const shouldShow = selected === "all" || selected === category;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });
}

function setupStarfield() {
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const stars = [];
  const STAR_COUNT = 150;

  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  const createStars = () => {
    stars.length = 0;
    for (let i = 0; i < STAR_COUNT; i += 1) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.8 + 0.2,
        velocityX: (Math.random() - 0.5) * 0.12,
        velocityY: Math.random() * 0.22 + 0.04,
        alpha: Math.random() * 0.6 + 0.3,
      });
    }
  };

  const draw = () => {
    context.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((star) => {
      context.beginPath();
      context.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fill();

      star.x += star.velocityX;
      star.y += star.velocityY;

      if (star.y > canvas.height + 8) {
        star.y = -8;
        star.x = Math.random() * canvas.width;
      }
      if (star.x > canvas.width + 8) {
        star.x = -8;
      }
      if (star.x < -8) {
        star.x = canvas.width + 8;
      }
    });
    window.requestAnimationFrame(draw);
  };

  resizeCanvas();
  createStars();
  draw();
  window.addEventListener("resize", () => {
    resizeCanvas();
    createStars();
  });
}

setActiveNav();
setupMobileMenu();
setupRevealObserver();
setupProjectFilters();
setupStarfield();
