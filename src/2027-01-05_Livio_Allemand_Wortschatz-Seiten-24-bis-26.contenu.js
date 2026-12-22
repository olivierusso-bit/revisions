/* ============================================================
   CONTENU — Allemand, chapitre 4 : Wortschatz Seiten 24 bis 26 (« Kaufen, verkaufen, leihen … » : Kleidung, Geschäfte, Einkaufen)
   Fichier renommé le 22.12.2026 à la date du test (avant : 2026-12-22_…-Seiten-24-bis-26, nom provisoire jamais en ligne ;
   2026-12-15_…-Seiten-24-und-25 ; 2026-12-08_…-Seite-24) : test « Seiten 24-26 Wortschatz » du mardi 5 janvier 2027 ; même QUIZ_ID, même historique.
   Outil de révision de Livio — 10e HarmoS (niveau 2). Échéances : devoir « All Wortschatz Seite 24 », mardi 8 décembre 2026 (agenda) ; devoir « All Wortschatz Seite 25 », mardi 15 décembre 2026 (agenda) ; devoir « All Wortschatz Seite 26 » et test « Seiten 24-26 Wortschatz », mardi 5 janvier 2027 (agenda, lu le 22.12).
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
   Ajouts v2 (10.12.2026, demande du parent : un seul outil pour les pages 24 et 25, en vue du test sur les deux pages) :
   - page 25 entière : suite de l'encadré bleu de la p. 24 (die Strumpfhose, die Socken, die Stiefel), encadré □□■ (das Sweatshirt,
     die Kapuze, das Oberteil, hoch), « Geschäfte und Orte », encadré □■■ (das Shoppingcenter, die Buchhandlung, der Imbiss),
     « Einkaufen » et son encadré gris « Das kennst du schon » ;
   - le haut de la p. 25 n'a pas de symbole : c'est la suite de l'encadré bleu □□■ de la p. 24 (même fond bleu), mis dans le même paquet ;
   - lignes à barre oblique découpées en cartes (Das sieht cool / gut / sportlich aus., Das gefällt mir (nicht).) ; « Wie viel / Was
     kostet die Bluse? » : les deux débuts acceptés ; contraires billig ≠ teuer ;
   - dos des cartes : allemand et français côte à côte (versoDuo, couche Langues v4, fiche construction v43) ;
   - QUIZ_ID et clés de cartes inchangés : l'historique de la v1 est gardé.
   Ajouts v3 (22.12.2026, demande du parent : ajouter la page 26 au même outil ; publication sur le site plus tard) :
   - page 26 entière : suite de l'encadré gris « Das kennst du schon » de la p. 25 (Das passt mir (nicht)., Das steht dir (nicht).,
     Das nehme ich., kurz ≠ lang), mots nouveaux (kaufen, verkaufen, die Grösse, Welche Grösse hast du?, eng ≠ weit, bequem ≠ unbequem,
     die Farbe, hell… ≠ dunkel…, der Preis, die Kasse, bezahlen, der Eingang), encadré bleu □■■ (Kann ich dir/Ihnen helfen?,
     an|probieren), encadré bleu □□■ (elegant, modisch sein = in sein, der Kopfhörer, der Akku) ;
   - symboles vérifiés en agrandissant la photo : □■■ pour « Kann ich dir/Ihnen helfen? », □□■ pour « elegant … der Akku » ;
   - lignes à parenthèses ou à barre oblique coupées en cartes (passt mir / passt mir nicht, steht dir / steht dir nicht, dir / Ihnen) ;
   - « modisch sein = in sein » : une carte, les deux formes acceptées ; hell… / dunkel… : les points du livre ne sont pas demandés.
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
/* dos des cartes (versoDuo) : un peu plus de hauteur pour les phrases */
.flash{height:290px}
/* étiquettes des types de questions */
.chip.allemand{background:#E3E9F3;color:#2F4A78}
.chip.verbe{background:#F7E2DC;color:#9A3C27}
.chip.contraire{background:#FDEFD6;color:#8A5410}
.chip.phrase{background:#E2F1EA;color:#1F6A4C}
.chip.article,.chip.pluriel{background:#FBF0D2;color:#6B4E08}
`;

const QUIZ_ID = "livio-quiz-allemand-seite24";
const DUE = { iso:"2027-01-05", long:"mardi 5 janvier", short:"05.01" };   /* v1 : devoir p. 24 du mardi 8.12 · v2 : devoir p. 25 du mardi 15.12 · v3 : devoir p. 26 et test sur les pages 24 à 26, mardi 5.01.2027 (agenda) */
const THEME = "Chapitre 4 — Kaufen, verkaufen, leihen … (Wortschatz Seiten 24 bis 26 : Kleidung, Geschäfte, Einkaufen)";
const VERSION = { n:3, date:"22.12.2026" };   /* v1 : 05.12.2026, première version (page 24), devoir du 08.12 · v2 : 10.12.2026, page 25 ajoutée, dos des cartes allemand / français côte à côte · v3 : 22.12.2026, page 26 ajoutée */

const OUTIL = {
  eleve:"Livio", classe:"10e HarmoS (niveau 2)", branche:"Allemand",
  titre:"Wortschatz Seiten 24 bis 26", sousTitre:"Allemand · chapitre 4 « Kaufen, verkaufen, leihen … » · Kleidung, Geschäfte, Einkaufen",
  jersey:"24",
  badgeHtml:`<div class="tagb" aria-hidden="true"><span class="tagb-in"><b>Kleidung</b><small>S. 24–26</small></span></div>`,
  polices:"https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Atkinson+Hyperlegible:wght@400;700&display=swap",
  introFiche:"Tout le vocabulaire des pages 24, 25 et 26 : les vêtements, les magasins, les phrases pour faire les achats, la taille, la couleur et le prix. Chaque section et chaque paquet dit de quelle page il vient : pour un devoir sur une seule page, coche seulement ses paquets. Apprends chaque nom avec son article et son pluriel, à voix haute, puis passe aux cartes ou au test.",
  labelTout:"Pages 24 à 26",
  motPaquet:"Paquet",
  compte:"cartes",
  comptes:[10, 20, 30, 0], compteDefaut:0,
  umlautsStricts:true,
  prefixeIndice:"",
  sousNiveaux:{ easy:"Je choisis parmi plusieurs réponses", hard:"J'écris tout en allemand" },
  conseilSetup:"Ordre conseillé : Correction en direct pour fixer l'orthographe (et les Umlaute), puis Épreuve blanche, où tu ne vois aucune réponse avant la fin, comme au contrôle.",
  noteAutre:"Ce n'est pas le même mot : apprends-le en entier.",
  papier:{ titre:"Allemand — Wortschatz Seiten 24 bis 26 (Kleidung, Einkaufen)", court:"Allemand Seiten 24-26", fichier:"allemand-wortschatz-seiten24-26-livio", code:"#PDF-ALLEMAND-SEITEN24-26" },
  copie:{ titre:"RÉSULTAT — Allemand, Wortschatz Seiten 24 bis 26 (Kleidung, Einkaufen)" },
  analyse:{
    role:"un professeur d'allemand suisse",
    sujet:"le vocabulaire des pages 24 à 26 du chapitre 4 (vêtements, magasins, faire les achats : tragen, leihen, anziehen, kosten, kaufen, verkaufen, bezahlen, anprobieren)",
    etiquettes:"allemand = traduire un mot ou une phrase, contraire = trouver le contraire (billig ≠ teuer, kurz ≠ lang, eng ≠ weit, bequem ≠ unbequem, hell ≠ dunkel), article = der / die / das, pluriel = pluriel du nom d'après la notation du livre, verbe = forme avec er au présent ou au passé (er zieht an, er hat angezogen, er trägt, er hat getragen, er leiht, er hat geliehen, er kauft, er hat gekauft, er verkauft, er hat verkauft, er bezahlt, er hat bezahlt, er probiert an, er hat anprobiert), phrase = compléter une phrase du livre",
    pistes:"le genre des noms (der Rock, der Mantel, der Schal, der Schirm, der Gürtel, der Pullover, das Kleid, das Hemd, et les noms en -e qui sont féminins), les pluriels avec Umlaut (Röcke, Mäntel) ou en -er / -en / -s / sans changement (Kleider, Hemden, Schals, Pullover, Gürtel), l'Umlaut oublié (Mütze, Röcke, Mäntel, Gürtel, er trägt), la particule séparable de anziehen (er zieht … an, angezogen), les participes irréguliers (getragen, geliehen), les pluriels Kaufhäuser, Imbisse, Verkäuferinnen, Eingänge, les passés sans ge- (verkauft, bezahlt, anprobiert), et les phrases pour faire les achats (Ich suche …, Was kostet …?, Das sieht … aus., Das gefällt mir (nicht)., Das passt mir (nicht)., Das steht dir (nicht)., Das nehme ich., Kann ich das anprobieren?)",
  },
};

/* ---------- SOURCES ---------- */
const SOURCES = [
  { titre:"Photo 1 — livre p. 24", recue:"05.12.2026", contenu:"Chapitre 4 « Kaufen, verkaufen, leihen … » : « Kleidung / Habillement », encadré gris « Das kennst du schon » (die Mütze, die Jacke, der Schal, der Pullover, die Tasche, die Brille, an|ziehen), mots nouveaux (die Hose, der Rock, das Kleid, die Bluse, das Hemd, der Mantel, der Schirm, die Kette, die Sonnenbrille, die Schuhe, tragen avec « Sie trägt am liebsten Röcke. », leihen avec « Kannst du mir eine Jacke leihen? »), encadré bleu marqué □□■ (die Klamotten avec « Meine Lieblingsklamotten sind blau. », der Gürtel)." },
  { titre:"Photo 2 — livre p. 25", recue:"10.12.2026", contenu:"Suite de l'encadré bleu de la p. 24 (die Strumpfhose, die Socken, die Stiefel), encadré bleu marqué □□■ (das Sweatshirt, die Kapuze avec « Sie mag das Sweatshirt mit Kapuze. », das Oberteil, hoch avec « Sie trägt hohe Schuhe. »), « Geschäfte und Orte / Magasins et lieux » (das Schuhgeschäft, das Reisebüro, das Kaufhaus), encadré bleu marqué □■■ (das Shoppingcenter, die Buchhandlung, der Imbiss), « Einkaufen / Faire les achats » avec l'encadré gris « Das kennst du schon » (der Verkäufer, die Verkäuferin, Entschuldigung, wo finde ich …?, Ich suche …, kosten avec « Wie viel / Was kostet die Bluse? », billig ≠ teuer, Das sieht cool/gut/sportlich aus., Das gefällt mir (nicht).)." },
  { titre:"Photo 3 — livre p. 26", recue:"22.12.2026", contenu:"Suite de l'encadré gris « Das kennst du schon » de la p. 25 (Das passt mir (nicht)., Das steht dir (nicht)., Das nehme ich., kurz ≠ lang), mots nouveaux (kaufen avec « Ich kaufe eine Hose. », verkaufen avec « Ich brauche mein Handy nicht mehr, ich verkaufe es. », die Grösse, Welche Grösse hast du?, eng ≠ weit avec « Die Jeans ist zu eng. », bequem ≠ unbequem, die Farbe, hell… ≠ dunkel… avec « Ich mag Dunkelblau. », der Preis, die Kasse, bezahlen avec « Du kannst an der Kasse bezahlen. », der Eingang), encadré bleu marqué □■■ (Kann ich dir/Ihnen helfen?, an|probieren avec « Kann ich das anprobieren? »), encadré bleu marqué □□■ (elegant, modisch sein = in sein, der Kopfhörer, der Akku)." },
];
const SOURCES_NOTE = "Tout vient des pages 24, 25 et 26, et de rien d'autre : les trois pages entières ont été reprises, à la demande de ton papa. Pas de carte pour le titre « Kaufen, verkaufen, leihen … » ni pour la phrase « Ich kann über Kleidung und Mode sprechen und in Geschäften kommunizieren. » : le livre ne les traduit pas. Pas de question sur les signes de prononciation du livre (voyelles soulignées ou pointées). Les pluriels viennent de la notation du livre (-n, -s, -, ¨-e, -er, -en, ¨-) ; die Schuhe et die Klamotten sont marqués (Pl.) : pas de question de pluriel pour eux. Les petits symboles □□■ et □■■ devant les encadrés bleus indiquent sans doute un niveau, mais les photos ne le disent pas : chaque encadré est repris dans son propre paquet, pour pouvoir le décocher. Le haut de la p. 25 (Strumpfhose, Socken, Stiefel) n'a pas de symbole : c'est la suite de l'encadré bleu □□■ de la p. 24, dans le même paquet. Les lignes à barre oblique sont coupées en cartes (Das sieht cool / gut / sportlich aus. ; Das gefällt mir. / Das gefällt mir nicht.) ; « Wie viel kostet die Bluse? » et « Was kostet die Bluse? » sont tous deux justes. Les mauvaises réponses des questions à choix sont des pièges fabriqués pour l'exercice (lettre ou Umlaut oublié, mauvaise terminaison, mauvais mot de la page), jamais du vocabulaire à apprendre. L'agenda donnait le devoir « All Wortschatz Seite 24 » le mardi 8.12 ; la page 25 le mardi 15.12 ; la page 26 et le test sur les pages 24 à 26 le mardi 5.01. En haut de la p. 26, l'encadré gris continue celui de la p. 25 (« Das kennst du schon ») : ces phrases sont dans un paquet « p. 26 » à part. Sur la p. 26, « Kann ich dir/Ihnen helfen? » est coupé en deux cartes (dir = te, tutoiement ; Ihnen = vous, vouvoiement) ; « modisch sein = in sein » : les deux sont acceptés ; les points de « hell… ≠ dunkel… » ne sont pas à écrire.";
const PHOTOS = [
  { titre:"Livre p. 24", url:"/_blob/5335ce481d45ce25a988eb892fe5b0d6" },
  { titre:"Livre p. 25", url:"/_blob/645c6068743fc0a34dbd6a1c71c72783" },
  { titre:"Livre p. 26", url:"/_blob/0a4ede93dc413007b02bf7c8fd91f8e0" },
];

/* ---------- CONTENU : paquets ---------- */
const P = "livre p. 24", Q = "livre p. 25", R = "livre p. 26";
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
  { key:"klamotten", gen:"mot", title:"p. 24-25 · Fringues, ceinture, collants (encadré □□■)", emoji:"👖", unit:"entrées", src:P + ", encadré bleu marqué □□■ (suite p. 25)", items:[
    { de:"die Klamotten", art:"die", fr:["les fringues"], forme:"die Klamotten (Pl.)", ex:"Meine Lieblingsklamotten sind blau.", exFr:"Mes fringues préférées sont bleues.",
      ph:{ s:"Meine ___ sind blau.", h:"Mes fringues préférées", acc:["Lieblingsklamotten"], o:["Lieblingsklamotten","Lieblingsklamoten","Klamotten","Lieblingsschuhe"], fr:"Mes fringues préférées sont bleues." } },
    { de:"der Gürtel", art:"der", pl:"die Gürtel", plo:["die Gürtel","die Gürtels","die Gürteln","die Gurtel"], fr:["la ceinture"], forme:"der Gürtel, -" },
    { de:"die Strumpfhose", art:"die", pl:"die Strumpfhosen", plo:["die Strumpfhosen","die Strumpfhoses","die Strümpfhosen","die Strumpfhose"], fr:["le collant"], forme:"die Strumpfhose, -n", src:Q + ", suite de l'encadré bleu de la p. 24" },
    { de:"die Socken", art:"die", fr:["les chaussettes"], forme:"die Socken (Pl.)", src:Q + ", suite de l'encadré bleu de la p. 24" },
    { de:"die Stiefel", art:"die", fr:["les bottes"], forme:"die Stiefel (Pl.)", src:Q + ", suite de l'encadré bleu de la p. 24" },
  ]},
  { key:"sweat", gen:"mot", title:"p. 25 · Sweatshirt, capuche, top (encadré □□■)", emoji:"🧢", unit:"entrées", src:Q + ", encadré bleu marqué □□■", items:[
    { de:"das Sweatshirt", art:"das", pl:"die Sweatshirts", plo:["die Sweatshirts","die Sweatshirte","die Sweatshirten","die Sweatshirt"], fr:["le sweatshirt"], forme:"das Sweatshirt, -s" },
    { de:"die Kapuze", art:"die", pl:"die Kapuzen", plo:["die Kapuzen","die Kapuzes","die Käpuzen","die Kapuze"], fr:["la capuche"], forme:"die Kapuze, -n", ex:"Sie mag das Sweatshirt mit Kapuze.", exFr:"Elle aime le sweatshirt à capuche.",
      ph:{ s:"Sie mag das Sweatshirt mit ___.", h:"capuche", acc:["Kapuze"], o:["Kapuze","Kapuzen","Kaputze","Oberteil"], fr:"Elle aime le sweatshirt à capuche." } },
    { de:"das Oberteil", art:"das", pl:"die Oberteile", plo:["die Oberteile","die Oberteils","die Oberteilen","die Oberteil"], fr:["le top (partie supérieure d'un vêtement)","le top"], forme:"das Oberteil, -e" },
    { de:"hoch", noArt:true, fr:["haut"], forme:"hoch", ex:"Sie trägt hohe Schuhe.", exFr:"Elle porte des chaussures hautes.",
      ph:{ s:"Sie trägt ___ Schuhe.", h:"des chaussures hautes", acc:["hohe"], o:["hohe","hoche","hoch","hoher"], fr:"Elle porte des chaussures hautes." } },
  ]},
  { key:"orte", gen:"mot", title:"p. 25 · Les magasins et les lieux", emoji:"🏬", unit:"entrées", src:Q + ", « Geschäfte und Orte »", items:[
    { de:"Geschäfte und Orte", noArt:true, fr:["magasins et lieux"], forme:"Geschäfte und Orte", src:Q + ", titre de la liste « Geschäfte und Orte / Magasins et lieux »" },
    { de:"das Schuhgeschäft", art:"das", pl:"die Schuhgeschäfte", plo:["die Schuhgeschäfte","die Schuhgeschäften","die Schuhgeschäfts","die Schuhgeschafte"], fr:["le magasin de chaussures"], forme:"das Schuhgeschäft, -e" },
    { de:"das Reisebüro", art:"das", pl:"die Reisebüros", plo:["die Reisebüros","die Reisebüroe","die Reisebüron","die Reiseburos"], fr:["l'agence de voyages"], forme:"das Reisebüro, -s" },
    { de:"das Kaufhaus", art:"das", pl:"die Kaufhäuser", plo:["die Kaufhäuser","die Kaufhauser","die Kaufhäuse","die Kaufhauses"], fr:["le grand magasin"], forme:"das Kaufhaus, ¨-er" },
  ]},
  { key:"orte2", gen:"mot", title:"p. 25 · Centre commercial, librairie, snack (encadré □■■)", emoji:"🛍️", unit:"entrées", src:Q + ", encadré bleu marqué □■■", items:[
    { de:"das Shoppingcenter", art:"das", pl:"die Shoppingcenter", plo:["die Shoppingcenter","die Shoppingcenters","die Shoppingcentern","die Shoppingcentre"], fr:["le centre commercial"], forme:"das Shoppingcenter, -" },
    { de:"die Buchhandlung", art:"die", pl:"die Buchhandlungen", plo:["die Buchhandlungen","die Buchhandlungs","die Büchhandlungen","die Buchhandlung"], fr:["la librairie"], forme:"die Buchhandlung, -en" },
    { de:"der Imbiss", art:"der", pl:"die Imbisse", plo:["die Imbisse","die Imbisses","die Imbissen","die Imbiss"], fr:["le snack-bar"], forme:"der Imbiss, -e" },
  ]},
  { key:"einkaufen", gen:"mot", title:"p. 25 · Einkaufen : Das kennst du schon", emoji:"💬", unit:"entrées", src:Q + ", « Einkaufen », encadré gris « Das kennst du schon »", items:[
    { de:"Einkaufen", noArt:true, fr:["faire les achats"], forme:"Einkaufen", src:Q + ", titre de la liste « Einkaufen / Faire les achats »" },
    { de:"der Verkäufer", art:"der", pl:"die Verkäufer", plo:["die Verkäufer","die Verkäufers","die Verkäufern","die Verkaufer"], fr:["le vendeur"], forme:"der Verkäufer, -" },
    { de:"die Verkäuferin", art:"die", pl:"die Verkäuferinnen", plo:["die Verkäuferinnen","die Verkäuferinen","die Verkäuferins","die Verkauferinnen"], fr:["la vendeuse"], forme:"die Verkäuferin, -nen" },
    { de:"Entschuldigung, wo finde ich …?", alt:["Entschuldigung, wo finde ich?"], fr:["Pardon, où puis-je trouver… ?"] },
    { de:"Ich suche …", alt:["Ich suche"], fr:["Je cherche…"] },
    { de:"kosten", fr:["coûter"], forme:"kosten", ex:"Wie viel / Was kostet die Bluse?", exFr:"Combien coûte la blouse ?",
      ph:{ s:"Wie viel / Was ___ die Bluse?", h:"Combien coûte la blouse ?", acc:["kostet"], o:["kostet","kosten","kostest","koste"], fr:"Combien coûte la blouse ?" } },
    { de:"Was kostet die Bluse?", alt:["Wie viel kostet die Bluse?","Wie viel / Was kostet die Bluse?"], fr:["Combien coûte la blouse ?"], forme:"Wie viel / Was kostet die Bluse?" },
    { de:"billig", noArt:true, fr:["bon marché"], contr:"teuer", contrO:["teuer","billiger","cool","sportlich"] },
    { de:"teuer", noArt:true, fr:["cher"], contr:"billig", contrO:["billig","teurer","gut","hoch"] },
    { de:"Das sieht cool aus.", fr:["Ça a l'air cool. / Ça fait cool."], src:Q + ", « Das sieht cool/gut/sportlich aus. »" },
    { de:"Das sieht gut aus.", fr:["Ça a l'air bien. / Ça fait bien."], src:Q + ", « Das sieht cool/gut/sportlich aus. »" },
    { de:"Das sieht sportlich aus.", fr:["Ça a l'air sport. / Ça fait sport."], src:Q + ", « Das sieht cool/gut/sportlich aus. »" },
    { de:"Das gefällt mir.", fr:["Ça me plaît."], src:Q + ", « Das gefällt mir (nicht). »" },
    { de:"Das gefällt mir nicht.", fr:["Ça ne me plaît pas."], src:Q + ", « Das gefällt mir (nicht). »" },
  ]},
  { key:"passt", gen:"mot", title:"p. 26 · Einkaufen : Das kennst du schon (suite)", emoji:"🪞", unit:"entrées", src:R + ", encadré gris « Das kennst du schon » (suite de la p. 25)", items:[
    { de:"Das passt mir.", fr:["Ça me va."], src:R + ", « Das passt mir (nicht). »" },
    { de:"Das passt mir nicht.", fr:["Ça ne me va pas."], src:R + ", « Das passt mir (nicht). »" },
    { de:"Das steht dir.", fr:["Ça te va bien."], src:R + ", « Das steht dir (nicht). »" },
    { de:"Das steht dir nicht.", fr:["Ça ne te va pas bien."], src:R + ", « Das steht dir (nicht). »" },
    { de:"Das nehme ich.", fr:["Je prends ça."] },
    { de:"kurz", noArt:true, fr:["court"], contr:"lang", contrO:["lang","kürz","länger","weit"] },
    { de:"lang", noArt:true, fr:["long"], contr:"kurz", contrO:["kurz","lange","eng","kürzer"] },
  ]},
  { key:"kaufen", gen:"mot", title:"p. 26 · Acheter, vendre, payer", emoji:"🛒", unit:"verbes", src:R + ", mots nouveaux (verbes)", items:[
    { de:"kaufen", fr:["acheter"], forme:"kaufen, er kauft, hat gekauft", ex:"Ich kaufe eine Hose.", exFr:"J'achète un pantalon.",
      pres:"er kauft", presAcc:["er kauft","kauft"], presO:["er kauft","er käuft","er kaufst","er kaufen"],
      pp:"er hat gekauft", ppAcc:["er hat gekauft","hat gekauft"], ppO:["er hat gekauft","er hat gekaufen","er ist gekauft","er hat kauft"],
      ph:{ s:"Ich ___ eine Hose.", h:"J'achète un pantalon.", acc:["kaufe"], o:["kaufe","kauft","kaufst","verkaufe"], fr:"J'achète un pantalon." } },
    { de:"verkaufen", fr:["vendre"], forme:"verkaufen, er verkauft, hat verkauft", ex:"Ich brauche mein Handy nicht mehr, ich verkaufe es.", exFr:"Je n'ai plus besoin de mon natel, je le vends.",
      pres:"er verkauft", presAcc:["er verkauft","verkauft"], presO:["er verkauft","er verkäuft","er verkaufst","er verkaufen"],
      pp:"er hat verkauft", ppAcc:["er hat verkauft","hat verkauft"], ppO:["er hat verkauft","er hat geverkauft","er hat verkaufen","er ist verkauft"],
      ph:{ s:"Ich brauche mein Handy nicht mehr, ich ___ es.", h:"je le vends", acc:["verkaufe"], o:["verkaufe","verkauft","verkaufst","kaufe"], fr:"Je n'ai plus besoin de mon natel, je le vends." } },
    { de:"bezahlen", fr:["payer"], forme:"bezahlen, er bezahlt, hat bezahlt", ex:"Du kannst an der Kasse bezahlen.", exFr:"Tu peux payer à la caisse.",
      pres:"er bezahlt", presAcc:["er bezahlt","bezahlt"], presO:["er bezahlt","er bezählt","er bezahlst","er bezahlen"],
      pp:"er hat bezahlt", ppAcc:["er hat bezahlt","hat bezahlt"], ppO:["er hat bezahlt","er hat gebezahlt","er hat bezahlen","er ist bezahlt"],
      ph:{ s:"Du kannst an der Kasse ___.", h:"payer", acc:["bezahlen"], o:["bezahlen","bezahlt","bezahlst","verkaufen"], fr:"Tu peux payer à la caisse." } },
  ]},
  { key:"groesse", gen:"mot", title:"p. 26 · Taille, couleur, prix", emoji:"🏷️", unit:"entrées", src:R + ", mots nouveaux", items:[
    { de:"die Grösse", alt:["die Größe"], art:"die", pl:"die Grössen", plo:["die Grössen","die Grösses","die Grosse","die Grösse"], fr:["la taille"], forme:"die Grösse, -n" },
    { de:"Welche Grösse hast du?", alt:["Welche Größe hast du?"], fr:["Quelle taille as-tu ?"] },
    { de:"eng", noArt:true, fr:["étroit, étroite"], contr:"weit", contrO:["weit","enger","lang","bequem"], ex:"Die Jeans ist zu eng.", exFr:"Le jean est trop étroit.",
      ph:{ s:"Die Jeans ist zu ___.", h:"Le jean est trop étroit.", acc:["eng"], o:["eng","weit","enge","engen"], fr:"Le jean est trop étroit." } },
    { de:"weit", noArt:true, fr:["large"], contr:"eng", contrO:["eng","weiter","kurz","unbequem"] },
    { de:"bequem", noArt:true, fr:["confortable"], contr:"unbequem", contrO:["unbequem","nichtbequem","bequemer","eng"] },
    { de:"unbequem", noArt:true, fr:["inconfortable"], contr:"bequem", contrO:["bequem","unbequemer","weit","hell"] },
    { de:"die Farbe", art:"die", pl:"die Farben", plo:["die Farben","die Farbes","die Färben","die Farbe"], fr:["la couleur"], forme:"die Farbe, -n" },
    { de:"hell", noArt:true, fr:["clair"], forme:"hell…", contr:"dunkel", contrO:["dunkel","heller","dünkel","lang"] },
    { de:"dunkel", noArt:true, fr:["foncé"], forme:"dunkel…", contr:"hell", contrO:["hell","dunkler","hel","kurz"], ex:"Ich mag Dunkelblau.", exFr:"J'aime bien le bleu foncé.",
      ph:{ s:"Ich mag ___.", h:"le bleu foncé", acc:["Dunkelblau"], o:["Dunkelblau","Hellblau","Dunkelblaue","Dunkel Blau"], fr:"J'aime bien le bleu foncé." } },
    { de:"der Preis", art:"der", pl:"die Preise", plo:["die Preise","die Preisen","die Preis","die Preiser"], fr:["le prix"], forme:"der Preis, -e" },
    { de:"die Kasse", art:"die", pl:"die Kassen", plo:["die Kassen","die Kasses","die Kässen","die Kasse"], fr:["la caisse"], forme:"die Kasse, -n" },
    { de:"der Eingang", art:"der", pl:"die Eingänge", plo:["die Eingänge","die Eingange","die Eingangs","die Eingängen"], fr:["l'entrée"], forme:"der Eingang, ¨-e" },
  ]},
  { key:"helfen", gen:"mot", title:"p. 26 · Aider, essayer (encadré □■■)", emoji:"🙋", unit:"entrées", src:R + ", encadré bleu marqué □■■", items:[
    { de:"Kann ich dir helfen?", fr:["Puis-je t'aider ?"], src:R + ", encadré □■■, « Kann ich dir/Ihnen helfen? »" },
    { de:"Kann ich Ihnen helfen?", fr:["Puis-je vous aider ?"], src:R + ", encadré □■■, « Kann ich dir/Ihnen helfen? »" },
    { de:"anprobieren", alt:["an|probieren"], fr:["essayer (un vêtement)"], forme:"an|probieren, er probiert … an, hat anprobiert", ex:"Kann ich das anprobieren?", exFr:"Est-ce que je peux essayer cela ?",
      pres:"er probiert an", presAcc:["er probiert an","probiert an"], presO:["er probiert an","er anprobiert","er probierst an","er probieren an"],
      pp:"er hat anprobiert", ppAcc:["er hat anprobiert","hat anprobiert"], ppO:["er hat anprobiert","er hat angeprobiert","er hat geanprobiert","er ist anprobiert"],
      ph:{ s:"Kann ich das ___?", h:"Est-ce que je peux essayer cela ?", acc:["anprobieren"], o:["anprobieren","probieren an","anprobiert","kaufen"], fr:"Est-ce que je peux essayer cela ?" } },
  ]},
  { key:"mode", gen:"mot", title:"p. 26 · Élégant, à la mode, casque (encadré □□■)", emoji:"🎧", unit:"entrées", src:R + ", encadré bleu marqué □□■", items:[
    { de:"elegant", noArt:true, fr:["élégant, élégante"] },
    { de:"modisch sein", alt:["in sein","modisch sein = in sein"], noArt:true, fr:["être à la mode, être in"], forme:"modisch sein = in sein" },
    { de:"der Kopfhörer", art:"der", pl:"die Kopfhörer", plo:["die Kopfhörer","die Kopfhörers","die Kopfhörern","die Kopfhorer"], fr:["le casque"], forme:"der Kopfhörer, -" },
    { de:"der Akku", art:"der", pl:"die Akkus", plo:["die Akkus","die Akkue","die Akkun","die Akku"], fr:["la batterie (rechargeable)"], forme:"der Akku, -s" },
  ]},
];

/* ---------- fiche ---------- */
const listeMots = key => DECKS.find(d => d.key === key).items.map(it =>
  `<div class="wl"><div class="de">${esc(it.forme || it.de)}${it.pl ? `<span class="pl">pluriel : ${esc(it.pl)}</span>` : ""}</div><div class="fr">${esc(it.fr[0])}${it.contr ? " (contraire : " + esc(it.contr) + ")" : ""}</div>${it.ex ? `<div class="ex">${esc(it.ex)} <i>${esc(it.exFr)}</i></div>` : ""}</div>`).join("");
const FICHE = [
  { icon:"🧣", titre:"p. 24 · Das kennst du schon", count:7, html:() => listeMots("kennst"),
    astuce:"Tu connais déjà ces mots : vérifie surtout l'article. Mütze, Jacke, Tasche, Brille finissent par -e et sont féminins (die) ; Schal et Pullover sont masculins (der). Pour an|ziehen, la barre | montre la particule qui part à la fin : er zieht … an, et au passé hat … angezogen." },
  { icon:"👕", titre:"p. 24 · Les vêtements (mots nouveaux)", count:11, html:() => listeMots("kleidung"),
    astuce:"Range-les par article : der Rock, der Mantel, der Schirm ; das Kleid, das Hemd ; die Hose, die Bluse, die Kette, die Sonnenbrille. Deux pluriels prennent un Umlaut : der Rock → die Röcke, der Mantel → die Mäntel. die Schuhe n'existe ici qu'au pluriel (Pl.)." },
  { icon:"🧥", titre:"p. 24 · Porter, prêter", count:2, html:() => listeMots("verben"),
    astuce:"tragen prend un Umlaut avec er : er trägt (mais hat getragen, sans Umlaut). leihen fait hat geliehen : le ei devient ie au passé." },
  { icon:"👖", titre:"p. 24-25 · Fringues, ceinture, collants (encadré □□■)", count:5, html:() => listeMots("klamotten"),
    astuce:"Le petit symbole □□■ de ton livre marque cet encadré, qui continue en haut de la p. 25 : demande à ton maître s'il est pour ton niveau. En attendant, il est dans l'outil, dans son propre paquet. der Gürtel ne change pas au pluriel (Gürtel, -) : die Gürtel. die Socken et die Stiefel n'existent ici qu'au pluriel (Pl.)." },
  { icon:"🧢", titre:"p. 25 · Sweatshirt, capuche, top (encadré □□■)", count:4, html:() => listeMots("sweat"),
    astuce:"das Sweatshirt et das Oberteil sont neutres (das). hoch devient hohe devant un nom : Sie trägt hohe Schuhe." },
  { icon:"🏬", titre:"p. 25 · Les magasins et les lieux", count:4, html:() => listeMots("orte"),
    astuce:"Les trois magasins sont neutres (das). Le pluriel de das Kaufhaus prend un Umlaut : die Kaufhäuser." },
  { icon:"🛍️", titre:"p. 25 · Centre commercial, librairie, snack (encadré □■■)", count:3, html:() => listeMots("orte2"),
    astuce:"Le symbole □■■ marque un autre encadré : il est dans son propre paquet, pour pouvoir le cocher ou non. das Shoppingcenter ne change pas au pluriel ; der Imbiss fait die Imbisse." },
  { icon:"💬", titre:"p. 25 · Einkaufen : Das kennst du schon", count:14, html:() => listeMots("einkaufen"),
    astuce:"Ce sont les phrases du magasin : récite-les comme un petit dialogue. Entschuldigung, wo finde ich …? Ich suche … Was kostet die Bluse? Das sieht gut aus. Das gefällt mir (nicht). Et apprends billig ≠ teuer par paire." },
  { icon:"🪞", titre:"p. 26 · Einkaufen : Das kennst du schon (suite)", count:7, html:() => listeMots("passt"),
    astuce:"Suite des phrases du magasin de la p. 25. Attention aux deux verbes : Das passt mir = la taille me va ; Das steht dir = ça te va bien (c'est joli sur toi). Et kurz ≠ lang par paire." },
  { icon:"🛒", titre:"p. 26 · Acheter, vendre, payer", count:3, html:() => listeMots("kaufen"),
    astuce:"verkaufen et bezahlen n'ont pas de ge- au passé : hat verkauft, hat bezahlt (mais hat gekauft). Aucun Umlaut : er kauft, er verkauft." },
  { icon:"🏷️", titre:"p. 26 · Taille, couleur, prix", count:12, html:() => listeMots("groesse"),
    astuce:"die Grösse, die Farbe, die Kasse finissent par -e : féminins (die). der Preis et der Eingang sont masculins ; der Eingang prend un Umlaut au pluriel : die Eingänge. Apprends les contraires par paire : eng ≠ weit, bequem ≠ unbequem, hell ≠ dunkel." },
  { icon:"🙋", titre:"p. 26 · Aider, essayer (encadré □■■)", count:3, html:() => listeMots("helfen"),
    astuce:"dir = te (à un copain), Ihnen = vous (à un adulte, avec une majuscule). an|probieren a une particule séparable : er probiert … an, et au passé hat anprobiert, sans ge-." },
  { icon:"🎧", titre:"p. 26 · Élégant, à la mode, casque (encadré □□■)", count:4, html:() => listeMots("mode"),
    astuce:"Le symbole □□■ marque cet encadré, dans son propre paquet. der Kopfhörer ne change pas au pluriel ; der Akku fait die Akkus." },
  { icon:"🎯", titre:"Mes réflexes pour le devoir", tips:[
    "Chaque nom avec son article et son pluriel, toujours ensemble : der Rock – die Röcke, das Kleid – die Kleider, das Hemd – die Hemden.",
    "Les Umlaute comptent : Mütze, Röcke, Mäntel, Gürtel, er trägt. Dans cet outil, « Mutze » au lieu de « Mütze » est faux, comme au contrôle.",
    "Lis la petite marque du livre après la virgule : -n (die Hosen), -s (die Schals), - (die Pullover, die Gürtel), ¨-e (die Röcke), -er (die Kleider), -en (die Hemden), ¨- (die Mäntel).",
    "Récite les phrases du livre à voix haute : Sie trägt am liebsten Röcke. Kannst du mir eine Jacke leihen? Sie mag das Sweatshirt mit Kapuze. Sie trägt hohe Schuhe. Was kostet die Bluse?",
    "Les Umlaute de la p. 25 comptent aussi : Schuhgeschäft, Reisebüro, Kaufhäuser, Verkäufer, Verkäuferin, Das gefällt mir.",
    "Page 26 : hat gekauft, mais hat verkauft, hat bezahlt et hat anprobiert, sans ge-. Et die Eingänge, avec Umlaut."] },
];

/* ---------- types de questions ---------- */
const KINDS = {
  mcq_mot:    { type:"mcq",  tag:"allemand",  aspect:"sens",   consigne:"Choisis la traduction en français." },
  type_mot:   { type:"type", tag:"allemand",  aspect:"sens",   consigne:"Écris en allemand." },
  mcq_pres:   { type:"mcq",  tag:"verbe",     aspect:"pres",   consigne:"Choisis la forme avec « er »." },
  type_pres:  { type:"type", tag:"verbe",     aspect:"pres",   consigne:"Écris la forme avec « er » (présent)." },
  mcq_pp:     { type:"mcq",  tag:"verbe",     aspect:"pp",     consigne:"Choisis le passé (Perfekt) avec « er »." },
  type_pp:    { type:"type", tag:"verbe",     aspect:"pp",     consigne:"Écris le passé (Perfekt) avec « er »." },
  mcq_contr:  { type:"mcq",  tag:"contraire", aspect:"contr",  consigne:"Choisis le contraire (≠)." },
  type_contr: { type:"type", tag:"contraire", aspect:"contr",  consigne:"Écris le contraire (≠) en allemand." },
  mcq_art:    { type:"mcq",  tag:"article",   aspect:"art",    consigne:"Choisis l'article : der, die ou das." },
  mcq_pl:     { type:"mcq",  tag:"pluriel",   aspect:"pl",     consigne:"Choisis le pluriel." },
  type_pl:    { type:"type", tag:"pluriel",   aspect:"pl",     consigne:"Écris le pluriel, avec l'article." },
  mcq_phrase: { type:"mcq",  tag:"phrase",    aspect:"phrase", consigne:"Complète la phrase." },
  type_phrase:{ type:"type", tag:"phrase",    aspect:"phrase", consigne:"Complète la phrase (écris ce qui manque)." },
};
const KIND_ORDER = ["mcq_mot","type_mot","mcq_contr","type_contr","mcq_art","mcq_pl","type_pl","mcq_pres","type_pres","mcq_pp","type_pp","mcq_phrase","type_phrase"];
const TAG_LABEL = { allemand:"vocabulaire", contraire:"contraire", verbe:"forme du verbe", article:"der / die / das", pluriel:"pluriel", phrase:"phrase à compléter" };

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
/* dos des cartes (v2, couche Langues v4) : allemand et français côte à côte */
const duo = (mot, plus, fr, src) => versoDuo({ langue:"allemand", drapeau:"🇩🇪", lang:"de", mot, plus, fr, src });
const faceDuo = (tag, front, frontMini, backHtml) => ({ tagF:TAG_LABEL[tag], front, frontMini, tagB:"Réponse", backHtml });
const phraseExpl = (ph, src) => `${ph.s.replace("___", ph.acc[0])} = ${ph.fr} — ${src}.`;

const GENS = {
  mot:{
    label: (d, it) => itemLabel(it),
    cards: (d, it) => { const out = [{ aspect:"sens", mcqOnly:false, levels:ALL }];
      if (it.contr) out.push({ aspect:"contr", mcqOnly:false, levels:ALL });
      if (it.art) out.push({ aspect:"art", mcqOnly:true, levels:ALL });
      if (it.pl) out.push({ aspect:"pl", mcqOnly:false, levels:ALL });
      if (it.pres) out.push({ aspect:"pres", mcqOnly:false, levels:ALL });
      if (it.pp) out.push({ aspect:"pp", mcqOnly:false, levels:ALL });
      if (it.ph) out.push({ aspect:"phrase", mcqOnly:false, levels:ALL });
      return out; },
    kinds: (d, it, diff) => { const out = [choix(diff, "mcq_mot", "type_mot")];
      if (it.contr) out.push(choix(diff, "mcq_contr", "type_contr"));
      if (it.art) out.push("mcq_art");
      if (it.pl) out.push(choix(diff, "mcq_pl", "type_pl"));
      if (it.pres) out.push(choix(diff, "mcq_pres", "type_pres"));
      if (it.pp) out.push(choix(diff, "mcq_pp", "type_pp"));
      if (it.ph) out.push(choix(diff, "mcq_phrase", "type_phrase"));
      return out; },
    base: (it, d) => `${it.forme || it.de}${it.pl ? " (pluriel : " + it.pl + ")" : ""} = ${it.fr[0]}${it.contr ? " (contraire : " + it.contr + ")" : ""}${it.ex ? ". " + it.ex + " = " + it.exFr : ""} — ${it.src || d.src}.`,
    fill: (q, kind, it, d) => {
      const base = GENS.mot.base(it, d);
      q.expl = base; q.keep = true;
      switch(kind){
        case "mcq_mot":    q.word = it.de; q.options = fillOpts(it.fr[0], d.items.filter(x => x !== it && !!x.pres === !!it.pres).map(x => x.fr[0]), memeSorte(it)); q.answer = it.fr[0]; break;
        case "type_mot":   q.word = it.fr[0]; q.accept = [it.de, ...(it.alt || [])]; q.answer = it.de; if (it.art) q.consigne = "Écris en allemand, avec l'article."; if (it.noArt) q.keep = false; break;
        case "mcq_contr":  q.word = it.de; q.hint = it.fr[0]; q.options = shuffle(it.contrO.slice()); q.answer = it.contr; break;
        case "type_contr": q.word = it.de; q.hint = it.fr[0]; q.accept = [it.contr]; q.answer = it.contr; break;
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
    face: (d, it) => { const src = it.src || d.src, dos = plus => duo(it.de, plus, it.fr[0], src);
      const out = [faceDuo("allemand", it.de, "", dos(it.pl ? "pluriel : " + it.pl : it.forme && it.forme !== it.de && !it.art ? it.forme : ""))];
      if (it.contr) out.push(faceDuo("contraire", it.de + " ≠ ?", it.fr[0], dos("contraire : " + it.contr)));
      if (it.art) out.push(faceDuo("article", stripDe(it.de), it.fr[0], dos("")));
      if (it.pl) out.push(faceDuo("pluriel", it.de, it.fr[0], dos("pluriel : " + it.pl)));
      if (it.pres) out.push(faceDuo("verbe", it.de + " → er …", it.fr[0], dos(it.pres)));
      if (it.pp) out.push(faceDuo("verbe", it.de + " → passé avec er", it.fr[0], dos(it.pp)));
      if (it.ph) out.push(faceDuo("phrase", it.ph.s, it.ph.h, duo(it.ph.s.replace("___", it.ph.acc[0]), "", it.ph.fr, src)));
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
    face: (d, it) => [faceDuo("phrase", it.s, it.h || "", duo(it.s.replace("___", it.acc[0]), "", it.fr, it.src || d.src))],
  },
};
