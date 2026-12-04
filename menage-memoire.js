/* ============================================================
   MÉNAGE DE LA MÉMOIRE DU NAVIGATEUR — Révisions Livio & Liano (04.12.2026)
   Chargé par l'accueil du site et par les pages des devoirs (livio/, liano/).

   Pourquoi : les outils construits avant le noyau v17 gardent tous leurs tests dans localStorage, une mémoire de
   5 Mo environ partagée par tout le site. Pleine, elle empêche ces outils de garder et donc d'envoyer un test
   (panne du 03.12.2026). Les outils du noyau v17 et suivants utilisent IndexedDB et ne sont pas concernés.

   Ce qu'il fait, à l'ouverture de la page, seulement quand la mémoire est presque pleine (plus de 1,5 million de
   caractères, environ 3 Mo, ou plus de place pour 200 000 caractères) et seulement si le code de l'élève est
   enregistré sur l'appareil (clé « revisions-appareil ») :
     1. il repère les tests gardés dans localStorage (<QUIZ_ID>-attempt-<id>), outil par outil, du plus ancien
        (dernier test le plus ancien) au plus récent ;
     2. pour chaque outil, il demande à l'intermédiaire Google la liste des tests de cet outil dans la feuille ;
     3. il n'efface sur l'appareil que les tests présents dans la feuille et absents de la file d'envoi de l'outil
        (<QUIZ_ID>-sync-file) ; un test qui n'est pas dans la feuille n'est jamais effacé ;
     4. il s'arrête dès que la mémoire est redescendue sous 600 000 caractères, ou au premier problème de réseau.
   Rien d'autre n'est touché : ni le code de l'élève, ni le test en cours, ni les marques de suppression, ni la
   revue des cartes, ni les vidéos vues. Quand l'élève rouvre un ancien outil, celui-ci reprend ses tests dans la
   feuille (il lui faut du réseau). Au plus une fois par visite du site (sessionStorage).
   ============================================================ */
(function(){
  "use strict";
  const CONF = "revisions-appareil", SEUIL = 1500000, CIBLE = 600000, ESSAI = 200000, FAIT = "revisions-menage-fait";
  const RE = /^(.+)-attempt-(.+)$/;

  function taille(){
    let n = 0;
    try { for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); n += k.length + (localStorage.getItem(k) || "").length; } } catch(e){}
    return n;
  }
  /* true si localStorage n'a plus la place d'écrire ESSAI caractères */
  function presquePlein(){
    const k = "revisions-menage-essai";
    try { localStorage.setItem(k, "x".repeat(ESSAI)); localStorage.removeItem(k); return false; }
    catch(e){ try { localStorage.removeItem(k); } catch(_){} return true; }
  }
  function lireJSON(k, defaut){ try { const v = localStorage.getItem(k); return v == null ? defaut : JSON.parse(v); } catch(e){ return defaut; } }

  async function listeFeuille(url, eleve, code, quiz){
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const t = ctrl ? setTimeout(() => ctrl.abort(), 20000) : null;
    try {
      const r = await fetch(url, { method:"POST", body:JSON.stringify({ eleve, code, action:"list", quiz }), signal: ctrl ? ctrl.signal : undefined });
      const j = await r.json();
      return j && j.ok ? (j.items || []) : null;
    } finally { if (t) clearTimeout(t); }
  }

  function annoncer(n){
    if (!n) return;
    const p = document.createElement("p");
    p.className = "menage";
    p.setAttribute("role", "status");
    p.style.cssText = "margin:16px 0 0;font-size:13px;color:inherit;opacity:.75";
    p.textContent = `🧹 Mémoire de cet appareil libérée : ${n} ancien${n > 1 ? "s" : ""} test${n > 1 ? "s" : ""} déjà gardé${n > 1 ? "s" : ""} dans Google ${n > 1 ? "ont été retirés" : "a été retiré"} de l'appareil. Ils reviennent dans leur outil quand tu l'ouvres.`;
    const maj = document.getElementById("maj"), main = document.querySelector("main") || document.body;
    if (maj && maj.parentNode) maj.parentNode.insertBefore(p, maj); else main.appendChild(p);
  }

  async function menage(){
    try { if (sessionStorage.getItem(FAIT)) return { fait:false, raison:"deja" }; } catch(e){}
    const conf = lireJSON(CONF, null);
    if (!conf || !conf.url || !conf.eleves || !Object.keys(conf.eleves).length) return { fait:false, raison:"pas-de-code" };
    const avant = taille();
    if (avant < SEUIL && !presquePlein()) return { fait:false, raison:"assez-de-place", taille:avant };

    /* tests gardés dans localStorage, regroupés par outil */
    const outils = {};
    try {
      for (let i = 0; i < localStorage.length; i++){
        const k = localStorage.key(i), m = k && RE.exec(k); if (!m) continue;
        const v = localStorage.getItem(k) || "", d = /"date":(\d+)/.exec(v);
        const o = outils[m[1]] = outils[m[1]] || { ids:[], recent:0 };
        o.ids.push(m[2]); if (d) o.recent = Math.max(o.recent, +d[1]);
      }
    } catch(e){ return { fait:false, raison:"lecture" }; }

    let retires = 0, reste = avant, reseau = true;
    for (const [quiz, o] of Object.entries(outils).sort((a, b) => a[1].recent - b[1].recent)){
      if (reste < CIBLE) break;
      const eleve = Object.keys(conf.eleves).find(e => quiz.toLowerCase().startsWith(e.toLowerCase() + "-"));
      const code = eleve && conf.eleves[eleve] && conf.eleves[eleve].code; if (!code) continue;
      const file = lireJSON(quiz + "-sync-file", null); if (!Array.isArray(file)) { if (localStorage.getItem(quiz + "-sync-file") != null) continue; }
      const attente = new Set((file || []).map(x => String(x && x.id)));
      let items;
      try { items = await listeFeuille(conf.url, eleve, code, quiz); } catch(e){ reseau = false; break; }
      if (!items) continue;
      const surFeuille = new Set(items.filter(x => x && x.type === "test" && x.data).map(x => String(x.id)));
      const aRetirer = o.ids.filter(id => surFeuille.has(String(id)) && !attente.has(String(id)));
      if (!aRetirer.length) continue;
      const retirer = new Set(aRetirer.map(String));
      aRetirer.forEach(id => { try { localStorage.removeItem(quiz + "-attempt-" + id); } catch(e){} });
      try { const idx = lireJSON(quiz + "-index", []); if (Array.isArray(idx)) localStorage.setItem(quiz + "-index", JSON.stringify(idx.filter(id => !retirer.has(String(id))))); } catch(e){}
      retires += aRetirer.length; reste = taille();
    }
    if (reseau) { try { sessionStorage.setItem(FAIT, "1"); } catch(e){} }
    annoncer(retires);
    return { fait:true, retires, avant, apres:taille(), reseau };
  }

  window.revisionsMenage = menage;   /* pour les essais */
  const go = () => { menage().then(r => { if (r && r.fait) console.info("Ménage de la mémoire :", r); }, e => console.warn("Ménage de la mémoire :", e)); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
