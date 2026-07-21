(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const html = document.documentElement;
  let language = localStorage.getItem("sk-lang") || "fr";

  const applyLanguage = () => {
    html.lang = language;
    $$("[data-fr][data-en]").forEach(el => el.textContent = el.dataset[language]);
    $("#langBtn").textContent = language === "fr" ? "EN" : "FR";
  };
  applyLanguage();

  $("#langBtn").addEventListener("click", () => {
    language = language === "fr" ? "en" : "fr";
    localStorage.setItem("sk-lang", language);
    applyLanguage();
  });

  const savedTheme = localStorage.getItem("sk-theme");
  if(savedTheme) html.dataset.theme = savedTheme;
  $("#themeBtn").addEventListener("click", () => {
    html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("sk-theme", html.dataset.theme);
  });

  const header = $("#header"), progress = $("#progress");
  addEventListener("scroll", () => {
    header.classList.toggle("scrolled", scrollY > 20);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max ? scrollY / max * 100 : 0) + "%";
  }, {passive:true});

  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add("visible"); observer.unobserve(e.target); }
  }), {threshold:.12});
  $$(".reveal").forEach(el => observer.observe(el));
  setTimeout(() => $$(".reveal").forEach(el => el.classList.add("visible")), 1800);

  const glow = $("#cursorGlow");
  addEventListener("pointermove", e => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  }, {passive:true});

  $$(".tilt").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      card.style.transform = `perspective(1000px) rotateY(${x*7}deg) rotateX(${-y*7}deg)`;
    });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  });

  $("#menuBtn").addEventListener("click", () => $("#nav").classList.toggle("open"));
  $$("#nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));

  const cases = {
    clientflow: {
      tag:"APPLICATION MÉTIER · CRM", title:"GBIS ClientFlow",
      lead:"Centraliser la relation client des petites et moyennes entreprises dans une interface simple.",
      problem:"De nombreuses PME suivent encore leurs prospects dans des cahiers, des fichiers dispersés ou des conversations WhatsApp. L’information se perd et les relances deviennent difficiles.",
      solution:"Un CRM léger centré sur les besoins essentiels : clients, prospects, opportunités, tâches, recherche et tableau de bord.",
      tech:"HTML, CSS, JavaScript, LocalStorage, Google Apps Script",
      result:"Un prototype démontrable, responsive et déployable gratuitement, conçu pour évoluer ensuite vers une base de données et une authentification.",
      steps:["Découverte","Architecture","Prototype","Tests"]
    },
    dashboard: {
      tag:"DATA & BUSINESS INTELLIGENCE", title:"Business Pulse",
      lead:"Transformer des données opérationnelles en informations immédiatement exploitables.",
      problem:"Les responsables reçoivent souvent des fichiers de reporting difficiles à comparer et trop lents à mettre à jour.",
      solution:"Un tableau de bord qui regroupe ventes, opérations, objectifs et alertes dans une lecture visuelle unique.",
      tech:"Power BI, Excel, SQL, Data modelling",
      result:"Une meilleure visibilité sur la performance et une base solide pour des décisions plus rapides.",
      steps:["Collecte","Nettoyage","Modélisation","Visualisation"]
    },
    agent: {
      tag:"AI AGENT · AUTOMATION", title:"GBIS Copilot",
      lead:"Un assistant expérimental pour guider les tâches et accélérer l’analyse d’informations.",
      problem:"Les collaborateurs passent beaucoup de temps à lire, résumer et transformer des informations répétitives.",
      solution:"Un agent conversationnel orienté métier capable d’expliquer un document, produire un résumé et proposer des actions.",
      tech:"LLM, Ollama, Prompt design, Workflow automation",
      result:"Une preuve de concept qui montre comment l’IA peut soutenir le travail sans remplacer la validation humaine.",
      steps:["Cadrage","Connaissances","Prompts","Évaluation"]
    }
  };

  const modal = $("#caseModal"), content = $("#caseContent");
  function openCase(key){
    const c = cases[key]; if(!c) return;
    content.innerHTML = `<div class="case-inner">
      <p class="kicker">${c.tag}</p><h2>${c.title}</h2>
      <div class="case-hero"><h3>${c.lead}</h3></div>
      <div class="case-grid">
        <div class="case-block"><h3>01 — Contexte & problème</h3><p>${c.problem}</p></div>
        <div class="case-block"><h3>02 — Solution</h3><p>${c.solution}</p></div>
        <div class="case-block"><h3>03 — Technologies</h3><p>${c.tech}</p></div>
        <div class="case-block"><h3>04 — Résultat</h3><p>${c.result}</p></div>
      </div>
      <div class="case-process">${c.steps.map((s,i)=>`<div><small>0${i+1}</small><b>${s}</b></div>`).join("")}</div>
    </div>`;
    modal.showModal();
  }
  $$("[data-open-case]").forEach(el => el.addEventListener("click", () => openCase(el.dataset.openCase)));
  $("[data-close-modal]").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if(e.target===modal) modal.close(); });

  const articles = {
    process:["Pourquoi une application métier doit commencer par le processus","Une application réussie ne commence pas par le choix d’un outil. Elle commence par l’observation du travail réel : qui fait quoi, avec quelles informations, à quel moment et pour prendre quelle décision. En cartographiant le processus avant de concevoir l’interface, on évite de numériser les inefficacités existantes. La technologie devient alors un moyen de simplifier le travail, réduire les erreurs et rendre l’information plus accessible."],
    devops:["Du code à la production","Déployer ne signifie pas seulement copier des fichiers sur un serveur. Une démarche DevOps structurée relie versionnement, tests, configuration, conteneurisation, automatisation et surveillance. Mon objectif actuel est de consolider cette chaîne afin de livrer des applications plus prévisibles, reproductibles et faciles à maintenir."],
    africa:["Construire des logiciels adaptés aux réalités locales","Un produit numérique destiné aux organisations africaines doit tenir compte de la connectivité, du coût des équipements, du niveau d’accompagnement, des habitudes de travail et de la maintenance disponible. La simplicité, le mode hors connexion, l’ergonomie mobile et la clarté des données ne sont pas des détails : ce sont des choix stratégiques."]
  };
  const articleModal=$("#articleModal"), articleContent=$("#articleContent");
  $$("[data-open-article]").forEach(btn => btn.addEventListener("click", () => {
    const a=articles[btn.dataset.openArticle];
    articleContent.innerHTML=`<p class="kicker">SEKOU KABA / JOURNAL</p><h2>${a[0]}</h2><p>${a[1]}</p>`;
    articleModal.showModal();
  }));
  $("[data-close-article]").addEventListener("click",()=>articleModal.close());
  articleModal.addEventListener("click",e=>{if(e.target===articleModal)articleModal.close()});

  const assistant=$("#assistant"), body=$("#assistantBody"), input=$("#assistantInput");
  $("#assistantLaunch").addEventListener("click",()=>{assistant.classList.toggle("open");assistant.setAttribute("aria-hidden",!assistant.classList.contains("open"));});
  $("#assistantClose").addEventListener("click",()=>assistant.classList.remove("open"));
  function answer(q){
    const s=q.toLowerCase();
    if(s.includes("compét")||s.includes("skill")) return "Sekou travaille sur le développement web, les applications métiers, les bases de données, la BI, le DevOps, le No-Code et les agents IA.";
    if(s.includes("gbis")) return "GBIS signifie Guinea Business Innovation Solutions. La vision est de créer des logiciels et services de transformation digitale adaptés aux organisations africaines.";
    if(s.includes("dispo")||s.includes("contact")) return "Sekou est ouvert aux collaborations, projets numériques et opportunités professionnelles. Utilisez la section Contact pour préparer un email.";
    if(s.includes("formation")||s.includes("miage")) return "Sekou est diplômé en MIAGE, une formation qui relie informatique, gestion et systèmes d’information.";
    return "Je peux vous renseigner sur ses compétences, sa formation, GBIS, ses projets ou sa disponibilité.";
  }
  function send(q){
    if(!q.trim())return;
    body.insertAdjacentHTML("beforeend",`<div class="user-msg">${q.replace(/[<>]/g,"")}</div>`);
    setTimeout(()=>{body.insertAdjacentHTML("beforeend",`<div class="bot-msg">${answer(q)}</div>`);body.scrollTop=body.scrollHeight},350);
    body.scrollTop=body.scrollHeight;
  }
  $("#assistantForm").addEventListener("submit",e=>{e.preventDefault();send(input.value);input.value=""});
  $$(".quick-prompts button").forEach(b=>b.addEventListener("click",()=>send(b.textContent)));

  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxOQmtmfronTLaZcGCT0HEcnvTNvlJLCLvRldZTWi4oX6YjW9Omk2vBMpp5t5uiqb7X3g/exec";

  $("#contactForm").addEventListener("submit", async e => {
    e.preventDefault();

    const form = e.currentTarget;
    const submitButton = form.querySelector('button[type="submit"]');
    const status = $("#formStatus");
    const data = Object.fromEntries(new FormData(form).entries());

    submitButton.disabled = true;
    submitButton.textContent = language === "fr" ? "Envoi en cours…" : "Sending…";
    status.textContent = "";

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data)
      });

      status.textContent = language === "fr"
        ? "Message envoyé avec succès. Merci !"
        : "Message sent successfully. Thank you!";
      form.reset();
    } catch (error) {
      console.error("Erreur formulaire :", error);
      status.textContent = language === "fr"
        ? "L’envoi a échoué. Vérifiez votre connexion puis réessayez."
        : "Sending failed. Check your connection and try again.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = language === "fr"
        ? "Envoyer le message"
        : "Send message";
    }
  });

  if("serviceWorker" in navigator && location.protocol.startsWith("http")){
    addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
  }
})();