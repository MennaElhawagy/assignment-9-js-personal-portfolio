// Swap between two sets of classes depending on the state
function swapClasses(element, isActive, activeClasses, inactiveClasses) {
  element.classList.remove(...(isActive ? inactiveClasses : activeClasses));
  element.classList.add(...(isActive ? activeClasses : inactiveClasses));
}

// ============ 1. Navbar: active link on scroll ============
const sections = document.querySelectorAll("section[id]");
const navMenu = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links a");
const menuButton = document.getElementById("mobile-menu-button");

function updateActiveLink() {
  let currentId = "";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 100) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

// Mobile menu (open / close)
function setMenuOpen(isOpen) {
  navMenu.classList.toggle("active", isOpen);
  menuButton.querySelector("i").className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  menuButton.setAttribute("aria-expanded", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!navMenu.classList.contains("active"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// ============ 2. Dark / Light theme ============
const themeButton = document.getElementById("theme-toggle-button");

function setTheme(theme) {
  const isDark = theme === "dark";

  if (isDark) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  themeButton.setAttribute("aria-pressed", isDark);
  localStorage.setItem("theme", theme);
}

themeButton.addEventListener("click", () => {
  const isDark = document.documentElement.classList.contains("dark");
  setTheme(isDark ? "light" : "dark");
});

setTheme(localStorage.getItem("theme") || "dark");

// ============ 3. Portfolio: Navs & Tabs ============
const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

const activeTabClasses = ["active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50"];
const inactiveTabClasses = ["bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700"];

function filterPortfolio(filter) {
  // Hide all items with a fade
  portfolioItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "scale(0.8)";
  });

  // Then show only the matching items
  setTimeout(() => {
    portfolioItems.forEach((item) => {
      const isMatch = filter === "all" || item.dataset.category === filter;
      item.style.display = isMatch ? "" : "none";
    });

    setTimeout(() => {
      portfolioItems.forEach((item) => {
        item.style.opacity = "1";
        item.style.transform = "scale(1)";
      });
    }, 50);
  }, 300);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      swapClasses(btn, isActive, activeTabClasses, inactiveTabClasses);
      btn.setAttribute("aria-pressed", isActive);
    });

    filterPortfolio(button.dataset.filter);
  });
});

// ============ 4. Testimonials carousel ============
const carousel = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const indicators = document.querySelectorAll(".carousel-indicator");
const nextButton = document.getElementById("next-testimonial");
const prevButton = document.getElementById("prev-testimonial");

const activeDotClasses = ["active", "bg-accent", "scale-125"];
const inactiveDotClasses = ["bg-slate-400", "dark:bg-slate-600"];

let currentSlide = 0;

function getCardsPerView() {
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function getLastSlide() {
  return cards.length - getCardsPerView();
}

function showSlide(index) {
  currentSlide = Math.min(Math.max(index, 0), getLastSlide());
  carousel.style.transform = `translateX(${currentSlide * (100 / getCardsPerView())}%)`;

  indicators.forEach((dot, i) => {
    const isActive = i === currentSlide;
    swapClasses(dot, isActive, activeDotClasses, inactiveDotClasses);
    dot.setAttribute("aria-selected", isActive);
  });
}

nextButton.addEventListener("click", () => {
  showSlide(currentSlide < getLastSlide() ? currentSlide + 1 : 0);
});

prevButton.addEventListener("click", () => {
  showSlide(currentSlide > 0 ? currentSlide - 1 : getLastSlide());
});

indicators.forEach((dot, i) => {
  dot.addEventListener("click", () => showSlide(i));
});

window.addEventListener("resize", () => showSlide(currentSlide));

showSlide(0);

// ============ 5. Settings sidebar (fonts & colors) ============
const settingsSidebar = document.getElementById("settings-sidebar");
const settingsButton = document.getElementById("settings-toggle");
const closeSettingsButton = document.getElementById("close-settings");
const resetButton = document.getElementById("reset-settings");
const fontOptions = document.querySelectorAll(".font-option");
const colorsGrid = document.getElementById("theme-colors-grid");

const themeColors = [
  { name: "Purple Blue", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  { name: "Pink Orange", primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
  { name: "Green Emerald", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  { name: "Blue Cyan", primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" },
  { name: "Red Rose", primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
  { name: "Amber Orange", primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" },
];

const activeFontClasses = ["active", "border-primary", "bg-slate-50", "dark:bg-slate-800"];
const inactiveFontClasses = ["border-slate-200", "dark:border-slate-700"];
const activeColorClasses = ["ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900"];

// Open / close
function setSettingsOpen(isOpen) {
  settingsSidebar.classList.toggle("translate-x-full", !isOpen);
  settingsSidebar.setAttribute("aria-hidden", !isOpen);
  settingsButton.setAttribute("aria-expanded", isOpen);
  settingsButton.style.right = isOpen ? "20rem" : "0";
}

settingsButton.addEventListener("click", () => {
  setSettingsOpen(settingsSidebar.classList.contains("translate-x-full"));
});

closeSettingsButton.addEventListener("click", () => setSettingsOpen(false));

// Close when clicking outside the sidebar
document.addEventListener("click", (event) => {
  const isOutside = !settingsSidebar.contains(event.target) && !settingsButton.contains(event.target);
  if (isOutside) setSettingsOpen(false);
});

// Fonts
function setFont(font) {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add(`font-${font}`);

  fontOptions.forEach((option) => {
    const isActive = option.dataset.font === font;
    swapClasses(option, isActive, activeFontClasses, inactiveFontClasses);
    option.setAttribute("aria-checked", isActive);
  });

  localStorage.setItem("font", font);
}

fontOptions.forEach((option) => {
  option.addEventListener("click", () => setFont(option.dataset.font));
});

// Colors
themeColors.forEach((color, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.title = color.name;
  button.className =
    "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
  button.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary})`;
  button.addEventListener("click", () => setColor(index));
  colorsGrid.appendChild(button);
});

function setColor(index) {
  const color = themeColors[index];
  const root = document.documentElement.style;

  root.setProperty("--color-primary", color.primary);
  root.setProperty("--color-secondary", color.secondary);
  root.setProperty("--color-accent", color.accent);

  colorsGrid.querySelectorAll("button").forEach((button, i) => {
    swapClasses(button, i === index, activeColorClasses, []);
  });

  localStorage.setItem("color", index);
}

// Reset
resetButton.addEventListener("click", () => {
  setFont("tajawal");
  setColor(0);
  setSettingsOpen(false);
});

setFont(localStorage.getItem("font") || "tajawal");
setColor(Number(localStorage.getItem("color")) || 0);

// ============ 6. Scroll to top button ============
const scrollTopButton = document.getElementById("scroll-to-top");

function toggleScrollTopButton() {
  const isVisible = window.scrollY > 300;
  swapClasses(scrollTopButton, isVisible, ["opacity-100", "visible"], ["opacity-0", "invisible"]);
}

scrollTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ============ On scroll ============
window.addEventListener("scroll", () => {
  updateActiveLink();
  toggleScrollTopButton();
});

updateActiveLink();
toggleScrollTopButton();
