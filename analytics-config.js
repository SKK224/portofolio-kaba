
/*
  Free Google Analytics 4 configuration.
  Replace the empty value with your Measurement ID, for example: G-XXXXXXXXXX.
  No analytics request is sent while the value is empty.
*/
window.SK_GA_MEASUREMENT_ID = "";

(function () {
  const id = window.SK_GA_MEASUREMENT_ID;
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", id, { anonymize_ip: true });
})();
