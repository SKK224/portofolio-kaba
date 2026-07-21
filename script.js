document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const menuButton = document.getElementById("menuButton");
  const mobileNav = document.getElementById("mobileNav");

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;

    if (progress) progress.style.width = `${percent}%`;
    header?.classList.toggle("is-scrolled", scrollTop > 20);
  }

  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  menuButton?.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  if (!reduceMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
  } else {
    document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
    });
  });

  // ==========================================================
  // GOOGLE APPS SCRIPT
  // Colle ici l’URL de ton application Web qui se termine par /exec.
  // ==========================================================
  const GOOGLE_SCRIPT_URL = "COLLE_ICI_TON_URL_GOOGLE_APPS_SCRIPT";

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitButton = document.getElementById("submitButton");

  contactForm?.addEventListener("submit", async event => {
    event.preventDefault();

    if (!GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/macros/s/")) {
      formStatus.textContent = "Le formulaire doit encore être connecté à Google Apps Script.";
      formStatus.className = "form-status is-error";
      return;
    }

    const formData = new FormData(contactForm);

    if (String(formData.get("website") || "").trim()) return;

    submitButton.disabled = true;
    submitButton.textContent = "Envoi en cours…";
    formStatus.textContent = "";

    try {
      const payload = new URLSearchParams();
      formData.forEach((value, key) => payload.append(key, String(value)));

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
        },
        body: payload.toString()
      });

      contactForm.reset();
      formStatus.textContent = "Message envoyé avec succès.";
      formStatus.className = "form-status is-success";
    } catch (error) {
      console.error(error);
      formStatus.textContent = "Une erreur est survenue. Réessaie dans quelques instants.";
      formStatus.className = "form-status is-error";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Envoyer le message";
    }
  });
});
