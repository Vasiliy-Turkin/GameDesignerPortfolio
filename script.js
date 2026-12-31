const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const navLinks = [...document.querySelectorAll(".nav-link")];

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
    closeMenu();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

if (!document.querySelector("#selected-work")) {
  window.addEventListener("pageshow", () => {
    window.scrollTo(0, 0);
  });
}

const isHomepage = Boolean(document.querySelector("#selected-work"));
const sections = isHomepage
  ? [...document.querySelectorAll("#home, #selected-work, #how-i-think")]
  : [];

if (isHomepage) {
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === "index.html");
  });
}

if (isHomepage && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      const activeLink = navLinks.find((link) => link.hash === `#${visible.target.id}`);
      if (!activeLink) return;

      navLinks.forEach((link) => link.classList.remove("is-active"));
      activeLink.classList.add("is-active");
    },
    { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
  );

  sections.forEach((section) => observer.observe(section));
}
