const progressBar = document.querySelector(".scroll-progress");
const navLinks = [...document.querySelectorAll("nav a[href^='#']")];
const sections = [...document.querySelectorAll("main section[id]")];

const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
};

let progressTicking = false;
window.addEventListener("scroll", () => {
  if (!progressTicking) {
    requestAnimationFrame(() => {
      updateProgress();
      progressTicking = false;
    });
    progressTicking = true;
  }
}, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

const setActiveLink = (sectionId) => {
  navLinks.forEach((link) => {
    const isActive = link.hash === `#${sectionId}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

const sectionObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (visible) setActiveLink(visible.target.id);
}, {
  rootMargin: "-20% 0px -55% 0px",
  threshold: [0, 0.15, 0.4],
});

sections.forEach((section) => sectionObserver.observe(section));

document.documentElement.classList.add("reveal-enabled");
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section.reveal").forEach((section) => {
  revealObserver.observe(section);
});
