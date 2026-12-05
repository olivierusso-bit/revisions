/* ============================================================
   CONTENU — Allemand, chapitre 4 : Wortschatz Seite 24 (« Kaufen, verkaufen, leihen … », Kleidung)
   Outil de révision de Livio — 10e HarmoS (niveau 2). Échéance (agenda) : devoir « All Wortschatz Seite 24 », mardi 8 décembre 2026.
   Ce fichier est la seule partie propre à cet outil. Il est assemblé avec
   claude/couche-langues.js et claude/noyau-quiz.js par claude/assembler.py.
   Modèle : 2026-11-24_Livio_Allemand_Wortschatz-Seiten-20-und-21.contenu.js (mêmes réglages, mêmes générateurs).
   Choix signalés au parent (v1) :
   - toute la photo de la p. 24 (demande du parent) : encadré gris, mots nouveaux, encadré bleu marqué □□■ ;
   - Umlaute exigés (OUTIL.umlautsStricts), ß = ss accepté, comme dans tous les outils d'allemand ;
   - pluriels repris de la notation du livre (-n, -s, -, ¨-e, -er, -en, ¨-) ; die Schuhe et die Klamotten : (Pl.), sans question de pluriel ;
   - titre « Kaufen, verkaufen, leihen … » et phrase « Ich kann über Kleidung und Mode sprechen … » : pas de traduction dans le livre,
     donc pas de carte (sauf « Kleidung = Habillement », que la page traduit) ;
   - encadré □□■ dans un paquet à part, comme aux pp. 19 et 20 ; sa phrase d'exemple y est rattachée (champ ph du générateur mot).
   ============================================================ */

/* Thème « cabine d'essayage » : toile de jean (indigo), coton blanc, fil de couture rouge et étiquette de prix moutarde.
   La seule touche forte : le badge de l'en-tête, une étiquette de vêtement suspendue à son fil, cousue au point pointillé.
   Archivo (lettrage d'étiquette, large et gras) pour les titres, Atkinson Hyperlegible pour le texte. */
const CSS_THEME = `
:root{
  --paper:#ECEFF4; --sheet:#FFFFFF; --ink:#1A2236; --soft:#5B647A; --rule:#D2D8E2;
  --court:#2F4A78; --court-wash:#E3E9F3; --jersey:#C8323C; --score:#E2B53B; --board:#1A2236;
  --good:#1F7A5A; --good-wash:#DCF1E7; --bad:#B8382A; --bad-wash:#F9E2DE; --on-court:#FFFFFF;
  --p-okdark:#16634A; --p-ok:#1F8A63; --p-mid:#C97A1E; --p-low:#B8382A; --p-lowsoft:#F0C7C0;
  --box:#2F4A78; --crane:#E2B53B; --thread:#C8323C; --tag:#F3D27A;
  --display:'Archivo','Arial Narrow',sans-serif;
  --body:'Atkinson Hyperlegible',system-ui,-apple-system,'Segoe UI',sans-serif;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --paper:#10151F; --sheet:#19202D; --ink:#E6EBF3; --soft:#9AA5B8; --rule:#2C3647;
  --court:#8FB0E3; --court-wash:#1E2B42; --jersey:#FF8A8F; --score:#E2B53B; --board:#0A0E16;
  --good:#5ED3A0; --good-wash:#15362A; --bad:#FF8A7D; --bad-wash:#3A1E1B; --on-court:#0A0E16;
  --p-okdark:#3FB488; --p-ok:#5ED3A0; --p-mid:#E8A24D; --p-low:#FF8A7D; --p-lowsoft:#5A2A25;
  --box:#8FB0E3; --crane:#E2B53B; --thread:#FF8A8F; --tag:#E2B53B; color-scheme:dark}}
:root[data-theme="dark"]{
  --paper:#10151F; --sheet:#19202D; --ink:#E6EBF3; --soft:#9AA5B8; --rule:#2C3647;
  --court:#8FB0E3; --court-wash:#1E2B42; --jersey:#FF8A8F; --score:#E2B53B; --board:#0A0E16;
  --good:#5ED3A0; --good-wash:#15362A; --bad:#FF8A7D; --bad-wash:#3A1E1B; --on-court:#0A0E16;
  --p-okdark:#3FB488; --p-ok:#5ED3A0; --p-mid:#E8A24D; --p-low:#FF8A7D; --p-lowsoft:#5A2A25;
  --box:#8FB0E3; --crane:#E2B53B; --thread:#FF8A8F; --tag:#E2B53B; color-scheme:dark}
:root{ --focus:var(--court); --scorebox-border:#2F4A78; }
/* le badge : une étiquette de vêtement suspendue à son fil rouge, bord cousu en pointillé */
.head{align-items:center}
.tagb{flex:none;position:relative;padding-top:14px;width:86px}
.tagb::before{content:"";position:absolute;left:50%;top:0;width:2px;height:20px;background:var(--thread);transform:rotate(14deg);transform-origin:top}
.tagb-in{display:block;background:var(--tag);color:#3A2A06;border-radius:6px 6px 10px 10px;padding:16px 6px 9px;text-align:center;transform:rotate(-6deg);
  box-shadow:inset 0 0 0 4px var(--tag),inset 0 0 0 5.5px rgba(58,42,6,.55);position:relative}
.tagb-in::before{content:"";position:absolute;left:50%;top:5px;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 1.5px rgba(58,42,6,.6)}
.tagb-in b{display:block;font-family:var(--display);font-weight:800;font-size:15px;line-height:1;letter-spacing:-.2px}
.tagb-in small{display:block;font-family:var(--display);font-weight:600;font-size:11px;margin-top:3px}
.head h1{font-weight:800;font-size:clamp(26px,7.6vw,34px);line-height:1;letter-spacing:-.6px}
.lab,.entry-title,.fb-t,.bilan h3{font-weight:700}
.face-word,.qword{font-weight:700;letter-spacing:-.2px}
.score-n{font-weight:800}
/* fiche : une ligne par mot, comme dans le livre (allemand, pluriel du livre, français dessous) */
.wl{padding:9px 0;border-top:1px dashed var(--rule)}
.wl:first-child{border-top:0}
.wl .de{font-weight:700;font-size:17px}
.wl .de .pl{font-weight:400;color:var(--soft);font-size:14px;margin-left:6px}
.wl .fr{color:var(--soft);font-size:15px}
.wl .ex{font-size:15px;margin-top:3px}
.wl .ex i{color:var(--soft)}
/* étiquettes des types de questions */
.chip.allemand{background:#E3E9F3;color:#2F4A78}
.chip.verbe{background:#F7E2DC;color:#9A3C27}
.chip.phrase{background:#E2F1EA;color:#1F6A4C}
.chip.article,.chip.pluriel{background:#FBF0D2;color:#6B4E08}
`;

const QUIZ_ID = "livio-quiz-allemand-seite24";
const DUE = { iso:"2026-12-08", long:"mardi 8 décembre", short:"08.12" };
const THEME = "Chapitre 4 — Kaufen, verkaufen, leihen … (Wortschatz Seite 24, Kleidung)";
const VERSION = { n:1, date:"05.12.2026" };   /* v1 : 05.12.2026, première version (page 24), devoir du 08.12 */

const OUTIL = {
  eleve:"Livio", classe:"10e HarmoS (niveau 2)", branche:"Allemand",
  titre:"Wortschatz Seite 24", sousTitre:"Allemand · chapitre 4 « Kaufen, verkaufen, leihen … » · Kleidung",
  jersey:"24",
  badgeHtml:`<div class="tagb" aria-hidden="true"><span class="tagb-in"><b>Kleidung</b><small>S. 24</small></span></div>`,
  polices:"https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Atkinson+Hyperlegible:wght@400;700&display=swap",
  introFiche:"Tout le vocabulaire de la page 24 (les vêtements) pour le devoir du mardi 8 décembre. Apprends chaque nom avec son article et son pluriel, à voix haute, puis passe aux cartes ou au test.",
  labelTout:"Page 24",
  motPaquet:"Paquet",
  compte:"cartes",
  comptes:[10, 20, 30, 0], compteDefaut:0,
  umlautsStricts:true,
  prefixeIndice:"",
  sousNiveaux:{ easy:"Je choisis parmi plusieurs réponses", hard:"J'écris tout en allemand" },
  conseilSetup:"Ordre conseillé : Correction en direct pour fixer l'orthographe (et les Umlaute), puis Épreuve blanche, où tu ne vois aucune réponse avant la fin, comme au contrôle.",
  noteAutre:"Ce n'est pas le même mot : apprends-le en entier.",
  papier:{ titre:"Allemand — Wortschatz Seite 24 (Kleidung)", court:"Allemand Seite 24", fichier:"allemand-wortschatz-seite24-livio", code:"#PDF-ALLEMAND-SEITE24" },
  copie:{ titre:"RÉSULTAT — Allemand, Wortschatz Seite 24 (Kleidung)" },
  analyse:{
    role:"un professeur d'allemand suisse",
    sujet:"le vocabulaire des vêtements de la page 24 du chapitre 4 (Kleidung, tragen, leihen, anziehen)",
    etiquettes:"allemand = traduire un mot, article = der / die / das, pluriel = pluriel du nom d'après la notation du livre, verbe = forme avec er au présent ou au passé (er zieht an, er hat angezogen, er trägt, er hat getragen, er leiht, er hat geliehen), phrase = compléter une phrase du livre",
    pistes:"le genre des noms (der Rock, der Mantel, der Schal, der Schirm, der Gürtel, der Pullover, das Kleid, das Hemd, et les noms en -e qui sont féminins), les pluriels avec Umlaut (Röcke, Mäntel) ou en -er / -en / -s / sans changement (Kleider, Hemden, Schals, Pullover, Gürtel), l'Umlaut oublié (Mütze, Röcke, Mäntel, Gürtel, er trägt), la particule séparable de anziehen (er zieht … an, angezogen), les participes irréguliers (getragen, geliehen)",
  },
};

/* ---------- SOURCES ---------- */
const SOURCES = [
  { titre:"Photo 1 — livre p. 24", recue:"05.12.2026", contenu:"Chapitre 4 « Kaufen, verkaufen, leihen … » : « Kleidung / Habillement », encadré gris « Das kennst du schon » (die Mütze, die Jacke, der Schal, der Pullover, die Tasche, die Brille, an|ziehen), mots nouveaux (die Hose, der Rock, das Kleid, die Bluse, das Hemd, der Mantel, der Schirm, die Kette, die Sonnenbrille, die Schuhe, tragen avec « Sie trägt am liebsten Röcke. », leihen avec « Kannst du mir eine Jacke leihen? »), encadré bleu marqué □□■ (die Klamotten avec « Meine Lieblingsklamotten sind blau. », der Gürtel)." },
];
const SOURCES_NOTE = "Tout vient de la page 24, et de rien d'autre : toute la page a été reprise, à la demande de ton papa. Pas de carte pour le titre « Kaufen, verkaufen, leihen … » ni pour la phrase « Ich kann über Kleidung und Mode sprechen und in Geschäften kommunizieren. » : le livre ne les traduit pas. Pas de question sur les signes de prononciation du livre (voyelles soulignées ou pointées). Les pluriels viennent de la notation du livre (-n, -s, -, ¨-e, -er, -en, ¨-) ; die Schuhe et die Klamotten sont marqués (Pl.) : pas de question de pluriel pour eux. Le petit symbole □□■ devant l'encadré bleu indique sans doute un niveau, mais la photo ne le dit pas : l'encadré est repris dans son propre paquet, pour pouvoir le décocher. Les mauvaises réponses des questions à choix sont des pièges fabriqués pour l'exercice (lettre ou Umlaut oublié, mauvaise terminaison, mauvais mot de la page), jamais du vocabulaire à apprendre. L'agenda donne le devoir « All Wortschatz Seite 24 » le mardi 8.12.";
const PHOTOS = [
  { titre:"Livre p. 24", url:"/_blob/5335ce481d45ce25a988eb892fe5b0d6" },
];

/* ---------- CONTENU : paquets ---------- */
const P = "livre p. 24";
const DECKS = [
  { key:"kennst", gen:"mot", title:"p. 24 · Das kennst du schon", emoji:"🧣", unit:"entrées", src:P + ", encadré gris « Das kennst du schon »", items:[
    { de:"die Mütze", art:"die", pl:"die Mützen", plo:["die Mützen","die Mützes","die Mutzen","die Mütze"], fr:["la casquette, le bonnet"], forme:"die Mütze, -n" },
    { de:"die Jacke", art:"die", pl:"die Jacken", plo:["die Jacken","die Jackes","die Jäcken","die Jacke"], fr:["la veste"], forme:"die Jacke, -n" },
    { de:"der Schal", art:"der", pl:"die Schals", plo:["die Schals","die Schale","die Schäle","die Schalen"], fr:["le foulard, l'écharpe"], forme:"der Schal, -s" },
    { de:"der Pullover", art:"der", pl:"die Pullover", plo:["die Pullover","die Pullovers","die Pulloveren","die Püllover"], fr:["le pullover"], forme:"der Pullover, -" },
    { de:"die Tasche", art:"die", pl:"die Taschen", plo:["die Taschen","die Tasches","die Täschen","die Tasche"], fr:["le sac"], forme:"die Tasche, -n" },
    { de:"die Brille", art:"die", pl:"die Brillen", plo:["die Brillen","die Brilles","die Brillens","die Brille"], fr:["les lunettes"], forme:"die Brille, -n" },
    { de:"anziehen", alt:["an|ziehen"], fr:["mettre"], forme:"an|ziehen, er zieht … an, hat … angezogen",
      pres:"er zieht an", presAcc:["er zieht an","zieht an"], presO:["er zieht an","er anzieht","er ziehst an","er ziehen an"],
      pp:"er hat angezogen", ppAcc:["er hat angezogen","hat angezogen"], ppO:["er hat angezogen","er hat geanzogen","er hat angezieht","er hat anzogen"] },
  ]},
  { key:"kleidung", gen:"mot", title:"p. 24 · Les vêtements (mots nouveaux)", emoji:"👕", unit:"entrées", src:P + ", mots nouveaux", items:[
    { de:"Kleidung", noArt:true, fr:["l'habillement"], forme:"Kleidung", src:P + ", titre de la liste « Kleidung / Habillement »" },
    { de:"die Hose", art:"die", pl:"die Hosen", plo:["die Hosen","die Hoses","die Hösen","die Hose"], fr:["le pantalon"], forme:"die Hose, -n" },
    { de:"der Rock", art:"der", pl:"die Röcke", plo:["die Röcke","die Rocke","die Rocks","die Röcken"], fr:["la jupe"], forme:"der Rock, ¨-e" },
    { de:"das Kleid", art:"das", pl:"die Kleider", plo:["die Kleider","die Kleids","die Kleide","die Kleidern"], fr:["la robe"], forme:"das Kleid, -er" },
    { de:"die Bluse", art:"die", pl:"die Blusen", plo:["die Blusen","die Bluses","die Blüsen","die Bluse"], fr:["la blouse, le chemisier"], forme:"die Bluse, -n" },
    { de:"das Hemd", art:"das", pl:"die Hemden", plo:["die Hemden","die Hemds","die Hemde","die Hemder"], fr:["la chemise"], forme:"das Hemd, -en" },
    { de:"der Mantel", art:"der", pl:"die Mäntel", plo:["die Mäntel","die Mantel","die Mäntels","die Mänteln"], fr:["le manteau"], forme:"der Mantel, ¨-" },
    { de:"der Schirm", art:"der", pl:"die Schirme", plo:["die Schirme","die Schirms","die Schirmen","die Schirmer"], fr:["le parapluie"], forme:"der Schirm, -e" },
    { de:"die Kette", art:"die", pl:"die Ketten", plo:["die Ketten","die Kettes","die Ketter","die Kette"], fr:["la chaîne, le collier"], forme:"die Kette, -n" },
    { de:"die Sonnenbrille", art:"die", pl:"die Sonnenbrillen", plo:["die Sonnenbrillen","die Sonnenbrilles","die Sonnenbrillens","die Sonnenbrille"], fr:["les lunettes de soleil"], forme:"die Sonnenbrille, -n" },
    { de:"die Schuhe", art:"die", fr:["les chaussures"], forme:"die Schuhe (Pl.)" },
  ]},
  { key:"verben", gen:"mot", title:"p. 24 · Porter, prêter", emoji:"🧥", unit:"verbes", src:P + ", mots nouveaux (verbes)", items:[
    { de:"tragen", fr:["porter"], forme:"tragen, er trägt, hat getragen", ex:"Sie trägt am liebsten Röcke.", exFr:"Elle préfère porter des jupes.",
      pres:"er trägt", presAcc:["er trägt","trägt"], presO:["er trägt","er tragt","er trägst","er tragen"],
      pp:"er hat getragen", ppAcc:["er hat getragen","hat getragen"], ppO:["er hat getragen","er hat geträgt","er hat geträgen","er ist getragen"] },
    { de:"leihen", fr:["prêter"], forme:"leihen, er leiht, hat geliehen", ex:"Kannst du mir eine Jacke leihen?", exFr:"Peux-tu me prêter une veste ?",
      pres:"er leiht", presAcc:["er leiht","leiht"], presO:["er leiht","er lieht","er leihst","er leit"],
      pp:"er hat geliehen", ppAcc:["er hat geliehen","hat geliehen"], ppO:["er hat geliehen","er hat geleiht","er hat geleihen","er ist geliehen"] },
  ]},
  { key:"saetze", gen:"phrase", title:"p. 24 · Phrases à compléter", emoji:"✏️", unit:"phrases", src:P, items:[
    { s:"Sie trägt am liebsten ___.", h:"jupes", acc:["Röcke"], o:["Röcke","Rocke","Kleider","Rock"], fr:"Elle préfère porter des jupes.", src:P + ", tragen" },
    { s:"Sie ___ am liebsten Röcke.", h:"porter", acc:["trägt"], o:["trägt","tragt","trägst","leiht"], fr:"Elle préfère porter des jupes.", src:P + ", tragen" },
    { s:"Kannst du mir eine Jacke ___?", h:"prêter", acc:["leihen"], o:["leihen","leiht","geliehen","tragen"], fr:"Peux-tu me prêter une veste ?", src:P + ", leihen" },
    { s:"Kannst du mir eine ___ leihen?", h:"veste", acc:["Jacke"], o:["Jacke","Jacken","Tasche","Mütze"], fr:"Peux-tu me prêter une veste ?", src:P + ", leihen" },
  ]},
  { key:"klamotten", gen:"mot", title:"p. 24 · Les fringues, la ceinture (encadré □□■)", emoji:"👖", unit:"entrées", src:P + ", encadré bleu marqué □□■", items:[
    { de:"die Klamotten", art:"die", fr:["les fringues"], forme:"die Klamotten (Pl.)", ex:"Meine Lieblingsklamotten sind blau.", exFr:"Mes fringues préférées sont bleues.",
      ph:{ s:"Meine ___ sind blau.", h:"Mes fringues préférées", acc:["Lieblingsklamotten"], o:["Lieblingsklamotten","Lieblingsklamoten","Klamotten","Lieblingsschuhe"], fr:"Mes fringues préférées sont bleues." } },
    { de:"der Gürtel", art:"der", pl:"die Gürtel", plo:["die Gürtel","die Gürtels","die Gürteln","die Gurtel"], fr:["la ceinture"], forme:"der Gürtel, -" },
  ]},
];

/* ---------- fiche ---------- */
const listeMots = key => DECKS.find(d => d.key === key).items.map(it =>
  `<div class="wl"><div class="de">${esc(it.forme || it.de)}${it.pl ? `<span class="pl">pluriel : ${esc(it.pl)}</span>` : ""}</div><div class="fr">${esc(it.fr[0])}</div>${it.ex ? `<div class="ex">${esc(it.ex)} <i>${esc(it.exFr)}</i></div>` : ""}</div>`).join("");
const FICHE = [
  { icon:"🧣", titre:"p. 24 · Das kennst du schon", count:7, html:() => listeMots("kennst"),
    astuce:"Tu connais déjà ces mots : vérifie surtout l'article. Mütze, Jacke, Tasche, Brille finissent par -e et sont féminins (die) ; Schal et Pullover sont masculins (der). Pour an|ziehen, la barre | montre la particule qui part à la fin : er zieht … an, et au passé hat … angezogen." },
  { icon:"👕", titre:"p. 24 · Les vêtements (mots nouveaux)", count:11, html:() => listeMots("kleidung"),
    astuce:"Range-les par article : der Rock, der Mantel, der Schirm ; das Kleid, das Hemd ; die Hose, die Bluse, die Kette, die Sonnenbrille. Deux pluriels prennent un Umlaut : der Rock → die Röcke, der Mantel → die Mäntel. die Schuhe n'existe ici qu'au pluriel (Pl.)." },
  { icon:"🧥", titre:"p. 24 · Porter, prêter", count:2, html:() => listeMots("verben"),
    astuce:"tragen prend un Umlaut avec er : er trägt (mais hat getragen, sans Umlaut). leihen fait hat geliehen : le ei devient ie au passé." },
  { icon:"👖", titre:"p. 24 · Les fringues, la ceinture (encadré □□■)", count:2, html:() => listeMots("klamotten"),
    astuce:"Le petit symbole □□■ de ton livre marque cet encadré : demande à ton maître s'il est pour ton niveau. En attendant, il est dans l'outil, dans son propre paquet. der Gürtel ne change pas au pluriel (Gürtel, -) : die Gürtel." },
  { icon:"🎯", titre:"Mes réflexes pour le devoir", tips:[
    "Chaque nom avec son article et son pluriel, toujours ensemble : der Rock – die Röcke, das Kleid – die Kleider, das Hemd – die Hemden.",
    "Les Umlaute comptent : Mütze, Röcke, Mäntel, Gürtel, er trägt. Dans cet outil, « Mutze » au lieu de « Mütze » est faux, comme au contrôle.",
    "Lis la petite marque du livre après la virgule : -n (die Hosen), -s (die Schals), - (die Pullover, die Gürtel), ¨-e (die Röcke), -er (die Kleider), -en (die Hemden), ¨- (die Mäntel).",
    "Récite les deux phrases du livre à voix haute : Sie trägt am liebsten Röcke. Kannst du mir eine Jacke leihen?"] },
];

/* ---------- types de questions ---------- */
const KINDS = {
  mcq_mot:    { type:"mcq",  tag:"allemand",  aspect:"sens",   consigne:"Choisis la traduction en français." },
  type_mot:   { type:"type", tag:"allemand",  aspect:"sens",   consigne:"Écris en allemand." },
  mcq_pres:   { type:"mcq",  tag:"verbe",     aspect:"pres",   consigne:"Choisis la forme avec « er »." },
  type_pres:  { type:"type", tag:"verbe",     aspect:"pres",   consigne:"Écris la forme avec « er » (présent)." },
  mcq_pp:     { type:"mcq",  tag:"verbe",     aspect:"pp",     consigne:"Choisis le passé (Perfekt) avec « er »." },
  type_pp:    { type:"type", tag:"verbe",     aspect:"pp",     consigne:"Écris le passé (Perfekt) avec « er »." },
  mcq_art:    { type:"mcq",  tag:"article",   aspect:"art",    consigne:"Choisis l'article : der, die ou das." },
  mcq_pl:     { type:"mcq",  tag:"pluriel",   aspect:"pl",     consigne:"Choisis le pluriel." },
  type_pl:    { type:"type", tag:"pluriel",   aspect:"pl",     consigne:"Écris le pluriel, avec l'article." },
  mcq_phrase: { type:"mcq",  tag:"phrase",    aspect:"phrase", consigne:"Complète la phrase." },
  type_phrase:{ type:"type", tag:"phrase",    aspect:"phrase", consigne:"Complète la phrase (écris ce qui manque)." },
};
const KIND_ORDER = ["mcq_mot","type_mot","mcq_art","mcq_pl","type_pl","mcq_pres","type_pres","mcq_pp","type_pp","mcq_phrase","type_phrase"];
const TAG_LABEL = { allemand:"vocabulaire", verbe:"forme du verbe", article:"der / die / das", pluriel:"pluriel", phrase:"phrase à compléter" };

/* utilitaires du contenu (repris du modèle Wortschatz Seiten 20 + 21) */
function fillOpts(good, cands, pool, n = 4){
  const out = [good], seen = new Set([norm(good)]);
  const add = v => { if (out.length >= n || !v) return; const k = norm(v); if (seen.has(k)) return; seen.add(k); out.push(v); };
  shuffle(cands).forEach(add); shuffle(pool).forEach(add);
  return shuffle(out);
}
/* traductions du même genre de mot (verbes avec verbes, noms avec noms), pour compléter un petit paquet */
const memeSorte = it => DECKS.filter(d => d.gen === "mot").flatMap(d => d.items).filter(x => x !== it && !!x.pres === !!it.pres).map(x => x.fr[0]);
const itemLabel = it => it.s ? it.s + (it.h ? " (" + it.h + ")" : "") : it.de;
const choix = (diff, m, t) => diff === "easy" ? m : diff === "hard" ? t : (Math.random() < 0.5 ? m : t);
const ALL = [0,1,2];
function finir(q){
  q.lang = "de";
  q.prompt = `${q.consigne} « ${q.word} »${q.hint ? " (" + q.hint + ")" : ""}`;
  q.label = q.word + (q.hint ? " (" + q.hint + ")" : "");
}
const face = (tag, front, frontMini, back, mini) => ({ tagF:TAG_LABEL[tag], front, frontMini, tagB:"Réponse", backHtml:`<span class="face-word">${esc(back)}</span><span class="face-mini">${esc(mini)}</span>` });
const phraseExpl = (ph, src) => `${ph.s.replace("___", ph.acc[0])} = ${ph.fr} — ${src}.`;

const GENS = {
  mot:{
    label: (d, it) => itemLabel(it),
    cards: (d, it) => { const out = [{ aspect:"sens", mcqOnly:false, levels:ALL }];
      if (it.art) out.push({ aspect:"art", mcqOnly:true, levels:ALL });
      if (it.pl) out.push({ aspect:"pl", mcqOnly:false, levels:ALL });
      if (it.pres) out.push({ aspect:"pres", mcqOnly:false, levels:ALL });
      if (it.pp) out.push({ aspect:"pp", mcqOnly:false, levels:ALL });
      if (it.ph) out.push({ aspect:"phrase", mcqOnly:false, levels:ALL });
      return out; },
    kinds: (d, it, diff) => { const out = [choix(diff, "mcq_mot", "type_mot")];
      if (it.art) out.push("mcq_art");
      if (it.pl) out.push(choix(diff, "mcq_pl", "type_pl"));
      if (it.pres) out.push(choix(diff, "mcq_pres", "type_pres"));
      if (it.pp) out.push(choix(diff, "mcq_pp", "type_pp"));
      if (it.ph) out.push(choix(diff, "mcq_phrase", "type_phrase"));
      return out; },
    base: (it, d) => `${it.forme || it.de}${it.pl ? " (pluriel : " + it.pl + ")" : ""} = ${it.fr[0]}${it.ex ? ". " + it.ex + " = " + it.exFr : ""} — ${it.src || d.src}.`,
    fill: (q, kind, it, d) => {
      const base = GENS.mot.base(it, d);
      q.expl = base; q.keep = true;
      switch(kind){
        case "mcq_mot":    q.word = it.de; q.options = fillOpts(it.fr[0], d.items.filter(x => x !== it && !!x.pres === !!it.pres).map(x => x.fr[0]), memeSorte(it)); q.answer = it.fr[0]; break;
        case "type_mot":   q.word = it.fr[0]; q.accept = [it.de, ...(it.alt || [])]; q.answer = it.de; if (it.art) q.consigne = "Écris en allemand, avec l'article."; if (it.noArt) q.keep = false; break;
        case "mcq_art":    q.word = stripDe(it.de); q.hint = it.fr[0] + (it.pl ? "" : " (Pl.)"); q.options = ["der","die","das"]; q.answer = it.art; break;
        case "mcq_pl":     q.word = it.de; q.hint = it.fr[0]; q.options = shuffle(it.plo.slice()); q.answer = it.pl; break;
        case "type_pl":    q.word = it.de; q.hint = it.fr[0]; q.accept = [it.pl]; q.answer = it.pl; break;
        case "mcq_pres":   q.word = it.de; q.hint = it.fr[0]; q.options = shuffle(it.presO.slice()); q.answer = it.pres; break;
        case "type_pres":  q.word = it.de; q.hint = it.fr[0]; q.accept = it.presAcc.slice(); q.answer = it.pres; break;
        case "mcq_pp":     q.word = it.de; q.hint = it.fr[0]; q.options = shuffle(it.ppO.slice()); q.answer = it.pp; break;
        case "type_pp":    q.word = it.de; q.hint = it.fr[0]; q.accept = it.ppAcc.slice(); q.answer = it.pp; break;
        case "mcq_phrase": q.word = it.ph.s; q.hint = it.ph.h; q.expl = phraseExpl(it.ph, it.src || d.src); q.options = shuffle(it.ph.o.slice()); q.answer = it.ph.o[0]; break;
        case "type_phrase":q.word = it.ph.s; q.hint = it.ph.h; q.expl = phraseExpl(it.ph, it.src || d.src); q.accept = it.ph.acc.slice(); q.answer = it.ph.acc[0]; break;
      }
      finir(q);
    },
    face: (d, it) => { const base = GENS.mot.base(it, d), out = [face("allemand", it.de, "", it.fr[0], base)];
      if (it.art) out.push(face("article", stripDe(it.de), it.fr[0], it.art, base));
      if (it.pl) out.push(face("pluriel", it.de, it.fr[0], it.pl, base));
      if (it.pres) out.push(face("verbe", it.de + " → er …", it.fr[0], it.pres, base));
      if (it.pp) out.push(face("verbe", it.de + " → passé avec er", it.fr[0], it.pp, base));
      if (it.ph) out.push(face("phrase", it.ph.s, it.ph.h, it.ph.acc[0], phraseExpl(it.ph, it.src || d.src)));
      return out; },
  },
  phrase:{
    label: (d, it) => itemLabel(it),
    cards: () => [{ aspect:"phrase", mcqOnly:false, levels:ALL }],
    kinds: (d, it, diff) => [choix(diff, "mcq_phrase", "type_phrase")],
    expl: (it, d) => `${it.s.replace("___", it.acc[0])} = ${it.fr} — ${it.src || d.src}.`,
    fill: (q, kind, it, d) => {
      q.word = it.s; q.hint = it.h || ""; q.expl = GENS.phrase.expl(it, d); q.keep = true;
      if (kind === "mcq_phrase"){ q.options = shuffle(it.o.slice()); q.answer = it.o[0]; }
      else { q.accept = it.acc.slice(); q.answer = it.acc[0]; }
      finir(q);
    },
    face: (d, it) => [face("phrase", it.s, it.h || "", it.acc[0], GENS.phrase.expl(it, d))],
  },
};
