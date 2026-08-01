
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const root=document.documentElement;
let language=localStorage.getItem("sk-lang")||"fr";
let theme=localStorage.getItem("sk-theme")||"light";

// Traductions de secours V6.4 pour les anciens contenus sans attributs data-fr/data-en.
const autoTranslations={
  "ERREUR 404":"404 ERROR","ADMINISTRATION LOCALE":"LOCAL ADMINISTRATION","Code local":"Local code","Ouvrir":"Open",
  "PROJETS":"PROJECTS","RESSOURCES":"RESOURCES","PROGRESSION":"PROGRESS","Checklist de publication":"Publishing checklist",
  "Enregistrer localement":"Save locally","Important":"Important","Lire la documentation →":"Read the documentation →",
  "Pour un véritable espace administrateur sécurisé, il faudra ajouter une authentification et un backend. La version actuelle reste volontairement gratuite et statique.":"A secure administration area will require authentication and a backend. The current version intentionally remains free and static.",
  "07 / ASK SK":"07 / ASK SK","PROJET 01 · EDTECH":"PROJECT 01 · EDTECH","PROJET 02 · CRM":"PROJECT 02 · CRM","PROJET 03 · OPERATIONS":"PROJECT 03 · OPERATIONS",
  "Un CRM simple pour aider les petites entreprises à suivre leurs prospects, clients et prochaines actions.":"A simple CRM helping small businesses track prospects, customers and next actions.",
  "Un prototype d’application de gestion scolaire conçu pour centraliser les opérations essentielles d’un établissement.":"A school management application prototype designed to centralise a school's essential operations.",
  "Un tableau de bord pour suivre les incidents, les responsabilités, les délais et les indicateurs opérationnels.":"A dashboard for tracking incidents, responsibilities, deadlines and operational indicators.",
  "STATUT":"STATUS","Prototype conceptuel":"Concept prototype","Prototype fonctionnel en préparation":"Functional prototype in preparation","TYPE":"TYPE","Prototype portfolio":"Portfolio prototype","DONNÉES":"DATA","100 % fictives":"100% fictional",
  "LE PROBLÈME":"THE PROBLEM","UTILISATEURS":"USERS","FONCTIONNALITÉS":"FEATURES","STACK ENVISAGÉE":"PLANNED STACK","CONFIDENTIALITÉ":"PRIVACY",
  "Les informations commerciales sont souvent dispersées entre WhatsApp, carnets et fichiers Excel, ce qui provoque des oublis de relance.":"Business information is often scattered across WhatsApp, notebooks and Excel files, leading to missed follow-ups.",
  "Dirigeants, commerciaux, responsables clientèle et assistants.":"Business owners, sales representatives, customer managers and assistants.",
  "De nombreuses écoles utilisent encore des cahiers, des fichiers séparés et des échanges WhatsApp pour suivre les élèves, les paiements et les résultats.":"Many schools still use notebooks, separate files and WhatsApp conversations to track students, payments and results.",
  "Direction, administration, comptabilité, enseignants et parents selon les autorisations.":"Management, administration, accounting, teachers and parents according to their permissions.",
  "Sans outil central, les incidents et actions correctives deviennent difficiles à suivre, surtout lorsque plusieurs équipes interviennent.":"Without a central tool, incidents and corrective actions become difficult to track, especially when several teams are involved.",
  "Responsables opérationnels, superviseurs, coordinateurs et direction.":"Operations managers, supervisors, coordinators and management.",
  "Prospects et clients":"Prospects and customers","Pipeline commercial":"Sales pipeline","Historique des échanges":"Interaction history","Relances et tâches":"Follow-ups and tasks","Opportunités":"Opportunities","Indicateurs commerciaux":"Sales indicators",
  "Inscriptions et dossiers des élèves":"Student enrolment and records","Classes et enseignants":"Classes and teachers","Paiements et échéances":"Payments and deadlines","Notes, bulletins et absences":"Grades, report cards and absences","Rôles et permissions":"Roles and permissions","Rapports synthétiques":"Summary reports",
  "Déclaration d’incident":"Incident reporting","Priorité et statut":"Priority and status","Responsable assigné":"Assigned owner","Échéances":"Deadlines","Historique des actions":"Action history","Tableaux de bord":"Dashboards",
  "Aucune information réelle d’une école, d’un client ou d’un ancien employeur n’est utilisée dans cette démonstration.":"No real information from a school, customer or former employer is used in this demonstration.",
  "Utilisateurs":"Users","Rapports":"Reports","Paramètres":"Settings","Vue d’ensemble":"Overview","Nouveau":"New","ACTIFS":"ACTIVE","EN COURS":"IN PROGRESS","TAUX":"RATE","Nom":"Name","Statut":"Status","Responsable":"Owner","Actif":"Active","En cours":"In progress","Terminé":"Completed","Utilisateur Test":"Test User",
  "11 / DÉMONSTRATIONS":"11 / DEMONSTRATIONS","Entreprise Alpha":"Alpha Company","Projet Kankan":"Kankan Project","PME Conakry":"Conakry SME","Gagné":"Won","INCIDENTS":"INCIDENTS","RÉSOLUS":"RESOLVED",
  "10 / TÉLÉCHARGEMENTS":"10 / DOWNLOADS","CV de Sekou Kaba":"Sekou Kaba's résumé","MODÈLE":"TEMPLATE","Fiche de cadrage projet":"Project scoping sheet",
  "02 / EXPÉRIENCES":"02 / EXPERIENCE","MINISTÈRE DE LA FONCTION PUBLIQUE":"MINISTRY OF PUBLIC SERVICE","Systèmes d’information":"Information systems","Support":"Support","Digitalisation":"Digitalisation","CR18 · PROJET FERROVIAIRE":"CR18 · RAILWAY PROJECT","Reporting":"Reporting","Coordination":"Coordination","Gestion d’incidents":"Incident management",
  "GBIS / SERVICES":"GBIS / SERVICES","Diagnostic":"Assessment","Analyse des processus, irritants et priorités.":"Analysis of processes, pain points and priorities.","Prototype":"Prototype","Création rapide d’une première solution testable.":"Rapid creation of a first testable solution.","Déploiement":"Deployment","Mise en ligne, documentation et accompagnement des utilisateurs.":"Launch, documentation and user support.","Amélioration":"Improvement","Mesure des résultats et évolution continue.":"Results measurement and continuous improvement.",
  "GBIS / SOLUTIONS":"GBIS / SOLUTIONS","CRM simple pour prospects, clients, opportunités et relances.":"Simple CRM for prospects, customers, opportunities and follow-ups.","Suivi des demandes, incidents, tâches et responsabilités.":"Tracking requests, incidents, tasks and responsibilities.","Tableaux de bord et indicateurs pour la prise de décision.":"Dashboards and indicators for decision-making.","Collecte structurée des données et automatisation des notifications.":"Structured data collection and automated notifications.",
  "GBIS / VISION":"GBIS / VISION","Proximité":"Local understanding","Comprendre le contexte, les pratiques et les contraintes réelles.":"Understand the real context, practices and constraints.","Simplicité":"Simplicity","Créer des outils accessibles et faciles à adopter.":"Create accessible tools that are easy to adopt.","Évolution":"Evolution","Commencer par un besoin prioritaire puis faire grandir la solution.":"Start with one priority need, then grow the solution.","Simplifier.":"Simplify.",
  "06 / JOURNAL":"06 / JOURNAL","TRANSFORMATION DIGITALE · 6 MIN":"DIGITAL TRANSFORMATION · 6 MIN","Lire l’article →":"Read article →","APPLICATIONS MÉTIERS · 5 MIN":"BUSINESS APPLICATIONS · 5 MIN","STRATÉGIE · 7 MIN":"STRATEGY · 7 MIN",
  "EDTECH · PROTOTYPE":"EDTECH · PROTOTYPE","UX · Modèle de données · Confidentialité · Démonstration":"UX · Data model · Privacy · Demonstration","CRM · PROTOTYPE":"CRM · PROTOTYPE","Workflow · Automatisation · Tableau de bord · Démonstration":"Workflow · Automation · Dashboard · Demonstration","OPÉRATIONS · PROTOTYPE":"OPERATIONS · PROTOTYPE","Suivi · Responsabilités · Indicateurs · Démonstration":"Tracking · Responsibilities · Indicators · Demonstration",
  "09 / RESSOURCES":"09 / RESOURCES","GUIDE":"GUIDE","Diagnostic digital express":"Express digital assessment","Accéder →":"Open →","CHECKLIST":"CHECKLIST","Lancement d’une application métier":"Launching a business application",
  "04 / COMPÉTENCES":"04 / SKILLS","Data & BI":"Data & BI","DevOps":"DevOps","Git · GitHub · Docker · Déploiement · Serveurs":"Git · GitHub · Docker · Deployment · Servers"
};
const originalTextNodes=new WeakMap();
const pageTitles={
  "Page introuvable — Sekou Kaba":"Page not found — Sekou Kaba","Profil — Sekou Kaba":"Profile — Sekou Kaba",
  "Dashboard administrateur — Sekou Kaba":"Admin dashboard — Sekou Kaba","Démonstrations — Sekou Kaba":"Demonstrations — Sekou Kaba",
  "Téléchargements — Sekou Kaba":"Downloads — Sekou Kaba","Expériences — Sekou Kaba":"Experience — Sekou Kaba",
  "Projets — Sekou Kaba":"Projects — Sekou Kaba","Ressources — Sekou Kaba":"Resources — Sekou Kaba","Compétences — Sekou Kaba":"Skills — Sekou Kaba",
  "Sekou Kaba — Applications métiers et transformation digitale":"Sekou Kaba — Business applications and digital transformation"
};
const originalPageTitle=document.title;
const autoAltTranslations={
  "Illustration de ressources numériques, guides et processus":"Illustration of digital resources, guides and processes",
  "Présentation visuelle GBIS":"GBIS visual presentation","Sekou Kaba en tenue professionnelle":"Sekou Kaba in professional attire",
  "Sekou Kaba observant l'extérieur":"Sekou Kaba looking outside","Portrait professionnel de Sekou Kaba":"Professional portrait of Sekou Kaba",
  "Sekou Kaba travaillant sur un ordinateur":"Sekou Kaba working on a computer",
  "Illustration des projets SchoolFlow, ClientFlow et Operations Pulse":"Illustration of the SchoolFlow, ClientFlow and Operations Pulse projects",
  "Illustration de services numériques, automatisation et tableaux de bord":"Illustration of digital services, automation and dashboards"
};
const originalAlts=new WeakMap();
function applyAutomaticTranslations(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
    const parent=node.parentElement;
    if(!parent || ["SCRIPT","STYLE","NOSCRIPT"].includes(parent.tagName) || (parent.hasAttribute("data-fr")&&parent.hasAttribute("data-en"))) continue;
    const current=node.nodeValue.trim();
    if(!current) continue;
    if(!originalTextNodes.has(node)) originalTextNodes.set(node,current);
    const original=originalTextNodes.get(node);
    const translated=language==="en"?(autoTranslations[original]||original):original;
    node.nodeValue=node.nodeValue.replace(current,translated);
  }
}

function applyTheme(){
  root.dataset.theme=theme;
  $("#themeToggle").textContent=theme==="light"?"◐":"☀";
  localStorage.setItem("sk-theme",theme);
}
function applyLanguage(){
  root.lang=language;
  $$("[data-fr][data-en]").forEach(el=>el.textContent=el.dataset[language]);

  $$("[data-aria-label-fr][data-aria-label-en]").forEach(el=>{
    el.setAttribute("aria-label", language==="fr" ? el.dataset.ariaLabelFr : el.dataset.ariaLabelEn);
  });
  $$("[data-placeholder-fr][data-placeholder-en]").forEach(el=>{
    el.setAttribute("placeholder", language==="fr" ? el.dataset.placeholderFr : el.dataset.placeholderEn);
  });
  $$("[data-title-fr][data-title-en]").forEach(el=>{
    el.setAttribute("title", language==="fr" ? el.dataset.titleFr : el.dataset.titleEn);
  });
  $$("[data-alt-fr][data-alt-en]").forEach(el=>{
    el.setAttribute("alt", language==="fr" ? el.dataset.altFr : el.dataset.altEn);
  });
  $$('img[alt]:not([data-alt-fr])').forEach(img=>{
    if(!originalAlts.has(img)) originalAlts.set(img,img.getAttribute("alt"));
    const original=originalAlts.get(img);
    img.setAttribute("alt",language==="en"?(autoAltTranslations[original]||original):original);
  });

  $("#langToggle").textContent=language==="fr"?"EN":"FR";
  const input=$("#chatInput");
  if(input) input.placeholder=language==="fr"?"Écrivez votre question…":"Type your question…";
  const popupInput=$("#askskPopupInput");
  if(popupInput) popupInput.placeholder=language==="fr"?"Écrivez votre question…":"Type your question…";
  applyAutomaticTranslations();
  document.title=language==="en"?(pageTitles[originalPageTitle]||originalPageTitle):originalPageTitle;
  $$('[aria-label="Envoyer"], [aria-label="Send"]').forEach(el=>el.setAttribute("aria-label",language==="fr"?"Envoyer":"Send"));
  localStorage.setItem("sk-lang",language);
}
applyTheme(); applyLanguage();

// Ajoute un visuel éditorial aux pages secondaires qui n'en possèdent pas.
const supplementalVisuals={
  "skills.html":"gbis-digital-skills.webp","experience.html":"gbis-digital-skills.webp","admin.html":"gbis-digital-skills.webp",
  "downloads.html":"gbis-resources-hero.webp","journal.html":"gbis-resources-hero.webp","demo.html":"gbis-projects-hero.webp",
  "gbis-services.html":"gbis-services-hero.webp","gbis-solutions.html":"gbis-projects-hero.webp","gbis-vision.html":"gbis-digital-skills.webp",
  "assistant.html":"gbis-digital-skills.webp","contact.html":"gbis-services-hero.webp"
};
const currentFile=location.pathname.split("/").pop()||"index.html";
const supplementalImage=supplementalVisuals[currentFile];
if(supplementalImage){
  const hero=$("main .page-hero, main .gbis-hero");
  if(hero){
    const figure=document.createElement("figure");
    figure.className="supplemental-visual reveal reveal-v63";
    figure.innerHTML=`<img src="assets/images/${supplementalImage}" alt="" loading="lazy" decoding="async">`;
    hero.insertAdjacentElement("afterend",figure);
  }
}

$("#themeToggle")?.addEventListener("click",()=>{theme=theme==="light"?"dark":"light";applyTheme()});
$("#langToggle")?.addEventListener("click",()=>{language=language==="fr"?"en":"fr";applyLanguage()});
$("#menuToggle")?.addEventListener("click",()=>{
  const open=document.body.classList.toggle("menu-open");
  $("#menuPanel").setAttribute("aria-hidden",String(!open));
});
$$(".menu-panel a").forEach(a=>a.addEventListener("click",()=>document.body.classList.remove("menu-open")));

addEventListener("scroll",()=>{
  const h=document.documentElement.scrollHeight-innerHeight;
  $("#pageProgress").style.width=(h?scrollY/h*100:0)+"%";
},{passive:true});

const animatedSelectors=[
  ".visual-hero", ".v5-section-head", ".v5-service-card", ".v5-project-card",
  ".v5-story", ".v5-gbis", ".v5-contact-cta", ".v42-project-row",
  ".case-panel", ".case-card", ".service-card", ".article-card",
  ".timeline-item", ".skill-group", ".profile-layout", ".contact-layout"
];
$$(animatedSelectors.join(",")).forEach((el,index)=>{
  el.classList.add("reveal","reveal-v63");
  el.style.setProperty("--reveal-delay",`${Math.min(index%4,3)*70}ms`);
});
const revealItems=$$(".reveal");
if("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}
  }),{threshold:.05,rootMargin:"0px 0px 120px 0px"});
  revealItems.forEach(el=>observer.observe(el));
  setTimeout(()=>revealItems.forEach(el=>el.classList.add("visible")),1200);
}else{
  revealItems.forEach(el=>el.classList.add("visible"));
}

// Mouvement de profondeur discret sur les grandes illustrations (souris uniquement).
if(matchMedia("(hover:hover) and (pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches){
  $$(".visual-hero").forEach(hero=>{
    hero.addEventListener("pointermove",event=>{
      const rect=hero.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      hero.style.setProperty("--tilt-x",`${(-y*2.2).toFixed(2)}deg`);
      hero.style.setProperty("--tilt-y",`${(x*2.2).toFixed(2)}deg`);
      hero.style.setProperty("--glow-x",`${((x+.5)*100).toFixed(1)}%`);
      hero.style.setProperty("--glow-y",`${((y+.5)*100).toFixed(1)}%`);
    });
    hero.addEventListener("pointerleave",()=>{
      hero.style.setProperty("--tilt-x","0deg");
      hero.style.setProperty("--tilt-y","0deg");
      hero.style.setProperty("--glow-x","75%");
      hero.style.setProperty("--glow-y","25%");
    });
  });
}

$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  $$(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  const f=btn.dataset.filter;
  $$(".case-card").forEach(card=>card.classList.toggle("hidden",f!=="all"&&card.dataset.category!==f));
}));

const articles={
  pme:{
    fr:`<p class="eyebrow">TRANSFORMATION DIGITALE</p><h1>Pourquoi les PME guinéennes ont besoin d’outils numériques simples</h1><p>La digitalisation ne consiste pas à acheter le logiciel le plus complexe. Elle commence par une question simple : quel problème fait perdre le plus de temps chaque semaine ?</p><p>Une PME peut déjà progresser en centralisant ses clients, ses ventes ou ses demandes dans un espace unique. L’objectif est d’éviter les doubles saisies, les informations perdues et les décisions prises sans données fiables.</p><p>Une bonne première solution doit être facile à apprendre, adaptée aux habitudes de l’équipe et suffisamment souple pour évoluer.</p>`,
    en:`<p class="eyebrow">DIGITAL TRANSFORMATION</p><h1>Why Guinean SMEs need simple digital tools</h1><p>Digitalisation is not about buying the most complex software. It starts with one simple question: which problem wastes the most time every week?</p><p>An SME can already improve by centralising customers, sales or requests in one place. The goal is to avoid duplicate entry, lost information and decisions made without reliable data.</p><p>A good first solution must be easy to learn, adapted to the team's habits and flexible enough to evolve.</p>`
  },
  app:{
    fr:`<p class="eyebrow">APPLICATIONS MÉTIERS</p><h1>Qu’est-ce qu’une application métier ?</h1><p>Une application métier est un outil conçu autour d’un processus précis d’une organisation. Elle peut servir à gérer les clients, les stocks, les dossiers, les opérations ou les rapports.</p><p>Contrairement à un outil généraliste, elle utilise le vocabulaire, les étapes et les règles du métier concerné.</p><p>Sa valeur vient de sa capacité à réduire les erreurs, accélérer le traitement et rendre l’information plus visible.</p>`,
    en:`<p class="eyebrow">BUSINESS APPLICATIONS</p><h1>What is a business application?</h1><p>A business application is a tool designed around a specific organisational process. It can manage customers, inventory, files, operations or reports.</p><p>Unlike a general-purpose tool, it uses the vocabulary, steps and rules of the relevant business activity.</p><p>Its value comes from reducing errors, speeding up processing and making information more visible.</p>`
  },
  start:{
    fr:`<p class="eyebrow">STRATÉGIE</p><h1>Comment démarrer la transformation digitale d’une entreprise</h1><p>La première étape est d’observer le travail réel : qui fait quoi, avec quelles informations et où se produisent les blocages ?</p><p>Il faut ensuite choisir un seul processus prioritaire, définir un résultat mesurable et construire un prototype simple.</p><p>Après quelques semaines d’utilisation, les retours permettent d’améliorer la solution avant de l’étendre.</p>`,
    en:`<p class="eyebrow">STRATEGY</p><h1>How to start a company's digital transformation</h1><p>The first step is to observe real work: who does what, with which information and where do bottlenecks occur?</p><p>Then choose one priority process, define a measurable outcome and build a simple prototype.</p><p>After a few weeks of use, feedback can improve the solution before it expands.</p>`
  }
};
$$(".article-open").forEach(btn=>btn.addEventListener("click",()=>{
  $("#articleContent").innerHTML=articles[btn.dataset.article][language];
  $("#articleModal").classList.add("open");$("#articleModal").setAttribute("aria-hidden","false");
}));
$$("[data-close-modal]").forEach(el=>el.addEventListener("click",()=>{
  $("#articleModal")?.classList.remove("open");$("#articleModal")?.setAttribute("aria-hidden","true");
}));

const answers={
  profile:{
    fr:"Sekou Kaba est un professionnel guinéen diplômé en MIAGE. Son profil relie informatique, gestion, opérations et transformation digitale.",
    en:"Sekou Kaba is a Guinean professional with a MIAGE degree. His profile connects IT, management, operations and digital transformation."
  },
  skills:{
    fr:"Ses compétences couvrent le développement web, les applications no-code, Excel et la data, Git/Docker, l’analyse des processus et la gestion de projet.",
    en:"His skills include web development, no-code applications, Excel and data, Git/Docker, process analysis and project management."
  },
  services:{
    fr:"Il propose des sites professionnels, des applications métiers no-code, des tableaux de bord Excel et un accompagnement à la transformation digitale.",
    en:"He offers professional websites, no-code business applications, Excel dashboards and digital transformation support."
  },
  gbis:{
    fr:"GBIS signifie Guinea Business Innovation Solutions. C’est un projet en construction destiné à créer des logiciels métiers adaptés aux organisations africaines.",
    en:"GBIS means Guinea Business Innovation Solutions. It is a developing venture aiming to create business software adapted to African organisations."
  },
  contact:{
    fr:"Vous pouvez utiliser la page Contact pour envoyer directement votre message. Il sera enregistré et transmis par email.",
    en:"You can use the Contact page to send your message directly. It will be recorded and forwarded by email."
  }
};
function addChat(text,type){
  const el=document.createElement("div");el.className="chat-message "+type;el.textContent=text;
  $("#chatWindow").append(el);$("#chatWindow").scrollTop=$("#chatWindow").scrollHeight;
}
function answerQuestion(key){
  addChat(answers[key]?.[language]||answers.profile[language],"bot");
}
$$("[data-question]").forEach(b=>b.addEventListener("click",()=>{
  addChat(b.dataset[language],"user");setTimeout(()=>answerQuestion(b.dataset.question),350);
}));
$("#chatForm")?.addEventListener("submit",e=>{
  e.preventDefault();const input=$("#chatInput"),q=input.value.trim();if(!q)return;
  addChat(q,"user");input.value="";
  const lower=q.toLowerCase();
  let key=lower.includes("gbis")?"gbis":lower.includes("comp")||lower.includes("skill")?"skills":lower.includes("service")?"services":lower.includes("contact")||lower.includes("email")?"contact":"profile";
  setTimeout(()=>answerQuestion(key),450);
});

$$("[data-topic]").forEach(b=>b.addEventListener("click",()=>{
  $("#subjectInput").value=b.dataset.topic;$("#subjectInput").focus();
}));

$("#contactForm")?.addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget,button=form.querySelector('button[type="submit"]'),status=$("#formStatus");
  const data=Object.fromEntries(new FormData(form).entries());
  button.disabled=true;button.textContent=language==="fr"?"Envoi en cours…":"Sending…";status.textContent="";
  try{
    await fetch(window.GOOGLE_SCRIPT_URL||"https://script.google.com/macros/s/AKfycbxOQmtmfronTLaZcGCT0HEcnvTNvlJLCLvRldZTWi4oX6YjW9Omk2vBMpp5t5uiqb7X3g/exec",{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(data)});
    status.textContent=language==="fr"?"Message envoyé avec succès. Merci !":"Message sent successfully. Thank you!";
    form.reset();
  }catch(error){
    console.error(error);status.textContent=language==="fr"?"L’envoi a échoué. Vérifiez votre connexion.":"Sending failed. Check your connection.";
  }finally{
    button.disabled=false;button.textContent=language==="fr"?"Envoyer le message":"Send message";
  }
});

if("serviceWorker" in navigator){
  let updateReloadStarted=false;
  addEventListener("load",async()=>{
    try{
      const registration=await navigator.serviceWorker.register("service-worker.js",{updateViaCache:"none"});
      await registration.update();
      setInterval(()=>registration.update().catch(()=>{}),60000);
      navigator.serviceWorker.addEventListener("controllerchange",()=>{
        if(updateReloadStarted)return;
        updateReloadStarted=true;
        location.reload();
      });
    }catch(error){
      console.warn("Mise à jour automatique indisponible.",error);
    }
  });
}


// ASK SK global widget
const globalAnswers = {
  profile: {
    fr: "Sekou Kaba est un professionnel guinéen diplômé en MIAGE. Son parcours relie informatique, gestion, opérations et transformation digitale.",
    en: "Sekou Kaba is a Guinean professional with a MIAGE degree. His background connects IT, management, operations and digital transformation."
  },
  projects: {
    fr: "Ses projets couvrent les applications métiers, les tableaux de bord, l’automatisation, les portfolios professionnels et le développement de GBIS.",
    en: "His projects cover business applications, dashboards, automation, professional portfolios and the development of GBIS."
  },
  services: {
    fr: "Il propose des sites professionnels, des applications métiers no-code, des tableaux de bord Excel et un accompagnement à la transformation digitale.",
    en: "He offers professional websites, no-code business applications, Excel dashboards and digital transformation support."
  },
  gbis: {
    fr: "GBIS signifie Guinea Business Innovation Solutions. C’est un projet technologique orienté vers les logiciels métiers adaptés aux organisations africaines.",
    en: "GBIS means Guinea Business Innovation Solutions. It is a technology venture focused on business software adapted to African organisations."
  },
  contact: {
    fr: "Utilisez la page Contact pour envoyer votre message directement. Il sera enregistré dans Google Sheets et transmis par email.",
    en: "Use the Contact page to send your message directly. It will be recorded in Google Sheets and forwarded by email."
  }
};

function addGlobalMessage(text, type){
  const box = $("#askskPopupMessages");
  if(!box) return;
  const el = document.createElement("div");
  el.className = "chat-message " + type;
  el.textContent = text;
  box.append(el);
  box.scrollTop = box.scrollHeight;
}

function resolveGlobalQuestion(text){
  const q = text.toLowerCase();
  if(q.includes("gbis")) return "gbis";
  if(q.includes("projet") || q.includes("project")) return "projects";
  if(q.includes("service")) return "services";
  if(q.includes("contact") || q.includes("email")) return "contact";
  return "profile";
}

function openAskSK(){
  const popup = $("#askskPopup");
  const launcher = $("#askskLauncher");
  if(!popup || !launcher) return;
  popup.classList.add("open");
  popup.setAttribute("aria-hidden","false");
  launcher.setAttribute("aria-expanded","true");
  setTimeout(()=>$("#askskPopupInput")?.focus(),180);
}

function closeAskSK(){
  const popup = $("#askskPopup");
  const launcher = $("#askskLauncher");
  if(!popup || !launcher) return;
  popup.classList.remove("open");
  popup.setAttribute("aria-hidden","true");
  launcher.setAttribute("aria-expanded","false");
}

$("#askskLauncher")?.addEventListener("click",()=>{
  $("#askskPopup")?.classList.contains("open") ? closeAskSK() : openAskSK();
});
$("#askskClose")?.addEventListener("click",closeAskSK);

$$("[data-global-question]").forEach(btn=>btn.addEventListener("click",()=>{
  const key = btn.dataset.globalQuestion;
  addGlobalMessage(btn.dataset[language] || btn.textContent.trim(), "user");
  setTimeout(()=>addGlobalMessage(globalAnswers[key][language], "bot"), 280);
}));

$("#askskPopupForm")?.addEventListener("submit",e=>{
  e.preventDefault();
  const input = $("#askskPopupInput");
  const q = input?.value.trim();
  if(!q) return;
  addGlobalMessage(q,"user");
  input.value="";
  const key = resolveGlobalQuestion(q);
  setTimeout(()=>addGlobalMessage(globalAnswers[key][language],"bot"),350);
});

document.addEventListener("keydown",e=>{
  if(e.key==="Escape") closeAskSK();
});

document.addEventListener("click",e=>{
  const widget=$("#askskWidget");
  if(widget && !widget.contains(e.target) && $("#askskPopup")?.classList.contains("open")){
    closeAskSK();
  }
});

const originalApplyLanguage = applyLanguage;
applyLanguage = function(){
  originalApplyLanguage();
  const input=$("#askskPopupInput");
  if(input) input.placeholder=language==="fr"?"Écrivez votre question…":"Type your question…";
};
applyLanguage();


// V4.1 animated counters
function animateCounter(el){
  const raw = el.textContent.trim();
  const match = raw.match(/(\d+)/);
  if(!match) return;
  const target = Number(match[1]);
  const prefix = raw.slice(0, match.index);
  const suffix = raw.slice(match.index + match[1].length);
  const start = performance.now();
  const duration = 900;
  function step(now){
    const progress = Math.min((now-start)/duration,1);
    const value = Math.round(target*(1-Math.pow(1-progress,3)));
    el.textContent = prefix + String(value).padStart(match[1].length,"0") + suffix;
    if(progress<1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
const counterObserver = new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){
    entry.target.classList.add("counter-number");
    animateCounter(entry.target);
    counterObserver.unobserve(entry.target);
  }
}),{threshold:.6});
$$(".stat-strip b").forEach(el=>counterObserver.observe(el));

// Local-only admin dashboard
const adminUnlock=$("#adminUnlock");
const adminLogin=$("#adminLogin");
const adminDashboard=$("#adminDashboard");
adminUnlock?.addEventListener("click",()=>{
  const code=$("#adminCode")?.value || "";
  if(code==="portfolio41"){
    adminLogin.hidden=true;
    adminDashboard.hidden=false;
    const saved=JSON.parse(localStorage.getItem("sk-admin-checklist")||"{}");
    $$("#adminForm input[type=checkbox]").forEach(i=>i.checked=Boolean(saved[i.name]));
    updateAdminProgress();
  } else {
    $("#adminLoginStatus").textContent=language==="fr"?"Code incorrect.":"Incorrect code.";
  }
});
function updateAdminProgress(){
  const boxes=$$("#adminForm input[type=checkbox]");
  if(!boxes.length)return;
  const done=boxes.filter(b=>b.checked).length;
  $("#metricProgress").textContent=Math.round(done/boxes.length*100)+"%";
}
$("#adminForm")?.addEventListener("submit",e=>{
  e.preventDefault();
  const data={};
  $$("#adminForm input[type=checkbox]").forEach(i=>data[i.name]=i.checked);
  localStorage.setItem("sk-admin-checklist",JSON.stringify(data));
  updateAdminProgress();
});


// V4.2 ASK SK contextual assistant
const v42IntentAnswers = {
  school: {
    fr: "SchoolFlow correspond à la gestion d’une école : élèves, inscriptions, paiements, notes, absences et rôles.",
    en: "SchoolFlow covers school management: students, enrolment, payments, grades, attendance and roles.",
    href: "schoolflow.html", labelFr: "Voir SchoolFlow", labelEn: "View SchoolFlow"
  },
  crm: {
    fr: "GBIS ClientFlow aide une PME à centraliser prospects, clients, opportunités et relances.",
    en: "GBIS ClientFlow helps an SME centralise prospects, customers, opportunities and follow-ups.",
    href: "clientflow.html", labelFr: "Voir ClientFlow", labelEn: "View ClientFlow"
  },
  operations: {
    fr: "Operations Pulse sert à suivre incidents, priorités, responsables, délais et indicateurs.",
    en: "Operations Pulse tracks incidents, priorities, owners, deadlines and metrics.",
    href: "operations-pulse.html", labelFr: "Voir Operations Pulse", labelEn: "View Operations Pulse"
  },
  gbis42: {
    fr: "GBIS est actuellement en phase de conception et de prototypage. Sa vision : créer des logiciels métiers simples pour les organisations africaines.",
    en: "GBIS is currently in a design and prototyping phase. Its vision is to build simple business software for African organisations.",
    href: "gbis.html", labelFr: "Découvrir GBIS", labelEn: "Explore GBIS"
  },
  hire: {
    fr: "Sekou peut intervenir sur un prototype, un site professionnel, un tableau de bord ou la digitalisation d’un processus.",
    en: "Sekou can help with a prototype, professional website, dashboard or process digitalisation.",
    href: "contact.html", labelFr: "Contacter Sekou", labelEn: "Contact Sekou"
  }
};

function v42ResolveIntent(text){
  const q=text.toLowerCase();
  if(/école|ecole|school|élève|eleve|bulletin|note|absence|inscription/.test(q)) return "school";
  if(/crm|client|prospect|commercial|vente|relance/.test(q)) return "crm";
  if(/incident|opération|operation|sécurité|securite|dashboard|tableau de bord/.test(q)) return "operations";
  if(/gbis|entreprise|startup|fondateur/.test(q)) return "gbis42";
  if(/contact|travailler|collaborer|service|besoin|devis/.test(q)) return "hire";
  return null;
}

function addAskAction(answer){
  const box=$("#askskPopupMessages"); if(!box) return;
  const wrap=document.createElement("div");
  wrap.className="asksk-action-wrap";
  const a=document.createElement("a");
  a.className="asksk-action";
  a.href=answer.href;
  a.textContent=language==="fr"?answer.labelFr:answer.labelEn;
  wrap.append(a); box.append(wrap); box.scrollTop=box.scrollHeight;
}

const v42Form=$("#askskPopupForm");
if(v42Form){
  v42Form.addEventListener("submit",e=>{
    const input=$("#askskPopupInput");
    const q=input?.value.trim();
    const intent=q ? v42ResolveIntent(q) : null;
    if(!intent) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    addGlobalMessage(q,"user");
    input.value="";
    const answer=v42IntentAnswers[intent];
    setTimeout(()=>{ addGlobalMessage(answer[language],"bot"); addAskAction(answer); },320);
  }, true);
}


// V5.1: close the mobile menu safely during viewport changes
function closeResponsiveMenu(){
  document.body.classList.remove("menu-open");
  const panel = document.getElementById("menuPanel");
  const button = document.getElementById("menuToggle");
  if(panel) panel.setAttribute("aria-hidden","true");
  if(button) button.setAttribute("aria-expanded","false");
}
let responsiveResizeTimer;
window.addEventListener("resize",()=>{
  clearTimeout(responsiveResizeTimer);
  responsiveResizeTimer=setTimeout(closeResponsiveMenu,80);
});
window.addEventListener("orientationchange",closeResponsiveMenu);
document.querySelectorAll("#menuPanel a").forEach(link=>{
  link.addEventListener("click",closeResponsiveMenu);
});
