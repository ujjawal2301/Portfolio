/* Mobile navigation, active section state, reveal animations, footer year */

const menuButton = document.querySelector(".menu-bar");
const navigation = document.querySelector(".nav-right");
const navigationLinks = document.querySelectorAll(".nav-right a");

function closeMenu() {
  navigation?.classList.remove("active");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
  const icon = menuButton?.querySelector("i");
  icon?.classList.remove("fa-xmark");
  icon?.classList.add("fa-bars");
}

menuButton?.addEventListener("click", () => {
  const isOpen = navigation?.classList.toggle("active") ?? false;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");

  const icon = menuButton.querySelector("i");
  icon?.classList.toggle("fa-bars", !isOpen);
  icon?.classList.toggle("fa-xmark", isOpen);
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (
    navigation?.classList.contains("active") &&
    !navigation.contains(event.target) &&
    !menuButton?.contains(event.target)
  ) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Highlight the navigation link for the section currently in view.
const pageSections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentId = `#${entry.target.id}`;
      navigationLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === currentId);
      });
    });
  }, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
  });

  pageSections.forEach((section) => sectionObserver.observe(section));
}

// Reveal cards as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Keep the footer year current.
const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
