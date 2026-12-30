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

const mainContent = document.querySelector("main");
if (mainContent && !document.querySelector("#contact")) {
  mainContent.insertAdjacentHTML("beforeend", `
    <section class="contact-section" id="contact">
      <div class="contact-orb contact-orb-one" aria-hidden="true"></div>
      <div class="contact-orb contact-orb-two" aria-hidden="true"></div>
      <div class="contact-content reveal">
        <p class="eyebrow eyebrow-light"><span class="eyebrow-dot"></span> YOUR NEXT STEP STARTS HERE</p>
        <h2>Let’s make your<br /><span>digital world safer.</span></h2>
        <p>Reach out directly through the channel that works best for you. We’ll point you toward responsible, authorized support.</p>
        <div class="contact-options" aria-label="Contact Cyberlensgroup">
          <a class="contact-method" href="mailto:Cyberlens.group.support@gmail.com">
            <span class="contact-method-icon icon-email" aria-hidden="true">@</span>
            <span class="contact-method-copy"><strong>Email</strong><small>Send us an email</small></span>
            <span class="method-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="contact-method" href="sms:+13054646467">
            <span class="contact-method-icon icon-phone" aria-hidden="true">☎</span>
            <span class="contact-method-copy"><strong>Text</strong><small>Text our team</small></span>
            <span class="method-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="contact-method" href="https://wa.me/13054646467" target="_blank" rel="noopener noreferrer">
            <span class="contact-method-icon icon-whatsapp" aria-hidden="true">WA</span>
            <span class="contact-method-copy"><strong>WhatsApp</strong><small>Message our team</small></span>
            <span class="method-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="contact-method" href="https://signal.me/#p/+13054646467" target="_blank" rel="noopener noreferrer">
            <span class="contact-method-icon icon-signal" aria-hidden="true">S</span>
            <span class="contact-method-copy"><strong>Signal</strong><small>Message our team</small></span>
            <span class="method-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="contact-method" href="https://t.me/+13054646467" target="_blank" rel="noopener noreferrer">
            <span class="contact-method-icon icon-telegram" aria-hidden="true">TG</span>
            <span class="contact-method-copy"><strong>Telegram</strong><small>Message our team</small></span>
            <span class="method-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <form class="request-form" id="request-form">
          <div class="request-form-heading">
            <h3>Request a consultation</h3>
            <p>Select the lawful support you’re looking for and we’ll prepare an email draft.</p>
          </div>
          <label>
            <span>Your name</span>
            <input type="text" name="name" autocomplete="name" placeholder="Name" required />
          </label>
          <label>
            <span>Email address</span>
            <input type="email" name="email" autocomplete="email" placeholder="you@example.com" required />
          </label>
          <label class="request-service">
            <span>Service requested</span>
            <select name="service" required>
              <option value="" selected disabled>Choose a service</option>
              <option>Recover a social media account I own</option>
              <option>Cryptocurrency or digital asset recovery</option>
              <option>Support with blackmail or sextortion</option>
              <option>Check my own device or vehicle for unwanted tracking</option>
              <option>General digital safety guidance</option>
            </select>
          </label>
          <label class="request-message">
            <span>How can we help?</span>
            <textarea name="message" rows="3" maxlength="1000" placeholder="Briefly describe your concern." required></textarea>
          </label>
          <button type="submit" class="button button-primary request-submit">Continue in email <span aria-hidden="true">↗</span></button>
          <p class="request-privacy">This opens a prefilled email draft; the website does not send or store your request. Never include passwords, recovery phrases, verification codes, or sensitive identification or financial details.</p>
          <p class="request-feedback" id="request-feedback" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  `);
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
    const mailto = `mailto:Cyberlens.group.support@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const feedback = document.querySelector("#request-feedback");
    if (feedback) {
      feedback.textContent =
        "Your email app should open with a draft. Review it and press Send there; this website does not send or store your request.";
    }
    window.location.href = mailto;
  });
}
