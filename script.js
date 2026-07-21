document.addEventListener("DOMContentLoaded", () => {
  const bootScreen = document.getElementById("bootScreen");
  const bootLog = document.getElementById("bootLog");
  const bootProgress = document.getElementById("bootProgress");
  const skipBoot = document.getElementById("skipBoot");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const logs = [
    "Connexion au nœud SK-001...",
    "Chargement du profil numérique...",
    "Synchronisation des modules DevOps, Data et IA...",
    "Connexion au réseau GBIS...",
    "Système opérationnel."
  ];

  function finishBoot() {
    bootScreen?.classList.add("is-done");
    document.body.style.overflow = "";
  }

  if (!reduceMotion && bootScreen && bootLog && bootProgress) {
    document.body.style.overflow = "hidden";
    let index = 0;
    const timer = setInterval(() => {
      const line = document.createElement("p");
      line.textContent = "> " + logs[index];
      bootLog.appendChild(line);
      bootProgress.style.width = ((index + 1) / logs.length) * 100 + "%";
      index++;
      if (index >= logs.length) {
        clearInterval(timer);
        setTimeout(finishBoot, 650);
      }
    }, 520);
  } else {
    finishBoot();
  }

  skipBoot?.addEventListener("click", finishBoot);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  menuToggle?.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  mobileNav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    });
  });
});
