const pageLoader = document.querySelector(".page-loader");
if (pageLoader && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const minimumLoaderDuration = 3000;
  const loaderStartedAt = performance.now();
  document.documentElement.classList.add("is-loading");
  const dismissLoader = () => {
    const remainingDuration = Math.max(
      0,
      minimumLoaderDuration - (performance.now() - loaderStartedAt),
    );
    window.setTimeout(() => document.documentElement.classList.remove("is-loading"), remainingDuration);
  };
  if (document.readyState === "complete") {
    dismissLoader();
  } else {
    window.addEventListener("load", dismissLoader, { once: true });
  }
}

let menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (navigation && !navigation.id) {
  navigation.id = "primary-navigation";
}

if (navigation && !menuToggle) {
  const header = navigation.closest(".site-header");
  if (header) {
    menuToggle = document.createElement("button");
    menuToggle.className = "menu-toggle";
    menuToggle.type = "button";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-controls", navigation.id);
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.innerHTML = "<span></span><span></span>";
    header.insertBefore(menuToggle, navigation);
  }
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.querySelector("#current-year").textContent = new Date().getFullYear();

const requestForm = document.querySelector("#request-form");
if (requestForm) {
  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = `Cyberlensgroup consultation: ${formData.get("service")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Reply email: ${formData.get("email")}`,
      `Service requested: ${formData.get("service")}`,
      "",
      `Message: ${formData.get("message")}`,
    ].join("\n");
    const mailto = `mailto:Cyberlensgroup@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const feedback = document.querySelector("#request-feedback");
    if (feedback) {
      feedback.textContent =
        "Your email app should open with a draft. Review it and press Send there; this website does not send or store your request.";
    }
    window.location.href = mailto;
  });
}
