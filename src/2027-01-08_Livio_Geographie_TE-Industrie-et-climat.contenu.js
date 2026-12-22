/* ============================================================
   CONTENU — Géographie, TE « Industrie et climat »
   Outil de révision de Livio — 10e HarmoS. Épreuve : vendredi 8 janvier 2027.
   Ce fichier est la seule partie propre à cet outil. Il est assemblé avec
   claude/couche-dossier.js et claude/noyau-quiz.js par claude/assembler.py (--couche dossier).
   CSS du Dossier reprise du contenu de sciences S3, palette, polices et en-tête propres à ce thème.
   ============================================================ */

const CSS_THEME = `
/* L'étiquette de prix et le diagramme climatique : bleu des colonnes de pluie, rouge de la courbe de température, jaune des étiquettes de vitrine, fond gris d'hiver ; titres en Bricolage Grotesque, cours en Literata, outil en Figtree. */
:root{
  --dock:#E7EDF2; --sheet:#FFFFFF; --ink:#14212E; --soft:#4D5F71; --st:#8595A5; --rule:#C8D3DD;
  --box:#1D5C8F; --box-wash:#DFEBF5; --crane:#E3B21C; --crane-ink:#2A2000; --board:#12263A; --on-box:#FFFFFF;
  --good:#1F7350; --good-wash:#DAF0E5; --bad:#B3243B; --bad-wash:#F9E0E4;
  --gen:#5B6670; --gen-wash:#EDF0F2; --book-wash:#FFF3C4; --book-ink:#5C4500; --dico:#6A3D8F; --dico-wash:#EFE6F7;
  --land:#D9E4EC; --r1:#1D5C8F; --r2:#C0392F; --r3:#1F7350; --r4:#6A3D8F; --r5:#A87C00; --r6:#12263A;
  --display:'Bricolage Grotesque',system-ui,sans-serif;
  --ui:'Figtree',system-ui,-apple-system,'Segoe UI',sans-serif;
  --read:'Literata',Georgia,'Times New Roman',serif;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --dock:#0E161E; --sheet:#17222D; --ink:#E4ECF3; --soft:#9DB0C1; --st:#5E7082; --rule:#2B3A49;
  --box:#7DB9E8; --box-wash:#173248; --crane:#F1C84B; --crane-ink:#2A2000; --board:#0A1118; --on-box:#05192A;
  --good:#6FD39B; --good-wash:#14301F; --bad:#FF8F9C; --bad-wash:#3A1820;
  --gen:#A3AFB8; --gen-wash:#222B31; --book-wash:#3A3212; --book-ink:#F4D67E; --dico:#C9A3EC; --dico-wash:#2B2136;
  --land:#1F2C38; --r1:#7DB9E8; --r2:#F08B80; --r3:#6FD39B; --r4:#C9A3EC; --r5:#F1C84B; --r6:#E4ECF3; color-scheme:dark}}
:root[data-theme="dark"]{
  --dock:#0E161E; --sheet:#17222D; --ink:#E4ECF3; --soft:#9DB0C1; --st:#5E7082; --rule:#2B3A49;
  --box:#7DB9E8; --box-wash:#173248; --crane:#F1C84B; --crane-ink:#2A2000; --board:#0A1118; --on-box:#05192A;
  --good:#6FD39B; --good-wash:#14301F; --bad:#FF8F9C; --bad-wash:#3A1820;
  --gen:#A3AFB8; --gen-wash:#222B31; --book-wash:#3A3212; --book-ink:#F4D67E; --dico:#C9A3EC; --dico-wash:#2B2136;
  --land:#1F2C38; --r1:#7DB9E8; --r2:#F08B80; --r3:#6FD39B; --r4:#C9A3EC; --r5:#F1C84B; --r6:#E4ECF3; color-scheme:dark}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{background:var(--dock);color:var(--ink);font-family:var(--ui);font-size:16px;line-height:1.5}
.wrap{max-width:640px;margin:0 auto;padding-block:18px 110px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
button{font:inherit;color:inherit}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid var(--crane);outline-offset:2px}

/* en-tête : une étiquette de prix qui porte un petit diagramme climatique */
.head{position:relative;display:flex;gap:16px;align-items:center;margin-bottom:18px;padding:16px 14px;border-radius:4px;color:#fff;background:#12263A}
.head-code{flex:none;width:76px}.head-code svg{display:block;width:76px;height:auto}
.head h1{font-family:var(--display);font-weight:800;letter-spacing:-.4px;font-size:clamp(25px,7.2vw,33px);line-height:1;margin:0;text-wrap:balance}
.head p{margin:4px 0 0;font-size:14px;opacity:.92}

.screen{display:flex;flex-direction:column;gap:12px}
.intro{margin:0;font-size:15.5px}
.lab{font-family:var(--display);font-weight:700;font-size:22px;margin:12px 0 0}
.fine{font-size:13px;color:var(--soft);margin:0}
.warn{background:var(--bad-wash);border-left:3px solid var(--bad);padding:10px 12px;font-size:14px;border-radius:0 6px 6px 0;margin:0}
.note{background:var(--box-wash);border-radius:6px;padding:10px 12px;font-size:14px;margin:0}
.back{align-self:flex-start;background:none;border:0;color:var(--box);font-weight:700;padding:0;cursor:pointer}
.cta{width:100%;padding:15px;border:0;border-radius:4px;background:var(--box);color:var(--on-box);font-family:var(--display);font-weight:700;font-size:20px;letter-spacing:.3px;cursor:pointer}
.cta:disabled{opacity:.45;cursor:not-allowed}
.ghost{width:100%;padding:12px;border:1px solid var(--rule);border-radius:4px;background:var(--sheet);font-weight:700;font-size:14.5px;cursor:pointer}
.ghost.small{font-size:13.5px;padding:10px}
.ghost.danger{color:var(--bad)}
.row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}

/* ===== DOSSIER (e-book) ===== */
.toc-ch{display:flex;flex-direction:column;gap:6px}
.toc-ch h2{font-family:var(--display);font-weight:800;font-size:26px;line-height:1.1;margin:14px 0 2px;display:flex;flex-direction:column;gap:2px}
.toc-ch h2 span{font-family:var(--ui);font-weight:600;font-size:14px;color:var(--soft)}
.toc-item{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;text-align:left;background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:11px 12px;cursor:pointer}
.code{font-family:var(--display);font-weight:800;font-size:16px;background:var(--board);color:var(--crane);padding:3px 8px;border-radius:2px;letter-spacing:.5px;min-width:42px;text-align:center}
.toc-t{font-weight:700;font-size:15px;line-height:1.3}
.toc-s{display:block;font-weight:400;font-size:12.5px;color:var(--soft)}
.legend{display:flex;flex-direction:column;gap:6px;background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:12px}
.legend p{margin:0;font-size:14px;display:flex;gap:8px;align-items:baseline}

.page{background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:18px 16px 20px;display:flex;flex-direction:column;gap:14px}
.crumb{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:13px;color:var(--soft)}
.page h2{font-family:var(--display);font-weight:800;font-size:clamp(26px,7.5vw,32px);line-height:1.05;margin:0;text-wrap:balance}
.objective{margin:0;padding:10px 12px;border:2px solid var(--board);border-radius:3px;font-size:14.5px;background:var(--dock)}
.objective b{display:block;font-family:var(--display);font-size:15px;letter-spacing:.3px;color:var(--soft);font-weight:700}
.read{font-family:var(--read);font-size:17px;line-height:1.65;margin:0;max-width:65ch}
.page h3{font-family:var(--display);font-weight:700;font-size:21px;margin:6px 0 -4px}
.def{border-left:4px solid var(--box);padding:4px 0 4px 12px;display:flex;flex-direction:column;gap:2px}
.def-term{font-family:var(--display);font-weight:800;font-size:20px;line-height:1.15}
.def .read{font-size:16.5px}
.def.gen{border-left:4px dashed var(--gen);background:var(--gen-wash);padding:8px 10px 8px 12px;border-radius:0 4px 4px 0}
.def.book{border-left:4px solid var(--crane);background:var(--book-wash);padding:9px 10px 9px 12px;border-radius:0 14px 14px 0}
.def.book .read{font-weight:600}
.tag.book{background:var(--crane);color:var(--crane-ink)}
.step.st .step-bar{width:6px;justify-self:center;opacity:.55}
.rv-d{font-family:var(--display);font-weight:700;font-size:15px;color:var(--soft)}
.rv-c{font-size:12.5px;font-weight:700;color:var(--box);margin-top:3px}
.nike{gap:10px}
.nk{display:flex;flex-direction:column;gap:3px}
.nk-r{font-weight:700;font-size:14px}
.tag{display:inline-block;white-space:nowrap;flex:none;font-family:var(--ui);font-size:11.5px;font-weight:700;padding:1px 7px;border-radius:3px;vertical-align:2px}
.tag.mine{background:var(--box-wash);color:var(--box)}
.tag.gen{background:var(--gen-wash);color:var(--gen);border:1px dashed var(--gen)}
.mywork{background:var(--box-wash);border-radius:4px;padding:10px 12px;display:flex;flex-direction:column;gap:5px}
.mywork-t{font-weight:700;font-size:14px;color:var(--box);margin:0}
.mywork ul{margin:0;padding-left:18px}
.mywork li{font-family:var(--read);font-size:15.5px;margin:2px 0}
.tip{margin:0;padding:10px 12px;border-radius:4px;background:var(--board);color:#E9EEF2;font-size:15px}
.tip b{color:var(--crane);font-family:var(--display);font-size:17px;display:block}
.todo{margin:0;padding:10px 12px;border:1px dashed var(--bad);border-radius:4px;font-size:14px;color:var(--ink)}
.src{font-size:12.5px;color:var(--soft);margin:0}
.exl{display:flex;flex-direction:column;gap:0;border:1px solid var(--rule);border-radius:4px;overflow:hidden}
.exl-t{margin:0;padding:8px 12px;font-weight:700;font-size:14px;background:var(--box-wash);color:var(--box)}
.exr{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 10px;padding:9px 12px;border-top:1px solid var(--rule);font-size:14.5px}
.exr .code{font-size:13px;min-width:0;padding:2px 6px;align-self:start}
.exr b{font-weight:600}
.exr span.so{display:block;color:var(--soft);font-size:13.5px;margin-top:2px}
.links{display:flex;flex-direction:column;gap:10px}
.lk{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start;padding:10px 12px;border:1px solid var(--rule);border-radius:4px}
.lk-ids{display:flex;flex-direction:column;gap:4px;align-items:center}
.lk-ids button{border:0;background:var(--board);color:var(--crane);font-family:var(--display);font-weight:800;font-size:14px;padding:2px 7px;border-radius:2px;cursor:pointer}
.lk-ids i{font-style:normal;color:var(--soft);font-size:12px;line-height:1}
.lk p{margin:0;font-size:15px}
.trio{display:flex;flex-direction:column;gap:0}
.trio-s{display:grid;grid-template-columns:44px minmax(0,1fr);gap:12px;padding:10px 0}
.trio-s + .trio-s{border-top:1px dashed var(--rule)}
.trio-k{font-family:var(--display);font-weight:800;font-size:28px;line-height:1;color:var(--on-box);background:var(--box);border-radius:3px;display:flex;align-items:center;justify-content:center;height:44px}
.trio-s b{display:block;font-family:var(--display);font-size:20px;line-height:1.1}
.trio-s p{margin:2px 0 6px;font-size:14.5px;color:var(--soft)}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chips button{border:1px solid var(--rule);background:var(--dock);border-radius:3px;padding:3px 8px;font-size:13px;font-weight:700;cursor:pointer}
.rv-s{width:34px;height:34px;color:var(--box)}
.sect6{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.sx{border:2px solid var(--board);border-radius:3px;padding:9px 10px;display:flex;flex-direction:column;gap:3px;min-width:0}
.sx b{font-family:var(--display);font-size:17px;line-height:1.1}
.sx span{font-size:13.5px;color:var(--soft)}
.pbar{position:sticky;top:env(safe-area-inset-top,0px);z-index:4;display:flex;align-items:center;gap:12px;background:var(--dock);border-bottom:1px solid var(--rule);
  margin-left:calc(-1 * max(16px, env(safe-area-inset-left, 0px)));margin-right:calc(-1 * max(16px, env(safe-area-inset-right, 0px)));
  padding:9px max(16px, env(safe-area-inset-right, 0px)) 9px max(16px, env(safe-area-inset-left, 0px))}
.pbar-back{flex:none;background:none;border:0;color:var(--box);font-weight:700;font-size:15px;padding:4px 0;cursor:pointer}
.pbar-t{min-width:0;flex:1;display:flex;gap:8px;align-items:center}
.pbar-t .code{flex:none;font-size:13px;min-width:0;padding:2px 6px}
.pbar-x{min-width:0;font-weight:700;font-size:14.5px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:10;background:var(--dock)}
.vid{display:flex;gap:12px;align-items:center;padding:10px 12px;border-radius:4px;background:var(--board);color:#E9EEF2;text-decoration:none;margin:0}
.vid b{display:block;font-size:15.5px;color:#fff}.vid small{display:block;font-size:12.5px;color:#C9D3E0}
.vid-i{flex:none;width:38px;height:38px;border-radius:50%;background:var(--crane);color:var(--crane-ink);display:flex;align-items:center;justify-content:center;font-size:15px;padding-left:2px}
.vid.off{background:var(--gen-wash);color:var(--gen);border:1px dashed var(--gen)}.vid.off b{color:var(--gen)}.vid.off small{color:var(--gen)}.vid.off .vid-i{background:var(--rule);color:var(--soft)}
.vthumb{position:relative;display:block;width:100%;aspect-ratio:16/9;padding:0;border:0;border-radius:4px;overflow:hidden;background:var(--board);cursor:pointer;color:#fff;text-align:left}
.vthumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55}
.vthumb-play{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:62px;height:62px;border-radius:50%;background:var(--crane);color:var(--crane-ink);display:flex;align-items:center;justify-content:center;font-size:24px;padding-left:4px;box-shadow:0 2px 10px rgba(0,0,0,.35)}
.vthumb-t{position:absolute;left:0;right:0;bottom:0;padding:10px 12px;background:linear-gradient(transparent,rgba(10,17,23,.9))}
.vthumb-t b{display:block;font-size:15.5px}.vthumb-t small{display:block;font-size:12.5px;color:#D5DEE6}
.vplay{display:flex;flex-direction:column;gap:8px}
.vframe{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:4px;overflow:hidden}
.vframe iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.vbar{display:grid;grid-template-columns:1fr auto;gap:8px}
.vfb{margin:0}.vfb a{color:var(--soft)}
.vdone{background:var(--good-wash);border:1px solid var(--good);border-radius:4px;padding:12px;display:flex;flex-direction:column;gap:10px}
.vdone-t{margin:0;font-family:var(--display);font-weight:800;font-size:22px;color:var(--good)}
.toc-v.seen{background:var(--good-wash);color:var(--good);border:1px solid var(--good)}
.ctest{border:1px solid var(--box);background:var(--box-wash);border-radius:4px;padding:10px;display:flex;flex-direction:column;gap:8px}
.ctest.end{margin-top:4px}
.ctest-t{margin:0;font-weight:700;font-size:15px;color:var(--box)}.ctest-t small{display:block;font-weight:400;font-size:12.5px;color:var(--soft)}
.ctest-b{display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 4px;border:1px solid var(--rule);border-radius:4px;background:var(--sheet);cursor:pointer;min-width:0}
.ctest-b span{font-size:17px}.ctest-b b{font-size:13px;line-height:1.2;text-align:center}
.prebox{border:2px dashed var(--crane);border-radius:4px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;background:var(--sheet)}
.prebox-t,.blank-t{margin:0;font-weight:700;font-size:15.5px}.prebox-t small,.blank-t small{display:block;font-weight:400;font-size:13px;color:var(--soft)}
.prebox ol{margin:0;padding-left:20px;font-size:15px}.prebox li{margin:3px 0}.prebox details li{font-size:14.5px}.prebox .bsrc{display:block;margin:2px 0 0}
.pause{border-left:5px solid var(--crane);background:var(--book-wash);border-radius:0 4px 4px 0;padding:9px 12px;display:flex;flex-direction:column;gap:5px}
.pause-t{margin:0;font-family:var(--display);font-weight:800;font-size:17px;color:var(--book-ink)}
.pause-q{margin:0;font-weight:700;font-size:15.5px}
.pause details p{margin:6px 0 0;font-size:15px}
details summary{cursor:pointer;font-weight:700;font-size:14px;color:var(--box);padding:4px 0}
.blank{border:2px solid var(--board);border-radius:4px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;background:var(--dock)}
.blank-c{margin:0;font-size:15.5px}
.blank-l{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}
.blank-l label{display:flex;gap:9px;align-items:flex-start;font-size:14.5px;cursor:pointer}.blank-l input{width:20px;height:20px;flex:none;margin:1px 0 0;accent-color:var(--box)}
.svgfig{margin:0;background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:8px}
.svgfig svg{display:block;width:100%;height:auto}
.blank .bsrc{margin:6px 0 0}
.svgfig figcaption{font-size:13px;color:var(--soft);margin-top:4px;font-weight:700}
.caps-cta{display:flex;gap:12px;align-items:center;width:100%;text-align:left;padding:12px 14px;border:0;border-radius:4px;background:var(--board);color:#E9EEF2;cursor:pointer}
.caps-cta b{display:block;font-family:var(--display);font-size:20px;color:#fff;line-height:1.1}.caps-cta small{display:block;font-size:13px;color:#C9D3E0}
.caps-cta-i,.caps-play{flex:none;width:42px;height:42px;border-radius:50%;background:var(--crane);color:var(--crane-ink);display:flex;align-items:center;justify-content:center;font-size:16px;padding-left:3px;border:0;cursor:pointer}
.caps-meta{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}
.caps-date{font-weight:700;font-size:14px;background:var(--box-wash);color:var(--box);padding:5px 10px;border-radius:4px}
.caps-prog{font-weight:700;color:var(--soft)}.caps-prog b{color:var(--good)}
.caps-ch{display:flex;flex-direction:column;gap:8px}
.caps-ch h3{margin:8px 0 0;border-bottom:2px solid var(--board);padding-bottom:5px}.caps-ch h3 small{display:block;font-family:var(--ui);font-weight:400;font-size:13.5px;color:var(--soft)}
.caps-row{border:1px solid var(--rule);border-radius:4px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;scroll-margin-top:64px}
.caps-row.seen{background:var(--good-wash);border-color:var(--good)}.caps-row.on{border-color:var(--box)}
.caps-line{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center}
.caps-line .code{font-size:14px;min-width:46px;padding:3px 6px}
.caps-txt b{display:block;font-size:15.5px;line-height:1.25}.caps-txt small{display:block;font-size:13px;color:var(--soft);line-height:1.35;margin-top:2px}
.caps-st{margin:0;font-size:12.5px;color:var(--soft)}.caps-st .back{font-size:12.5px;display:inline}
.caps-row.seen .caps-st{color:var(--good);font-weight:700}
.toc-v{display:inline-block;font-size:11.5px;font-weight:700;background:var(--crane);color:var(--crane-ink);padding:0 6px;border-radius:3px;vertical-align:2px;white-space:nowrap}
.pm{margin:0 0 6px;font-size:14.5px}
.pm b{display:inline-block;width:16px}
.bsrc{margin:-8px 0 0;font-size:12.5px;color:var(--soft);line-height:1.35}
.see{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:14px}
.see button{border:1px solid var(--rule);background:var(--dock);border-radius:3px;padding:5px 9px;cursor:pointer;font-weight:700}
.pager{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pager button{text-align:left;padding:10px 12px;border:1px solid var(--rule);border-radius:4px;background:var(--sheet);cursor:pointer;min-width:0}
.pager button:last-child{text-align:right}
.pager small{display:block;color:var(--soft);font-size:12px}
.pager b{display:block;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* schémas */
.chain{display:flex;flex-direction:column;gap:0}
.step{display:grid;grid-template-columns:14px minmax(0,1fr);gap:12px;align-items:stretch}
.step-bar{border-radius:3px}
.step-body{padding:8px 0 12px}
.step-body b{font-family:var(--display);font-size:19px;display:block;line-height:1.1}
.step-body span{font-size:14.5px;color:var(--soft)}
.step + .step .step-body{border-top:1px dashed var(--rule)}
.tbl{overflow-x:auto}
.tbl table{border-collapse:collapse;width:100%;font-size:14.5px}
.tbl th,.tbl td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--rule);vertical-align:top}
.tbl th{font-family:var(--display);font-size:16px;font-weight:700;color:var(--soft)}
.tbl td.num{font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:700}
.sw{display:inline-block;width:12px;height:12px;border-radius:2px;margin-right:6px;vertical-align:-1px}
.rev4{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rv{border:2px solid var(--board);border-radius:3px;padding:9px 10px;display:flex;flex-direction:column;gap:2px;min-width:0}
.rv-n{font-family:var(--display);font-weight:800;font-size:28px;line-height:1;color:var(--box)}
.rv-i{font-weight:700;font-size:14.5px}
.rv-x{font-size:13px;color:var(--soft)}
.rv-i{line-height:1.3}
.bars{display:flex;flex-direction:column;gap:7px}
.bar-row{display:grid;grid-template-columns:96px minmax(0,1fr);gap:8px;align-items:center;font-size:14px}
.bar-track{display:flex;gap:4px;align-items:center}
.bar-fill{height:14px;border-radius:2px;background:var(--box)}
.bar-fill.b{background:var(--crane)}
.bar-v{font-variant-numeric:tabular-nums;font-weight:700;font-size:13px;white-space:nowrap}
.box3d{border:2px solid var(--board);border-radius:3px;padding:12px;text-align:center;font-family:var(--display);font-size:20px;font-weight:700;background:repeating-linear-gradient(90deg,var(--box-wash) 0 8px,var(--sheet) 8px 11px)}
.box3d small{display:block;font-family:var(--ui);font-size:13px;font-weight:400;color:var(--soft)}
.version{margin:4px 0 0;text-align:center;font-size:12.5px;color:var(--soft)}
.photos{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}
.photos figure{margin:0}.photos img{width:100%;height:auto;border-radius:4px;border:1px solid var(--rule);display:block}
.photos .missing span{display:flex;align-items:center;justify-content:center;aspect-ratio:3/4;border:1px dashed var(--rule);border-radius:4px;color:var(--soft);font-size:13px;text-align:center;padding:8px}
.photos figcaption{font-size:12.5px;color:var(--soft);margin-top:4px}
.srcrow{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-top:1px solid var(--rule);font-size:14.5px}
.srcrow b{color:var(--box)}

/* paquets */
.decks{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.deck{position:relative;text-align:left;background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:12px;cursor:pointer;display:flex;flex-direction:column;gap:3px;min-width:0}
.deck.on{border-color:var(--box);box-shadow:inset 0 0 0 1px var(--box);background:var(--box-wash)}
.deck-c{align-self:flex-start;font-family:var(--display);font-weight:800;font-size:13px;background:var(--board);color:var(--crane);padding:1px 6px;border-radius:2px}
.deck-t{font-weight:700;font-size:14.5px;line-height:1.25}
.deck-n{font-size:12.5px;color:var(--soft)}
.deck-tick{position:absolute;top:9px;right:10px;color:var(--box);font-weight:800}

/* cartes */
.flash{position:relative;height:480px;perspective:1200px;cursor:pointer;border:0;background:none;padding:0;width:100%}
.face{position:absolute;inset:0;backface-visibility:hidden;border-radius:4px;background:var(--sheet);border:1px solid var(--rule);border-top:8px solid var(--box);display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:10px;padding:16px 16px 34px;overflow:auto;transition:transform .45s}
.face.b{transform:rotateY(180deg);background:var(--box-wash);border-color:var(--box)}
.flash.flipped .face.f{transform:rotateY(180deg)}
.flash.flipped .face.b{transform:rotateY(360deg)}
.face-tag{font-size:13.5px;font-weight:700;color:var(--soft)}
.face-word{font-family:var(--display);font-weight:700;font-size:clamp(25px,7.5vw,32px);text-align:center;line-height:1.2;overflow-wrap:anywhere}
.face-hint{position:absolute;bottom:10px;font-size:13.5px;color:var(--soft)}
.face-word.mid{font-size:24px}
.face-word.long{font-size:21px;line-height:1.3}
.face-ans{font-size:18px;text-align:center;line-height:1.4;max-width:46ch}
.face-src{font-size:14.5px;color:var(--soft);text-align:center;border-top:1px dashed var(--rule);padding-top:6px}
.rvsum{background:var(--sheet);border:1px dashed var(--box);border-radius:4px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.rvsum-t{margin:0;font-size:14px}
.rv-clear{font-size:13px;color:var(--bad)}
.rvw{background:var(--sheet);border:1px solid var(--box);border-radius:4px;padding:12px;display:flex;flex-direction:column;gap:8px}
.rvw-t{margin:0;font-weight:700;color:var(--box);font-size:14.5px}
.ck{display:flex;gap:10px;align-items:flex-start;font-size:15px;cursor:pointer}
.ck input{width:22px;height:22px;flex:none;margin:0;accent-color:var(--box)}
.rv-note{width:100%;border:1px solid var(--rule);border-radius:4px;padding:8px 10px;background:var(--dock);color:var(--ink);font:14.5px/1.4 var(--ui)}
.rv-toggle{align-self:center;font-size:13.5px;margin-top:4px}

/* réglages */
.opts{display:flex;flex-direction:column;gap:9px}
.opt{display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center;text-align:left;background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:12px 14px;cursor:pointer}
.opt.on{border-color:var(--box);box-shadow:inset 0 0 0 1px var(--box);background:var(--box-wash)}
.opt-e{grid-row:1/3;font-size:20px}
.opt-main{font-weight:700}
.opt-sub{font-size:13px;color:var(--soft)}
.paper{background:var(--sheet);border:1px dashed var(--box);border-radius:4px;padding:12px;display:flex;flex-direction:column;gap:8px}

/* quiz */
.qtop{display:flex;align-items:center;gap:10px}
.quit{width:34px;height:34px;flex:none;border-radius:50%;border:1px solid var(--rule);background:var(--sheet);cursor:pointer;color:var(--soft)}
.bar{flex:1;height:10px;border-radius:2px;background:var(--sheet);border:1px solid var(--rule);overflow:hidden}
.bar i{display:block;height:100%;background:var(--box);transition:width .3s}
.qn{font-size:13px;font-weight:700;color:var(--soft);font-variant-numeric:tabular-nums}
.badges{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.num{font-family:var(--display);font-weight:800;font-size:15px;background:var(--board);color:var(--crane);padding:2px 9px;border-radius:2px;font-variant-numeric:tabular-nums}
.chip{font-size:12px;font-weight:700;padding:3px 10px;border-radius:20px;background:var(--box-wash);color:var(--box)}
.ref{font-size:12px;color:var(--soft)}
.consigne{margin:0;font-size:14.5px;color:var(--soft)}
.qword{font-family:var(--display);font-weight:700;font-size:clamp(22px,6.5vw,28px);line-height:1.2;margin:0;overflow-wrap:anywhere}
.choice{padding:14px;border-radius:4px;border:1px solid var(--rule);background:var(--sheet);text-align:left;font-size:16px;font-weight:700;cursor:pointer}
.choice.sel{border-color:var(--box);box-shadow:inset 0 0 0 2px var(--box)}
.choice.good{background:var(--good-wash);border-color:var(--good);color:var(--good)}
.choice.bad{background:var(--bad-wash);border-color:var(--bad);color:var(--bad)}
.choice.good::before{content:"✓ "}.choice.bad::before{content:"✗ "}
.choice.off{opacity:.5}
.tinput{width:100%;padding:14px;border-radius:4px;border:1px solid var(--rule);background:var(--sheet);font:inherit;font-size:18px;font-weight:700;color:var(--ink)}
.tinput.good{background:var(--good-wash);border-color:var(--good)}
.tinput.bad{background:var(--bad-wash);border-color:var(--bad)}
.fb{padding:14px;border-radius:4px;border:1px solid var(--rule);display:flex;flex-direction:column;gap:6px}
.fb.ok{background:var(--good-wash);border-color:var(--good)}
.fb.no{background:var(--bad-wash);border-color:var(--bad)}
.fb-t{font-family:var(--display);font-weight:700;font-size:21px;margin:0}
.fb p{margin:0}
.fb-x{font-size:14px;color:var(--soft)}

/* résultats */
.scorebox{background:var(--board);border:4px solid var(--box);border-radius:4px;padding:18px;text-align:center}
.scorebox.rattr-box{border-color:var(--bad)}
.score-n{font-family:var(--display);font-weight:800;font-size:60px;line-height:1;color:var(--crane);font-variant-numeric:tabular-nums}
.score-n small{font-size:30px;color:#B9A256}
.score-note{display:inline-block;margin-top:8px;background:var(--crane);color:#16232E;font-weight:800;padding:4px 14px;border-radius:2px}
.rattr{display:block;margin-top:8px;font-size:13px;font-weight:700;color:#FF9A88}
.rev{display:flex;flex-direction:column;gap:9px}
.revcard{background:var(--sheet);border:1px solid var(--rule);border-left:4px solid var(--bad);border-radius:4px;padding:11px 12px;display:flex;flex-direction:column;gap:3px}
.revcard.ok{border-left-color:var(--good)}
.revcard p{margin:0;font-size:14.5px}
.rev-q{font-weight:700}
.rev-good{color:var(--good)}
.rev-x{font-size:13px!important;color:var(--soft)}

/* bilan */
.bilan{background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:14px;display:flex;flex-direction:column;gap:10px}
.bilan h3{font-family:var(--display);font-size:21px;margin:0}
.bilan-lab{font-size:13px;font-weight:700;color:var(--soft);margin:4px 0 0}
.bilan ul{margin:0;padding-left:18px}
.bilan li{margin-bottom:4px;font-size:14.5px}
.bilan ul.forts li{color:var(--good)}
.bilan ul.work li{color:var(--bad)}
.bilan-tip{background:var(--box-wash);border-radius:4px;padding:10px 12px;font-size:14.5px;margin:0}
textarea.exportarea{width:100%;border:1px solid var(--rule);border-radius:4px;padding:10px;background:var(--dock);color:var(--ink);font:13px/1.45 var(--ui)}

/* scores */
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.stat{background:var(--board);border-radius:4px;padding:12px 6px;text-align:center}
.stat b{display:block;font-family:var(--display);font-size:30px;line-height:1;color:var(--crane);font-variant-numeric:tabular-nums}
.stat span{font-size:12px;color:#C9D3E0}
.attempt{background:var(--sheet);border:1px solid var(--rule);border-radius:4px;overflow:hidden}
.attempt-head{width:100%;display:flex;gap:10px;align-items:center;background:none;border:0;padding:12px;text-align:left;cursor:pointer}
.attempt-left{flex:1;min-width:0}
.attempt-left b{display:block;font-size:14.5px}
.attempt-left span{display:block;font-size:12px;color:var(--soft)}
.rattr-tag{display:inline-block;background:var(--bad);color:#fff;font-size:11px;font-weight:700;padding:1px 7px;border-radius:3px;margin-right:6px}
.attempt-note{flex:none;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--display);font-weight:800;font-size:18px;color:var(--on-box)}
.attempt-note.good{background:var(--good)} .attempt-note.low{background:var(--bad)}
.attempt-body{padding:0 12px 12px;display:flex;flex-direction:column;gap:9px}
.confirm{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:700;font-size:14px}
.mini{padding:9px 14px;border-radius:4px;border:1px solid var(--rule);background:var(--sheet);font-weight:700;cursor:pointer}
.mini.yes{background:var(--bad);border-color:var(--bad);color:#fff}

/* onglets */
.tabbar{position:fixed;left:0;right:0;bottom:0;z-index:5;background:var(--sheet);border-top:3px solid var(--box);padding-bottom:env(safe-area-inset-bottom,0px);padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px)}
.tabbar-in{max-width:640px;margin:0 auto;display:flex}
.tab{flex:1;background:none;border:0;padding:8px 2px 10px;display:flex;flex-direction:column;align-items:center;gap:1px;cursor:pointer;color:var(--soft)}
.tab-e{font-size:18px} .tab-l{font-size:11px;font-weight:700}
.tab.on{color:var(--box);background:var(--box-wash)}

/* voir mes erreurs : lisible sans les couleurs */
.dx-legend{display:flex;flex-wrap:wrap;gap:6px 14px;margin:0;font-size:13px;color:var(--soft)}
.dx-line{display:grid;grid-template-columns:104px minmax(0,1fr);gap:8px;align-items:baseline;margin:2px 0!important}
.dx-lab{font-size:12.5px!important;font-weight:700;color:var(--soft)}
.dx-ans{font-size:17px;font-weight:700;overflow-wrap:anywhere;letter-spacing:.3px;line-height:1.7}
.dx-bad{background:#A3241B;color:#fff;text-decoration:line-through;text-decoration-thickness:1px;border-radius:3px;padding:1px 2px}
.dx-good{background:#D4F0E1;color:#08402A;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:3px;border-radius:3px;padding:1px 2px;font-weight:800}
.dx-miss{display:inline-block;background:#A3241B;color:#fff;border-radius:3px;padding:0 4px;margin:0 1px;font-weight:800;font-size:14px;line-height:1.35;vertical-align:1px;text-decoration:none}
.dx-none{font-style:italic;font-weight:400;color:var(--soft)}
.dx-note{font-size:13.5px!important;font-weight:700}

@media (prefers-reduced-motion: reduce){.face,.bar i{transition:none}}
.tag.dico{background:var(--dico-wash);color:var(--dico);border:1px solid var(--dico)}
.def.dico{border-left:4px solid var(--dico);background:var(--dico-wash);padding:9px 10px 9px 12px;border-radius:0 14px 14px 0}
.tbl td.k{font-weight:600}
.def-term{font-family:var(--display)}
.score-n,.stat b{font-family:var(--display)}
.read sup{font-size:.7em}
a.cta.vlink{display:block;text-align:center;text-decoration:none}

.media{display:grid;grid-template-columns:1fr 1fr;gap:10px}.media.one{grid-template-columns:1fr}
.mbtn{display:flex;gap:10px;align-items:center;min-width:0;text-align:left;padding:10px;border:0;border-radius:4px;background:var(--board);color:#E9EEF2;cursor:pointer;font:inherit}
.mbtn-i{flex:none;width:40px;height:40px;border-radius:50%;background:var(--crane);color:var(--crane-ink);display:flex;align-items:center;justify-content:center;font-size:16px}
.mbtn-x{min-width:0}.mbtn b{display:block;font-family:var(--display);font-size:19px;line-height:1.1;color:#fff}.mbtn small{display:block;font-size:12.5px;color:#C9D3E0}
.mbtn.a{background:var(--box)}.mbtn.a .mbtn-i{background:var(--sheet);color:var(--box)}.mbtn.a small{color:var(--on-box);opacity:.85}.mbtn.a b{color:var(--on-box)}
.mbtn.a.on{box-shadow:inset 0 0 0 3px var(--crane)}
.mbtn.off{background:var(--gen-wash);border:1px dashed var(--gen);cursor:default}.mbtn.off b,.mbtn.off small{color:var(--gen)}.mbtn.off .mbtn-i{background:var(--rule);color:var(--soft)}
.aud-btn{display:flex;gap:12px;align-items:center;width:100%;text-align:left;padding:10px 12px;border:1px solid var(--box);border-radius:4px;background:var(--box-wash);color:var(--ink);cursor:pointer}
.aud-btn b{display:block;font-size:15.5px;color:var(--box)}.aud-btn small{display:block;font-size:12.5px;color:var(--soft)}
.aud-i{flex:none;width:38px;height:38px;border-radius:50%;background:var(--box);color:var(--on-box);display:flex;align-items:center;justify-content:center;font-size:17px}
.aud{border:1px solid var(--box);background:var(--box-wash);border-radius:4px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.aud-t{margin:0;font-weight:700;font-size:15px;color:var(--box)}
.aud audio{width:100%;max-width:100%}
.aud-links{display:flex;flex-wrap:wrap;gap:8px}.aud-links .ghost{width:auto;flex:1 1 auto;text-align:center;text-decoration:none}
.aud-links .ghost.on{border-color:var(--box);box-shadow:inset 0 0 0 1px var(--box)}
a.aud-ext,.aud-links a.ghost{text-align:center;text-decoration:none;color:var(--ink)}
.caps-btns{display:flex;gap:6px}
.toc-v.toc-aud{background:var(--box);color:var(--on-box)}
.caps-play.aud{background:var(--box);color:var(--on-box);padding-left:0;font-size:17px;border-radius:50%}

:root{--p-ok:#3C9A44;--p-okdark:#1B5E20;--p-mid:#D07A00;--p-midsoft:#E8B35C;--p-low:#C62828;--p-lowsoft:#F1A9A0}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--p-ok:#7BD486;--p-okdark:#3FA34D;--p-mid:#F0A43A;--p-midsoft:#8A6A2E;--p-low:#FF8A80;--p-lowsoft:#7A3A35}}
:root[data-theme="dark"]{--p-ok:#7BD486;--p-okdark:#3FA34D;--p-mid:#F0A43A;--p-midsoft:#8A6A2E;--p-low:#FF8A80;--p-lowsoft:#7A3A35}
.toc-item{grid-template-columns:auto minmax(0,1fr) auto}
.pst{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:62px}
.pring-t{font-family:var(--ui);font-size:11px;font-weight:700;fill:var(--ink)}
.pst-l{font-size:11px;font-weight:700;color:var(--soft);white-space:nowrap}
.pst-was{font-size:10.5px;color:var(--soft);white-space:nowrap}.pdrop{margin:2px 0 0;font-size:13.5px;border-left:3px solid var(--p-mid);padding:2px 0 2px 8px;border-radius:0}
.pst-ok{color:var(--p-okdark)}.pst-win{color:var(--p-ok)}.pst-low{color:var(--p-low)}.pst-mid{color:var(--p-mid)}
.pglob{display:flex;gap:14px;align-items:center;background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:12px 14px}
.pglob .pring-t{font-size:13px}.pglob-x{display:flex;flex-direction:column;gap:2px;min-width:0}.pglob-x b{font-family:var(--display);font-size:19px;line-height:1.15}.pglob-x span{font-size:13px;color:var(--soft)}
.plegend{background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:6px 12px;font-size:14px}.plegend p{margin:6px 0}
.pchap .pring,.pglob .pring,.pst .pring{flex:none}
.pchap{display:flex;gap:12px;align-items:center;border:1px solid var(--rule);border-radius:4px;padding:10px 12px;background:var(--dock)}
.pchap-x{display:flex;flex-direction:column;gap:4px;min-width:0}.pchap-x b{font-size:15px}.pchap-x span{font-size:13px;color:var(--soft)}.pchap-x .ghost{width:auto;align-self:flex-start}
.suivi{background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:12px;display:flex;flex-direction:column;gap:10px}
.suivi h3{font-family:var(--display);font-size:20px;margin:4px 0 0}
.suivi-ctl{display:flex;flex-direction:column;gap:6px}.suivi-sel{font:inherit;font-size:15px;padding:8px;border:1px solid var(--rule);border-radius:4px;background:var(--dock);color:var(--ink);max-width:100%}
.suivi .ghost.on{border-color:var(--box);box-shadow:inset 0 0 0 1px var(--box);background:var(--box-wash)}
.ch-legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:var(--soft)}.ch-legend span{display:flex;align-items:center;gap:5px}
.lg-line{display:inline-block;width:20px;height:2px;background:var(--box)}.lg-ring{display:inline-block;width:9px;height:9px;border-radius:50%;border:2px solid var(--good)}
.ch-wrap{overflow-x:auto;max-width:100%}.ch-svg{display:block}
.ch-t{font-family:var(--ui);font-size:11px;fill:var(--soft)}.ch-b{fill:var(--ink);font-weight:700;font-size:12px}.ch-g{fill:var(--good);font-weight:700}
.ch-pt{cursor:pointer}.ch-pt:focus{outline:none}.ch-pt:focus-visible circle,.ch-pt:focus-visible polygon,.ch-pt:focus-visible rect{stroke:var(--crane)}
.ch-detail{display:flex;flex-direction:column;gap:3px;border-left:3px solid var(--crane);padding:6px 10px;font-size:14px;border-radius:0}.ch-detail .ghost{width:auto;align-self:flex-start;margin-top:4px}
.heat table{font-size:13px}.heat th,.heat td{text-align:center;padding:5px 4px}.heat td.k{text-align:left;font-weight:700}
.hc{font-variant-numeric:tabular-nums;font-weight:700}.hc-ok{background:color-mix(in srgb,var(--p-ok) 18%,transparent)}.hc-mid{background:color-mix(in srgb,var(--p-mid) 18%,transparent)}.hc-low{background:color-mix(in srgb,var(--p-low) 18%,transparent)}.hc-0{color:var(--st)}
.resist p{margin:4px 0;font-size:14.5px;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}.resist .code{font-size:12px;min-width:0;padding:1px 6px}.resist small{color:var(--soft)}

.draft{border:2px solid var(--box);background:var(--box-wash);border-radius:14px;padding:12px 14px;margin:0 0 16px;display:grid;gap:10px}
.draft p{margin:0}.draft p b{display:block;font-size:18px}.draft p span{display:block;color:var(--soft);margin-top:2px}
.draft-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.draft-row .cta{flex:1 1 180px;margin:0}
.draft.block{border-color:var(--bad)}.draft-stop b{color:var(--bad)}
.quitbox{margin-top:8px}.quitbox .cta,.quitbox .ghost{width:100%;margin:0}
.vframe video{position:absolute;inset:0;width:100%;height:100%;background:#000}
/* raccord avec les noms de couleurs du noyau (base.css) */
.head p{color:inherit}
:root{ --paper:var(--dock); --court:var(--box); --court-wash:var(--box-wash); --score:var(--crane); --jersey:var(--crane); --on-court:var(--on-box);
  --body:var(--ui); --focus:var(--crane); --scorebox-border:var(--box); --r-xl:4px; --r-l:4px; --r:4px; --r-m:4px; --r-s:4px; --r-xs:2px; }

/* diagramme sous une question, deux diagrammes, mots-clés */
.qdia{margin:4px 0 0;background:var(--sheet);border:1px solid var(--rule);border-radius:4px;padding:8px}
/* la description prévue pour le papier soufflerait la réponse à l'écran */
.badges:has(~ .qdia) .ref{display:none}
.qdia svg{display:block;width:100%;height:auto}
.def.papa{background:var(--box-wash);border-left:4px solid var(--box);padding:9px 10px 9px 12px;border-radius:0 14px 14px 0}
.tag.papa{background:var(--sheet);color:var(--box);border:1px solid var(--box)}
/* calcul pas à pas */
.calc{border-left:4px solid var(--box);background:var(--box-wash);border-radius:0 4px 4px 0;padding:8px 12px;display:flex;flex-direction:column;gap:3px}
.calc p{margin:0;font-family:var(--read);font-size:16px;line-height:1.5;font-variant-numeric:tabular-nums}
/* Niveau épreuve en auto-évaluation */
.selfmark ~ .tinput,.selfmark ~ #validate-btn,.selfmark ~ .umlauts{display:none!important}
.selfshown ~ [data-act=dontknow]{display:none!important}
.selfmark ~ .fb [data-act=typo]{display:none!important}
.selfq{display:flex;flex-direction:column;gap:8px;margin-top:6px}.selfq .cta{margin:0}
.selfbox{border:2px solid var(--box);border-radius:4px;background:var(--box-wash);padding:12px;display:flex;flex-direction:column;gap:8px;margin-top:6px}
.selfbox p{margin:0}.selfbox-t{font-family:var(--display);font-weight:800;font-size:15px;color:var(--soft)}
.selfbox-a{font-family:var(--display);font-weight:700;font-size:21px;line-height:1.25;overflow-wrap:anywhere}
.selfbox-x{font-family:var(--read);font-size:15.5px;line-height:1.5}
.selfbox-q{font-weight:700}
.selfbox .row{display:flex;gap:8px;flex-wrap:wrap}
.selfbtn{flex:1 1 140px;padding:14px 10px;border-radius:4px;border:2px solid;font:700 17px/1.2 var(--ui);cursor:pointer}
.selfbtn.ok{background:var(--good-wash);border-color:var(--good);color:var(--good)}
.selfbtn.no{background:var(--bad-wash);border-color:var(--bad);color:var(--bad)}
.selfbtn:focus-visible,.selfq .cta:focus-visible{outline:3px solid var(--crane);outline-offset:2px}
`;
const QUIZ_ID = "livio-quiz-geographie-industrie-climat";
const DUE = { iso:"2027-01-08", long:"vendredi 8 janvier", short:"08.01" };
const THEME = "Industrie et climat";
const BRANCHE = "Géographie";
const SUBJECT_LONG = "Géographie, TE : consommation, industrie du jouet, météo et climat";
const FILE_SLUG = "geographie-industrie-climat-livio";
const VERSION = { n:1, date:"22.12.2026" };   /* v1 : 22.12.2026, première version : fil rouge + 13 chapitres (objectifs 1 à 11, le 11 en trois), diagrammes redessinés, Niveau épreuve en auto-évaluation */

/* ---------- SOURCES ----------
   Photos envoyées par le papa le 22.12.2026. */
const SOURCES = [
  { titre:"Feuille « Géo 10 — Contrôle de géographie »", recue:"22.12.2026", contenu:"Les 11 objectifs « Je suis capable de ». Chaque chapitre du Dossier recopie un objectif tel quel (le 11 est coupé en trois)." },
  { titre:"Livre p. 94 à 99 — Les choix des consommateurs", recue:"22.12.2026", contenu:"Bulles consommation, marketing, contrefaçon, obsolescence programmée ; techniques de marketing (doc. 92 à 95) ; contrefaçon (doc. 96 à 99) ; consomm-acteur, coton, Rana Plaza (doc. 100 et 101) ; déchets électroniques (doc. 104)." },
  { titre:"Livre p. 100 à 103 — L'industrie du jouet", recue:"22.12.2026", contenu:"Jouets à Noël, composition et labels, cycle de vie, traçabilité, conditions de travail, prix d'une poupée (doc. 116), OIT, ballon Brazuca." },
  { titre:"Fiches 45 à 48", recue:"22.12.2026", contenu:"Stratégies de marketing, gagnants et perdants de la contrefaçon, conséquences sociales et environnementales, matières des jouets, solutions, poupée ouvrière." },
  { titre:"Livre p. 12 à 16 — Météo et climat", recue:"22.12.2026", contenu:"Bulles météo, climat, latitude, précipitations, amplitude thermique ; météorologue et climatologue ; carte des climats ; diagrammes de Dublin et de Sion." },
  { titre:"Fiches 1 et 2 — Météo, climat, diagrammes climatiques", recue:"22.12.2026", contenu:"Phénomènes et durées, instruments, météo ou climat ; six diagrammes à relier à un climat (corrigés)." },
  { titre:"Compléments validés par papa", recue:"22.12.2026", contenu:"Ce qui n'est pas dans tes pages, relu et accepté par papa : l'offre et la demande (d'après l'encyclopédie Larousse), les ventes de jouets à Noël (LSA Conso, chiffres Circana), l'âge indiqué sur les jouets (admin.ch et Fédération romande des consommateurs)." },
];
const SOURCES_NOTE = "Chaque phrase vient d'une de ces photos, ou d'un complément validé par papa (c'est alors écrit). Ton livre n'a ni définition ni graphique de l'offre et de la demande : le graphique du chapitre 2 est un modèle, celui du TE peut être différent. Tes pages n'expliquent pas pourquoi la contrefaçon augmente « depuis 2020 » : l'explication donnée est marquée « À vérifier » et n'est jamais interrogée. Les diagrammes climatiques sont redessinés : les valeurs mois par mois sont lues à l'œil, donc à peu près. Aucune question sur la phrase des abricots (fiche 1, réponse pas claire) ni sur l'exercice 4 de la fiche 46 (numéros de documents vides).";
const PHOTOS = [];

const VIDEOS = {};
const AUDIOS = {};
const CAPSULES = { titre:THEME, controle:DUE.long, consigne:"", diffusion:"", chapitres:[] };

const OBJ_LABEL = "Je suis capable de…";
const CHAPTERS = [
  { key:"C", titre:"Consommer", sous:"Objectifs 1 à 4 · livre p. 94-99, fiches 45 et 46", objLabel:OBJ_LABEL },
  { key:"J", titre:"Le jouet, de l'usine à la poubelle", sous:"Objectifs 5 à 10 · livre p. 98-103, fiches 46 à 48", objLabel:OBJ_LABEL },
  { key:"M", titre:"Météo et climat", sous:"Objectif 11, en trois parties · livre p. 12-16, fiches 1 et 2", objLabel:OBJ_LABEL },
];

/* ---------- SCHÉMAS SVG (dessinés pour ce Dossier) ---------- */
const P_PAGE = { ink:"var(--ink)", soft:"var(--soft)", rule:"var(--rule)", sheet:"var(--sheet)", box:"var(--box)", wash:"var(--box-wash)", font:"'Figtree', system-ui, sans-serif",
  pluie:"#3E7FB6", temp:"var(--r2)", vert:"var(--r3)", jaune:"var(--r5)" };
/* P_FIXE : couleurs fixes pour l'export JSON (export-dossier.py) */
const P_FIXE = { ...P_PAGE, ink:"#14212E", soft:"#4D5F71", rule:"#C8D3DD", sheet:"#FFFFFF", box:"#1D5C8F", wash:"#DFEBF5", font:"Arial, Helvetica, sans-serif", temp:"#C0392F", vert:"#1F7350", jaune:"#A87C00" };
const svgEsc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function svgTxt(P, x, y, txt, o = {}){ return `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" style="font-family:${P.font};font-size:${o.size || 12}px;font-weight:${o.w || 400};fill:${o.c || P.ink}">${svgEsc(txt)}</text>`; }

/* Offre et demande : graphique modèle */
function svgOffre(P){
  const T = (...a) => svgTxt(P, ...a);
  return `<svg viewBox="0 0 340 262" role="img" xmlns="http://www.w3.org/2000/svg" aria-label="Graphique de l'offre et de la demande">
  <path d="M46 20V214H318" fill="none" stroke="${P.ink}" stroke-width="1.6"/>
  <path d="M46 14l-4 8h8zM324 214l-8-4v8z" fill="${P.ink}"/>
  ${T(40, 12, "Prix", { a:"start", w:700, c:P.ink })}${T(322, 234, "Quantité", { a:"end", w:700 })}
  <path d="M72 44C120 116 180 158 282 186" fill="none" stroke="${P.temp}" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M72 188C150 172 224 122 270 44" fill="none" stroke="${P.pluie}" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M46 145H165V214" fill="none" stroke="${P.soft}" stroke-width="1.3" stroke-dasharray="4 4"/>
  <circle cx="166" cy="146" r="6.5" fill="${P.jaune}" stroke="${P.sheet}" stroke-width="2"/>
  ${T(278, 40, "Offre", { a:"start", w:700, c:P.pluie, size:14 })}${T(262, 204, "Demande", { a:"start", w:700, c:P.temp, size:14 })}
  ${T(51, 139, "prix d'équilibre", { a:"start", w:700, size:11.5 })}
  ${T(182, 253, "Ils se croisent : on produit juste ce qui se vend.", { c:P.soft, size:12 })}
  </svg>`;
}
/* Cycle de vie d'un produit (livre p. 102, doc. 110) */
function svgCycle(P){
  const T = (...a) => svgTxt(P, ...a);
  const n = [["Matières","premières"],["Fabrication"],["Emballage"],["Transport"],["Distribution"],["Consommation"],["Recyclage"]];
  const cx = 170, cy = 138, rx = 118, ry = 104; let g = "", arcs = "";
  n.forEach((lab, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    const b = a + 2 * Math.PI / 7, m = (a + b) / 2, mx = cx + rx * Math.cos(m), my = cy + ry * Math.sin(m), t = Math.atan2(ry * Math.cos(m), -rx * Math.sin(m)) * 180 / Math.PI;
    arcs += `<path d="M-5 -5L5 0L-5 5Z" transform="translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${t.toFixed(1)})" fill="${i === 6 ? P.vert : P.soft}"/>`;
    const c = i === 6 ? P.vert : P.box, w = 88, h = lab.length > 1 ? 36 : 26;
    g += `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="4" fill="${P.sheet}" stroke="${c}" stroke-width="1.8"/>` + lab.map((l, k) => T(x.toFixed(1), (y + 4 + (k - (lab.length - 1) / 2) * 14).toFixed(1), l, { w:700, c, size:11.5 })).join(""); });
  return `<svg viewBox="0 0 340 262" role="img" xmlns="http://www.w3.org/2000/svg" aria-label="Cycle de vie d'un produit">
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${P.rule}" stroke-width="2"/>${arcs}${g}
  ${T(170, 132, "S'il n'est pas recyclé :", { c:P.soft })}<rect x="121" y="142" width="98" height="26" rx="4" fill="${P.temp}"/>${T(170, 159, "Élimination", { w:700, c:P.sheet })}
  </svg>`;
}
/* Diagrammes climatiques : 0 mm et 0 °C sont sur la même ligne, comme dans le livre et la fiche 2 */
const DIA = {
  dublin:{ nom:"Dublin (Irlande)", mm:[70,52,53,50,60,55,54,72,77,78,74,82], t:[5.3,5.4,6.5,8.3,10.3,12.8,15,14.7,12.8,10.5,7.2,5.8], M:80, p:20, T:40, q:10, m:0, tot:"767 mm", moy:"9,7 °C" },
  sion:{ nom:"Sion (Suisse)", mm:[55,63,40,42,55,61,63,82,58,48,74,64], t:[.3,1.5,5,8.5,12.5,16,18.5,18,14.5,10,5,1], M:80, p:20, T:40, q:10, m:0, tot:"692 mm", moy:"9,5 °C" },
  montreal:{ nom:"Montréal (Canada)", mm:[69,65,73,75,74,86,90,98,88,75,90,94], t:[-10,-8,-1.5,6,13.5,19,21,19.5,15,9,2,-7], M:100, p:20, T:25, q:5, m:-10, tot:"975 mm", moy:"6,4 °C" },
  alger:{ nom:"Alger (Algérie)", mm:[91,80,73,54,44,17,4,6,38,80,112,123], t:[11.5,12,13.3,14.8,18,21.5,24.2,25,23.5,19.5,15,12], M:120, p:20, T:30, q:5, m:0, tot:"707 mm", moy:"17,7 °C" },
  barrow:{ nom:"Barrow (Alaska, États-Unis)", mm:[4,4,4,5,4,7,24,25,15,11,6,4], t:[-25,-27,-25.3,-15,-4.5,2,5,4,0,-9,-18.5,-23.5], M:40, p:20, T:20, q:10, m:-30, tot:"113 mm", moy:"−12,2 °C" },
  ispahan:{ nom:"Ispahan (Iran)", mm:[20,17,19,20,10,1,1,0,0,4,13,20], t:[2,5.5,10,15.5,21,25.8,28.5,27,23.5,16.5,9.5,5], M:60, p:10, T:30, q:5, m:0, tot:"125 mm", moy:"15,6 °C" },
  singapour:{ nom:"Singapour (Asie)", mm:[250,165,179,185,165,163,165,178,160,190,260,295], t:[26.1,26.6,27,27.3,27.5,27.4,27.1,26.9,26.9,27,26.6,26.2], M:300, p:50, T:30, q:5, m:0, tot:"2378 mm", moy:"26,8 °C" },
  zanzibar:{ nom:"Zanzibar (Tanzanie)", mm:[68,63,150,355,258,55,41,40,46,84,172,137], t:[29.7,30,29.8,28.6,27.3,26.3,25.9,25.6,25.8,26.3,27.2,28.2], M:360, p:40, T:35, q:5, m:0, tot:"1512 mm", moy:"26,9 °C" },
};
function svgDia(P, k, titre){
  const d = DIA[k], T = (...a) => svgTxt(P, ...a), x0 = 44, W = 252, top = 46, H = 168;
  const Hp = H * d.T / (d.T - d.m), zero = top + Hp, ym = v => zero - v / d.M * Hp, yt = v => zero - v / d.T * Hp, w = W / 12;
  let s = "";
  for (let v = 0; v <= d.M; v += d.p) s += `<path d="M${x0} ${ym(v).toFixed(1)}h${W}" stroke="${P.rule}" stroke-width="${v ? .6 : 1.4}"/>` + T(x0 - 5, (ym(v) + 4).toFixed(1), v, { a:"end", c:P.pluie, size:11.5 });
  for (let v = d.m; v <= d.T; v += d.q) s += `<path d="M${x0 + W} ${yt(v).toFixed(1)}h4" stroke="${P.temp}"/>` + T(x0 + W + 7, (yt(v) + 4).toFixed(1), (v < 0 ? "−" + -v : v) + "°", { a:"start", c:P.temp, size:11.5 });
  d.mm.forEach((v, i) => { s += `<rect x="${(x0 + i * w + 2).toFixed(1)}" y="${ym(v).toFixed(1)}" width="${(w - 4).toFixed(1)}" height="${(zero - ym(v)).toFixed(1)}" fill="${P.pluie}"/>` + T((x0 + (i + .5) * w).toFixed(1), top + H + 17, "JFMAMJJASOND"[i], { w:700 }); });
  s += `<polyline points="${d.t.map((v, i) => (x0 + (i + .5) * w).toFixed(1) + "," + yt(v).toFixed(1)).join(" ")}" fill="none" stroke="${P.temp}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 340 238" role="img" xmlns="http://www.w3.org/2000/svg" aria-label="Diagramme climatique : ${svgEsc(titre || d.nom)}">
  ${T(170, 15, titre || d.nom, { w:700, size:14 })}${T(6, 33, "Précipitations (mm)", { a:"start", c:P.pluie, size:11.5, w:700 })}${T(334, 33, "Température (°C)", { a:"end", c:P.temp, size:11.5, w:700 })}${s}</svg>`;
}
const SVGS = { offre:svgOffre, cycle:svgCycle, ...Object.fromEntries(Object.keys(DIA).map(k => [k, P => svgDia(P, k)])) };

/* ---------- Petits gabarits HTML ---------- */
const tbl = (head, rows, note) => `<div class="tbl"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="k"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${note ? `<p class="fine">${note}</p>` : ""}`;
const chain = steps => `<div class="chain">${steps.map(([b, t, c]) => `<div class="step"><span class="step-bar" style="background:${c}"></span><div class="step-body"><b>${b}</b><span>${t}</span></div></div>`).join("")}</div>`;
/* bulle du livre, mot pour mot (fond jaune) ; complément validé par papa (fond bleu) */
const livre = (term, page, h) => ({ t:"def", book:"p. " + page, term, h, s:"Livre p. " + page });
const papa = (term, h, s) => ({ t:"html", s, h:`<div class="def papa"><span class="def-term">${term} <span class="tag papa">Validé par papa</span></span><p class="read">${h}</p></div>` });

/* ---------- sources courtes ---------- */
const CA = "Complément validé par papa (d'après l'encyclopédie Larousse)", CB = "Complément validé par papa (LSA Conso, chiffres Circana)", CC = "Complément validé par papa (admin.ch, Fédération romande des consommateurs)";
const OPV = "Conseil de rédaction, avec les mots du chapitre";

/* ============================================================
   DOSSIER — un chapitre par objectif de la feuille d'objectifs
   ============================================================ */
const PAGES = [
/* ---------------- FIL ROUGE ---------------- */
{ id:"LIENS", ch:"", titre:"Le fil rouge de l'épreuve", court:"On fabrique, on donne envie, on achète, on jette ; et à part, météo et climat",
  pre:[{ q:"Qui a du pouvoir sur une grande marque : seulement ses patrons ?", a:"Non : les clients aussi. Ils peuvent choisir, boycotter, écrire à la marque.", s:"Livre p. 98 · fiche 48" }, { q:"« Il neige aujourd'hui, donc le climat ne se réchauffe pas » : où est l'erreur ?", a:"On confond la météo (aujourd'hui, ici) et le climat (une moyenne sur au moins 30 ans).", s:"Livre p. 12" }],
  blank:{ consigne:"Sur une feuille blanche, dessine la vie d'un jouet, de l'usine à la poubelle. À chaque étape, note un problème pour les gens ou pour la nature.", points:["Matières premières et fabrication : ouvriers mal payés, pollution", "Vente : le marketing donne envie, surtout à Noël", "Utilisation : l'âge indiqué protège l'enfant", "Fin de vie : recycler, donner, revendre, ou alors jeter et polluer", "Le client peut influencer les marques"], s:"Livre p. 94 à 103" },
  blocks:[
  { t:"p", s:"Feuille d'objectifs", h:"Ton TE a <b>deux parties qui ne se mélangent pas</b> : d'abord la consommation et les jouets (objectifs 1 à 10), ensuite la météo et le climat (objectif 11)." },
  { t:"html", s:"Feuille d'objectifs · livre p. 94 à 103 et p. 12 à 16", h:`<div class="trio">
    <div class="trio-s"><span class="trio-k">1</span><div><b>On nous donne envie d'acheter</b><p>Les entreprises utilisent le marketing. Le prix dépend de l'offre et de la demande. Certains vendent des faux.</p><div class="chips"><button data-act="page" data-v="O1">1</button><button data-act="page" data-v="O2">2</button><button data-act="page" data-v="O3">3</button><button data-act="page" data-v="O4">4</button><button data-act="page" data-v="O6">6</button></div></div></div>
    <div class="trio-s"><span class="trio-k">2</span><div><b>Chaque objet a des conséquences</b><p>Pour les gens (social) et pour la nature (environnement), de la matière première à la poubelle.</p><div class="chips"><button data-act="page" data-v="O5">5</button><button data-act="page" data-v="O7">7</button><button data-act="page" data-v="O10">10</button></div></div></div>
    <div class="trio-s"><span class="trio-k">3</span><div><b>On peut agir</b><p>Acheter mieux, réparer, donner, et faire pression sur les marques.</p><div class="chips"><button data-act="page" data-v="O8">8</button><button data-act="page" data-v="O9">9</button></div></div></div>
    <div class="trio-s"><span class="trio-k">4</span><div><b>Météo et climat</b><p>Le temps qu'il fait n'est pas le climat. Un diagramme montre la pluie et la température d'une année.</p><div class="chips"><button data-act="page" data-v="O11A">11a</button><button data-act="page" data-v="O11B">11b</button><button data-act="page" data-v="O11C">11c</button></div></div></div></div>` },
  { t:"pause", q:"Quels sont les deux types de conséquences à toujours séparer ?", a:"Les conséquences sociales (les gens) et environnementales (la nature).", s:"Feuille d'objectifs, objectif 5" },
  { t:"h3", h:"Les liens à savoir faire" },
  { t:"links", s:"Livre p. 96 à 103", items:[
    [["O4","O2"], "Le marketing fait monter la demande : plus de gens veulent acheter."],
    [["O6","O2"], "À Noël, la demande de jouets grimpe d'un coup."],
    [["O10","O9"], "Des ouvriers mal traités : des associations et des clients protestent, la marque doit réagir."],
    [["O5","O8"], "Connaître les étapes du cycle de vie aide à trouver où agir."]] },
  { t:"tip", s:OPV, h:"Quand la consigne dit « explique », écris deux morceaux : ce qui se passe, puis « parce que… ». Utilise tes propres mots, puis ajoute un exemple du livre." },
]},

/* ---------------- O1 ---------------- */
{ id:"O1", ch:"C", titre:"Les mots à définir", court:"Consommateur, offre et demande, marketing, contrefaçon",
  obj:"Définir les notions suivantes : consommateur, offre et demande, marketing, contrefaçon.",
  pre:[{ q:"La publicité et le marketing, est-ce la même chose ?", a:"Non : la publicité n'est qu'un exemple de marketing. Les promotions et l'image de la marque en sont aussi.", s:"Livre p. 94" }, { q:"Acheter une fausse montre, est-ce grave pour le client ?", a:"Oui : il est punissable par la loi.", s:"Livre p. 97" }],
  blank:{ consigne:"Cache la page et écris les cinq définitions.", points:["Consommateur : personne qui achète et utilise un bien", "Offre : ce que les vendeurs veulent vendre, selon le prix", "Demande : ce que les acheteurs veulent acheter, selon le prix", "Marketing : techniques pour attirer et fidéliser la clientèle", "Contrefaçon : copie d'un bien, en faisant croire qu'il est vrai ; c'est un délit"], s:"Livre p. 94 et 97 · " + CA },
  blocks:[
  papa("Consommateur", "Personne qui <b>achète et utilise</b> un bien.", "Complément validé par papa, d'après la bulle « Consommation » du livre p. 94"),
  livre("Consommation", 94, "Acte d'acheter et d'utiliser un bien, celui-ci pouvant être indispensable ou superflu."),
  { t:"p", s:"Livre p. 94", h:"<b>Superflu</b> veut dire : dont on n'a pas vraiment besoin. Acheter trop, c'est la <b>surconsommation</b>. Elle peut mener à l'endettement et aux achats compulsifs (acheter sans pouvoir s'en empêcher)." },
  papa("Offre", "Quantité d'un produit que <b>les vendeurs</b> sont prêts à vendre, selon le prix.", CA),
  papa("Demande", "Quantité d'un produit que <b>les acheteurs</b> veulent acheter, selon le prix.", CA),
  { t:"pause", q:"Une usine sort 1000 peluches. 300 familles en veulent une. Où est l'offre, où est la demande ?", a:"L'offre : les 1000 peluches à vendre. La demande : les 300 que les familles veulent.", s:CA },
  livre("Marketing", 94, "Ensemble de techniques visant à attirer et fidéliser la clientèle. Exemples : la publicité, les promotions, l'image de la marque, etc."),
  { t:"p", s:"Livre p. 94", h:"<b>Attirer</b> : faire venir un nouveau client. <b>Fidéliser</b> : le faire revenir. Il faut les deux verbes dans ta définition." },
  livre("Contrefaçon", 97, "Reproduction ou imitation d'un bien, en laissant croire au consommateur que le bien est authentique. La contrefaçon est un délit et le consommateur qui en achète est punissable par la loi."),
  { t:"tip", s:OPV, h:"Phrase-modèle : « Le marketing est l'ensemble des techniques qu'une entreprise utilise pour attirer des clients et les garder, par exemple la publicité ou les promotions. »" },
  { t:"see", ids:["O2","O3","O4"] },
  { t:"src", h:"Livre p. 94 et 97 · complément validé par papa" },
]},

/* ---------------- O2 ---------------- */
{ id:"O2", ch:"C", titre:"L'offre et la demande", court:"Quand le prix monte, quand il baisse, et comment lire le graphique",
  obj:"Déterminer les liens entre l'offre (production / vente) et la demande (achat) d'un produit industriel — Sur la base d'un graphique — Sur la base de situations concrètes",
  pre:[{ q:"Tout le monde veut le même jouet, et il en reste dix. Que va faire le prix ?", a:"Il va monter : il y a plus de demande que d'offre.", s:CA }],
  blank:{ consigne:"Dessine le graphique avec les deux courbes, puis écris les deux règles du prix.", points:["En bas la quantité, à gauche le prix", "La demande descend, l'offre monte", "Elles se croisent au prix d'équilibre", "Trop de demande : le prix monte", "Trop d'offre : le prix baisse"], s:CA },
  blocks:[
  { t:"p", s:CA, h:"Vendeurs et acheteurs ne veulent pas la même chose. L'acheteur veut payer <b>peu</b>. Le vendeur veut vendre <b>cher</b>. Le prix se fixe entre les deux." },
  { t:"html", s:CA, h:tbl(["Ce qui se passe", "Le prix…", "Pourquoi"], [["Demande plus grande que l'offre", "<b>monte</b>", "Il n'y en a pas pour tout le monde : certains acceptent de payer plus."], ["Offre plus grande que la demande", "<b>baisse</b>", "Il reste des invendus : le vendeur veut s'en débarrasser."]]) },
  { t:"h3", h:"Lire le graphique" },
  { t:"svg", k:"offre", titre:"Un graphique modèle", alt:"En bas la quantité, à gauche le prix. La courbe de la demande descend : plus c'est cher, moins on achète. La courbe de l'offre monte : plus c'est cher, plus on veut vendre. Leur croisement donne le prix d'équilibre.", s:CA },
  { t:"p", s:CA, h:"<b>1.</b> Lis les axes. <b>2.</b> La courbe qui <b>descend</b> est la <b>demande</b>. <b>3.</b> Celle qui <b>monte</b> est l'<b>offre</b>. <b>4.</b> Leur croisement est le <b>prix d'équilibre</b>. Au-dessus de ce prix, il reste des invendus. En dessous, il en manque." },
  { t:"pause", q:"Au-dessus du prix d'équilibre, qu'est-ce qui est le plus grand : l'offre ou la demande ?", a:"L'offre : c'est trop cher, il reste des invendus.", s:CA },
  { t:"h3", h:"Des situations concrètes" },
  { t:"html", s:CA + " · livre p. 96 et 98", h:tbl(["Situation", "Explication"], [["Un jouet à la mode, presque épuisé avant Noël", "Demande forte, offre faible : le prix monte."], ["Des jouets invendus en janvier", "Offre trop grande : on fait des soldes."], ["Black Friday", "On casse les prix pour faire monter la demande."], ["Une 2<sup>e</sup> paire de lunettes pour 1 € de plus", "La promotion fait monter la demande."], ["Des clients exigent des habits plus éthiques", "La demande change, donc les marques changent leur offre."]]) },
  { t:"tip", s:OPV, h:"Phrase-modèle : « Il y a plus de demande que d'offre, donc le prix monte, parce que beaucoup d'acheteurs veulent un produit rare. »" },
  { t:"see", ids:["O4","O6"] },
  { t:"src", h:"Complément validé par papa · livre p. 96 et 98" },
]},

/* ---------------- O3 ---------------- */
{ id:"O3", ch:"C", titre:"La contrefaçon", court:"Une copie qui se fait passer pour une vraie, et ceux qui y perdent",
  obj:"Expliquer le développement du marché mondial de la contrefaçon depuis 2020 — Identifier ses zones principales de production — Identifier ses différents impacts négatifs sur la société.",
  pre:[{ q:"À part la marque copiée, qui perd quelque chose à cause des faux produits ?", a:"Le consommateur (qualité, danger, amende), l'État et la douane (temps, impôts), et les employés de la marque.", s:"Fiche 46, ex. 3a" }],
  blank:{ consigne:"Explique la contrefaçon à quelqu'un qui ne connaît pas le mot. Puis écris qui y gagne et qui y perd.", points:["On copie un produit de marque et on fait croire que c'est le vrai", "Exemples : habits, chaussures, montres, médicaments, jouets", "La Chine est la zone principale ; l'Inde aussi pour les médicaments", "Le producteur de faux gagne de l'argent", "La marque, le client, l'État et la douane y perdent"], s:"Livre p. 97 · fiche 46, ex. 3a" },
  blocks:[
  { t:"h3", h:"C'est quoi, en fait ?" },
  { t:"p", s:"Livre p. 97", h:"Quelqu'un <b>copie</b> un produit de marque et le vend <b>comme si c'était le vrai</b>. Des baskets avec un faux logo, par exemple. Les deux idées comptent : la copie <b>et</b> la tromperie." },
  livre("Contrefaçon", 97, "Reproduction ou imitation d'un bien, en laissant croire au consommateur que le bien est authentique. La contrefaçon est un délit et le consommateur qui en achète est punissable par la loi."),
  { t:"p", s:"Livre p. 97", h:"On copie presque tout : <b>habits, chaussures, montres, médicaments, jouets</b>. Ces faux se vendent dans la rue, sur les marchés et <b>sur internet</b>. C'est un marché parallèle : il échappe aux règles." },
  { t:"h3", h:"Où les fabrique-t-on ?" },
  { t:"p", s:"Livre p. 97, doc. 96 et 99", h:"Surtout en <b>Asie</b>. La <b>Chine</b> est la zone principale : les fausses lunettes saisies par la douane du Chili en venaient. Pour les faux médicaments, la carte du livre montre surtout la <b>Chine</b> et l'<b>Inde</b>, et aussi la Thaïlande, le Nigeria et les États-Unis." },
  { t:"pause", q:"Quel pays est la principale zone de production ?", a:"La Chine.", s:"Livre p. 97, doc. 99" },
  { t:"h3", h:"Qui y gagne, qui y perd ?" },
  { t:"html", s:"Fiche 46, ex. 3a · livre p. 97", h:tbl(["Qui ?", "Gagne ou perd", "Pourquoi"], [["Producteur de faux", "gagne", "Il se fait de l'argent."], ["Marque copiée", "perd", "Moins d'argent, image abîmée, risque de licencier des employés."], ["Consommateur", "les deux", "C'est moins cher, mais de mauvaise qualité, parfois dangereux, et il risque une amende."], ["État et douane", "perdent", "Du temps pour contrôler, et des impôts non payés."]]) },
  { t:"p", s:"Livre p. 97, doc. 96 et 99", h:"Le plus grave, c'est la <b>santé</b>. De fausses lunettes de soleil abîment les yeux. De faux médicaments ne soignent pas et peuvent tuer." },
  { t:"def", gen:true, term:"Pourquoi plus de faux depuis 2020 ?", h:"Explication générale : pendant le Covid, beaucoup de gens ont pris l'habitude d'acheter en ligne. Sur internet, on ne voit pas le vrai produit, le vendeur peut se cacher, et les petits colis sont difficiles à contrôler. Vérifie dans ton cahier ce qui a été dit en classe." },
  { t:"tip", s:OPV, h:"Phrase-modèle : « La contrefaçon est une copie vendue comme si elle était vraie. Elle nuit à la marque, qui perd de l'argent, et au consommateur, dont la santé peut être en danger. »" },
  { t:"see", ids:["O1","O7"] },
  { t:"src", h:"Livre p. 97 · fiche 46, ex. 3" },
]},

/* ---------------- O4 ---------------- */
{ id:"O4", ch:"C", titre:"Les tactiques marketing", court:"Comment on nous pousse à acheter sans besoin réel",
  obj:"Identifier les tactiques marketing mises en place par les entreprises pour pousser les consommateurs à l'achat.",
  pre:[{ q:"Une influenceuse adore ses nouvelles lunettes et en parle. Quelle question te poses-tu ?", a:"Est-elle payée ? Si oui, c'est une publicité déguisée.", s:"Fiche 45, ex. 2c" }],
  blank:{ consigne:"Écris six tactiques marketing, avec un exemple pour chacune.", points:["Publicité déguisée : influenceuse payée", "Promotion : la 2e paire pour 1 € de plus", "Raconter l'histoire de la marque, ou jouer sur la nostalgie : le jean 501", "Urgence : le Black Friday", "Matraquage : la même publicité sans arrêt", "Obsolescence programmée : le produit dure moins longtemps"], s:"Livre p. 96 et 99 · fiche 45, ex. 2" },
  blocks:[
  { t:"p", s:"Livre p. 96", h:"On achète souvent un objet <b>sans en avoir vraiment besoin</b>. Les entreprises ont des stratégies pour cela." },
  { t:"html", s:"Livre p. 96 · fiche 45, ex. 2", h:tbl(["Tactique", "Pourquoi ça marche", "Exemple"], [["Publicité déguisée", "On croit lire un conseil, pas une pub.", "Un article ou une influenceuse payée."], ["Promotion", "On a l'impression de faire une affaire.", "2<sup>e</sup> paire de lunettes pour 1 € de plus."], ["Raconter une histoire", "On s'attache à la marque.", "Les inventeurs du jean 501."], ["Jouer sur la nostalgie", "On retrouve une époque qu'on aime.", "Le 501 « Vintage », années 1980."], ["Créer l'urgence", "On a peur de rater l'occasion.", "Le Black Friday."], ["Matraquage", "À force de voir la pub, on retient la marque.", "La même pub sans arrêt."]]) },
  { t:"pause", q:"« Plus que deux heures ! » : quelle tactique est-ce ?", a:"Créer l'urgence.", s:"Fiche 45, ex. 2d" },
  { t:"h3", h:"Le Black Friday, pour ou contre" },
  livre("Black Friday", 96, "Pratique venue des États-Unis, il s'agit d'une journée de soldes, à la fin du mois de novembre."),
  { t:"html", s:"Livre p. 96, doc. 95", h:tbl(["Pour", "Contre"], [["On anticipe les achats de Noël.", "Il pousse à la surconsommation."], ["Les usines répartissent mieux leur production, avec moins de pression sur les employés.", "Des prix justes toute l'année vaudraient mieux."]]) },
  { t:"h3", h:"Nous faire remplacer l'objet" },
  livre("Obsolescence programmée", 99, "Stratégie visant à réduire volontairement la durée de vie d'un produit pour accélérer son remplacement."),
  { t:"p", s:"Livre p. 99", h:"Les entreprises sortent aussi de <b>nouveaux modèles</b>, plus perfectionnés et plus chers. L'ancien marche encore, mais on veut le nouveau. Résultat : plus de matières premières utilisées et plus de déchets." },
  { t:"tip", s:OPV, h:"Devant une publicité au TE : nomme la tactique, montre l'indice dans le document, puis dis l'effet sur le client. « C'est une promotion : la 2e paire coûte 1 €. Le client achète deux paires alors qu'il en voulait une. »" },
  { t:"see", ids:["O2","O6"] },
  { t:"src", h:"Livre p. 96 et 99 · fiche 45" },
]},
/* ---------------- O5 ---------------- */
{ id:"O5", ch:"J", titre:"Le cycle de vie d'un produit", court:"De la matière première à la poubelle : les gens et la nature",
  obj:"Identifier les conséquences sociales et environnementales liées au cycle de vie d'un produit.",
  pre:[{ q:"Un ouvrier respire des produits toxiques : conséquence sociale ou environnementale ?", a:"Sociale : elle touche une personne, sa santé et son travail.", s:"Fiche 46, ex. 4a" }],
  blank:{ consigne:"Écris les étapes du cycle de vie. Ensuite, trouve deux conséquences sociales et deux conséquences environnementales.", points:["Production, emballage, transport, distribution, consommation, recyclage, élimination", "Social : santé des agriculteurs, ouvriers sans protection", "Environnement : sols pollués par les pesticides, beaucoup d'eau pour irriguer, air pollué par les déchets brûlés"], s:"Livre p. 102 · fiche 46, ex. 4a" },
  blocks:[
  livre("Cycle de vie d'un produit", 102, "Toutes les étapes qui accompagnent la vie d'un produit : production, emballage, transport, distribution, consommation, recyclage, élimination."),
  { t:"svg", k:"cycle", titre:"Le cycle de vie", alt:"Matières premières, fabrication, emballage, transport, distribution, consommation, recyclage, puis retour aux matières premières. Ce qui n'est pas recyclé est éliminé.", s:"Livre p. 102, doc. 110" },
  { t:"h3", h:"Social ou environnemental ?" },
  { t:"p", s:"Fiche 46, ex. 4a", h:"<b>Social</b> : cela touche des <b>gens</b> (santé, sécurité, salaire). <b>Environnemental</b> : cela touche la <b>nature</b> (air, sol, eau)." },
  { t:"html", s:"Fiche 46, ex. 4a · livre p. 98, 99 et 103", h:tbl(["Étape", "Pour les gens", "Pour la nature"], [["Matières premières (le coton)", "Santé des agriculteurs, intoxiqués par les pesticides.", "Sols pollués par les pesticides, irrigation intensive."], ["Fabrication", "Normes de sécurité pas respectées, ouvriers sans protection.", "Beaucoup de matières premières utilisées."], ["Recyclage et élimination", "Santé des ouvriers qui démontent les déchets.", "Air et sol pollués."]]) },
  { t:"pause", q:"Le coton traditionnel demande beaucoup d'eau : quel type de conséquence ?", a:"Environnementale.", s:"Livre p. 98, doc. 100 · fiche 46" },
  { t:"h3", h:"Deux exemples à savoir raconter" },
  { t:"p", s:"Livre p. 98, doc. 101", h:"<b>Rana Plaza</b> (Bangladesh, 2013). Un immeuble d'ateliers de textile s'effondre. Plus de 1100 ouvriers meurent. Ils cousaient pour des marques internationales. Le monde découvre les limites de la « fast fashion », la mode vite faite et pas chère." },
  { t:"p", s:"Livre p. 99, doc. 104", h:"<b>Agbogbloshie</b> (Ghana). Nos vieux appareils électroniques y arrivent, souvent illégalement. Des gens les démontent et brûlent le reste <b>sans protection</b>. C'est l'un des endroits les plus pollués du monde." },
  { t:"tip", s:OPV, h:"Phrase-modèle : « À l'étape des matières premières, les pesticides du coton polluent les sols (environnement) et rendent les agriculteurs malades (social). »" },
  { t:"see", ids:["O8","O10"] },
  { t:"src", h:"Livre p. 98, 99 et 102 · fiche 46, ex. 4" },
]},

/* ---------------- O6 ---------------- */
{ id:"O6", ch:"J", titre:"Noël, les magasins et les jouets", court:"Une grande partie des ventes de l'année en quelques semaines",
  obj:"Expliquer l'importance des fêtes de Noël pour les magasins et l'industrie du jouet.",
  pre:[{ q:"Quand une usine fabrique-t-elle les jouets vendus à Noël ?", a:"Des mois avant : il faut le temps de produire et de transporter.", s:CB }],
  blank:{ consigne:"Explique en quatre phrases pourquoi Noël est si important pour ceux qui fabriquent et vendent des jouets.", points:["On offre beaucoup de jouets : la demande grimpe", "Une grande partie des ventes de l'année se fait en décembre", "Les magasins font plus de publicité et de place aux jouets", "Les usines produisent des mois avant", "Un mauvais Noël peut gâcher toute l'année"], s:"Livre p. 100 · " + CB },
  blocks:[
  { t:"p", s:"Livre p. 100", h:"Un jouet, on le <b>reçoit</b> souvent : à Noël ou pour un anniversaire. Les vitrines de décembre en sont pleines." },
  { t:"html", s:CB + " · livre p. 100", h:chain([["La demande grimpe d'un coup", "tout le monde cherche des cadeaux en même temps", "var(--r2)"], ["Les magasins se préparent", "rayons agrandis, plus de publicité", "var(--r1)"], ["Les usines ont déjà produit", "elles commencent des mois à l'avance", "var(--r3)"], ["L'année se joue là", "un mauvais Noël peut gâcher toute l'année", "var(--r5)"]]) },
  papa("Un chiffre pour ton exemple", "En France, en 2023, le mois de <b>décembre</b> a fait à lui seul environ <b>30 %</b> des ventes de jouets de l'année.", CB),
  { t:"p", s:CB, h:"Si les ventes étaient les mêmes chaque mois, décembre ferait environ 8 % (100 : 12). Avec 30 %, il pèse presque quatre fois plus." },
  { t:"pause", q:"Pourquoi un magasin de jouets engage-t-il de grands moyens en décembre ?", a:"Parce qu'une grande partie de ses ventes de l'année se fait à ce moment-là.", s:CB },
  { t:"h3", h:"Le côté moins drôle" },
  { t:"p", s:"Livre p. 96 et 99", h:"Pour les ouvriers, une demande aussi forte veut dire <b>plus de pression</b>. Le Black Friday l'étale un peu : une partie des cadeaux s'achète déjà en novembre. Et <b>après Noël, il y a toujours plus de déchets</b>." },
  { t:"tip", s:OPV, h:"Phrase-modèle : « Noël est très important pour l'industrie du jouet, parce que la demande augmente fortement et qu'une grande partie des ventes de l'année se fait en décembre. »" },
  { t:"see", ids:["O2","O4"] },
  { t:"src", h:"Livre p. 96, 99 et 100 · complément validé par papa" },
]},

/* ---------------- O7 ---------------- */
{ id:"O7", ch:"J", titre:"L'âge indiqué sur les jouets", court:"La sécurité d'abord, l'intérêt ensuite",
  obj:"Expliquer pourquoi il y a un âge indiqué sur les jeux/jouets.",
  pre:[{ q:"« Ne convient pas aux enfants de moins de 36 mois » : c'est parce que le jeu est trop difficile ?", a:"Non : c'est un avertissement de sécurité, contre le risque d'étouffement par exemple.", s:CC }],
  blank:{ consigne:"Écris les deux raisons de l'âge indiqué, avec un exemple pour chacune.", points:["Sécurité : un petit enfant met les pièces en bouche et peut s'étouffer", "Intérêt : trop difficile, l'enfant abandonne ; trop facile, il s'ennuie"], s:"Livre p. 100 · " + CC },
  blocks:[
  { t:"p", s:"Livre p. 100 · " + CC, h:"L'âge répond à deux questions : le jouet est-il <b>sans danger</b> pour cet enfant ? Est-il <b>intéressant</b> pour lui ?" },
  { t:"html", s:"Livre p. 100 · " + CC, h:tbl(["Raison", "Explication", "Exemple"], [["Sécurité", "Un petit enfant met tout en bouche. Une petite pièce avalée peut l'<b>étouffer</b>.", "Une roue de voiture qui se détache."], ["Intérêt", "Le jeu doit être adapté à l'âge et aux goûts.", "Un puzzle de 1000 pièces ne va pas à un tout-petit."]]) },
  papa("« Moins de 36 mois »", "En Suisse, cet avertissement est <b>obligatoire</b> dès qu'un jouet peut être dangereux avant 3 ans.", CC),
  { t:"pause", q:"36 mois, cela fait quel âge ?", a:"3 ans.", s:CC },
  { t:"h3", h:"D'autres dangers à vérifier" },
  { t:"p", s:"Livre p. 101, doc. 107 · fiche 47, ex. 1b", h:"Un jouet peut aussi contenir des <b>substances toxiques</b>. Des bracelets en élastiques à petit prix contenaient des phtalates, qui peuvent donner le cancer." },
  { t:"p", s:"Livre p. 101 et 102", h:"Le sigle <b>CE</b> veut dire que le fabricant suit les règles européennes. La <b>traçabilité</b> est la « carte d'identité » du jouet : elle permet de savoir d'où il vient." },
  { t:"tip", s:OPV, h:"Phrase-modèle : « On indique un âge pour protéger les petits, qui pourraient avaler une pièce et s'étouffer, et pour que le jeu soit adapté à l'enfant. » Donne toujours les deux raisons." },
  { t:"see", ids:["O5","O8"] },
  { t:"src", h:"Livre p. 100 à 102 · fiche 47 · complément validé par papa" },
]},

/* ---------------- O8 ---------------- */
{ id:"O8", ch:"J", titre:"Des jouets moins polluants", court:"Ce que peut faire le fabricant, ce que tu peux faire",
  obj:"Décrire les possibilités pour diminuer l'impact environnemental des jeux/jouets.",
  pre:[{ q:"Tu n'utilises plus un jouet en bon état. Cite trois choses à faire au lieu de le jeter.", a:"Le donner, le revendre, ou l'échanger (troc).", s:"Fiche 47, ex. 2b · livre p. 102" }],
  blank:{ consigne:"Fais deux colonnes : ce que peut faire le fabricant, ce que peut faire l'acheteur.", points:["Fabricant : matériaux durables ou recyclables, bois labellisé, coton bio", "Acheteur : jouet de qualité, matériaux écologiques, seconde main", "Fin de vie : donner, revendre, échanger, recycler"], s:"Livre p. 101 et 102 · fiche 47, ex. 2b" },
  blocks:[
  { t:"p", s:"Livre p. 101 · fiche 47, ex. 1a", h:"Un jouet est fait de <b>métal, de bois, de plastique ou de textile</b>. Le plastique vient du <b>pétrole</b>. Un Rubik's Cube, c'est du pétrole ; un mikado, du bois ; une petite voiture, du minerai de fer." },
  { t:"html", s:"Livre p. 101 et 102 · fiche 47, ex. 2b", h:tbl(["Quand ?", "Que faire ?"], [["À la fabrication", "Matériaux <b>durables, recyclés ou recyclables</b>. Bois <b>FSC</b> ou <b>PEFC</b>. Coton <b>biologique</b>."], ["À l'achat", "Un jouet <b>de qualité</b>, qui dure. Un jouet <b>de seconde main</b>."], ["Quand on n'en veut plus", "<b>Donner</b> à une association, <b>revendre</b>, <b>troquer</b>, puis recycler."]]) },
  { t:"pause", q:"Pourquoi un jouet de qualité pollue-t-il moins ?", a:"Il dure plus longtemps : on en fabrique et on en jette moins.", s:"Fiche 47, ex. 2b · fiche 48, ex. 4a" },
  { t:"h3", h:"Les labels du bois" },
  { t:"p", s:"Livre p. 101, doc. 106", h:"<b>FSC</b> et <b>PEFC</b> garantissent une forêt bien gérée : ne pas couper plus que la forêt ne produit, <b>replanter</b>, interdire les produits chimiques dangereux. On lutte ainsi contre la déforestation et la perte de biodiversité." },
  { t:"h3", h:"Le coton bio et l'exemple Lego" },
  { t:"p", s:"Livre p. 98, doc. 100 · p. 101, doc. 109", h:"Le <b>coton bio</b> pousse sans pesticide ni engrais chimique et demande moins d'eau. Mais il coûte plus cher, car il demande plus de temps et de savoir-faire." },
  { t:"p", s:"Livre p. 102, doc. 114", h:"<b>Lego</b> utilise énormément de plastique. L'entreprise cherche des matériaux plus respectueux pour réduire son empreinte carbone." },
  { t:"tip", s:OPV, h:"« Décrire les possibilités » : donnes-en au moins trois, et dis à chaque fois pourquoi cela pollue moins. « Acheter d'occasion évite de fabriquer un nouveau jouet. »" },
  { t:"see", ids:["O5","O9"] },
  { t:"src", h:"Livre p. 98, 101 et 102 · fiches 47 et 48" },
]},

/* ---------------- O9 ---------------- */
{ id:"O9", ch:"J", titre:"Influencer les entreprises", court:"Le pouvoir du consomm-acteur",
  obj:"Décrire les actions possibles pour influencer les entreprises.",
  pre:[{ q:"Pourquoi une marque écoute-t-elle ses clients ?", a:"Parce que sans acheteurs, elle ne vend plus et son image est abîmée.", s:"Livre p. 98 · fiche 48, ex. 3c" }],
  blank:{ consigne:"Écris quatre actions pour qu'une marque change, et explique pourquoi l'une d'elles marche.", points:["Boycotter : ne plus acheter la marque", "Écrire à la marque ou poster des messages sur les réseaux sociaux", "Soutenir la campagne d'une association (la poupée ouvrière)", "Acheter des produits éthiques, labellisés ou d'occasion"], s:"Livre p. 98 et 103 · fiche 48" },
  blocks:[
  { t:"p", s:"Livre p. 98", h:"Le livre invite à devenir <b>consomm-acteur</b> plutôt que consommateur. Le consomm-acteur <b>réfléchit avant d'acheter</b> : est-ce durable, recyclé, éthique ? <b>Éthique</b> veut dire : qui respecte les gens et l'environnement." },
  { t:"html", s:"Fiche 48, ex. 3c et 4a · livre p. 98 et 103", h:tbl(["Action", "Effet sur l'entreprise"], [["<b>Boycotter</b> : ne plus acheter la marque", "Elle perd des ventes."], ["Poster des <b>messages sur les réseaux sociaux</b>", "Son image est abîmée devant tout le monde."], ["Soutenir une <b>campagne d'association</b> (ONG)", "Le problème devient public."], ["Acheter <b>éthique, labellisé ou d'occasion</b>", "La demande change, l'offre doit suivre."]]) },
  { t:"pause", q:"Que veut dire boycotter ?", a:"Refuser d'acheter une marque ou un produit pour protester.", s:"Fiche 48, ex. 3c" },
  { t:"h3", h:"L'exemple de la poupée ouvrière" },
  { t:"p", s:"Livre p. 103, doc. 115 · fiche 48, ex. 3", h:"Des ONG ont montré une Barbie <b>bâillonnée et enchaînée</b>. Elle représente les ouvrières des usines : elles ne peuvent pas parler et sont coincées dans leur travail. La campagne vise les <b>adultes</b>, car ce sont eux qui achètent. Le but : obliger la marque Mattel à prendre ses responsabilités." },
  { t:"h3", h:"Est-ce que ça marche ?" },
  { t:"p", s:"Livre p. 98, doc. 101", h:"Oui, parfois. Après le <b>Rana Plaza</b>, des clients ont demandé une mode plus éthique et plus de <b>transparence</b>. Cela pousse les marques à évoluer." },
  { t:"tip", s:OPV, h:"Phrase-modèle : « Les consommateurs peuvent boycotter une marque : elle perd de l'argent, donc elle est poussée à améliorer les conditions de travail. » Une action, puis son effet." },
  { t:"see", ids:["O2","O10"] },
  { t:"src", h:"Livre p. 98 et 103 · fiche 48" },
]},

/* ---------------- O10 ---------------- */
{ id:"O10", ch:"J", titre:"Travailler dans une usine de jouets", court:"Journées très longues, petit salaire, peu de protection",
  obj:"Décrire les conditions de travail des employés dans les usines de jouets.",
  pre:[{ q:"Sur une poupée vendue 25 francs, combien vont aux ouvrières : 20 centimes, 2 francs ou 5 francs ?", a:"20 centimes : même pas 1 % du prix.", s:"Livre p. 103, doc. 116" }],
  blank:{ consigne:"Décris la journée d'une ouvrière d'une usine de jouets : temps, salaire, logement, santé, droits.", points:["Jusqu'à 13 heures par jour, 7 jours sur 7", "Salaire très bas, heures supplémentaires pas payées", "Dortoirs surpeuplés", "Produits toxiques sans protection", "Papiers d'identité confisqués"], s:"Livre p. 103, doc. 115" },
  blocks:[
  { t:"p", s:"Livre p. 102 et 103", h:"Plus des trois quarts des jouets sont fabriqués en <b>Chine</b>. Les employés sont souvent <b>peu qualifiés et mal payés</b> : ils ont de la peine à vivre de leur salaire. Leurs droits ne sont pas toujours respectés." },
  { t:"html", s:"Livre p. 103, doc. 115", h:tbl(["Thème", "Ce que dénoncent les ONG"], [["Temps", "Jusqu'à <b>13 h par jour, 7 jours sur 7</b>."], ["Salaire", "Très bas, heures supplémentaires <b>pas payées</b>."], ["Logement", "Dortoirs <b>surpeuplés</b>."], ["Santé", "Produits toxiques <b>sans protection</b>."], ["Liberté", "Papiers d'identité <b>confisqués</b>."]]) },
  { t:"pause", q:"Pourquoi confisquer les papiers d'identité est-il grave ?", a:"Sans papiers, l'ouvrier ne peut pas partir librement.", s:"Livre p. 103, doc. 115" },
  { t:"h3", h:"Où va l'argent ? Une Barbie à 25 francs" },
  { t:"html", s:"Livre p. 103, doc. 116 · fiche 48, ex. 3b", h:tbl(["Part", "Francs"], [["Vente, publicité, transport, dividende", "20.–"], ["Fabricant chinois et transport en Chine", "2.50"], ["Matériel", "1.65"], ["Taxes", "0.65"], ["<b>Salaire des ouvrières</b>", "<b>0.20</b>"]], "0.20 sur 25.–, cela fait 0,8 %.") },
  livre("Dividende", 103, "Bénéfice versé aux actionnaires."),
  { t:"h3", h:"Qui défend les employés ?" },
  { t:"p", s:"Livre p. 103, doc. 117", h:"L'<b>OIT</b> (Organisation internationale du travail) est une agence de l'ONU. Elle défend les droits des travailleurs : sécurité, repos, dialogue." },
  livre("Syndicat", 103, "Organisation qui défend les intérêts des travailleurs."),
  { t:"p", s:"Livre p. 103, doc. 118", h:"Un exemple meilleur : le ballon <b>Brazuca</b>, fabriqué au Pakistan. Des inspecteurs contrôlent l'usine, le travail des enfants est interdit et les syndicats sont autorisés." },
  { t:"tip", s:OPV, h:"« Décrire » : range tes idées par thème (temps, salaire, logement, santé, droits) et donne un fait précis pour chacun." },
  { t:"see", ids:["O5","O9"] },
  { t:"src", h:"Livre p. 102 et 103 · fiche 48" },
]},

/* ---------------- O11A ---------------- */
{ id:"O11A", ch:"M", titre:"Météo ou climat ?", court:"Le temps d'aujourd'hui, ou la moyenne de 30 ans",
  obj:"Expliquer la différence entre la météo et le climat et lire un diagramme climatique. (1re partie : météo et climat)",
  pre:[{ q:"« En Antarctique, tout est gelé » : météo ou climat ?", a:"Climat : c'est vrai toute l'année et depuis longtemps.", s:"Fiche 1, ex. 1f" }, { q:"Combien d'années d'observation faut-il pour décrire un climat ?", a:"Au minimum 30 ans.", s:"Livre p. 12" }],
  blank:{ consigne:"Écris les deux définitions, puis un exemple de phrase pour chacune.", points:["Météo : l'état de l'atmosphère à un moment et à un endroit précis ; prévisions à 5 à 10 jours", "Climat : les conditions moyennes d'une région, sur au moins 30 ans", "Météo : un orage à Lausanne le 11 juin 2018", "Climat : l'Antarctique est gelé"], s:"Livre p. 12 · fiche 1" },
  blocks:[
  livre("Météo", 12, "Valeurs instantanées et locales de différents paramètres de l'atmosphère (température, précipitations, pression atmosphérique, taux d'humidité, vent). Les prévisions météorologiques sont établies à court terme (5 à 10 jours)."),
  livre("Climat", 12, "Conditions atmosphériques moyennes (température et précipitations) pour une région donnée. Les données climatiques sont construites sur la base d'une longue période d'observation (minimum 30 ans)."),
  { t:"html", s:"Livre p. 12 et 14 · fiche 1, ex. 1c", h:tbl(["", "Météo", "Climat"], [["Durée", "heures, jours, semaines, mois", "années, décennies, siècles"], ["Lieu", "un endroit précis", "une région"], ["On regarde", "ce qu'il fait maintenant ou bientôt", "une moyenne et son évolution"], ["Spécialiste", "météorologue", "climatologue"]]) },
  { t:"pause", q:"« Prends ta casquette pour la sortie de demain » : météo ou climat ?", a:"Météo : c'est pour demain, à un endroit précis.", s:"Fiche 1, ex. 1f" },
  { t:"h3", h:"Le piège du dessin" },
  { t:"p", s:"Livre p. 12, doc. 1 · fiche 1, ex. 1a", h:"Une réunion sur le <b>réchauffement climatique</b> est annulée… à cause de la <b>neige</b>. On rit, mais ce n'est pas contradictoire : la neige d'un jour, c'est la météo ; le réchauffement, c'est la moyenne qui monte au fil des années." },
  { t:"h3", h:"Les instruments" },
  { t:"html", s:"Fiche 1, ex. 1e", h:tbl(["Instrument", "Il mesure"], [["Thermomètre", "la température"], ["Pluviomètre", "la quantité de précipitations"], ["Anémomètre", "la force du vent"], ["Baromètre", "la pression atmosphérique"], ["Hygromètre", "le taux d'humidité"]]) },
  { t:"tip", s:OPV, h:"Phrase-modèle : « La météo décrit le temps à un moment et à un endroit précis, alors que le climat est une moyenne calculée sur au moins 30 ans pour une région. » Écrire seulement « le climat est une moyenne » est incomplet." },
  { t:"see", ids:["O11B"] },
  { t:"src", h:"Livre p. 12 à 14 · fiche 1" },
]},

/* ---------------- O11B ---------------- */
{ id:"O11B", ch:"M", titre:"Lire un diagramme climatique", court:"Des colonnes pour la pluie, une courbe pour la température",
  obj:"Expliquer la différence entre la météo et le climat et lire un diagramme climatique. (2e partie : lire le diagramme)",
  pre:[{ q:"Sur le diagramme, que montrent les colonnes bleues et que montre la courbe rouge ?", a:"Les colonnes : les précipitations. La courbe : la température moyenne.", s:"Livre p. 16" }],
  blank:{ consigne:"Écris les étapes pour lire un diagramme climatique, puis comment calculer l'amplitude thermique.", points:["En bas : les 12 mois", "À gauche : les précipitations en mm (colonnes)", "À droite : la température en °C (courbe)", "Chercher le mois le plus humide et le plus sec, le plus chaud et le plus froid", "Amplitude = température la plus haute moins la plus basse"], s:"Livre p. 16" },
  blocks:[
  { t:"p", s:"Livre p. 16", h:"Un diagramme climatique, ce sont <b>deux graphiques l'un sur l'autre</b> : un pour la pluie, un pour la température. Il montre une année moyenne dans un lieu." },
  { t:"svg", k:"sion", titre:"Sion, 489 m d'altitude : 692 mm par an, 9,5 °C en moyenne", alt:"Diagramme de Sion. Le mois le plus humide est août, avec environ 82 mm. Le plus sec est mars, avec environ 40 mm. La température va d'environ 0 degré en janvier à 18 ou 19 degrés en juillet.", s:"Livre p. 16, doc. 13 (redessiné)" },
  { t:"html", s:"Livre p. 16", h:chain([["1. Les mois", "en bas, de janvier à décembre", "var(--r6)"], ["2. La pluie", "les colonnes, avec l'échelle de gauche, en mm", "var(--r1)"], ["3. La température", "la courbe, avec l'échelle de droite, en °C", "var(--r2)"], ["4. Les extrêmes", "le plus humide, le plus sec, le plus chaud, le plus froid", "var(--r5)"], ["5. L'amplitude", "la plus haute température moins la plus basse", "var(--r3)"]]) },
  { t:"p", s:"Livre p. 16", h:"<b>Attention aux échelles</b> : elles changent d'un lieu à l'autre. Une grande colonne peut valoir 80 mm ici et 300 mm ailleurs. Lis toujours les nombres." },
  { t:"pause", q:"Tu cherches la température de juillet : quelle échelle regardes-tu ?", a:"Celle de droite, en °C.", s:"Livre p. 16" },
  livre("Précipitations", 16, "C'est toute l'eau qui tombe sur Terre, sous forme solide (neige, grêle) ou liquide (pluie)."),
  livre("Amplitude thermique", 16, "C'est l'écart entre la température la plus élevée et la température la plus basse pour un lieu donné. L'amplitude thermique peut être mesurée sur un jour, un mois ou une année."),
  { t:"html", s:"Livre p. 16, doc. 12 et 13 (valeurs lues à l'œil)", h:tbl(["Lieu", "Plus haute", "Plus basse", "Amplitude"], [["Sion", "≈ 18,5 °C", "≈ 0 °C", "<b>≈ 18,5 °C</b>"], ["Dublin", "≈ 15 °C", "≈ 5,5 °C", "<b>≈ 9,5 °C</b>"]], "Dublin est au bord de l'océan : l'hiver y est doux et l'été frais.") },
  { t:"svg", k:"dublin", titre:"Dublin, 11 m d'altitude : 767 mm par an, 9,7 °C en moyenne", alt:"Diagramme de Dublin. Il pleut toute l'année, le plus en décembre. La température va d'environ 5 degrés en janvier à 15 degrés en juillet.", s:"Livre p. 16, doc. 12 (redessiné)" },
  { t:"tip", s:OPV, h:"Phrase-modèle : « Le mois le plus humide est août, avec environ 82 mm. » Un mois, une valeur, une unité." },
  { t:"see", ids:["O11C"] },
  { t:"src", h:"Livre p. 16" },
]},

/* ---------------- O11C ---------------- */
{ id:"O11C", ch:"M", titre:"Reconnaître un climat", court:"Six diagrammes, six climats, et le piège Alger / Ispahan",
  obj:"Expliquer la différence entre la météo et le climat et lire un diagramme climatique. (3e partie : relier un diagramme à un climat)",
  pre:[{ q:"Un été sans pluie veut-il toujours dire climat aride ?", a:"Non : à Alger l'été est sec, mais il pleut beaucoup en hiver. C'est un climat méditerranéen.", s:"Fiche 2" }],
  blank:{ consigne:"Pour chacun des six climats de la fiche 2, écris un indice pour la température et un pour la pluie.", points:["Équatorial : chaud et pluvieux toute l'année", "Tropical : chaud toute l'année, avec des mois très humides et des mois plus secs", "Aride : presque pas de pluie", "Méditerranéen : été chaud et sec, pluie en hiver", "Continental : hiver très froid, été chaud", "Polaire : presque toujours sous 0 °C, peu de précipitations"], s:"Fiche 2" },
  blocks:[
  { t:"p", s:"Livre p. 16", h:"Pose-toi trois questions : fait-il <b>chaud ou froid</b> ? Pleut-il <b>beaucoup, et quand</b> ? L'<b>amplitude</b> est-elle grande ou petite ?" },
  { t:"html", s:"Fiche 2 (corrigée)", h:tbl(["Climat et lieu", "Température", "Pluie"], [["Équatorial<br><small>Singapour</small>", "Chaud toute l'année, amplitude très faible", "Beaucoup, tous les mois"], ["Tropical<br><small>Zanzibar</small>", "Chaud toute l'année", "Des mois très humides, d'autres plus secs"], ["Aride<br><small>Ispahan</small>", "Été très chaud", "Presque pas (125 mm par an)"], ["Méditerranéen<br><small>Alger</small>", "Été chaud, hiver doux", "Été sec, hiver humide"], ["Continental<br><small>Montréal</small>", "Hiver très froid, été chaud : forte amplitude", "Toute l'année"], ["Polaire<br><small>Barrow</small>", "Presque toujours sous 0 °C", "Très peu (113 mm par an)"]]) },
  { t:"h3", h:"Le piège : Alger ou Ispahan ?" },
  { t:"p", s:"Fiche 2", h:"Les deux étés sont chauds et secs. <b>Regarde le total et l'hiver.</b> Alger reçoit 707 mm par an, avec de grosses pluies en hiver : <b>méditerranéen</b>. Ispahan ne reçoit que 125 mm : <b>aride</b>." },
  { t:"svg", k:"alger", titre:"Alger : méditerranéen", alt:"Alger : étés secs, environ 5 mm en juillet, et hivers humides, plus de 120 mm en décembre.", s:"Fiche 2 (redessiné)" },
  { t:"svg", k:"ispahan", titre:"Ispahan : aride", alt:"Ispahan : jamais plus de 20 mm par mois.", s:"Fiche 2 (redessiné)" },
  { t:"pause", q:"Alger et Ispahan : quel nombre te permet de les séparer tout de suite ?", a:"Le total des précipitations : 707 mm contre 125 mm.", s:"Fiche 2" },
  { t:"h3", h:"Les quatre autres" },
  { t:"svg", k:"singapour", titre:"Singapour : équatorial", alt:"Singapour : la courbe est presque plate, à 27 degrés.", s:"Fiche 2 (redessiné)" },
  { t:"svg", k:"zanzibar", titre:"Zanzibar : tropical", alt:"Zanzibar : un grand pic de pluie en avril.", s:"Fiche 2 (redessiné)" },
  { t:"svg", k:"montreal", titre:"Montréal : continental", alt:"Montréal : de moins 10 degrés en janvier à 21 en juillet.", s:"Fiche 2 (redessiné)" },
  { t:"svg", k:"barrow", titre:"Barrow : polaire", alt:"Barrow : la courbe reste presque toujours sous zéro.", s:"Fiche 2 (redessiné)" },
  { t:"p", s:"Livre p. 15", h:"Pour information : le climat d'un lieu dépend de la latitude, des océans, des courants océaniques, du relief, de l'altitude et de la végétation. Près de l'équateur il fait chaud, près des pôles il fait froid." },
  { t:"tip", s:OPV, h:"Phrase-modèle : « C'est un climat méditerranéen, parce que l'été est chaud et sec et que l'hiver est doux et humide. » Le nom du climat, puis deux preuves lues sur le diagramme." },
  { t:"see", ids:["O11B"] },
  { t:"src", h:"Livre p. 15 et 16 · fiche 2" },
]},
];

/* espaces insécables devant : ; ? ! » % et après «, pour qu'aucun signe ne commence une ligne */
const insec = x => typeof x === "string" ? x.replace(/ ([:;?!»%])/g, "\u00A0$1").replace(/« /g, "«\u00A0") : Array.isArray(x) ? x.map(insec) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, insec(v)])) : x;
PAGES.forEach((p, i) => { PAGES[i] = insec(p); });

const LEXIQUE = [
  { t:"Consommateur", h:"Personne qui achète et utilise un bien.", ref:"O1", lab:"Validé par papa", s:"Complément validé par papa, d'après le livre p. 94" },
  { t:"Offre", h:"Quantité que les vendeurs sont prêts à vendre, selon le prix.", ref:"O1", lab:"Validé par papa", s:CA },
  { t:"Demande", h:"Quantité que les acheteurs veulent acheter, selon le prix.", ref:"O1", lab:"Validé par papa", s:CA },
  { t:"Prix d'équilibre", h:"Le prix où les courbes de l'offre et de la demande se croisent.", ref:"O2", lab:"Validé par papa", s:CA },
  { t:"Marketing", h:"Ensemble de techniques visant à attirer et fidéliser la clientèle.", ref:"O1", lab:"Livre p. 94", book:true, s:"Livre p. 94" },
  { t:"Contrefaçon", h:"Reproduction ou imitation d'un bien, en laissant croire au consommateur que le bien est authentique.", ref:"O3", lab:"Livre p. 97", book:true, s:"Livre p. 97" },
  { t:"Obsolescence programmée", h:"Stratégie visant à réduire volontairement la durée de vie d'un produit pour accélérer son remplacement.", ref:"O4", lab:"Livre p. 99", book:true, s:"Livre p. 99" },
  { t:"Black Friday", h:"Journée de soldes à la fin du mois de novembre, pratique venue des États-Unis.", ref:"O4", lab:"Livre p. 96", book:true, s:"Livre p. 96" },
  { t:"Cycle de vie d'un produit", h:"Toutes les étapes qui accompagnent la vie d'un produit, de la production à l'élimination.", ref:"O5", lab:"Livre p. 102", book:true, s:"Livre p. 102" },
  { t:"Consomm-acteur", h:"Consommateur critique, qui choisit selon la durabilité, les matériaux et l'éthique.", ref:"O9", lab:"Livre p. 98", book:true, s:"Livre p. 98" },
  { t:"Boycotter", h:"Refuser d'acheter une marque pour protester.", ref:"O9", lab:"Fiche 48", s:"Fiche 48, ex. 3c" },
  { t:"FSC, PEFC", h:"Labels du bois : une forêt bien gérée, où l'on replante.", ref:"O8", lab:"Livre p. 101", book:true, s:"Livre p. 101, doc. 106" },
  { t:"Dividende", h:"Bénéfice versé aux actionnaires.", ref:"O10", lab:"Livre p. 103", book:true, s:"Livre p. 103" },
  { t:"Syndicat", h:"Organisation qui défend les intérêts des travailleurs.", ref:"O10", lab:"Livre p. 103", book:true, s:"Livre p. 103" },
  { t:"OIT", h:"Organisation internationale du travail, agence de l'ONU qui défend les droits des travailleurs.", ref:"O10", lab:"Livre p. 103", book:true, s:"Livre p. 103, doc. 117" },
  { t:"Météo", h:"Valeurs instantanées et locales de l'atmosphère ; prévisions à court terme (5 à 10 jours).", ref:"O11A", lab:"Livre p. 12", book:true, s:"Livre p. 12" },
  { t:"Climat", h:"Conditions atmosphériques moyennes d'une région, sur au minimum 30 ans d'observation.", ref:"O11A", lab:"Livre p. 12", book:true, s:"Livre p. 12" },
  { t:"Précipitations", h:"Toute l'eau qui tombe sur Terre, solide (neige, grêle) ou liquide (pluie).", ref:"O11B", lab:"Livre p. 16", book:true, s:"Livre p. 16" },
  { t:"Amplitude thermique", h:"Écart entre la température la plus élevée et la plus basse d'un lieu.", ref:"O11B", lab:"Livre p. 16", book:true, s:"Livre p. 16" },
  { t:"Latitude", h:"Position au nord ou au sud de l'équateur : 0° à l'équateur, 90° aux pôles.", ref:"O11C", lab:"Livre p. 15", book:true, s:"Livre p. 15" },
];

/* ============================================================
   PAQUETS — un paquet par chapitre (code = id du chapitre).
   dia : diagramme affiché sous la question ; ref : ce que la version papier en dit (elle n'a pas de dessin).
   ============================================================ */
const SOC = ["sociale","environnementale"], MC = ["météo","climat"], PRIX = ["il monte","il baisse"];
const CLIM = ["équatorial","tropical","aride","méditerranéen","continental","polaire"];
const DECKS = [
  { key:"def", code:"O1", title:"Les mots à définir", src:"Livre p. 94 et 97", items:[
    { front:"Qu'est-ce qu'un consommateur ?", back:["une personne qui achète et utilise un bien"], wrong:["une personne qui fabrique et vend un bien","une entreprise qui attire des clients","une personne qui travaille dans un magasin"], mcqOnly:true, ans:"Une personne qui achète et utilise un bien. Les deux verbes comptent.", src:"Complément validé par papa · livre p. 94" },
    { front:"Quel mot désigne ce que les vendeurs sont prêts à vendre, selon le prix ?", back:["l'offre","offre"], wrong:["la demande","le marketing","la consommation"], ans:"L'offre : le côté des vendeurs.", src:CA },
    { front:"Quel mot désigne ce que les acheteurs veulent acheter, selon le prix ?", back:["la demande","demande"], wrong:["l'offre","la promotion","le marketing"], ans:"La demande : le côté des acheteurs.", src:CA },
    { front:"Qu'est-ce que le marketing ?", back:["des techniques pour attirer et fidéliser la clientèle"], wrong:["la publicité à la télévision, dans la rue et sur internet","la fabrication d'un bien au prix le plus bas","l'étude de l'offre et de la demande d'un pays"], mcqOnly:true, ans:"Un ensemble de techniques visant à attirer et fidéliser la clientèle. La publicité n'en est qu'un exemple.", src:"Livre p. 94" },
    { front:"Cite deux exemples de marketing : lesquels donne le livre ?", back:["la publicité et les promotions"], wrong:["le salaire et les heures de travail","le recyclage et le tri","la douane et les taxes"], mcqOnly:true, ans:"La publicité, les promotions, l'image de la marque : deux de ces trois.", src:"Livre p. 94" },
    { front:"Que veut dire « fidéliser » un client ?", back:["le faire revenir acheter"], wrong:["le faire venir une toute première fois","lui rendre son argent","lui vendre un faux produit"], mcqOnly:true, ans:"Le faire revenir. « Attirer », c'est le faire venir une première fois.", src:"Livre p. 94" },
    { front:"Qu'est-ce qu'une contrefaçon ?", back:["une copie vendue comme si elle était vraie"], wrong:["un produit de marque vendu en promotion","un produit d'occasion revendu en ligne","un produit abîmé pendant le transport"], mcqOnly:true, ans:"La reproduction ou l'imitation d'un bien, en laissant croire au consommateur que le bien est authentique.", src:"Livre p. 97" },
    { front:"Un bien « superflu », est-ce un bien dont on a besoin ou dont on peut se passer ?", back:["un bien dont on peut se passer"], opts:["un bien dont on a besoin","un bien dont on peut se passer"], keepOrder:true, ans:"On peut s'en passer. Le contraire : indispensable.", src:"Livre p. 94" },
    { front:"Comment appelle-t-on le fait d'acheter beaucoup trop ?", back:["la surconsommation","surconsommation"], wrong:["la contrefaçon","la fidélisation","la distribution"], ans:"La surconsommation. Elle peut mener à l'endettement.", src:"Livre p. 94" },
    { front:"Une promotion est-elle un exemple d'offre, de marketing ou de contrefaçon ?", back:["de marketing","marketing"], opts:["d'offre","de marketing","de contrefaçon"], keepOrder:true, ans:"De marketing : elle sert à attirer la clientèle.", src:"Livre p. 94" },
  ]},
  { key:"offre", code:"O2", title:"L'offre et la demande", src:CA, items:[
    { front:"La demande est plus grande que l'offre : que fait le prix ?", back:PRIX.slice(0,1), opts:PRIX, keepOrder:true, ans:"Il monte : il n'y en a pas pour tout le monde, certains acceptent de payer plus.", src:CA },
    { front:"L'offre est plus grande que la demande : que fait le prix ?", back:PRIX.slice(1), opts:PRIX, keepOrder:true, ans:"Il baisse : il reste des invendus, le vendeur veut s'en débarrasser.", src:CA },
    { front:"Un jouet à la mode est presque épuisé avant Noël : que fait son prix ?", back:PRIX.slice(0,1), opts:PRIX, keepOrder:true, ans:"Il monte : la demande est forte et l'offre est faible.", src:CA },
    { front:"En janvier, un magasin a trop de jouets invendus : pourquoi fait-il des soldes ?", back:["L'offre est trop grande : un prix bas attire des acheteurs"], wrong:["La demande est trop grande : il faut calmer les clients","L'offre est trop petite : il manque des jouets à vendre","Le prix d'équilibre est interdit après les fêtes de Noël"], mcqOnly:true, ans:"L'offre est plus grande que la demande. En baissant le prix, il attire des acheteurs.", src:CA },
    { front:"Sur ce graphique, quelle courbe descend ?", dia:"offre", ref:"(courbe rouge : quand le prix monte, on achète moins)", back:["la demande","demande"], opts:["l'offre","la demande"], keepOrder:true, ans:"La demande : plus c'est cher, moins on achète.", src:CA + ", chapitre 2" },
    { front:"Sur ce graphique, pourquoi la courbe de l'offre monte-t-elle ?", dia:"offre", ref:"(courbe bleue du chapitre 2)", back:["Plus le prix est haut, plus les vendeurs veulent vendre"], wrong:["Plus le prix est haut, plus les clients veulent acheter","Plus le prix est bas, plus les vendeurs veulent vendre","Plus le temps passe, plus les prix montent dans les magasins"], mcqOnly:true, ans:"Plus le prix est haut, plus il est intéressant de produire et de vendre.", src:CA + ", chapitre 2" },
    { front:"Comment s'appelle le point où les deux courbes se croisent ?", dia:"offre", ref:"(graphique du chapitre 2)", back:["le prix d'équilibre","prix d'équilibre","l'équilibre"], wrong:["le prix de vente","la promotion","le dividende"], ans:"Le prix d'équilibre : on produit juste ce qui se vend.", src:CA + ", chapitre 2" },
    { front:"Le prix est au-dessus du prix d'équilibre : que se passe-t-il ?", dia:"offre", ref:"(graphique du chapitre 2)", back:["Il reste des invendus"], opts:["Il reste des invendus","Il manque des produits","Tout se vend exactement"], keepOrder:true, ans:"C'est trop cher : l'offre dépasse la demande, il reste des invendus.", src:CA + ", chapitre 2" },
    { front:"« La 2e paire pour 1 € de plus » : est-ce l'offre ou la demande que le magasin veut faire monter ?", back:["la demande","demande"], opts:["l'offre","la demande"], keepOrder:true, ans:"La demande : la promotion donne envie d'acheter.", src:"Livre p. 96, doc. 93" },
    { front:"Des clients veulent des habits plus éthiques. Pourquoi les marques changent-elles ?", back:["La demande change, donc l'offre doit suivre"], wrong:["L'offre baisse, donc les clients n'ont plus le choix","La loi oblige les clients à acheter éthique","Les habits éthiques coûtent moins cher à fabriquer"], mcqOnly:true, ans:"Si la demande change, une marque qui ne suit pas perd ses clients.", src:"Livre p. 98, doc. 101 · " + CA },
    { front:"Dans un magasin, qui représente l'offre : le vendeur ou l'acheteur ?", back:["le vendeur","vendeur"], opts:["le vendeur","l'acheteur"], keepOrder:true, ans:"Le vendeur propose : c'est l'offre. L'acheteur veut : c'est la demande.", src:CA },
  ]},
  { key:"contref", code:"O3", title:"La contrefaçon", src:"Livre p. 97 · fiche 46, ex. 3", items:[
    { front:"Quelles sont les deux idées de la contrefaçon : la copie, et quoi d'autre ?", back:["la tromperie : on fait croire que c'est le vrai"], wrong:["la qualité : la copie est meilleure que le vrai","la publicité : la copie est montrée à la télé","le transport : la copie arrive par bateau"], mcqOnly:true, ans:"On copie, et on trompe : on laisse croire que le bien est authentique.", src:"Livre p. 97" },
    { front:"Quel pays est la principale zone de production de contrefaçons ?", back:["la Chine","Chine"], wrong:["l'Inde","le Chili","le Nigeria"], ans:"La Chine.", src:"Livre p. 97, doc. 96 et 99" },
    { front:"Avec la Chine, quel autre pays d'Asie produit beaucoup de faux médicaments ?", back:["l'Inde","Inde"], wrong:["le Japon","le Bangladesh","la Corée du Sud"], ans:"L'Inde.", src:"Livre p. 97, doc. 99" },
    { front:"Acheter une contrefaçon : le client risque-t-il quelque chose ?", back:["Oui, il est punissable par la loi"], opts:["Oui, il est punissable par la loi","Non, seul le vendeur est puni"], keepOrder:true, ans:"Oui : le consommateur qui en achète est punissable, il risque une amende.", src:"Livre p. 97" },
    { front:"Qui gagne de l'argent grâce à la contrefaçon ?", back:["le producteur de faux"], opts:["le producteur de faux","la marque copiée","l'État et la douane"], keepOrder:true, ans:"Le producteur de faux (et celui qui vend).", src:"Fiche 46, ex. 3a" },
    { front:"Que perd la marque copiée ?", back:["de l'argent et sa bonne image"], wrong:["du temps de contrôle aux postes de douane","le droit de vendre ses produits","la santé de ses clients en usine"], mcqOnly:true, ans:"De l'argent et son image. Elle risque aussi de devoir licencier des employés.", src:"Fiche 46, ex. 3a" },
    { front:"Que perdent l'État et la douane à cause de la contrefaçon ?", back:["du temps et des impôts"], wrong:["leur image de marque","des clients très fidèles","des matières premières"], mcqOnly:true, ans:"Du temps pour contrôler, et des impôts qui ne sont pas payés.", src:"Fiche 46, ex. 3a" },
    { front:"Pourquoi le consommateur est-il à la fois gagnant et perdant ?", back:["C'est moins cher, mais de mauvaise qualité"], wrong:["C'est plus cher, mais de bien meilleure qualité","C'est légal, mais difficile à trouver","C'est solide, mais très démodé"], mcqOnly:true, ans:"Il paie moins, mais la qualité est mauvaise, le produit peut être dangereux et il risque une amende.", src:"Fiche 46, ex. 3a" },
    { front:"Pourquoi de fausses lunettes de soleil sont-elles dangereuses ?", back:["Leurs verres de mauvaise qualité abîment les yeux"], wrong:["Leur monture trop lourde blesse souvent le nez","Leur couleur trop sombre empêche de bien voir","Leur prix trop bas pousse à en acheter plusieurs"], mcqOnly:true, ans:"La mauvaise qualité des verres peut causer de graves dommages à la santé.", src:"Livre p. 97, doc. 96" },
    { front:"Pourquoi les faux médicaments sont-ils la contrefaçon la plus grave ?", back:["Ils ne soignent pas et peuvent tuer"], wrong:["Ils coûtent bien plus cher que les vrais","Ils sont trop faciles à reconnaître","Ils polluent les sols et les rivières"], mcqOnly:true, ans:"Le malade n'est pas soigné : des gens en meurent chaque année.", src:"Livre p. 97, doc. 99" },
    { front:"Dans cette liste, qu'est-ce qui n'est PAS une contrefaçon : baskets avec un faux logo, fausse montre de luxe ou vrai jean d'occasion ?", back:["un vrai jean d'occasion"], opts:["des baskets avec un faux logo","une fausse montre de luxe","un vrai jean d'occasion"], keepOrder:true, ans:"Le vrai jean d'occasion : il est authentique, personne n'est trompé.", src:"Livre p. 97" },
  ]},
  { key:"mkt", code:"O4", title:"Les tactiques marketing", src:"Livre p. 96 et 99 · fiche 45", items:[
    { front:"Une influenceuse est payée pour dire du bien d'un produit : quelle tactique est-ce ?", back:["la publicité déguisée","publicité déguisée"], wrong:["la promotion","la nostalgie","l'obsolescence programmée"], ans:"La publicité déguisée : on croit entendre un conseil.", src:"Fiche 45, ex. 2c" },
    { front:"« La 2e paire de lunettes pour 1 € de plus » : quelle tactique est-ce ?", back:["la promotion","promotion","une promotion"], wrong:["la publicité déguisée","le matraquage","la contrefaçon"], ans:"La promotion : on a l'impression de faire une affaire.", src:"Livre p. 96, doc. 93" },
    { front:"Une marque de jeans raconte la vie de ses inventeurs : dans quel but ?", back:["pour qu'on s'attache à la marque"], wrong:["pour expliquer le prix des matières","pour faire baisser les prix dans les magasins","pour informer sur les conditions de travail"], mcqOnly:true, ans:"Pour qu'on s'attache à la marque : on raconte son histoire (story telling).", src:"Livre p. 96, doc. 94" },
    { front:"Un jean « Vintage » rappelle les années 1980 : sur quel sentiment joue la marque ?", back:["la nostalgie","nostalgie"], wrong:["la peur","la jalousie","la colère"], ans:"La nostalgie : on retrouve une époque qu'on aime (rétro marketing).", src:"Livre p. 96, doc. 94" },
    { front:"« Offre valable aujourd'hui seulement ! » : quelle tactique est-ce ?", back:["créer l'urgence","l'urgence","urgence"], wrong:["la nostalgie","la publicité déguisée","raconter une histoire"], ans:"Créer l'urgence : on achète vite, par peur de rater l'occasion.", src:"Fiche 45, ex. 2d" },
    { front:"La même publicité passe sans arrêt : comment appelle-t-on cette tactique ?", back:["le matraquage","matraquage"], wrong:["l'urgence","la promotion","la nostalgie"], ans:"Le matraquage : à force, on retient la marque.", src:"Fiche 45, ex. 2d" },
    { front:"Quand a lieu le Black Friday ?", back:["à la fin du mois de novembre","fin novembre","en novembre"], wrong:["au début du mois de janvier","juste après Pâques","à la fin du mois d'août"], ans:"À la fin du mois de novembre. La pratique vient des États-Unis.", src:"Livre p. 96" },
    { front:"Donne un avantage du Black Friday pour les employés des usines : lequel ?", back:["La production est mieux répartie, donc moins de pression"], wrong:["Les salaires sont doublés pendant tout le mois","Les usines ferment pour laisser les employés se reposer","Les employés reçoivent les produits invendus en cadeau"], mcqOnly:true, ans:"Les achats de Noël commencent plus tôt : les usines répartissent mieux le travail.", src:"Livre p. 96, doc. 95" },
    { front:"Quelle critique fait-on au Black Friday ?", back:["Il pousse à la surconsommation"], wrong:["Il fait monter les prix toute l'année","Il empêche les achats en ligne","Il interdit les promotions à Noël"], mcqOnly:true, ans:"Il pousse à acheter des choses dont on n'a pas besoin.", src:"Livre p. 96, doc. 95" },
    { front:"Qu'est-ce que l'obsolescence programmée ?", back:["réduire exprès la durée de vie d'un produit"], wrong:["réparer un produit pour le faire durer","annoncer à l'avance la date des soldes","copier un produit de marque pour le vendre moins cher"], mcqOnly:true, ans:"Une stratégie qui réduit volontairement la durée de vie d'un produit pour accélérer son remplacement.", src:"Livre p. 99" },
    { front:"Pourquoi une entreprise voudrait-elle que son produit s'use vite ?", back:["Pour que le client en rachète un plus tôt"], wrong:["Pour que le client puisse mieux le réparer","Pour utiliser moins de matières premières","Pour respecter les règles de sécurité"], mcqOnly:true, ans:"Pour accélérer le remplacement : le client doit racheter.", src:"Livre p. 99" },
  ]},
  { key:"cycle", code:"O5", title:"Le cycle de vie d'un produit", src:"Livre p. 102 · fiche 46, ex. 4", items:[
    { front:"Qu'est-ce que le cycle de vie d'un produit ?", back:["toutes les étapes, de la production à l'élimination"], wrong:["le nombre d'années pendant lesquelles il fonctionne bien","le trajet entre l'usine et le magasin","la période où il est à la mode"], mcqOnly:true, ans:"Toutes les étapes : production, emballage, transport, distribution, consommation, recyclage, élimination.", src:"Livre p. 102" },
    { front:"Dans le cycle de vie, quelle étape vient juste après l'emballage ?", back:["le transport","transport"], wrong:["la consommation","le recyclage","la fabrication"], ans:"Le transport, puis la distribution.", src:"Livre p. 102, doc. 110" },
    { front:"Quelle étape permet de revenir aux matières premières ?", back:["le recyclage","recyclage"], wrong:["l'élimination","l'emballage","la distribution"], ans:"Le recyclage : la matière sert à nouveau.", src:"Livre p. 102, doc. 110" },
    { front:"Les pesticides polluent les sols : conséquence sociale ou environnementale ?", back:["environnementale"], opts:SOC, keepOrder:true, ans:"Environnementale : elle touche la nature.", src:"Fiche 46, ex. 4a" },
    { front:"Les agriculteurs tombent malades à cause des pesticides : conséquence sociale ou environnementale ?", back:["sociale"], opts:SOC, keepOrder:true, ans:"Sociale : elle touche la santé des gens.", src:"Fiche 46, ex. 4a" },
    { front:"Les ouvriers travaillent sans protection : conséquence sociale ou environnementale ?", back:["sociale"], opts:SOC, keepOrder:true, ans:"Sociale : elle touche la sécurité des gens.", src:"Fiche 46, ex. 4a" },
    { front:"On irrigue énormément les champs de coton : conséquence sociale ou environnementale ?", back:["environnementale"], opts:SOC, keepOrder:true, ans:"Environnementale : l'eau est une ressource naturelle.", src:"Fiche 46, ex. 4a" },
    { front:"La fumée des déchets brûlés pollue l'air : conséquence sociale ou environnementale ?", back:["environnementale"], opts:SOC, keepOrder:true, ans:"Environnementale. Si on parle de la santé des ouvriers qui la respirent, c'est social.", src:"Fiche 46, ex. 4a" },
    { front:"Que s'est-il passé au Rana Plaza, au Bangladesh, en 2013 ?", back:["Un immeuble d'ateliers de textile s'est effondré"], wrong:["Une usine de jouets a été fermée par la police","Une décharge de téléphones a pris feu","Une douane a détruit des milliers de faux habits"], mcqOnly:true, ans:"L'immeuble s'est effondré : plus de 1100 ouvriers du textile sont morts.", src:"Livre p. 98, doc. 101" },
    { front:"Qu'est-ce que la « fast fashion » ?", back:["une mode vite faite et pas chère"], wrong:["une mode chère faite à la main","une mode de seconde main","une mode réservée aux grands sportifs"], mcqOnly:true, ans:"Une mode produite très vite et vendue pas cher. Le Rana Plaza en a montré les limites.", src:"Livre p. 98, doc. 101" },
    { front:"Que trouve-t-on à Agbogbloshie, au Ghana ?", back:["une décharge de déchets électroniques"], wrong:["une grande usine de jouets en bois labellisé","un champ de coton biologique","un atelier de fausses montres"], mcqOnly:true, ans:"Une décharge de déchets électroniques, parmi les lieux les plus pollués du monde.", src:"Livre p. 99, doc. 104" },
  ]},
  { key:"noel", code:"O6", title:"Noël, les magasins et les jouets", src:"Livre p. 100 · " + CB, items:[
    { front:"Que devient la demande de jouets à l'approche de Noël ?", back:["elle grimpe d'un coup"], opts:["elle grimpe d'un coup","elle reste stable","elle diminue un peu"], keepOrder:true, ans:"Elle grimpe d'un coup : tout le monde cherche des cadeaux en même temps.", src:"Livre p. 100 · " + CB },
    { front:"Pourquoi Noël est-il si important pour les magasins de jouets ?", back:["Une grande partie des ventes de l'année se fait alors"], wrong:["Les jouets sont plus faciles à fabriquer en hiver","Les magasins ne paient pas de taxes en décembre","Les enfants cassent plus de jouets pendant les fêtes"], mcqOnly:true, ans:"Une grande partie des ventes de toute l'année se fait en décembre.", src:CB },
    { front:"En France, en 2023, quelle part des ventes de jouets s'est faite en décembre ?", back:["environ 30 %","30 %","30","30 pour cent"], wrong:["environ 8 %","environ 15 %","environ 75 %"], ans:"Environ 30 %, alors qu'un mois moyen ferait environ 8 %.", src:CB },
    { front:"Quand les usines fabriquent-elles les jouets de Noël ?", back:["des mois à l'avance"], opts:["des mois à l'avance","la semaine d'avant","pendant les fêtes"], keepOrder:true, ans:"Des mois à l'avance : il faut produire, transporter et remplir les magasins.", src:CB },
    { front:"Comment les magasins se préparent-ils à Noël ?", back:["Ils agrandissent les rayons et font plus de publicité"], wrong:["Ils retirent les jouets et ferment plus tôt","Ils attendent janvier pour commander les jouets","Ils vendent seulement des jouets d'occasion"], mcqOnly:true, ans:"Rayons de jouets plus grands, vitrines et publicité.", src:CB + " · livre p. 100" },
    { front:"Que risque un fabricant de jouets si Noël se passe mal ?", back:["de rater toute son année"], wrong:["de payer plus de salaires","de manquer de pétrole","de perdre son label FSC"], mcqOnly:true, ans:"Un mauvais Noël peut gâcher toute l'année.", src:CB },
    { front:"Quel problème pour l'environnement augmente après Noël ?", back:["les déchets","la quantité de déchets","déchets"], wrong:["les tremblements de terre","la sécheresse","le bruit"], ans:"Les déchets : il y en a toujours plus après Noël.", src:"Livre p. 99, doc. 104" },
    { front:"En quoi le Black Friday change-t-il les achats de Noël ?", back:["Une partie des cadeaux s'achète déjà en novembre"], wrong:["Les cadeaux ne s'achètent plus que sur internet","Les cadeaux de Noël sont achetés en janvier","Les magasins ne vendent plus de jouets en décembre"], mcqOnly:true, ans:"Il fait anticiper les achats : la demande est mieux étalée.", src:"Livre p. 96, doc. 95" },
    { front:"À part Noël, quand reçoit-on souvent un jouet ?", back:["à son anniversaire","anniversaire","pour un anniversaire","l'anniversaire"], wrong:["à la rentrée","le 1er août","à la fin du mois"], ans:"À son anniversaire.", src:"Livre p. 100" },
  ]},
  { key:"age", code:"O7", title:"L'âge indiqué sur les jouets", src:CC, items:[
    { front:"Quelles sont les deux raisons d'indiquer un âge sur un jouet ?", back:["la sécurité et l'intérêt pour l'enfant"], wrong:["le prix du jouet et sa publicité","la couleur et la taille du paquet","le transport et le recyclage"], mcqOnly:true, ans:"La sécurité (pas de danger) et l'intérêt (ni trop difficile, ni trop facile).", src:"Livre p. 100 · " + CC },
    { front:"Quel est le danger d'une petite pièce pour un très jeune enfant ?", back:["l'étouffement","étouffement","s'étouffer","il peut s'étouffer"], wrong:["la noyade","la brûlure","une allergie au plastique"], ans:"L'étouffement : il met tout en bouche et peut avaler la pièce.", src:CC },
    { front:"« Moins de 36 mois » : jusqu'à quel anniversaire l'enfant est-il concerné ?", back:["ses 3 ans","3 ans","3","trois ans"], wrong:["ses 2 ans","ses 4 ans","ses 6 ans"], ans:"36 mois = 3 ans.", src:CC },
    { front:"En Suisse, quand l'avertissement « moins de 36 mois » est-il exigé ?", back:["quand le jouet peut être dangereux pour les tout-petits"], wrong:["quand le jouet coûte plus de cinquante francs","quand le jouet est fabriqué à l'étranger","quand le jouet est trop bruyant pour les voisins"], mcqOnly:true, ans:"Dès que le jouet peut être dangereux avant 3 ans.", src:CC },
    { front:"Un jeu trop difficile pour son âge : que fait souvent l'enfant ?", back:["Il abandonne, le jeu ne l'intéresse pas"], wrong:["Il le recycle avec ses parents","Il apprend le jeu plus vite que les grands","Il le casse exprès"], mcqOnly:true, ans:"Il abandonne. Trop facile, il s'ennuie : le jeu doit être adapté à l'âge.", src:"Livre p. 100 · " + CC },
    { front:"Que veut dire le sigle CE sur un jouet ?", back:["Le fabricant suit les règles européennes"], wrong:["Le jouet est fabriqué en Suisse","Le jouet est en bois labellisé","Le jouet convient à tous les âges"], mcqOnly:true, ans:"Le jouet suit la réglementation européenne.", src:"Livre p. 101, doc. 107" },
    { front:"À quoi sert la traçabilité d'un jouet ?", back:["à savoir d'où il vient"], wrong:["à savoir combien il pèse","à le retrouver dans la chambre","à fixer son prix de vente"], mcqOnly:true, ans:"À savoir d'où il vient : c'est sa « carte d'identité ».", src:"Livre p. 102, doc. 112" },
    { front:"Des bracelets en élastiques à petit prix contenaient des phtalates : quel est le problème ?", back:["Ces substances peuvent donner le cancer"], wrong:["Ces substances font fondre le plastique","Ces substances coûtent trop cher","Ces substances rendent le bracelet moins joli"], mcqOnly:true, ans:"Les phtalates sont cancérigènes : ils peuvent donner le cancer.", src:"Livre p. 101, doc. 107" },
  ]},
  { key:"eco", code:"O8", title:"Des jouets moins polluants", src:"Livre p. 101 et 102 · fiche 47", items:[
    { front:"De quelle matière première vient le plastique des jouets ?", back:["du pétrole","pétrole","le pétrole"], wrong:["du bois","du coton","du minerai de fer"], ans:"Du pétrole.", src:"Livre p. 101 · fiche 47, ex. 1a" },
    { front:"De quelle matière première vient une petite voiture en métal ?", back:["du minerai de fer","minerai de fer","le minerai de fer","fer"], wrong:["du coton biologique","du pétrole raffiné","du bois"], ans:"Du minerai de fer.", src:"Fiche 47, ex. 1a" },
    { front:"Que garantissent les labels FSC et PEFC ?", back:["que le bois vient d'une forêt bien gérée"], wrong:["que le jouet est sans danger pour les bébés","que le coton a poussé sans pesticide","que les ouvriers sont bien payés"], mcqOnly:true, ans:"Une forêt bien gérée : on ne coupe pas trop, et on replante.", src:"Livre p. 101, doc. 106" },
    { front:"Qu'est-ce qui rend le coton biologique moins polluant ?", back:["Il pousse sans pesticide ni engrais chimique"], wrong:["Il est transporté uniquement en train","Il est fabriqué à partir de vieux jouets","Il est cultivé dans les usines de textile"], mcqOnly:true, ans:"Sans pesticide ni engrais chimique, et avec moins d'eau.", src:"Livre p. 98, doc. 100 · p. 101, doc. 109" },
    { front:"Pourquoi le coton biologique coûte-t-il plus cher ?", back:["Il demande plus de temps et de savoir-faire"], wrong:["Il utilise beaucoup plus de pesticides","Il est interdit dans plusieurs pays","Il est vendu seulement à Noël"], mcqOnly:true, ans:"Il demande plus de temps et de compétences.", src:"Livre p. 98, doc. 100" },
    { front:"Pourquoi choisir un jouet de qualité aide-t-il l'environnement ?", back:["Il dure plus longtemps, donc on jette moins"], wrong:["Il est toujours fabriqué en Suisse","Il contient toujours du plastique recyclé","Il est toujours vendu sans emballage"], mcqOnly:true, ans:"Il dure plus longtemps : on en fabrique et on en jette moins.", src:"Fiche 47, ex. 2b · fiche 48, ex. 4a" },
    { front:"Tu ne joues plus avec un jouet en bon état : que faire de mieux que le jeter ?", back:["le donner, le revendre ou l'échanger"], wrong:["le brûler dans le jardin","le garder toujours dans sa boîte","le remplacer par un modèle neuf"], mcqOnly:true, ans:"Le donner à une association, le revendre ou le troquer : il a une deuxième vie.", src:"Fiche 47, ex. 2b · livre p. 102" },
    { front:"Comment appelle-t-on un échange d'objets sans argent ?", back:["le troc","troc","un troc"], wrong:["le don","la promotion","le boycott"], ans:"Le troc.", src:"Livre p. 102" },
    { front:"Que cherche Lego pour réduire son empreinte carbone ?", back:["des matériaux plus respectueux"], wrong:["des ouvriers moins chers","des emballages plus grands","des magasins plus nombreux"], mcqOnly:true, ans:"Des matériaux plus respectueux que son plastique actuel.", src:"Livre p. 102, doc. 114" },
    { front:"Pourquoi acheter d'occasion pollue-t-il moins qu'acheter neuf ?", back:["On n'a pas besoin de fabriquer un nouveau jouet"], wrong:["Le jouet d'occasion est toujours en bois","Le jouet d'occasion n'a jamais été transporté","On paie plus de taxes pour la nature"], mcqOnly:true, ans:"Le jouet existe déjà : pas de nouvelle fabrication, pas de nouvelles matières premières.", src:"Fiche 47, ex. 2b · fiche 48, ex. 4a" },
  ]},
  { key:"agir", code:"O9", title:"Influencer les entreprises", src:"Livre p. 98 et 103 · fiche 48", items:[
    { front:"Qu'est-ce qu'un consomm-acteur ?", back:["un client qui réfléchit avant d'acheter"], wrong:["un client qui achète toujours le moins cher","un acteur payé pour une publicité","un vendeur qui connaît ses clients"], mcqOnly:true, ans:"Un consommateur critique : il regarde la durabilité, les matériaux, l'éthique.", src:"Livre p. 98" },
    { front:"Comment appelle-t-on le fait de refuser d'acheter une marque pour protester ?", back:["le boycott","boycott","boycotter","un boycott"], wrong:["le troc","le marketing","la contrefaçon"], ans:"Le boycott : la marque perd des ventes.", src:"Fiche 48, ex. 3c" },
    { front:"Quel effet les messages sur les réseaux sociaux ont-ils sur une marque ?", back:["Son image est abîmée devant tout le monde"], wrong:["Ses produits durent plus longtemps","Ses ouvriers changent de pays","Ses prix sont fixés par les clients"], mcqOnly:true, ans:"Son image est en jeu, et une marque vit de son image.", src:"Fiche 48, ex. 3c" },
    { front:"La Barbie de la campagne est bâillonnée et enchaînée : que représente-t-elle ?", back:["les ouvrières des usines de jouets"], wrong:["les enfants qui reçoivent beaucoup trop de jouets","les clientes influencées par la publicité","les poupées cassées après Noël"], mcqOnly:true, ans:"Les ouvrières : elles ne peuvent pas parler et sont coincées dans leur travail.", src:"Fiche 48, ex. 3a · livre p. 103, doc. 115" },
    { front:"À qui s'adresse la campagne de la poupée ouvrière ?", back:["aux adultes qui achètent les jouets"], wrong:["aux enfants qui jouent avec les poupées","aux ouvrières des usines","aux douaniers"], mcqOnly:true, ans:"Aux adultes : ce sont eux qui achètent, donc eux qui ont du pouvoir.", src:"Fiche 48, ex. 3c" },
    { front:"Quel était le but de la campagne de la poupée ouvrière ?", back:["pousser Mattel à prendre ses responsabilités"], wrong:["faire vendre plus de poupées avant les fêtes de Noël","interdire les poupées aux petits","faire baisser le prix des Barbie"], mcqOnly:true, ans:"Pousser la marque Mattel à prendre ses responsabilités envers les ouvrières.", src:"Livre p. 103, doc. 115" },
    { front:"Après le Rana Plaza, qu'ont demandé des clients aux marques d'habits ?", back:["une mode plus éthique et plus de transparence"], wrong:["des habits moins chers et plus nombreux","des soldes toute l'année","des usines plus proches des magasins"], mcqOnly:true, ans:"Une mode plus éthique et de la transparence, ce qui pousse les marques à évoluer.", src:"Livre p. 98, doc. 101" },
    { front:"Que veut dire « éthique » pour un produit ?", back:["qui respecte les gens et l'environnement"], wrong:["qui est à la mode cette année","qui est fabriqué entièrement par une machine","qui coûte moins cher qu'un autre"], mcqOnly:true, ans:"Qui respecte les gens (conditions sociales) et l'environnement.", src:"Livre p. 98" },
    { front:"Pourquoi le boycott peut-il améliorer les conditions de travail ?", back:["La marque perd des ventes, elle est poussée à changer"], wrong:["Les ouvriers reçoivent l'argent des clients","L'État ferme tous les magasins de la marque","La marque vend plus et peut mieux payer"], mcqOnly:true, ans:"Elle perd de l'argent : pour retrouver ses clients, elle doit changer.", src:"Fiche 48, ex. 3c et 4a" },
  ]},
  { key:"usine", code:"O10", title:"Travailler dans une usine de jouets", src:"Livre p. 103", items:[
    { front:"Dans quel pays la plupart des jouets sont-ils fabriqués ?", back:["en Chine","la Chine","Chine"], wrong:["en Inde","aux États-Unis","au Bangladesh"], ans:"En Chine : plus des trois quarts.", src:"Livre p. 102, doc. 112" },
    { front:"Jusqu'à combien d'heures par jour travaillent certains ouvriers du jouet ?", back:["13 heures","13","13 h","treize heures"], wrong:["8 heures","10 heures","20 heures"], ans:"Jusqu'à 13 heures par jour, 7 jours sur 7.", src:"Livre p. 103, doc. 115" },
    { front:"Que dénoncent les ONG à propos des heures supplémentaires ?", back:["Elles ne sont pas payées"], opts:["Elles ne sont pas payées","Elles sont interdites","Elles sont trop rares"], keepOrder:true, ans:"Elles ne sont pas payées.", src:"Livre p. 103, doc. 115" },
    { front:"Où sont logés beaucoup d'ouvriers des usines de jouets ?", back:["dans des dortoirs surpeuplés"], wrong:["dans des hôtels payés par la marque","dans des maisons en ville","dans des tentes près des champs"], mcqOnly:true, ans:"Dans des dortoirs surpeuplés.", src:"Livre p. 103, doc. 115" },
    { front:"Quel danger pour la santé court l'ouvrier d'une usine de jouets ?", back:["Il manipule des produits toxiques sans protection"], wrong:["Il respire la fumée des vieux ordinateurs brûlés","Il est exposé aux pesticides dans les champs","Il travaille trop haut, sur des échafaudages"], mcqOnly:true, ans:"Des produits toxiques sans protection. (Les ordinateurs brûlés, c'est Agbogbloshie ; les pesticides, c'est le coton.)", src:"Livre p. 103, doc. 115" },
    { front:"Certains employeurs confisquent les papiers d'identité : quelle est la conséquence ?", back:["L'ouvrier ne peut pas partir librement"], wrong:["L'ouvrier gagne un peu plus","L'ouvrier doit payer une amende à la police","L'ouvrier change de nationalité"], mcqOnly:true, ans:"Sans papiers, il ne peut pas partir librement.", src:"Livre p. 103, doc. 115" },
    { front:"Sur une Barbie à 25 francs, combien reçoivent les ouvrières ?", back:["20 centimes","0.20","0,20","0.20 franc","20 ct"], wrong:["2 francs 50","5 francs","1 franc 65"], ans:"20 centimes, soit 0,8 % du prix.", src:"Livre p. 103, doc. 116" },
    { front:"Où va la plus grande partie du prix d'une Barbie ?", back:["vente, publicité, transport, dividende"], wrong:["salaire, logement et repas des ouvrières","achat du plastique et des habits","taxes payées à la douane"], mcqOnly:true, ans:"20 francs sur 25 : la commercialisation, la publicité, le transport et le dividende.", src:"Livre p. 103, doc. 116" },
    { front:"Quelle organisation de l'ONU défend les droits des travailleurs ?", back:["l'OIT","OIT","l'Organisation internationale du travail","Organisation internationale du travail"], wrong:["la FRC","le FSC","Mattel"], ans:"L'OIT, l'Organisation internationale du travail.", src:"Livre p. 103, doc. 117" },
    { front:"Quelle organisation défend les intérêts des travailleurs dans leur entreprise ?", back:["un syndicat","syndicat","le syndicat","les syndicats"], wrong:["un actionnaire","une douane","un importateur"], ans:"Un syndicat.", src:"Livre p. 103" },
    { front:"Qui reçoit un dividende ?", back:["les actionnaires","actionnaires"], wrong:["les ouvriers","les clients","les douaniers"], ans:"Les actionnaires : le dividende est le bénéfice qu'on leur verse.", src:"Livre p. 103" },
    { front:"Pourquoi l'usine du ballon Brazuca est-elle citée comme un meilleur exemple ?", back:["Des inspecteurs contrôlent et les syndicats sont autorisés"], wrong:["Des robots remplacent tous les ouvriers de l'usine","Des clients viennent fabriquer eux-mêmes leur ballon","Des enfants y travaillent seulement après l'école"], mcqOnly:true, ans:"Des inspecteurs contrôlent, le travail des enfants est interdit, les syndicats sont autorisés.", src:"Livre p. 103, doc. 118" },
  ]},
  { key:"meteo", code:"O11A", title:"Météo ou climat ?", src:"Livre p. 12 à 14 · fiche 1", items:[
    { front:"« Un orage a éclaté à Lausanne le 11 juin 2018 » : météo ou climat ?", back:["météo"], opts:MC, keepOrder:true, ans:"Météo : un jour précis, un lieu précis.", src:"Fiche 1, ex. 1f" },
    { front:"« L'Antarctique est un continent gelé » : météo ou climat ?", back:["climat"], opts:MC, keepOrder:true, ans:"Climat : c'est vrai en moyenne et depuis longtemps.", src:"Fiche 1, ex. 1f" },
    { front:"« Prends ta casquette pour la sortie de demain » : météo ou climat ?", back:["météo"], opts:MC, keepOrder:true, ans:"Météo : une prévision à court terme.", src:"Fiche 1, ex. 1f" },
    { front:"« Nous choisissons un pays chaud pour les vacances » : météo ou climat ?", back:["climat"], opts:MC, keepOrder:true, ans:"Climat : on se fie à ce qu'il fait là-bas en général.", src:"Fiche 1, ex. 1f" },
    { front:"« Il y aura plus de phénomènes extrêmes au XXIe siècle » : météo ou climat ?", back:["climat"], opts:MC, keepOrder:true, ans:"Climat : on parle d'un siècle entier.", src:"Fiche 1, ex. 1f" },
    { front:"Combien d'années d'observation faut-il au minimum pour définir un climat ?", back:["30 ans","30","trente ans","trente"], wrong:["1 an","5 ans","10 ans"], ans:"30 ans au minimum.", src:"Livre p. 12" },
    { front:"Jusqu'à combien de jours vont les prévisions météo ?", back:["5 à 10 jours","10 jours","10","5 à 10"], wrong:["1 à 2 jours","30 à 60 jours","1 an"], ans:"5 à 10 jours : c'est du court terme.", src:"Livre p. 12" },
    { front:"Quelle est la meilleure définition du climat ?", back:["les conditions moyennes d'une région sur au moins 30 ans"], wrong:["la moyenne des températures de la semaine passée","le temps qu'il fait en ce moment à un endroit précis","les prévisions du temps pour les dix prochains jours"], mcqOnly:true, ans:"Une moyenne, pour une région donnée, sur au minimum 30 ans : les trois éléments comptent.", src:"Livre p. 12" },
    { front:"Il neige un jour d'hiver : est-ce une preuve contre le réchauffement climatique ?", back:["Non : un jour de neige, c'est la météo"], wrong:["Oui : la neige montre que le climat se refroidit","Oui : il ne peut plus neiger s'il y a un réchauffement","Non : la neige n'a aucun lien avec la température"], mcqOnly:true, ans:"Non : un jour, c'est la météo. Le réchauffement est une moyenne qui monte sur des années.", src:"Livre p. 12, doc. 1 · fiche 1, ex. 1a" },
    { front:"Quel spécialiste étudie le climat ?", back:["le climatologue","climatologue","un climatologue"], wrong:["le météorologue","le géologue","l'astronome"], ans:"Le climatologue. Le météorologue prévoit le temps des prochains jours.", src:"Livre p. 14, doc. 10" },
    { front:"Quel instrument mesure la quantité de précipitations ?", back:["le pluviomètre","pluviomètre","un pluviomètre"], wrong:["le baromètre","l'hygromètre","l'anémomètre"], ans:"Le pluviomètre.", src:"Fiche 1, ex. 1e" },
    { front:"Que mesure un baromètre ?", back:["la pression atmosphérique","pression atmosphérique","la pression"], wrong:["la quantité de précipitations","la force du vent","la température"], ans:"La pression atmosphérique.", src:"Fiche 1, ex. 1e" },
    { front:"Que mesure un hygromètre ?", back:["le taux d'humidité","l'humidité","taux d'humidité","humidité"], wrong:["la quantité de pluie","la pression atmosphérique","la force du vent"], ans:"Le taux d'humidité de l'air. La quantité de pluie, c'est le pluviomètre.", src:"Fiche 1, ex. 1e" },
    { front:"Quel instrument mesure la force du vent ?", back:["l'anémomètre","anémomètre","un anémomètre"], wrong:["le thermomètre","le baromètre","le pluviomètre"], ans:"L'anémomètre.", src:"Fiche 1, ex. 1e" },
  ]},
  { key:"lire", code:"O11B", title:"Lire un diagramme climatique", src:"Livre p. 16", items:[
    { front:"Sur un diagramme climatique, que montrent les colonnes ?", back:["les précipitations","précipitations"], wrong:["la température moyenne","l'altitude","l'humidité"], ans:"Les précipitations, en mm (échelle de gauche).", src:"Livre p. 16" },
    { front:"Sur un diagramme climatique, que montre la courbe ?", back:["la température moyenne","la température","température","les températures"], wrong:["les précipitations","le vent","la pression"], ans:"La température moyenne de chaque mois, en °C (échelle de droite).", src:"Livre p. 16" },
    { front:"Que lit-on en bas d'un diagramme climatique ?", back:["les 12 mois","les mois","les mois de l'année","les douze mois"], wrong:["les 24 heures","les années","les villes"], ans:"Les 12 mois de l'année, de janvier à décembre.", src:"Livre p. 16" },
    { front:"Dans quelle unité lit-on les précipitations ?", back:["en mm","mm","en millimètres","millimètres"], wrong:["en litres","en °C","en km"], ans:"En millimètres (mm).", src:"Livre p. 16" },
    { front:"Quel est le mois le plus humide à Sion ?", dia:"sion", ref:"(colonnes : juillet 63 mm, août 82 mm, novembre 74 mm)", back:["août"], wrong:["novembre","février","juillet"], ans:"Août : la colonne la plus haute, environ 82 mm.", src:"Livre p. 16, doc. 13" },
    { front:"Quel est le mois le plus sec à Sion ?", dia:"sion", ref:"(colonnes : janvier 55 mm, mars 40 mm, avril 42 mm)", back:["mars"], wrong:["janvier","juillet","octobre"], ans:"Mars : la colonne la plus basse, environ 40 mm.", src:"Livre p. 16, doc. 13" },
    { front:"Combien de pluie tombe à Sion en août, à peu près ?", dia:"sion", ref:"(échelle de gauche ; la colonne d'août dépasse un peu le trait 80)", back:["environ 82 mm"], wrong:["environ 18 mm","environ 40 mm","environ 60 mm"], mcqOnly:true, ans:"Environ 82 mm : échelle de gauche. (18, ce serait la température.)", src:"Livre p. 16, doc. 13" },
    { front:"Quelle température fait-il à Sion en juillet, à peu près ?", dia:"sion", ref:"(échelle de droite ; la courbe est juste sous 20)", back:["environ 18 °C"], wrong:["environ 63 °C","environ 9 °C","environ 40 °C"], mcqOnly:true, ans:"Environ 18 °C : échelle de droite. (63, ce sont les mm de pluie.)", src:"Livre p. 16, doc. 13" },
    { front:"Comment calcule-t-on l'amplitude thermique d'une année ?", back:["la plus haute température moins la plus basse"], wrong:["la plus haute température plus la plus basse","le total des températures divisé par douze","la température de juillet divisée par celle de janvier"], mcqOnly:true, ans:"La plus haute moins la plus basse : c'est un écart.", src:"Livre p. 16" },
    { front:"À Dublin, il fait environ 15 °C en juillet et 5,5 °C en janvier : quelle est l'amplitude ?", dia:"dublin", ref:"(15 et 5,5)", back:["9,5 °C","9,5","9.5","environ 9,5 °C"], wrong:["20,5 °C","10,25 °C","15 °C"], ans:"15 − 5,5 = 9,5 °C.", src:"Livre p. 16, doc. 12" },
    { front:"À Montréal, il fait 21 °C en juillet et −10 °C en janvier : quelle est l'amplitude ?", dia:"montreal", ref:"(21 et −10)", back:["31 °C","31"], wrong:["11 °C","21 °C","10 °C"], ans:"21 − (−10) = 31 °C. De −10 à 0, il y a déjà 10 degrés.", src:"Fiche 2" },
    { front:"La neige fait-elle partie des précipitations ?", back:["Oui"], opts:["Oui","Non"], keepOrder:true, ans:"Oui : les précipitations sont toute l'eau qui tombe, solide (neige, grêle) ou liquide (pluie).", src:"Livre p. 16" },
    { front:"Deux diagrammes ont une colonne de même hauteur : pleut-il forcément autant ?", back:["Non : l'échelle peut être différente"], opts:["Oui : même hauteur, même pluie","Non : l'échelle peut être différente"], keepOrder:true, ans:"Non : les échelles changent selon les lieux. Il faut lire les nombres.", src:"Livre p. 16" },
  ]},
  { key:"climats", code:"O11C", title:"Reconnaître un climat", src:"Fiche 2", items:[
    { front:"Quel climat montre le diagramme de Montréal ?", dia:"montreal", ref:"(975 mm par an, pluie toute l'année ; −10 °C en janvier, 21 °C en juillet)", back:["continental"], opts:CLIM, keepOrder:true, ans:"Continental : hiver très froid, été chaud, donc une forte amplitude.", src:"Fiche 2" },
    { front:"Quel climat montre le diagramme d'Alger ?", dia:"alger", ref:"(707 mm par an, presque rien en juillet, 123 mm en décembre ; 11 °C en janvier, 25 °C en août)", back:["méditerranéen"], opts:CLIM, keepOrder:true, ans:"Méditerranéen : été chaud et sec, mais beaucoup de pluie en hiver (707 mm par an).", src:"Fiche 2" },
    { front:"Quel climat montre le diagramme d'Ispahan ?", dia:"ispahan", ref:"(125 mm par an, jamais plus de 20 mm par mois ; 28 °C en juillet)", back:["aride"], opts:CLIM, keepOrder:true, ans:"Aride : 125 mm par an, jamais plus de 20 mm par mois.", src:"Fiche 2" },
    { front:"Quel climat montre le diagramme de Barrow, en Alaska ?", dia:"barrow", ref:"(113 mm par an ; −27 °C en février, 5 °C en juillet)", back:["polaire"], opts:CLIM, keepOrder:true, ans:"Polaire : presque toujours sous 0 °C et très peu de précipitations.", src:"Fiche 2" },
    { front:"Quel climat montre le diagramme de Singapour ?", dia:"singapour", ref:"(2378 mm par an, au moins 160 mm chaque mois ; 26 à 28 °C toute l'année)", back:["équatorial"], opts:CLIM, keepOrder:true, ans:"Équatorial : chaud et très pluvieux tous les mois, amplitude très faible.", src:"Fiche 2" },
    { front:"Quel climat montre le diagramme de Zanzibar ?", dia:"zanzibar", ref:"(1512 mm par an, 355 mm en avril mais 40 mm en août ; 25 à 30 °C toute l'année)", back:["tropical"], opts:CLIM, keepOrder:true, ans:"Tropical : chaud toute l'année, avec des mois très humides et d'autres plus secs.", src:"Fiche 2" },
    { front:"À Alger et à Ispahan, l'été est sec. Pourquoi Alger n'est-il pas aride ?", back:["Il pleut beaucoup à Alger en hiver"], wrong:["Il fait plus froid à Alger en été","Alger est beaucoup plus haut en altitude","Il pleut beaucoup à Alger en juillet"], mcqOnly:true, ans:"Alger reçoit 707 mm par an, surtout en hiver ; Ispahan seulement 125 mm.", src:"Fiche 2" },
    { front:"Comment distingues-tu le climat équatorial du climat tropical ?", back:["À l'équatorial, il pleut beaucoup tous les mois"], wrong:["À l'équatorial, il gèle pendant tout l'hiver","Au tropical, il ne pleut jamais en avril","Au tropical, il fait froid la moitié de l'année"], mcqOnly:true, ans:"Les deux sont chauds toute l'année. Équatorial : beaucoup de pluie chaque mois. Tropical : des mois très humides, d'autres plus secs.", src:"Fiche 2" },
    { front:"Quel climat a la plus petite amplitude thermique : équatorial, continental ou polaire ?", back:["équatorial"], opts:["équatorial","continental","polaire"], keepOrder:true, ans:"Équatorial : la courbe est presque plate.", src:"Livre p. 16 · fiche 2" },
    { front:"La courbe de température passe de −10 °C à 21 °C : quel climat est-ce ?", back:["continental"], opts:["équatorial","méditerranéen","continental"], keepOrder:true, ans:"Continental : une forte amplitude, avec un hiver très froid et un été chaud.", src:"Livre p. 16 · fiche 2" },
    { front:"Quelle est la latitude de l'équateur ?", back:["0°","0","0 degré","zéro"], wrong:["45°","90°","180°"], ans:"0°. Les pôles sont à 90°.", src:"Livre p. 15" },
    { front:"Quel climat trouve-t-on près des pôles ?", back:["polaire","le climat polaire"], opts:["polaire","aride","tropical"], keepOrder:true, ans:"Le climat polaire. Barrow est à 71° nord.", src:"Livre p. 15 · fiche 2" },
  ]},
];

/* ============================================================
   NIVEAU ÉPREUVE EN AUTO-ÉVALUATION (demande du papa du 10.12.2026 pour les sciences, reprise ici)
   Au Niveau épreuve, chaque carte est posée sans choix et sans champ à remplir : l'élève répond dans sa tête,
   touche « Voir la réponse », puis dit « ✓ Je savais » (compte juste, comme une réponse écrite) ou « ✗ Je ne savais pas »
   (compte faux). Le reste ne change pas : correction après chaque question en « Je m'entraîne », rien avant la fin en
   épreuve blanche (le verdict de l'élève est enregistré), rattrapage, pastilles, « Réviser mes erreurs ».
   Technique : la question a le type « type » du noyau (champ caché par la CSS) et kind « self » ; « Je savais » valide
   la réponse SELF_OK, « Je ne savais pas » une réponse vide.
   ============================================================ */
const SELF_OK = "✓ Je savais";
const SELF_CONSIGNE = "Réponds dans ta tête, puis vérifie.";
function selfAgir(act){
  const Q = S.quiz; if (!Q || Q.done || Q.checked) return;
  const q = Q.questions[Q.i]; if (!q || q.kind !== "self") return;
  if (act === "selfShow"){ Q.selfShown = Q.i; render(); return; }
  if (Q.selfShown !== Q.i) return;
  Q.typed = act === "selfOk" ? SELF_OK : "";
  validate(Q.typed);
}
/* écouteur posé avant celui du noyau : il traite les trois boutons ; le noyau, ne les connaissant pas, ne fait rien */
if (typeof document !== "undefined") document.addEventListener("click", e => {
  const el = e.target.closest && e.target.closest("[data-act]"); if (!el || el.disabled) return;
  if (["selfShow", "selfOk", "selfNo"].includes(el.dataset.act)) selfAgir(el.dataset.act);
});

const DIA_DE = Object.fromEntries(DECKS.flatMap(d => d.items.filter(it => it.dia).map(it => [it.front, it.dia])));
const COUCHE_CONTENU = {
  /* Niveau épreuve : toutes les cartes en auto-évaluation ; Échauffement et Entraînement : comme la couche Dossier */
  buildTest(keys, difficulty){
    const qs = []; let num = 0, ex = 0;
    const K = { mcq:{ type:"mcq", consigne:"Choisis la bonne réponse." }, type:{ type:"type", consigne:"Écris la réponse." }, self:{ type:"type", consigne:SELF_CONSIGNE } };
    DECKS.filter(d => keys.includes(d.key)).forEach(d => {
      const groups = { mcq:[], type:[], self:[] };
      shuffle(d.items.filter(it => !rvOf(d, it).exclu)).forEach(it => groups[difficulty === "hard" ? "self" : dKind(it, difficulty)].push(it));
      ["mcq", "type", "self"].forEach(kind => {
        if (!groups[kind].length) return;
        ex++;
        groups[kind].forEach(it => {
          num++;
          const q = { id:"q" + num, num, ex, exTitle:d.title, deckKey:d.key, card:dCardKey(d, it), kind, type:K[kind].type, tag:d.key, consigne:K[kind].consigne, word:it.front, answer:it.back[0], expl:dExplain(it, d), src:it.src || d.src, hint:"" };
          if (kind === "mcq") q.options = dOptions(it, d); else q.accept = it.back;
          if (it.mcqOnly) q.mcqOnly = true;
          if (it.ref) q.ref = d.title + " " + it.ref;
          q.prompt = `${K[kind].consigne} « ${q.word} »`;
          qs.push(q);
        });
      });
    });
    return qs;
  },
  isRight(q, val){
    if (q.kind === "self" && val === SELF_OK) return true;
    return q.type === "mcq" ? val === q.answer : dMatch(val, q.accept || [q.answer]);
  },
  sousQuestion(q){
    /* le diagramme est retrouvé d'après l'énoncé : il s'affiche aussi dans « Réviser mes erreurs » */
    const dia = DIA_DE[q.word] ? `<div class="qdia">${SVGS[DIA_DE[q.word]](P_PAGE)}</div>` : "";
    const src = dia + (q.src ? `<p class="bsrc" style="margin:-4px 0 0">📖 Où vérifier : ${esc(q.src)}</p>` : "");
    if (q.kind !== "self") return src;
    const Q = S.quiz, vu = Q && Q.selfShown === Q.i;
    if (Q && Q.checked) return `<span class="selfmark" hidden></span>` + src;
    if (!vu) return `<span class="selfmark" hidden></span>${src}<div class="selfq"><p class="fine">Réponds dans ta tête ou à voix haute, le plus complètement possible. Puis regarde la réponse.</p><button class="cta" data-act="selfShow">Voir la réponse</button></div>`;
    return `<span class="selfmark selfshown" hidden></span>${src}<div class="selfbox" role="region" aria-label="Réponse"><p class="selfbox-t">Réponse</p><p class="selfbox-a">${esc(q.answer)}</p><p class="selfbox-x">${esc(q.expl)}</p>
      <p class="selfbox-q">Ce que tu avais en tête était-il juste et complet ?</p><div class="row"><button class="selfbtn ok" data-act="selfOk">✓ Je savais</button><button class="selfbtn no" data-act="selfNo">✗ Je ne savais pas</button></div>
      <p class="fine">Sois honnête : « Je ne savais pas » remet la carte dans tes erreurs à réviser, c'est fait pour ça.</p></div>`;
  },
  /* Sommaire du Dossier : même rendu que la couche, avec une introduction et une légende propres à ce TE */
  vueFiche(){
    if (S.page) return viewPage(S.page);
    const num = id => id.slice(1).replace("A", "a").replace("B", "b").replace("C", "c");
    let h = draftBanner() + `<p class="intro">Ton cours complet, rangé comme ta feuille d'objectifs du contrôle de géographie. Commence par le fil rouge, lis un chapitre, puis teste-toi avec ses cartes.</p>${globalPastille()}
    <div class="legend"><p><span class="tag book">Livre p. 94</span> définition de ton livre, mot pour mot : à savoir.</p><p><span class="tag papa">Validé par papa</span> pas dans tes pages, mais utile pour l'objectif : interrogé aussi.</p><p><span class="tag gen">À vérifier</span> explication générale : jamais interrogée.</p></div>`;
    const intro = pageById("LIENS");
    h += `<section class="toc-ch"><h2>Avant de commencer <span>Le fil rouge de l'épreuve</span></h2><button class="toc-item" data-act="page" data-v="LIENS"><span class="code">↔</span><span class="toc-t">${esc(intro.titre)}<span class="toc-s">${esc(intro.court)}</span></span></button></section>`;
    CHAPTERS.forEach(c => {
      h += `<section class="toc-ch"><h2>${c.titre} <span>${esc(c.sous)}</span></h2>` + PAGES.filter(p => p.ch === c.key).map(p =>
        `<button class="toc-item" data-act="page" data-v="${p.id}"><span class="code">${num(p.id)}</span><span class="toc-t">${esc(p.titre)}<span class="toc-s">${esc(p.court)}</span></span>${dPastille(p.id)}</button>`).join("") + `</section>`;
    });
    h += `<section class="toc-ch"><h2>Pour finir</h2>
      <button class="toc-item" data-act="page" data-v="lex"><span class="code">ABC</span><span class="toc-t">Lexique<span class="toc-s">Les ${LEXIQUE.length} mots à connaître, en une ligne chacun</span></span></button>
      <button class="toc-item" data-act="page" data-v="src"><span class="code">SRC</span><span class="toc-t">D'où viennent les questions<span class="toc-s">Les photos qui ont servi et ce qui manque</span></span></button></section>`;
    return h + `<button class="cta" data-act="page" data-v="LIENS">Commencer la lecture</button><p class="version">Version ${VERSION.n} · mise à jour le ${VERSION.date}</p>`;
  },
};

/* en-tête : étiquette de prix portant un petit diagramme climatique */
const ETIQUETTE = `<svg viewBox="0 0 76 78" xmlns="http://www.w3.org/2000/svg"><path d="M38 2C30 8 34 14 38 18" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M22 10H54L70 26V72a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V26Z" fill="#F1C84B"/><circle cx="38" cy="19" r="4" fill="#12263A"/>${[14,10,17,24,30,26,20,15].map((h, i) => `<rect x="${13 + i * 6.4}" y="${68 - h}" width="4.6" height="${h}" fill="#1D5C8F"/>`).join("")}<path d="M14 58C26 56 30 36 40 36S52 54 62 56" fill="none" stroke="#C0392F" stroke-width="3" stroke-linecap="round"/></svg>`;

const OUTIL = {
  eleve:"Livio", classe:"10e HarmoS", branche:BRANCHE,
  titre:"Industrie et climat", sousTitre:"Géographie",
  jersey:"GÉO 10",
  ongletFiche:["📖","Dossier"],
  badgeHtml:`<div class="head-code" aria-hidden="true">${ETIQUETTE}</div>`,
  polices:"https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Literata:opsz,wght@7..72,400;7..72,600;7..72,700&family=Figtree:wght@400;600;700;800&display=swap",
  introFiche:"",
  labelTout:"Tout le Dossier",
  motPaquet:"Chapitre", motPaquets:"chapitres", cePaquet:"Ce chapitre",
  compte:"questions",
  sousNiveaux:{ easy:"Je choisis parmi plusieurs réponses", normal:"Je choisis et j'écris les réponses courtes", hard:"Je réponds dans ma tête, puis je dis si je savais" },
  conseilSetup:"Au niveau épreuve, aucune proposition : réponds avec une phrase complète, dans ta tête ou à voix haute, puis compare honnêtement. C'est le meilleur entraînement pour les questions « explique ».",
  papier:{ titre:"Géographie — Industrie et climat", court:"Géographie", fichier:FILE_SLUG, code:"#PDF-GEO-CLIMAT" },
  copie:{ titre:"RÉSULTAT — " + SUBJECT_LONG },
  analyse:{
    role:"un professeur de géographie suisse",
    sujet:"le contrôle de géographie de 10e : consommateur, offre et demande, marketing, contrefaçon, cycle de vie d'un produit, Noël et l'industrie du jouet, âge indiqué sur les jouets, impact environnemental, actions des consommateurs, conditions de travail dans les usines de jouets, météo et climat, lecture d'un diagramme climatique",
    etiquettes:"l'étiquette est la clé du paquet, qui correspond à un objectif de la feuille (def 1, offre 2, contref 3, mkt 4, cycle 5, noel 6, age 7, eco 8, agir 9, usine 10, meteo, lire et climats 11). Au Niveau épreuve, « ✓ Je savais » est une auto-évaluation de l'élève, et une réponse vide veut dire « Je ne savais pas »",
    pistes:"offre et demande inversées, sens du prix inversé, conséquence sociale prise pour une conséquence environnementale, publicité et marketing confondus, météo et climat confondus, « le climat est une moyenne » sans la région ni les 30 ans, échelle de gauche lue à la place de celle de droite, amplitude avec une température négative, climats aride et méditerranéen confondus",
  },
};
