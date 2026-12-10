/* ============================================================
   CONTENU — Sciences de la nature, TE S3 « Masse volumique »
   Outil de révision de Livio — 10e HarmoS. Épreuve : lundi 14 décembre 2026.
   Ce fichier est la seule partie propre à cet outil. Il est assemblé avec
   claude/couche-dossier.js et claude/noyau-quiz.js par claude/assembler.py (--couche dossier).
   CSS du Dossier reprise du contenu S2 (Modèle moléculaire), palette et polices propres à ce thème.
   ============================================================ */

const CSS_THEME = `
/* Labo de sciences, chapitre masse volumique : paillasse gris-vert, sarcelle de l'eau, ambre de l'huile ; titres en Chivo, cours en Source Serif 4, outil en Atkinson Hyperlegible. */
:root{
  --dock:#EEF2F1; --sheet:#FFFFFF; --ink:#14201F; --soft:#4F5F5C; --st:#879592; --rule:#C9D4D1;
  --box:#0B6B6F; --box-wash:#DDEFEE; --crane:#B8730A; --crane-ink:#2A1A00; --board:#172625; --on-box:#FFFFFF;
  --good:#22704A; --good-wash:#DCF1E5; --bad:#A3241B; --bad-wash:#F8E1DE;
  --gen:#5B6670; --gen-wash:#EDF0F2; --book-wash:#FFF0D6; --book-ink:#6B3A00; --dico:#6A3D8F; --dico-wash:#EFE6F7;
  --land:#DCE8E5; --r1:#0B6B6F; --r2:#B8730A; --r3:#22704A; --r4:#6A3D8F; --r5:#2F7FC1; --r6:#172625;
  --display:'Chivo',system-ui,sans-serif;
  --ui:'Atkinson Hyperlegible',system-ui,-apple-system,'Segoe UI',sans-serif;
  --read:'Source Serif 4',Georgia,'Times New Roman',serif;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --dock:#0F1716; --sheet:#182322; --ink:#E5EEEC; --soft:#9DB0AC; --st:#5D6E6A; --rule:#2D3C3A;
  --box:#6CC9C9; --box-wash:#163332; --crane:#F0B04A; --crane-ink:#2A1A00; --board:#0A1110; --on-box:#062120;
  --good:#6FD39B; --good-wash:#14301F; --bad:#FF8F86; --bad-wash:#3A1B18;
  --gen:#A3AFB8; --gen-wash:#222B31; --book-wash:#3A2A12; --book-ink:#F6C98A; --dico:#C9A3EC; --dico-wash:#2B2136;
  --land:#1F2E2C; --r1:#6CC9C9; --r2:#F0B04A; --r3:#6FD39B; --r4:#C9A3EC; --r5:#8CC2F0; --r6:#E5EEEC; color-scheme:dark}}
:root[data-theme="dark"]{
  --dock:#0F1716; --sheet:#182322; --ink:#E5EEEC; --soft:#9DB0AC; --st:#5D6E6A; --rule:#2D3C3A;
  --box:#6CC9C9; --box-wash:#163332; --crane:#F0B04A; --crane-ink:#2A1A00; --board:#0A1110; --on-box:#062120;
  --good:#6FD39B; --good-wash:#14301F; --bad:#FF8F86; --bad-wash:#3A1B18;
  --gen:#A3AFB8; --gen-wash:#222B31; --book-wash:#3A2A12; --book-ink:#F6C98A; --dico:#C9A3EC; --dico-wash:#2B2136;
  --land:#1F2E2C; --r1:#6CC9C9; --r2:#F0B04A; --r3:#6FD39B; --r4:#C9A3EC; --r5:#8CC2F0; --r6:#E5EEEC; color-scheme:dark}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{background:var(--dock);color:var(--ink);font-family:var(--ui);font-size:16px;line-height:1.5}
.wrap{max-width:640px;margin:0 auto;padding-block:18px 110px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
button{font:inherit;color:inherit}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid var(--crane);outline-offset:2px}

/* en-tête : un conteneur vu de côté (ondulations de la tôle) */
.head{position:relative;overflow:hidden;display:flex;gap:14px;align-items:center;margin-bottom:18px;padding:16px 14px 16px 16px;border-radius:4px;color:#fff;background:repeating-linear-gradient(0deg,transparent 0 13px,rgba(255,255,255,.08) 13px 14px),linear-gradient(135deg,#172625,#0B5457)}
.head-code{flex:none;display:flex;align-items:flex-end;gap:6px;height:72px;color:#fff;font-family:var(--display)}
.cyl{position:relative;display:flex;flex-direction:column-reverse;width:30px;height:70px;border:2px solid rgba(255,255,255,.85);border-top:0;border-radius:0 0 5px 5px;overflow:hidden;background:rgba(255,255,255,.06)}
.cyl i{display:block;height:11px}.cyl i:nth-child(1){background:#8B5FB8}.cyl i:nth-child(2){background:#3A8FD4}.cyl i:nth-child(3){background:#E2AC2A}.cyl i:nth-child(4){background:#BFE0DA}.cyl i:nth-child(5){background:#F4EBC4}
.head-code b{display:block;font-size:34px;font-weight:900;line-height:1;color:#F0B04A;font-style:italic}
.head h1{font-family:var(--display);font-weight:900;letter-spacing:.3px;font-size:clamp(25px,7.4vw,34px);line-height:1;margin:0;text-wrap:balance}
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
/* ============================================================
   Sciences de la nature 10 — Séquence 3 « Caractérisation des substances », partie « Masse volumique » (TE S3)
   Outil de révision de Livio — 10e HarmoS. Épreuve : lundi 14 décembre 2026 (date donnée par le papa, à reconfirmer
   avec la page des devoirs : rien dans l'agenda au 10.12.2026).
   Onglet « Dossier » : un chapitre par objectif de la feuille « Objectifs du travail écrit sur la séquence 3 » (16 objectifs ;
   6 et 7, marqués « liées » sur la feuille, dans un même chapitre avec deux paquets : décision du papa, 10.12.2026).
   Niveau épreuve en auto-évaluation (demande du papa, 10.12.2026) : la question est posée sans choix, l'élève répond dans
   sa tête, affiche la réponse, puis dit « Je savais » ou « Je ne savais pas ». Écrit ici, dans le contenu (COUCHE_CONTENU et
   un écouteur de clics), sans toucher au code commun : à reprendre dans la couche Dossier sur « go fiches » si le papa le garde.
   ============================================================ */

const QUIZ_ID = "livio-quiz-sciences-masse-volumique";
const DUE = { iso:"2026-12-14", long:"lundi 14 décembre", short:"14.12" };
const THEME = "Masse volumique";
const BRANCHE = "Sciences";
const SUBJECT_LONG = "Sciences de la nature, TE S3 : la masse volumique";
const FILE_SLUG = "sciences-masse-volumique-livio";
const VERSION = { n:1, date:"10.12.2026" };   /* v1 : 10.12.2026, première version : fil rouge + 15 chapitres (objectifs 1 à 16, 6 et 7 ensemble), 17 paquets, trois schémas dessinés (le cocktail, la graduation, l'immersion), Niveau épreuve en auto-évaluation */

/* ---------- SOURCES ----------
   Photos envoyées par le papa le 10.12.2026 (22 photos). Les numéros « S3-… » sont ceux imprimés en bas des fiches.
   Les pages sans numéro visible sont désignées par leur titre. */
const SOURCES = [
  { titre:"Feuille « Objectifs du travail écrit sur la séquence 3 « Caractérisation des substances » — Partie « Masse volumique » »", recue:"10.12.2026", contenu:"Les 16 objectifs « Être capable de », avec les notes ajoutées : ρ = m/V, V = m/ρ, m = ρ·V, et « liées » entre les objectifs 6 et 7. Chaque chapitre du Dossier recopie un objectif tel quel." },
  { titre:"Fiche de synthèse S3-19 — Masse volumique", recue:"10.12.2026", contenu:"Matière, masse, volume ; les trois échantillons (2,7 g / 1 cm³, 27 g / 10 cm³, 13,5 g / 5 cm³) ; masse volumique, proportionnalité, ρ (rhô), formule, identification d'une substance ; extrait de table (eau liquide 1, dioxygène gazeux 0,00143, fer 7,86 g/cm³)." },
  { titre:"Fiche de synthèse S3-20 — Vocabulaire et conclusion", recue:"10.12.2026", contenu:"Lourd / léger (masses des objets), dense (masse volumique d'une substance) ; conclusion du chapitre." },
  { titre:"Aide-mémoire p. 67 — Instruments de mesures", recue:"10.12.2026", contenu:"Règle, cylindre gradué, thermomètre (mesure et unité) ; « Comment lire une graduation ? » en 5 étapes avec l'exemple 30 + 2·2 = 34. La partie « Mesurer avec un dynamomètre » n'est pas dans les objectifs : laissée de côté." },
  { titre:"Aide-mémoire p. 68 — Mesurer avec un cylindre gradué", recue:"10.12.2026", contenu:"Capacité au millilitre près ; support horizontal, pipette, se placer à hauteur du liquide ; ménisque ; « le liquide peut parfois remonter sur les bords »." },
  { titre:"Activité 1, situation 1 — Que pèse un litre d'eau ?", recue:"10.12.2026", contenu:"Protocole (tare, 100 ml, soustraction, × 10), tes mesures (tare 135,5 g, 234,3 g, 98,8 g, 988 g) et « Je retiens » (1 litre d'eau pèse 1 kg ; kilogramme défini en 1795)." },
  { titre:"Activité 1, situation 2 — Et pour d'autres liquides ?", recue:"10.12.2026", contenu:"1 ml = 1 cm³ ; tes trois essais ; tableau de la classe (éthanol, huile de tournesol, glycérine ; ligne « eau salée » vide : aucune question) ; « Je retiens » (masse divisée par le volume, g/cm³ ou kg/m³, plus dense)." },
  { titre:"Activité 1, situation 3 — Un cocktail étonnant", recue:"10.12.2026", contenu:"Tableau des 8 matières (masse et masse volumique), ton dessin du cylindre et « Je retiens » (couches, la masse n'influence pas la position, ordre décroissant des masses volumiques)." },
  { titre:"Activité 2, situation 1 — Solide géométrique", recue:"10.12.2026", contenu:"Protocole, cylindre (aluminium) et parallélépipède (acier), corrigés ✓ ; « Je retiens ». Le calcul du taux d'erreur n'est pas dans les objectifs : laissé de côté (décision du papa)." },
  { titre:"Activité 2, situation 2 — Solides, cas général (irrégulier)", recue:"10.12.2026", contenu:"Protocole par immersion, caillou et barre (zinc), corrigés ✓ ; « Je retiens » : la mesure du volume par immersion." },
  { titre:"Exercices — Identifier une substance par sa masse volumique (ex. 1 et 2)", recue:"10.12.2026", contenu:"Ex. 2 : les trois tableaux (pompe à vélo, ballon de basket, boule de fer chauffée) remplis par toi. L'ex. 1 (le gaz est pesant) relève de la séquence 2 : laissé de côté (décision du papa)." },
  { titre:"Exercices S3-4 (ex. 3 à 6) et S3-5 (ex. 7 à 10)", recue:"10.12.2026", contenu:"Énoncés du manuel ; tes réponses sont dans ton cahier (feuille annexe)." },
  { titre:"Cahier (feuille annexe) — ex. 1, 3, 4, 5, 6, 7, 8, 9, 10", recue:"10.12.2026", contenu:"Tes calculs et tes réponses. Pas de correction de la maîtresse ou du maître visible : chaque calcul a été refait et il est juste, sauf l'arrondi de l'ex. 7 b (56,82 et non 56,81). Les substances écrites d'après ta table (essence, méthane, or, marbre) ne sont pas interrogées : ta table n'est pas dans les photos." },
  { titre:"Exercice 11 — De quoi est fait ce caillou ?", recue:"10.12.2026", contenu:"Tableau vrai / faux corrigé (coches), tes réponses b) et c)." },
  { titre:"Feuille « Exercices sur la masse volumique » — ex. 1 à 3", recue:"10.12.2026", contenu:"Martin et l'objet en argent ; cube en étain ; plaque de cuivre (coches bleues)." },
  { titre:"Feuille « Exercices sur la masse volumique » — ex. 4 et 5", recue:"10.12.2026", contenu:"Méthanol et huile ; cylindre d'Edmond (fer ou zinc ?). La question « La disposition des liquides va-t-elle changer ? » est vide : aucune question." },
  { titre:"Fiche Biceps « Unités de volume » (solutions)", recue:"10.12.2026", contenu:"Séries A et B, 20 conversions corrigées (mm³ à km³)." },
  { titre:"Fiche Biceps « Unités de volume et de capacité » (solutions)", recue:"10.12.2026", contenu:"Séries A et B, 20 conversions corrigées, rappel 1 dm³ = 1 litre." },
];
const SOURCES_NOTE = "Rien n'est inventé : chaque phrase vient d'une de ces photos. Ta table des masses volumiques n'est pas dans les photos (tu l'auras au TE) : aucune question ne demande de valeur par cœur, sauf celle de l'eau (objectif 5) ; quand il faut reconnaître une substance, la valeur de la table est donnée dans la question. Aucune question sur les cases vides (classement de l'ex. 6 a, expériences de l'ex. 7, ligne « eau salée », 3e question de l'ex. 4 de la feuille). Laissés de côté (décision du papa) : le taux d'erreur, l'ex. 1 du manuel, le dynamomètre, les températures de changement d'état. Les 40 conversions des fiches Biceps sont celles des solutions imprimées. 3e essai de la situation 2 : la soustraction donne 50,7 g (et non 144,2 g).";
const PHOTOS = [];

/* Capsules : pas prévues pour ce TE (comme pour S2). */
const VIDEOS = {};
const AUDIOS = {};
const CAPSULES = { titre:THEME, controle:DUE.long, consigne:"", diffusion:"", chapitres:[] };

const OBJ_LABEL = "Objectifs du travail écrit S3 · Masse volumique";
const CHAPTERS = [
  { key:"D", titre:"Définir et mesurer", sous:"Objectifs 1 à 3 · fiche S3-19, aide-mémoire p. 67-68", objLabel:OBJ_LABEL },
  { key:"E", titre:"Trouver la masse volumique par l'expérience", sous:"Objectifs 4 à 8 · activités 1 et 2", objLabel:OBJ_LABEL },
  { key:"C", titre:"Calculer ρ, V et m", sous:"Objectifs 9 à 11 · exercices", objLabel:OBJ_LABEL },
  { key:"L", titre:"Lourd ou dense", sous:"Objectif 12 · fiche S3-20", objLabel:OBJ_LABEL },
  { key:"U", titre:"Convertir les unités", sous:"Objectifs 13 et 14 · fiches Biceps, exercices", objLabel:OBJ_LABEL },
  { key:"F", titre:"Couches : flotter ou couler", sous:"Objectifs 15 et 16 · activité 1, situation 3", objLabel:OBJ_LABEL },
];

/* ---------- SCHÉMAS SVG (dessinés d'après tes fiches) ---------- */
const P_PAGE = { ink:"var(--ink)", soft:"var(--soft)", rule:"var(--rule)", sheet:"var(--sheet)", box:"var(--box)", wash:"var(--box-wash)",
  crane:"var(--crane)", font:"'Atkinson Hyperlegible', system-ui, sans-serif",
  gly:"#7A4FA3", eau:"#2F7FC1", huile:"#D9A21B", etha:"#BFE0DA", benz:"#F1E6B8", fer:"#55606A", plast:"#E0566B", bois:"#9A6A3A" };
/* P_FIXE : couleurs fixes pour l'export JSON (export-dossier.py) */
const P_FIXE = { ...P_PAGE, ink:"#16211F", soft:"#4F5F5C", rule:"#C9D4D1", sheet:"#FFFFFF", box:"#0B6B6F", wash:"#DDEFEE", crane:"#D08A12", font:"Arial, Helvetica, sans-serif" };
const svgEsc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function svgTxt(P, x, y, txt, o = {}){ return `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" style="font-family:${P.font};font-size:${o.size || 11}px;font-weight:${o.w || 400};fill:${o.c || P.ink}">${svgEsc(txt)}</text>`; }
/* le cocktail de la situation 3, tel que tu l'as dessiné : de bas en haut, ordre décroissant des masses volumiques */
function svgCocktail(P){
  const X = 140, W = 90, B = 236, H = 36;
  const couches = [["glycérine", "1,26", P.gly], ["eau", "1", P.eau], ["huile", "0,85", P.huile], ["éthanol", "0,79", P.etha], ["benzine", "0,65", P.benz]];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 262" role="img" aria-label="Le cocktail : cinq liquides en couches et trois solides, rangés selon leur masse volumique">`;
  s += `<rect x="0" y="0" width="360" height="262" rx="4" style="fill:${P.sheet};stroke:${P.rule}"/>`;
  couches.forEach(([nom, rho, col], i) => {
    const y = B - (i + 1) * H;
    s += `<rect x="${X}" y="${y}" width="${W}" height="${H}" style="fill:${col}"/>`;
    s += `<line x1="${X + W}" y1="${y + H / 2}" x2="${X + W + 14}" y2="${y + H / 2}" style="stroke:${P.soft}"/>` + svgTxt(P, X + W + 18, y + H / 2 + 4, `${nom} ${rho}`, { a:"start", size:12, w:700 });
  });
  s += `<path d="M${X} 34 L${X} ${B} L${X + W} ${B} L${X + W} 34" style="fill:none;stroke:${P.ink};stroke-width:2.5"/>`;
  /* solides : fer au fond, plastique entre l'éthanol et l'huile, bois tout en haut sur la benzine */
  s += `<rect x="${X + 36}" y="${B - 16}" width="14" height="14" transform="rotate(20 ${X + 43} ${B - 9})" style="fill:${P.fer}"/>`;
  s += `<rect x="${X + 30}" y="${B - 3 * H - 6}" width="20" height="10" rx="2" style="fill:${P.plast}"/>`;
  s += `<rect x="${X + 24}" y="${B - 5 * H - 9}" width="30" height="9" rx="2" style="fill:${P.bois}"/>`;
  const etiq = (y, txt) => `<line x1="${X - 4}" y1="${y}" x2="${X - 18}" y2="${y}" style="stroke:${P.soft}"/>` + svgTxt(P, X - 22, y + 4, txt, { a:"end", size:12, w:700 });
  s += etiq(B - 5 * H - 5, "bois 0,4") + etiq(B - 3 * H - 1, "plastique 0,82") + etiq(B - 9, "fer 7,9");
  s += svgTxt(P, 180, 254, "masses volumiques en g/cm³ · le plus dense au fond", { size:10, c:P.soft });
  s += svgTxt(P, 180, 24, "↑ de moins en moins dense", { size:10.5, c:P.soft });
  return s + `</svg>`;
}
/* la graduation de l'aide-mémoire p. 67 : entre 30 et 40, 5 intervalles de 2 ; le liquide est à 34 */
function svgGrad(P){
  const X = 150, W = 54, y = v => 222 - (v - 16) * 7.6;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" role="img" aria-label="Lire une graduation : entre 30 et 40 il y a 5 intervalles de 2, le liquide est à 34">`;
  s += `<rect x="0" y="0" width="360" height="240" rx="4" style="fill:${P.sheet};stroke:${P.rule}"/>`;
  s += `<rect x="${X}" y="${y(34)}" width="${W}" height="${222 - y(34)}" style="fill:${P.eau};opacity:.55"/>`;
  s += `<path d="M${X} 14 L${X} 222 L${X + W} 222 L${X + W} 14" style="fill:none;stroke:${P.ink};stroke-width:2"/>`;
  for (let v = 16; v <= 42; v += 2){ const g = v % 10 === 0;
    s += `<line x1="${X + W - (g ? 26 : 13)}" y1="${y(v)}" x2="${X + W}" y2="${y(v)}" style="stroke:${P.ink};stroke-width:${g ? 2 : 1.2}"/>`;
    if (g) s += svgTxt(P, X - 10, y(v) + 4, String(v), { a:"end", size:13, w:700 }); }
  s += `<path d="M${X + W + 8} ${y(30)} q10 0 10 ${(y(40) - y(30)) / 2} q0 ${(y(40) - y(30)) / 2} -10 ${(y(40) - y(30)) / 2}" style="fill:none;stroke:${P.crane};stroke-width:1.6"/>`;
  s += svgTxt(P, X + W + 24, y(35) - 6, "40 − 30 = 10", { a:"start", size:12, w:700 }) + svgTxt(P, X + W + 24, y(35) + 9, "5 intervalles → 10 : 5 = 2", { a:"start", size:12 });
  s += `<line x1="${X - 56}" y1="${y(34)}" x2="${X - 2}" y2="${y(34)}" style="stroke:${P.crane};stroke-width:2;stroke-dasharray:4 3"/>` + svgTxt(P, X - 60, y(34) + 4, "34", { a:"end", size:16, w:700, c:P.crane });
  s += svgTxt(P, 180, 236, "30 + 2 · 2 = 34 (œil à hauteur du liquide)", { size:11, c:P.soft });
  return s + `</svg>`;
}
/* l'immersion de l'activité 2, situation 2 : 68 ml, puis 74 ml avec le caillou */
function svgImmersion(P){
  const cyl = (x, niv, lab, caillou) => {
    const y = v => 200 - (v - 60) * 9;
    let t = `<rect x="${x}" y="${y(niv)}" width="60" height="${200 - y(niv)}" style="fill:${P.eau};opacity:.5"/>`;
    for (let v = 62; v <= 78; v += 2) t += `<line x1="${x + 44}" y1="${y(v)}" x2="${x + 60}" y2="${y(v)}" style="stroke:${P.ink};stroke-width:1"/>`;
    t += `<path d="M${x} 28 L${x} 200 L${x + 60} 200 L${x + 60} 28" style="fill:none;stroke:${P.ink};stroke-width:2"/>`;
    if (caillou) t += `<ellipse cx="${x + 28}" cy="188" rx="17" ry="11" style="fill:${P.fer}"/>`;
    t += `<line x1="${x - 8}" y1="${y(niv)}" x2="${x}" y2="${y(niv)}" style="stroke:${P.crane};stroke-width:2"/>` + svgTxt(P, x - 10, y(niv) + 4, niv + " ml", { a:"end", size:12, w:700, c:P.crane });
    return t + svgTxt(P, x + 30, 218, lab, { size:12, w:700 });
  };
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 252" role="img" aria-label="Immersion : l'eau passe de 68 ml à 74 ml quand on plonge le caillou ; le caillou a un volume de 6 cm³">`;
  s += `<rect x="0" y="0" width="360" height="252" rx="4" style="fill:${P.sheet};stroke:${P.rule}"/>`;
  s += cyl(80, 68, "V initial", false) + cyl(230, 74, "V final", true);
  s += svgTxt(P, 180, 120, "→", { size:26, c:P.soft });
  s += svgTxt(P, 180, 242, "V caillou = V final − V initial = 74 − 68 = 6 cm³", { size:12, w:700 });
  return s + `</svg>`;
}
const SVGS = { cocktail:svgCocktail, grad:svgGrad, immersion:svgImmersion };

/* ---------- Petits gabarits HTML ---------- */
const tbl = (head, rows, note) => `<div class="tbl"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="k"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${note ? `<p class="fine">${note}</p>` : ""}`;
const chain = steps => `<div class="chain">${steps.map(([b, t, c]) => `<div class="step"><span class="step-bar" style="background:${c}"></span><div class="step-body"><b>${b}</b><span>${t}</span></div></div>`).join("")}</div>`;
/* phrase d'une fiche de synthèse ou de l'aide-mémoire, à savoir mot pour mot (fond jaune) */
const rdef = (term, h, tag) => `<div class="def book"><span class="def-term">${term} <span class="tag book">${tag || "Fiche S3-19"}</span></span><p class="read">${h}</p></div>`;
const calc = (lignes) => `<div class="calc">${lignes.map(l => `<p>${l}</p>`).join("")}</div>`;

/* ---------- sources courtes ---------- */
const S19 = "fiche de synthèse S3-19", S20 = "fiche de synthèse S3-20", AM67 = "aide-mémoire p. 67, « Comment lire une graduation ? »", AM68 = "aide-mémoire p. 68";
const A1S1 = "activité 1, situation 1 « Que pèse un litre d'eau ? »", A1S2 = "activité 1, situation 2 « Et pour d'autres liquides ? »", A1S3 = "activité 1, situation 3 « Un cocktail étonnant »";
const A2S1 = "activité 2, situation 1 (solide géométrique)", A2S2 = "activité 2, situation 2 (solide irrégulier)";
const EX2 = "exercices, ex. 2 « Masse, volume et masse volumique »", CAH = "ton cahier", EX11 = "ex. 11 « De quoi est fait ce caillou ? »";
const FE1 = "feuille « Exercices sur la masse volumique », ex. ", BIV = "fiche Biceps « Unités de volume » (solutions)", BIC = "fiche Biceps « Unités de volume et de capacité » (solutions)";

/* ============================================================
   DOSSIER — un chapitre par objectif de la feuille d'objectifs
   ============================================================ */
const PAGES = [
/* ---------------- FIL ROUGE ---------------- */
{ id:"LIENS", ch:"", titre:"Le fil rouge de l'épreuve", court:"ρ = m : V, la masse d'1 cm³ : elle reconnaît une substance et range les couches",
  pre:[{ q:"Un petit morceau de fer de 0,4 g coule au fond, un morceau de bois flotte en haut : est-ce une question de masse ?", a:"Non : c'est la masse volumique qui compte. La masse n'influence pas la position des matières.", s:A1S3 + ", « Je retiens »" }, { q:"Que vaut la masse volumique de l'eau ?", a:"1 g/cm³ (1 litre d'eau pèse 1 kg).", s:S19 + " · " + A1S1 }],
  blank:{ consigne:"Sur une feuille blanche, écris la formule de la masse volumique, ses deux autres formes, et à quoi elle sert.", points:["ρ = m / V (la masse par unité de volume : la masse d'1 cm³)", "V = m / ρ et m = ρ · V", "Elle identifie une substance : on compare à la table", "Les matières se superposent selon leur masse volumique : la plus élevée au fond"], s:"Feuille d'objectifs · " + S19 + " · " + A1S3 },
  blocks:[
  { t:"p", s:S19 + " · " + A1S2, h:"Tout ton TE tourne autour d'une seule grandeur : la <b>masse volumique ρ</b>, la masse d'1 cm³ d'une substance. Pour la trouver, il faut <b>deux mesures</b> (la masse et le volume) et <b>une division</b> : ρ = m / V." },
  { t:"html", s:"Feuille d'objectifs", h:`<div class="trio">
    <div class="trio-s"><span class="trio-k">m</span><div><b>Mesurer</b><p>La masse avec la balance, le volume avec le cylindre gradué ou avec une formule.</p><div class="chips"><button data-act="page" data-v="O1">O1</button><button data-act="page" data-v="O2">O2</button><button data-act="page" data-v="O3">O3</button><button data-act="page" data-v="O4">O4</button><button data-act="page" data-v="O5">O5</button><button data-act="page" data-v="O6">6-7</button><button data-act="page" data-v="O8">O8</button></div></div></div>
    <div class="trio-s"><span class="trio-k">ρ</span><div><b>Calculer</b><p>ρ = m / V, et ses deux sœurs V = m / ρ et m = ρ · V, dans les bonnes unités.</p><div class="chips"><button data-act="page" data-v="O9">O9</button><button data-act="page" data-v="O10">O10</button><button data-act="page" data-v="O11">O11</button><button data-act="page" data-v="O13">O13</button><button data-act="page" data-v="O14">O14</button></div></div></div>
    <div class="trio-s"><span class="trio-k">↕</span><div><b>Comparer</b><p>Reconnaître une substance avec la table, dire « dense » et pas « lourd », prévoir les couches.</p><div class="chips"><button data-act="page" data-v="O12">O12</button><button data-act="page" data-v="O15">O15</button><button data-act="page" data-v="O16">O16</button></div></div></div></div>` },
  { t:"html", s:"Notes de la feuille d'objectifs", h:tbl(["Tu connais…", "Tu cherches…", "Formule"], [["m et V", "la masse volumique", "<b>ρ = m / V</b>"], ["m et ρ", "le volume", "<b>V = m / ρ</b>"], ["ρ et V", "la masse", "<b>m = ρ · V</b>"]]) },
  { t:"pause", q:"Tu connais la masse et la substance d'un objet : quelle formule utilises-tu pour trouver son volume ?", a:"V = m / ρ.", s:"Notes de la feuille d'objectifs (objectif 10)" },
  { t:"h3", h:"Les liens à savoir faire" },
  { t:"links", s:S19 + " · " + S20 + " · " + A1S3, items:[
    [["O6","O8","O9"], "Mesurer m et V d'un solide (formule ou immersion), puis ρ = m / V, puis comparer à la table : on sait de quoi il est fait."],
    [["O13","O9"], "Avant de diviser, mets la masse en g et le volume en cm³ : tu obtiens des g/cm³, comme dans la table."],
    [["O12","O15"], "Ce n'est pas l'objet le plus lourd qui va au fond, c'est la substance la plus dense."],
    [["O5","O16"], "L'eau vaut 1 g/cm³ : moins dense que l'eau, ça flotte (la glace, 0,91) ; plus dense, ça coule (le fer, 7,9)."]] },
  { t:"svg", k:"cocktail", titre:"Le cocktail : le plus dense au fond", alt:"Cylindre avec, de bas en haut : glycérine 1,26, eau 1, huile 0,85, éthanol 0,79, benzine 0,65. Le fer 7,9 est au fond, le plastique 0,82 entre l'éthanol et l'huile, le bois 0,4 tout en haut.", s:A1S3 + ", ton dessin et ton tableau" },
  { t:"tip", h:"À chaque calcul : 1. écris la formule ; 2. mets les unités en g et cm³ ; 3. calcule ; 4. écris l'unité du résultat ; 5. compare à la table si on te demande la substance." },
]},

/* ---------------- O1 ---------------- */
{ id:"O1", ch:"D", titre:"Volume, masse, masse volumique", court:"La masse d'une pesée, le volume de l'espace occupé, ρ = m / V",
  obj:"Définir les notions de volume, masse, masse volumique d'un corps (Fiche S3-19).",
  pre:[{ q:"Trois morceaux d'une même substance, un petit, un moyen, un gros : ont-ils la même masse volumique ?", a:"Oui : pour une même substance, le rapport m/V a toujours la même valeur.", s:S19 }, { q:"Comment se prononce la lettre ρ ?", a:"Rhô.", s:S19 }],
  blank:{ consigne:"Écris les trois définitions de ta fiche S3-19 (masse, volume, masse volumique) avec leurs unités, puis la formule.", points:["Toute chose qui pèse est de la matière", "La masse : le résultat d'une pesée ; en grammes, kilogrammes ou tonnes", "Le volume : l'espace occupé par la matière ; en cm³, m³, millilitres ou litres", "La masse volumique : la masse par unité de volume d'une substance, notée ρ (rhô) : ρ = m / V, en g/cm³ ou kg/m³", "Pour une même substance, masse et volume sont proportionnels ; chaque substance a sa masse volumique : on l'identifie avec"], s:S19 + " · " + A1S2 + ", « Je retiens »" },
  blocks:[
  { t:"html", s:S19, h:rdef("Matière", "En physique, on convient de dire que <b>toute chose qui pèse est de la matière</b>.") + rdef("Masse", "On appelle masse <b>le résultat d'une pesée</b>. La masse se mesure usuellement en <b>grammes, kilogrammes ou tonnes</b>.") + rdef("Volume", "On appelle volume, <b>l'espace occupé par la matière</b>. Il se mesure usuellement en <b>cm³, m³, millilitres ou litres</b>.") },
  { t:"pause", q:"Quelle est la définition du volume dans ta fiche ?", a:"L'espace occupé par la matière.", s:S19 },
  { t:"h3", h:"Trois échantillons, un seul nombre" },
  { t:"p", s:S19, h:"Ta fiche mesure trois échantillons d'une même substance. Les rapports m/V ont tous la même valeur :" },
  { t:"html", s:S19, h:tbl(["Échantillon", "Masse", "Volume", "m / V"], [["1", "2,7 g", "1 cm³", "2,7 g/cm³"], ["2", "27 g", "10 cm³", "2,7 g/cm³"], ["3", "13,5 g", "5 cm³", "2,7 g/cm³"]]) },
  { t:"html", s:S19, h:rdef("Masse volumique", "Pour une substance donnée, <b>chaque cm³ a la même masse</b>, indépendamment du fait que l'échantillon soit grand ou petit. Le rapport m/V représente donc <b>la masse par unité de volume</b> de la substance considérée. Pour cette raison, il est appelé <b>masse volumique</b> de la substance.") + rdef("Formule", "La masse volumique d'une substance, notée <b>ρ</b> (et prononcée <b>rhô</b>), se calcule avec la formule : masse volumique = masse / volume, ou <b>ρ = m / V</b>.") },
  { t:"p", s:S19, h:"Il y a donc, pour une substance donnée, <b>proportionnalité entre la masse et le volume</b> : un échantillon de la même substance qu'un autre, mais de volume 10 fois plus grand, aura nécessairement une masse 10 fois plus grande." },
  { t:"pause", q:"Un bloc de la même substance a un volume 10 fois plus grand : que vaut sa masse ?", a:"Elle est 10 fois plus grande (proportionnalité entre masse et volume).", s:S19 },
  { t:"html", s:S19, h:rdef("Identifier une substance", "Chaque substance ayant une masse volumique qui lui est propre, <b>une substance peut donc être identifiée par sa masse volumique</b>. Les masses volumiques des substances les plus courantes sont répertoriées dans les tables (généralement en <b>g/cm³</b> ou en <b>kg/m³</b>).") + tbl(["Substance (extrait de la table)", "Masse volumique (g/cm³)"], [["eau liquide", "1"], ["dioxygène gazeux", "0,00143"], ["fer", "7,86"]]) },
  { t:"p", s:A1S2 + ", « Je retiens »", h:"Ton « Je retiens » le dit avec tes mots : la masse volumique se calcule <b>en divisant la masse par le volume</b>, qui sont deux grandeurs ; son unité est le <b>g/cm³</b> ou le <b>kg/m³</b>." },
  { t:"tip", h:"Phrase-modèle : « La masse volumique est la masse par unité de volume d'une substance ; on la note ρ (rhô) et on la calcule avec ρ = m / V, en g/cm³ ou en kg/m³. »" },
  { t:"see", ids:["O9","O12"] },
  { t:"src", h:"Fiche de synthèse S3-19 · activité 1, situation 2" },
]},

/* ---------------- O2 ---------------- */
{ id:"O2", ch:"D", titre:"La balance et la tare", court:"Peser le récipient vide, puis soustraire",
  obj:"Utiliser correctement une balance.",
  pre:[{ q:"Tu veux la masse d'un liquide, mais il est dans un cylindre : que dois-tu peser d'abord ?", a:"Le cylindre vide : c'est la tare.", s:A1S1 }],
  blank:{ consigne:"Écris comment tu trouves la masse d'un liquide avec une balance, puis l'exemple de l'ex. 11.", points:["Peser le cylindre gradué vide (= la tare)", "Peser le cylindre avec le liquide (masse totale)", "Masse du liquide = masse totale − tare", "Ex. 11 : 230,0 − 173,6 = 56,4 g ; le caillou : 297,5 − 230,0 = 67,5 g"], s:A1S1 + " · " + EX11 },
  blocks:[
  { t:"p", s:A1S1 + " · " + A1S2, h:"Ta balance pèse tout ce qui est posé dessus, récipient compris. Ton protocole commence donc toujours par <b>peser le cylindre gradué vide</b> : c'est la <b>tare</b>. Ensuite, la masse du liquide se trouve par une soustraction." },
  { t:"html", s:A1S1, h:chain([["Peser le cylindre vide", "tare = 135,5 g", "var(--r1)"], ["Peser le cylindre avec 100 ml d'eau", "masse totale = 234,3 g", "var(--r2)"], ["Soustraire", "m(100 ml) = m totale − tare = 98,8 g", "var(--r3)"]]) },
  { t:"pause", q:"Que fais-tu avec la tare une fois que tu as pesé le cylindre plein ?", a:"Tu la soustrais : masse du liquide = masse totale − tare.", s:A1S1 },
  { t:"h3", h:"L'exercice 11 : trois pesées" },
  { t:"html", s:EX11 + " (tableau corrigé)", h:tbl(["Mesure", "La balance affiche", "Ce qu'on en tire"], [["1 · cylindre vide", "173,6 g", "c'est la tare"], ["2 · avec le liquide", "230,0 g", "liquide : 230,0 − 173,6 = <b>56,4 g</b>"], ["3 · avec le liquide et le caillou", "297,5 g", "caillou : 297,5 − 230,0 = <b>67,5 g</b>"]], "« Le liquide a une masse de 230,0 g » est faux : 230,0 g, c'est le cylindre avec le liquide.") },
  { t:"pause", q:"Ex. 11 : comment trouves-tu la masse du caillou seul ?", a:"Mesure 3 moins mesure 2 : 297,5 − 230,0 = 67,5 g.", s:EX11 },
  { t:"p", s:"Tes photos", h:"Tes photos ne montrent pas de page sur le mode d'emploi de la balance elle-même : ce chapitre reprend ce que tu as fait avec elle dans les activités et les exercices." },
  { t:"tip", h:"Phrase-modèle : « Je pèse d'abord le récipient vide (la tare), puis le récipient avec le liquide ; la masse du liquide est la différence. »" },
  { t:"see", ids:["O4","O5"] },
  { t:"src", h:"Activité 1, situations 1 et 2 · exercice 11" },
]},

/* ---------------- O3 ---------------- */
{ id:"O3", ch:"D", titre:"Lire une graduation", court:"Deux graduations, la différence, les intervalles, la valeur",
  obj:"Lire une graduation et mesurer le volume d'un liquide à l'aide d'un cylindre gradué (Aide-mémoire p. 67 et 68).",
  pre:[{ q:"Entre 30 et 40, il y a 5 intervalles. Combien vaut un intervalle ?", a:"10 : 5 = 2.", s:AM67 }, { q:"Où doit être ton œil quand tu lis un cylindre gradué ?", a:"À hauteur du liquide.", s:AM68 }],
  blank:{ consigne:"Écris les 5 étapes pour lire une graduation avec l'exemple de l'aide-mémoire, puis les 3 étapes pour mesurer avec un cylindre gradué.", points:["1. Choisir 2 graduations (30 et 40) ; 2. calculer leur différence (10) ; 3. compter les intervalles (5) ; 4. valeur d'un intervalle (10 : 5 = 2) ; 5. calculer la valeur (30 + 2 · 2 = 34)", "Poser le cylindre sur un support horizontal", "Remplir jusqu'à la quantité désirée, avec une pipette à la fin pour être plus précis", "Se placer à hauteur du liquide et lire ; attention, le liquide peut remonter sur les bords (ménisque)"], s:AM67 + " · " + AM68 },
  blocks:[
  { t:"html", s:"Aide-mémoire p. 67, « Instruments de mesures »", h:tbl(["Instrument", "Mesure", "Unité"], [["Règle", "longueur", "cm"], ["Cylindre gradué", "capacité", "ml"], ["Thermomètre", "température", "°C"]]) },
  { t:"html", s:AM68, h:rdef("Cylindre gradué", "Un cylindre gradué permet de mesurer une <b>capacité</b> avec une précision en général <b>au millilitre</b>.", "Aide-mémoire p. 68") },
  { t:"h3", h:"Comment lire une graduation ?" },
  { t:"html", s:AM67, h:tbl(["Méthode", "Exemple"], [["1. Choisir 2 graduations", "30 et 40"], ["2. Calculer la différence entre les 2 graduations", "40 − 30 = 10"], ["3. Compter le nombre d'intervalles entre les 2 graduations choisies", "5 intervalles"], ["4. Calculer la valeur d'un intervalle", "10 : 5 = 2"], ["5. Calculer la valeur", "30 + 2 · 2 = 34"]]) },
  { t:"svg", k:"grad", titre:"L'exemple de l'aide-mémoire : le liquide est à 34", alt:"Cylindre gradué de 16 à 42, une petite graduation tous les 2. Le liquide arrive deux intervalles au-dessus de 30 : la valeur est 34.", s:AM67 },
  { t:"pause", q:"Le liquide est 2 intervalles au-dessus de 30, et un intervalle vaut 2 : quelle valeur lis-tu ?", a:"30 + 2 · 2 = 34.", s:AM67 },
  { t:"h3", h:"Mesurer avec un cylindre gradué" },
  { t:"html", s:AM68, h:chain([["1. Poser", "le cylindre gradué sur un support horizontal", "var(--r1)"], ["2. Remplir", "jusqu'à la quantité désirée ; si nécessaire, une pipette à la fin pour être plus précis", "var(--r2)"], ["3. Lire", "se placer à hauteur du liquide et lire la valeur", "var(--r3)"]]) },
  { t:"p", s:AM68, h:"La surface du liquide n'est pas plate : c'est le <b>ménisque</b>. <b>Attention : le liquide peut parfois remonter sur les bords.</b>" },
  { t:"ex", s:EX11 + " · " + A2S2, items:[["Ex. 11", "Tu as lu 50 ml (mesure 2) et 75 ml (mesure 3) : « le volume du liquide est de 5 ml » est faux.", "Le volume du liquide est 50 ml, celui du caillou 75 − 50 = 25 ml."], ["Act. 2", "Tu as lu 68 ml, puis 74 ml et 71 ml.", "Ces lectures donnent le volume du caillou et de la barre."]] },
  { t:"tip", h:"Avant de lire un cylindre au TE, cherche toujours combien vaut une petite graduation : elle ne vaut pas forcément 1 ml." },
  { t:"see", ids:["O4","O8"] },
  { t:"src", h:"Aide-mémoire p. 67 et 68 · exercice 11 · activité 2, situation 2" },
]},

/* ---------------- O4 ---------------- */
{ id:"O4", ch:"E", titre:"La masse volumique d'un liquide", court:"Tare, volume, masse totale, soustraction, division",
  obj:"Déterminer expérimentalement la masse volumique d'un liquide (Activité 1, situations 1 et 2).",
  pre:[{ q:"1 ml, c'est combien de cm³ ?", a:"1 ml = 1 cm³.", s:A1S2 }, { q:"Un liquide de 1,13 g/cm³ peut-il être de l'eau ?", a:"Non : l'eau a une masse volumique de 1 g/cm³.", s:EX11 + ", b)" }],
  blank:{ consigne:"Écris ton protocole pour trouver la masse volumique d'un liquide, puis un de tes essais.", points:["Peser le cylindre gradué vide (tare)", "Y verser un volume connu du liquide (V, en ml = cm³)", "Peser : masse totale ; m = masse totale − tare", "ρ = m / V", "Essai 1 : 121,3 g pour 100 ml → 1,213 g/cm³"], s:A1S2 },
  blocks:[
  { t:"p", s:A1S2, h:"Ta situation 2 commence ainsi : « Dorénavant, on va s'intéresser à <b>la masse d'1 cm³</b> (masse volumique). » Pour un liquide, tu mesures le volume dans le cylindre gradué, et tu te souviens que <b>1 ml = 1 cm³</b>." },
  { t:"html", s:A1S2 + ", tes trois essais", h:tbl(["Essai", "Mesures", "Calcul"], [["1", "tare 135,5 g · 100 ml · m totale 256,8 g", "m = 121,3 g → ρ = 121,3 / 100 = <b>1,213 g/cm³</b>"], ["2", "70 ml · m totale 220,5 g", "m = 85 g → ρ = 85 / 70 ≈ <b>1,214 g/cm³</b>"], ["3", "42 ml · m totale 186,2 g", "voir l'encadré ci-dessous"]]) },
  { t:"mine", s:A1S2 + ", 3e essai", titre:"À vérifier dans ton 3e essai", items:["Tu as écrit m = 144,2 g, mais 186,2 − 135,5 = 50,7 g.", "Avec 50,7 g pour 42 ml, on retrouve ≈ 1,21 g/cm³, comme tes deux premiers essais : c'est bien le même liquide."] },
  { t:"pause", q:"Pourquoi tes trois essais devraient-ils donner le même résultat ?", a:"C'est le même liquide : pour une même substance, m/V a toujours la même valeur.", s:S19 + " · " + A1S2 },
  { t:"h3", h:"Le tableau de la classe" },
  { t:"html", s:A1S2 + ", tableau des groupes", h:tbl(["Liquide", "Mesures", "ρ calculée", "Table"], [["Éthanol (alcool)", "74,4 g · 94 cm³", "≈ 0,79", "0,79"], ["Huile de tournesol", "17 g · 20 cm³", "0,85", "0,85"], ["Glycérine", "90 g · 75 cm³", "1,2", "1,26"]], "En g/cm³. La ligne « eau salée » est restée vide.") },
  { t:"ex", s:FE1 + "4 · " + EX11, items:[["Feuille ex. 4", "50 ml de méthanol pèsent 39,5 g ; 60 ml d'huile pèsent 49,2 g.", "ρ méthanol = 39,5 / 50 = 0,79 g/cm³ ; ρ huile = 49,2 / 60 = 0,82 g/cm³."], ["Ex. 11 b", "Le liquide inconnu : 56,4 g pour 50 ml.", "ρ = 56,4 / 50 ≈ 1,13 g/cm³ : ce n'est donc pas de l'eau (ρ eau = 1 g/cm³)."]] },
  { t:"pause", q:"Feuille ex. 4 : 39,5 g de méthanol pour 50 ml. Quelle est sa masse volumique ?", a:"39,5 / 50 = 0,79 g/cm³.", s:FE1 + "4" },
  { t:"tip", h:"Phrase-modèle : « Je pèse le cylindre vide, j'y verse un volume connu du liquide, je pèse à nouveau ; masse totale − tare = masse du liquide ; je divise cette masse par le volume. »" },
  { t:"see", ids:["O2","O5","O9"] },
  { t:"src", h:"Activité 1, situation 2 · feuille ex. 4 · exercice 11" },
]},

/* ---------------- O5 ---------------- */
{ id:"O5", ch:"E", titre:"Un litre d'eau", court:"1 litre d'eau pèse 1 kg ; ρ eau = 1 g/cm³",
  obj:"Indiquer la masse d'un litre d'eau et la masse volumique de l'eau (Activité 1, situation 1).",
  pre:[{ q:"Combien pèse 1 litre d'eau ?", a:"1 kg.", s:A1S1 + ", « Je retiens »" }, { q:"Ton groupe a trouvé 988 g pour 1 litre : est-ce très loin de 1 kg ?", a:"Non : c'est presque 1000 g, l'écart vient des mesures.", s:A1S1 }],
  blank:{ consigne:"Écris la masse d'un litre d'eau, la masse volumique de l'eau dans deux unités, et ce qui s'est passé en 1795.", points:["1 litre d'eau pèse 1 kg", "ρ eau = 1 g/cm³ = 1 kg/L = 1 kg/dm³", "En 1795, le kilogramme a été défini comme la masse d'un litre d'eau à 4 °C", "Ta mesure : 98,8 g pour 100 ml, donc 988 g pour 1 litre"], s:A1S1 + " · " + S19 + " · " + CAH + ", ex. 8" },
  blocks:[
  { t:"html", s:A1S1, h:chain([["Peser le cylindre vide", "tare = 135,5 g", "var(--r1)"], ["Peser avec 100 ml d'eau", "234,3 g", "var(--r2)"], ["Soustraire", "234,3 − 135,5 = 98,8 g pour 100 ml", "var(--r3)"], ["Multiplier par dix", "98,8 · 10 = 988 g pour 1000 ml = 1 L", "var(--r4)"]]) },
  { t:"html", s:A1S1 + ", « Je retiens »", h:rdef("Un litre d'eau", "1 litre d'eau pèse <b>1 kg</b>. En réalité, le kilogramme a été défini <b>en 1795</b> comme la masse d'un litre d'eau <b>à 4 °C</b>.", "Ton « Je retiens »") },
  { t:"pause", q:"Pourquoi multiplies-tu la masse de 100 ml par dix ?", a:"Parce que 1 litre = 1000 ml, dix fois 100 ml.", s:A1S1 },
  { t:"html", s:S19 + " · " + EX11 + " · " + CAH + ", ex. 8 et 10", h:tbl(["Masse volumique de l'eau", "Où tu l'as vue"], [["<b>1 g/cm³</b>", "table de la fiche S3-19, ex. 11 b"], ["<b>1 kg/L = 1 kg/dm³</b>", "ton cahier, ex. 8 et 10"]]) },
  { t:"pause", q:"Quelle est la masse d'1 cm³ d'eau ?", a:"1 g (ρ eau = 1 g/cm³).", s:S19 },
  { t:"tip", h:"Phrase-modèle : « 1 litre d'eau pèse 1 kg ; la masse volumique de l'eau est 1 g/cm³ (1 kg/L). » C'est la seule valeur de la table à savoir par cœur : elle sert à dire si un liquide est de l'eau et si un objet flotte." },
  { t:"see", ids:["O4","O16"] },
  { t:"src", h:"Activité 1, situation 1 · fiche S3-19 · exercice 11 · ton cahier, ex. 8 et 10" },
]},

/* ---------------- O6 + O7 ---------------- */
{ id:"O6", ch:"E", titre:"Solide géométrique et calcul de son volume", court:"Mesurer à la règle, calculer V avec une formule, peser, diviser",
  obj:"6. Déterminer expérimentalement la masse volumique d'un solide géométrique (Activité 2). — 7. Calculer le volume d'un solide géométrique tel que le cube, le parallélépipède et le cylindre (Activité 2).",
  pre:[{ q:"Un cylindre a 3,2 cm de diamètre : quel rayon mets-tu dans la formule ?", a:"3,2 : 2 = 1,6 cm.", s:FE1 + "5" }, { q:"Quelle formule donne le volume d'un parallélépipède ?", a:"V = L · l · h.", s:A2S1 }],
  blank:{ consigne:"Écris les 4 étapes de ton protocole, les formules du parallélépipède, du cube et du cylindre, puis tes deux objets de l'activité 2.", points:["Mesurer l'objet à la règle ; calculer le volume avec une formule ; peser ; ρ = m / V", "Parallélépipède : V = L · l · h ; cube : arête · arête · arête (15 · 15 · 15 = 3375 cm³)", "Cylindre : V = π · r² · h, avec r = diamètre : 2", "Cylindre : 248,6 g, 87,47 cm³ → ≈ 2,84 g/cm³ : aluminium (2,7)", "Parallélépipède : 250,6 g, 32 cm³ → 7,83 g/cm³ : acier"], s:A2S1 + " · " + FE1 + "2, 3 et 5" },
  blocks:[
  { t:"p", s:"Feuille d'objectifs (6 et 7 « liées »)", h:"Ta feuille relie les objectifs 6 et 7 : pour un solide géométrique, le volume ne se lit pas dans un cylindre gradué, <b>il se calcule avec une formule</b> à partir des mesures prises à la règle." },
  { t:"html", s:A2S1, h:chain([["Prendre les mesures", "de l'objet à la règle", "var(--r1)"], ["Calculer le volume", "à l'aide d'une formule mathématique", "var(--r2)"], ["Peser l'objet", "pour connaître sa masse", "var(--r3)"], ["Calculer la masse volumique", "ρ = m / V", "var(--r4)"]]) },
  { t:"h3", h:"Les formules de volume" },
  { t:"html", s:A2S1 + " · " + FE1 + "2, 3 et 5 · exercices S3-4, ex. 3", h:tbl(["Solide", "Formule", "Ton exemple"], [["Parallélépipède", "<b>V = L · l · h</b>", "10 · 5 · 1,5 = 75 cm³"], ["Cube", "<b>arête · arête · arête</b>", "15 · 15 · 15 = 3375 cm³"], ["Cylindre", "<b>V = π · r² · h</b>", "π · 2,25² · 5,5 ≈ 87,47 cm³"]], "Pour le cylindre, r est le rayon : la moitié du diamètre (3,2 cm de diamètre → r = 1,6 cm).") },
  { t:"pause", q:"Combien vaut le volume d'un cube de 15 cm d'arête ?", a:"15 · 15 · 15 = 3375 cm³.", s:FE1 + "2" },
  { t:"h3", h:"Tes deux objets de l'activité 2" },
  { t:"html", s:A2S1 + " (corrigé ✓)", h:tbl(["Objet", "Mesures", "Calculs"], [["Cylindre", "m = 248,6 g · r = 2,25 cm · h = 5,5 cm", "V = π · r² · h = 87,47 cm³ → ρ = m / V ≈ 2,84 g/cm³ : aluminium (ρ = 2,7)"], ["Parallélépipède", "m = 250,6 g · L = 4,0 · l = 4,0 · h = 2,0 cm", "V = L · l · h = 32 cm³ → ρ = 7,83 g/cm³ : acier"]]) },
  { t:"ex", s:FE1 + "5", items:[["Feuille ex. 5", "Le cylindre d'Edmond : 8,3 cm de haut, 3,2 cm de diamètre, 525 g. Fer (7,86) ou zinc (7,14) ?", "V = π · 1,6² · 8,3 ≈ 66,75 cm³ ; ρ = 525 / 66,75 ≈ 7,86 g/cm³ : un cylindre en fer."]] },
  { t:"pause", q:"Le cylindre d'Edmond a ρ ≈ 7,86 g/cm³ : fer ou zinc ?", a:"Fer (ρ fer = 7,86 g/cm³ ; ρ zinc = 7,14 g/cm³).", s:FE1 + "5" },
  { t:"tip", h:"Phrase-modèle : « Je mesure l'objet à la règle, je calcule son volume avec la formule, je le pèse, puis ρ = m / V, et je compare à la table. » Pour un cylindre, divise d'abord le diamètre par 2." },
  { t:"see", ids:["O8","O9"] },
  { t:"src", h:"Activité 2, situation 1 · feuille ex. 2, 3 et 5 · exercices S3-4, ex. 3" },
]},

/* ---------------- O8 ---------------- */
{ id:"O8", ch:"E", titre:"Solide irrégulier : l'immersion", court:"V = V final − V initial dans un cylindre gradué",
  obj:"Déterminer expérimentalement la masse volumique d'un solide irrégulier (mesure du volume par immersion) (Activité 2).",
  pre:[{ q:"Un caillou n'a pas de forme géométrique : comment trouver son volume ?", a:"Par immersion : on le plonge dans l'eau d'un cylindre gradué et on regarde de combien le niveau monte.", s:A2S2 }],
  blank:{ consigne:"Écris le protocole de l'immersion et le calcul du caillou de l'activité 2.", points:["Peser l'objet (m)", "Verser un volume précis d'eau dans un cylindre gradué (V initial)", "Plonger l'objet totalement et lire le nouveau niveau (V final)", "V objet = V final − V initial ; ρ = m / V", "Caillou : 13,5 g ; 74 − 68 = 6 cm³ ; ρ = 2,25 g/cm³"], s:A2S2 },
  blocks:[
  { t:"html", s:A2S2, h:chain([["Peser l'objet", "pour connaître sa masse (m)", "var(--r1)"], ["Verser un volume précis d'eau", "dans un cylindre gradué (V initial)", "var(--r2)"], ["Plonger l'objet totalement", "et observer l'augmentation du volume (V final)", "var(--r3)"], ["Calculer", "V objet = V final − V initial, puis ρ = m / V", "var(--r4)"]]) },
  { t:"svg", k:"immersion", titre:"Le caillou de l'activité 2 : 68 ml, puis 74 ml", alt:"Deux cylindres gradués : à gauche, de l'eau jusqu'à 68 ml ; à droite, le même avec le caillou au fond, l'eau monte à 74 ml. Volume du caillou : 6 cm³.", s:A2S2 },
  { t:"html", s:A2S2 + " (corrigé ✓)", h:tbl(["Objet", "Mesures", "Calculs"], [["Caillou", "m = 13,5 g · Vi = 68 ml · Vf = 74 ml", "V = 74 − 68 = 6 cm³ → ρ = 13,5 / 6 = 2,25 g/cm³"], ["Barre", "m = 21,4 g · Vi = 68 ml · Vf = 71 ml", "V = 71 − 68 = 3 cm³ → ρ ≈ 7,13 g/cm³ : c'est du zinc"]]) },
  { t:"pause", q:"L'eau passe de 68 ml à 71 ml quand tu plonges la barre : quel est son volume ?", a:"71 − 68 = 3 cm³.", s:A2S2 },
  { t:"p", s:A2S2 + ", « Je retiens »", h:"Ce que tu as retenu de cette expérience : <b>la technique de mesure du volume par immersion</b>." },
  { t:"ex", s:FE1 + "1 · " + EX11, items:[["Feuille ex. 1", "Martin a un objet en argent de forme irrégulière.", "Masse : pesée de l'objet avec une balance. Volume : déplacement de l'eau dans un récipient gradué, V = V final − V initial."], ["Ex. 11", "Le caillou fait monter le liquide de 50 ml à 75 ml ; il pèse 67,5 g.", "V = 75 − 50 = 25 ml = 25 cm³ ; ρ = 67,5 / 25 = 2,7 g/cm³."]] },
  { t:"tip", h:"Phrase-modèle : « Je pèse l'objet ; je verse un volume précis d'eau dans un cylindre gradué, j'y plonge totalement l'objet ; son volume est V final − V initial ; puis ρ = m / V. »" },
  { t:"see", ids:["O3","O6","O9"] },
  { t:"src", h:"Activité 2, situation 2 · feuille ex. 1 · exercice 11" },
]},

/* ---------------- O9 ---------------- */
{ id:"O9", ch:"C", titre:"Calculer ρ = m / V", court:"Masse et volume connus : on divise, puis on compare à la table",
  obj:"Calculer la masse volumique d'une substance à partir de la masse et du volume (Exercices).",
  pre:[{ q:"Deux objets métalliques ont 8,92 et 19,3 g/cm³ : peuvent-ils être du même métal ?", a:"Non : leurs masses volumiques sont différentes.", s:"exercices S3-4, ex. 4 · " + CAH }],
  blank:{ consigne:"Écris la formule, puis refais de tête l'ex. 3 (le parallélépipède de 378 g) et explique ce qui arrive à la masse volumique de l'air quand on le comprime.", points:["ρ = m / V, avec m en g et V en cm³ → g/cm³", "Ex. 3 : V = 1,5 · 1,5 · 16 = 36 cm³ ; ρ = 378 / 36 = 10,5 g/cm³ (comme l'argent, 10,5)", "Air comprimé : la masse ne change pas, le volume diminue, la masse volumique augmente", "Boule de fer chauffée : la masse ne change pas, le volume augmente, la masse volumique diminue"], s:CAH + " · " + EX2 },
  blocks:[
  { t:"html", s:"Notes de la feuille d'objectifs", h:rdef("Formule", "<b>ρ = m / V</b>", "Feuille d'objectifs") },
  { t:"h3", h:"Tes exercices" },
  { t:"html", s:"exercices S3-4 et S3-5 · " + CAH + " · " + FE1 + "2", h:tbl(["Exercice", "Calcul", "Résultat"], [
    ["S3-4, ex. 3", "V = 1,5 · 1,5 · 16 = 36 cm³ ; ρ = 378 / 36", "<b>10,5 g/cm³</b>"],
    ["S3-4, ex. 4 (1er objet)", "178,4 kg = 178 400 g ; 20 dm³ = 20 000 cm³ ; 178 400 / 20 000", "<b>8,92 g/cm³</b>"],
    ["S3-4, ex. 4 (2e objet)", "868,5 / 45", "<b>19,3 g/cm³</b>"],
    ["S3-4, ex. 6 (substance 1)", "0,714 kg = 714 g ; 1 l = 1000 cm³ ; 714 / 1000", "<b>0,714 g/cm³</b>"],
    ["S3-4, ex. 6 (substance 2)", "0,72 kg = 720 g ; 1 m³ = 1 000 000 cm³ ; 720 / 1 000 000", "<b>0,00072 g/cm³</b>"],
    ["S3-4, ex. 6 (substance 3)", "7,14 / 1", "<b>7,14 g/cm³</b>"],
    ["Feuille ex. 2", "cube en étain : V = 15 · 15 · 15 = 3375 cm³ ; 24 600 / 3375", "<b>≈ 7,29 g/cm³</b>"]]) },
  { t:"pause", q:"Ex. 4 : 178,4 kg pour 20 dm³. Que fais-tu avant de diviser ?", a:"Je convertis : 178 400 g et 20 000 cm³. Puis 178 400 / 20 000 = 8,92 g/cm³.", s:"exercices S3-4, ex. 4 · " + CAH },
  { t:"p", s:"exercices S3-4, ex. 4 · " + CAH, h:"Ex. 4 : 8,92 g/cm³ et 19,3 g/cm³ : <b>ce ne sont pas les mêmes matières</b>, puisque chaque substance a sa propre masse volumique." },
  { t:"h3", h:"Comparer sans calculer (S3-4, ex. 5)" },
  { t:"p", s:"exercices S3-4, ex. 5 · " + CAH, h:"Objets 1 et 2 : même volume, mais l'objet 2 a plus de masse → <b>ρ2 > ρ1</b>. Objets 1 et 3 : même masse, mais l'objet 3 a plus de volume → <b>ρ1 > ρ3</b>. Donc <b>ρ2 > ρ1 > ρ3</b> : les 3 substances sont différentes." },
  { t:"h3", h:"Quand la masse ou le volume change (ex. 2)" },
  { t:"html", s:EX2, h:tbl(["Situation", "Masse", "Volume", "ρ"], [["On comprime l'air d'une pompe à vélo", "ne change pas", "diminue", "<b>augmente</b>"], ["On donne des coups de pompe au ballon de basket", "augmente", "ne change pas", "<b>augmente</b>"], ["On chauffe une boule de fer", "ne change pas", "augmente", "<b>diminue</b>"]]) },
  { t:"pause", q:"On chauffe une boule de fer : que devient sa masse volumique ?", a:"Elle diminue : la masse ne change pas, le volume augmente.", s:EX2 },
  { t:"tip", h:"Phrase-modèle : « ρ = m / V = 378 / 36 = 10,5 g/cm³. » Écris toujours la formule, puis le calcul avec les nombres, puis le résultat avec son unité." },
  { t:"see", ids:["O1","O13","O10","O11"] },
  { t:"src", h:"Exercices S3-4 et S3-5 · ton cahier · feuille ex. 2 · exercices, ex. 2" },
]},

/* ---------------- O10 ---------------- */
{ id:"O10", ch:"C", titre:"Calculer le volume : V = m / ρ", court:"Masse et substance connues : on divise la masse par ρ",
  obj:"Calculer le volume d'un objet de masse et de substance connues (Exercices).",
  pre:[{ q:"Martin : 308 g d'argent (ρ = 10,5 g/cm³). Quel calcul fais-tu pour le volume ?", a:"V = m / ρ = 308 / 10,5 ≈ 29,33 cm³.", s:FE1 + "1" }],
  blank:{ consigne:"Écris la formule du volume et refais les trois exemples.", points:["V = m / ρ", "Martin : 308 / 10,5 ≈ 29,33 cm³", "50 g d'huile (ρ = 0,88 g/cm³) : 50 / 0,88 ≈ 56,82 cm³", "Ton corps (50 kg, ρ ≈ 1 kg/dm³) : 50 dm³"], s:FE1 + "1 · " + CAH + ", ex. 7 et 8" },
  blocks:[
  { t:"html", s:"Notes de la feuille d'objectifs", h:rdef("Formule", "<b>V = m / ρ</b>", "Feuille d'objectifs") },
  { t:"html", s:FE1 + "1 · " + CAH + ", ex. 7 b et 8", h:tbl(["Exercice", "Calcul", "Résultat"], [
    ["Feuille ex. 1 (Martin, argent)", "V = 308 / 10,5", "<b>≈ 29,33 cm³</b>"],
    ["S3-5, ex. 7 b (50 g d'huile, ρ = 0,88 g/cm³)", "V = 50 / 0,88", "<b>≈ 56,82 cm³</b>"],
    ["S3-5, ex. 8 (ton corps, 50 kg)", "ρ ≈ ρ eau = 1 kg/L = 1 kg/dm³ ; V = 50 / 1", "<b>50 dm³</b>"]]) },
  { t:"mine", s:CAH + ", ex. 7 b", titre:"Deux détails dans ton ex. 7 b", items:["50 / 0,88 = 56,818… : on arrondit à 56,82 (tu as écrit 56,81).", "L'unité de la masse volumique est g/cm³ (avec un petit 3), pas g/cm²."] },
  { t:"pause", q:"Pourquoi l'ex. 8 donne-t-il directement 50 dm³ pour 50 kg ?", a:"Parce que ρ ≈ 1 kg/dm³ (comme l'eau) : 50 / 1 = 50.", s:CAH + ", ex. 8" },
  { t:"tip", h:"Phrase-modèle : « V = m / ρ = 308 / 10,5 ≈ 29,33 cm³. » Si m est en g et ρ en g/cm³, le volume sort en cm³." },
  { t:"see", ids:["O9","O11"] },
  { t:"src", h:"Feuille ex. 1 · exercices S3-5, ex. 7 et 8 · ton cahier" },
]},

/* ---------------- O11 ---------------- */
{ id:"O11", ch:"C", titre:"Calculer la masse : m = ρ · V", court:"Volume et substance connus : on multiplie",
  obj:"Calculer la masse d'un objet de volume et de substance connus (Exercices).",
  pre:[{ q:"Plaque de cuivre de 75 cm³ (ρ = 8,92 g/cm³) : quel calcul fais-tu pour la masse ?", a:"m = ρ · V = 8,92 · 75 = 669 g.", s:FE1 + "3" }],
  blank:{ consigne:"Écris la formule de la masse et refais les exemples de la plaque de cuivre et du Sagex.", points:["m = ρ · V", "Plaque : V = 10 · 5 · 1,5 = 75 cm³ ; m = 8,92 · 75 = 669 g", "Huile : 0,88 · 20 = 17,6 g", "Sagex : V = 1 100 000 · 3 = 3 300 000 cm³ ; entre 49,5 kg et 66 kg"], s:FE1 + "3 · " + CAH + ", ex. 7 et 9" },
  blocks:[
  { t:"html", s:"Notes de la feuille d'objectifs", h:rdef("Formule", "<b>m = ρ · V</b>", "Feuille d'objectifs") },
  { t:"html", s:FE1 + "3 et 4 · " + CAH + ", ex. 7 a", h:tbl(["Exercice", "Calcul", "Résultat"], [
    ["Feuille ex. 3 (plaque de cuivre, ✓)", "V = 10 · 5 · 1,5 = 75 cm³ ; m = 8,92 · 75", "<b>669 g</b>"],
    ["S3-5, ex. 7 a (20 ml d'huile, ρ = 0,88 g/cm³)", "20 ml = 20 cm³ ; m = 0,88 · 20", "<b>17,6 g</b>"],
    ["Feuille ex. 4 b (on ajoute 15 ml de méthanol)", "m = 0,79 · (50 + 15) = 0,79 · 65", "<b>51,35 g</b>"]]) },
  { t:"h3", h:"Le Sagex du toit (S3-5, ex. 9)" },
  { t:"html", s:CAH + ", ex. 9", h:calc(["A = 110 m² = 11 000 dm² = 1 100 000 cm² ; épaisseur 3 cm", "V = A · h = 1 100 000 · 3 = 3 300 000 cm³", "0,015 ≤ ρ ≤ 0,020 g/cm³", "m1 = 0,015 · 3 300 000 = 49 500 g ; m2 = 0,020 · 3 300 000 = 66 000 g", "<b>49,5 kg ≤ m ≤ 66 kg</b>"]) },
  { t:"pause", q:"Pourquoi la réponse du Sagex est-elle un intervalle (entre 49,5 et 66 kg) ?", a:"Parce que tu as pris deux masses volumiques, 0,015 et 0,020 g/cm³ : une masse pour chacune.", s:CAH + ", ex. 9" },
  { t:"tip", h:"Phrase-modèle : « m = ρ · V = 8,92 · 75 = 669 g. » Contrôle : une grande masse volumique donne une masse plus grande que le nombre de cm³, une petite (moins de 1) une masse plus petite." },
  { t:"see", ids:["O9","O10","O13"] },
  { t:"src", h:"Feuille ex. 3 et 4 · exercices S3-5, ex. 7 et 9 · ton cahier" },
]},

/* ---------------- O12 ---------------- */
{ id:"O12", ch:"L", titre:"Lourd ou dense ?", court:"Lourd : la masse d'un objet · dense : la masse volumique d'une substance",
  obj:"Distinguer le terme « lourd », associé à la masse d'un objet, du terme « dense », associé à la masse volumique d'une substance (Fiche S3-20).",
  pre:[{ q:"Dans le cocktail, l'éthanol (23,5 g) pèse plus que l'eau (22,8 g). Pourquoi est-il au-dessus ?", a:"Parce qu'il est moins dense : 0,79 g/cm³ contre 1 g/cm³ pour l'eau.", s:A1S3 }],
  blank:{ consigne:"Écris les deux phrases du vocabulaire de ta fiche S3-20, puis un exemple du cocktail.", points:["Objets : plus ou moins lourds ou légers, pour comparer leurs masses", "Substance : plus ou moins dense selon que sa masse volumique est plus ou moins grande", "Exemple : le fer du cocktail ne pèse que 0,4 g mais il est au fond, car il est très dense (7,9 g/cm³)"], s:S20 + " · " + A1S3 },
  blocks:[
  { t:"html", s:S20 + ", « Vocabulaire »", h:rdef("Lourd, léger", "S'agissant d'objets (solides, liquides ou gazeux), on dit qu'ils sont plus ou moins <b>lourds ou légers</b> pour comparer leurs <b>masses</b>.", "Fiche S3-20") + rdef("Dense", "S'agissant d'une substance, on dit qu'elle est plus ou moins <b>dense</b> selon que sa <b>masse volumique</b> est plus ou moins grande.", "Fiche S3-20") },
  { t:"p", s:A1S2 + ", « Je retiens »", h:"Ton « Je retiens » de la situation 2 : on dira qu'une substance avec une grande masse volumique est <b>plus dense</b>." },
  { t:"pause", q:"« Plus lourd » compare quelle grandeur ? Et « plus dense » ?", a:"Plus lourd : la masse (d'un objet). Plus dense : la masse volumique (d'une substance).", s:S20 },
  { t:"h3", h:"La preuve par le cocktail" },
  { t:"html", s:A1S3 + ", ton tableau", h:tbl(["Matière", "Masse (g)", "ρ (g/cm³)", "Place"], [["Éthanol", "23,5", "0,79", "au-dessus de l'eau"], ["Eau", "22,8", "1", "sous l'éthanol"], ["Fer", "0,4", "7,9", "tout au fond"], ["Bois", "0,1", "0,4", "tout en haut"]], "L'éthanol est plus lourd que l'eau, mais moins dense : il est au-dessus.") },
  { t:"p", s:A1S3 + ", « Je retiens »", h:"<b>La masse n'influence pas la position des différentes matières</b> : les matières se superposent en fonction de leur masse volumique." },
  { t:"html", s:S20 + ", conclusion", h:rdef("Conclusion du chapitre", "Un des moyens d'identifier une substance pure : <b>en calculant sa masse volumique</b> et en la comparant aux valeurs reportées dans le <b>tableau ressource</b>.", "Fiche S3-20") },
  { t:"tip", h:"Phrase-modèle : « Lourd parle de la masse d'un objet ; dense parle de la masse volumique d'une substance. Un petit morceau de fer est léger, mais le fer est très dense. »" },
  { t:"see", ids:["O1","O15"] },
  { t:"src", h:"Fiche de synthèse S3-20 · activité 1, situations 2 et 3" },
]},

/* ---------------- O13 ---------------- */
{ id:"O13", ch:"U", titre:"Convertir masses, volumes et masses volumiques", court:"kg ↔ g, m³ ↔ dm³ ↔ cm³, kg/L ↔ kg/dm³",
  obj:"Convertir une masse, un volume ou une masse volumique d'une unité en une autre (Exercices et fiches Biceps).",
  pre:[{ q:"1 m³, c'est combien de dm³ ? Et de cm³ ?", a:"1 m³ = 1000 dm³ = 1 000 000 cm³.", s:CAH + ", ex. 6" }, { q:"178,4 kg, c'est combien de grammes ?", a:"178 400 g.", s:CAH + ", ex. 4" }],
  blank:{ consigne:"Écris les conversions de tes exercices pour la masse, le volume et la masse volumique.", points:["178,4 kg = 178 400 g ; 0,714 kg = 714 g ; 24,6 kg = 24 600 g ; 49 500 g = 49,5 kg", "1 m³ = 1000 dm³ = 1 000 000 cm³ ; 1 dm³ = 1000 cm³ ; 20 dm³ = 20 000 cm³", "1 kg/L = 1 kg/dm³ ; 0,72 kg pour 1 m³ = 720 g pour 1 000 000 cm³ = 0,00072 g/cm³"], s:CAH + ", ex. 4, 6, 8, 9 · " + FE1 + "2" },
  blocks:[
  { t:"p", s:CAH + " · " + S19, h:"Pour calculer une masse volumique en g/cm³, il faut la masse <b>en g</b> et le volume <b>en cm³</b>. Tes exercices t'ont fait convertir avant de diviser." },
  { t:"html", s:CAH + ", ex. 4, 6, 9 · " + FE1 + "2", h:tbl(["Grandeur", "Tes conversions"], [["Masse", "178,4 kg = 178 400 g · 0,714 kg = 714 g · 0,72 kg = 720 g · 24,6 kg = 24 600 g · 49 500 g = 49,5 kg · 66 000 g = 66 kg"], ["Volume", "1 dm³ = 1000 cm³ · 1 m³ = 1000 dm³ = 1 000 000 cm³ · 20 dm³ = 20 000 cm³"], ["Masse volumique", "1 kg/L = 1 kg/dm³ (ex. 8) · 0,72 kg dans 1 m³ = 720 g dans 1 000 000 cm³ = 0,00072 g/cm³ (ex. 6)"]]) },
  { t:"pause", q:"20 dm³, c'est combien de cm³ ?", a:"20 000 cm³ (1 dm³ = 1000 cm³).", s:CAH + ", ex. 4" },
  { t:"h3", h:"Fiche Biceps « Unités de volume »" },
  { t:"p", s:BIV, h:"Les 20 conversions de ta fiche sont dans le paquet de ce chapitre, avec les réponses des solutions. Exemples : 505 m³ = 505 000 000 cm³ ; 949 000 cm³ = 949 dm³ ; 486 dm³ = 0,486 m³." },
  { t:"tip", h:"Avant chaque calcul de masse volumique, écris tes unités au-dessus des nombres : g et cm³. Si ce n'est pas le cas, convertis d'abord." },
  { t:"see", ids:["O14","O9"] },
  { t:"src", h:"Ton cahier, ex. 4, 6, 8, 9 · feuille ex. 2 · fiche Biceps « Unités de volume »" },
]},

/* ---------------- O14 ---------------- */
{ id:"O14", ch:"U", titre:"Capacité et volume", court:"1 ml = 1 cm³ · 1 l = 1 dm³",
  obj:"Passer d'une unité de capacité (ml, cl, dl, l, …) à une unité de volume (cm³, dm³, m³, …) et inversement (Exercices et fiches Biceps).",
  pre:[{ q:"1 litre, c'est combien de dm³ ?", a:"1 dm³ = 1 litre.", s:BIC + ", rappel" }],
  blank:{ consigne:"Écris les deux égalités qui relient capacité et volume, puis deux conversions de ta fiche Biceps.", points:["1 ml = 1 cm³", "1 dm³ = 1 litre ; 1 l = 1000 ml = 1000 cm³", "Exemple : 459 dm³ = 459 l = 4,59 hl", "Exemple : 7890 dl = 789 l = 789 dm³ = 789 000 cm³"], s:A1S2 + " · " + BIC + " · " + CAH + ", ex. 6" },
  blocks:[
  { t:"html", s:A1S2 + " · " + BIC, h:rdef("Les deux ponts", "<b>1 ml = 1 cm³</b> et <b>1 dm³ = 1 litre</b>.", "Act. 1 · Biceps") },
  { t:"p", s:CAH + ", ex. 6", h:"Dans ton cahier (ex. 6) : V1 = 1 l = 1 dm³ = 1000 cm³ (1000 ml)." },
  { t:"h3", h:"Fiche Biceps « Unités de volume et de capacité »" },
  { t:"p", s:BIC, h:"La fiche passe toujours par le pont « 1 dm³ = 1 litre ». Par exemple : 967 000 cm³ = 967 dm³ = 967 l = <b>96,7 dal</b> ; 91 400 cl = 914 l = 914 dm³ = <b>0,914 m³</b>. Les 20 conversions sont dans le paquet de ce chapitre." },
  { t:"pause", q:"3930 dl, c'est combien de cm³ ?", a:"3930 dl = 393 l = 393 dm³ = 393 000 cm³.", s:BIC + ", série A, 8" },
  { t:"tip", h:"Méthode de ta fiche : 1. transforme la capacité en litres (ou le volume en dm³) ; 2. passe de l'autre côté avec 1 l = 1 dm³ ; 3. termine dans l'unité demandée." },
  { t:"see", ids:["O13","O4"] },
  { t:"src", h:"Activité 1, situation 2 · fiche Biceps « Unités de volume et de capacité » · ton cahier, ex. 6" },
]},

/* ---------------- O15 ---------------- */
{ id:"O15", ch:"F", titre:"Les liquides en couches", court:"Le plus dense au fond, puis dans l'ordre décroissant",
  obj:"Décrire comment se superposent des liquides non miscibles (Activité 1, situation 3).",
  pre:[{ q:"Glycérine (1,26), eau (1), huile (0,85) : laquelle est tout en bas ?", a:"La glycérine : c'est la plus dense.", s:A1S3 }],
  blank:{ consigne:"Dessine le cylindre du cocktail avec ses 5 liquides, de bas en haut, avec leur masse volumique, puis écris ton « Je retiens ».", points:["De bas en haut : glycérine 1,26 · eau 1 · huile 0,85 · éthanol 0,79 · benzine 0,65", "Les liquides et les solides forment des couches", "La masse n'influence pas la position", "Les matières se superposent en fonction de leur masse volumique : la plus élevée au fond, puis dans l'ordre décroissant"], s:A1S3 },
  blocks:[
  { t:"p", s:A1S3, h:"Ton maître verse différents liquides dans un cylindre gradué (eau, huile, glycérine, éthanol, benzine), puis ajoute des petits morceaux de solides (plastique, acier, bois). Ils se rangent en couches." },
  { t:"svg", k:"cocktail", titre:"Ton cocktail, redessiné", alt:"De bas en haut : glycérine 1,26, eau 1, huile 0,85, éthanol 0,79, benzine 0,65 ; fer au fond, plastique entre l'éthanol et l'huile, bois tout en haut.", s:A1S3 + ", ton dessin" },
  { t:"html", s:A1S3 + ", « Je retiens »", h:rdef("Je retiens", "Les liquides et les solides forment des « couches ». <b>La masse n'influence pas la position</b> des différentes matières. Les matières se superposent <b>en fonction de leur masse volumique</b>. La matière de masse volumique <b>la plus élevée est au fond</b>, puis suivent les autres matières dans <b>l'ordre décroissant</b> de leur masse volumique.", "Ton « Je retiens »") },
  { t:"pause", q:"Éthanol (0,79) et huile (0,85) : lequel est au-dessus ?", a:"L'éthanol : sa masse volumique est plus petite.", s:A1S3 },
  { t:"ex", s:FE1 + "4", items:[["Feuille ex. 4", "50 ml de méthanol (0,79 g/cm³) et 60 ml d'huile (0,82 g/cm³) qui ne se mélangent pas.", "Le méthanol se trouve en haut, l'huile en bas."]] },
  { t:"tip", h:"Phrase-modèle : « Les liquides se superposent selon leur masse volumique : le plus dense au fond, puis les autres dans l'ordre décroissant ; la masse ne compte pas. »" },
  { t:"see", ids:["O12","O16"] },
  { t:"src", h:"Activité 1, situation 3 · feuille ex. 4" },
]},

/* ---------------- O16 ---------------- */
{ id:"O16", ch:"F", titre:"Flotter ou couler", court:"Moins dense que le liquide : au-dessus · plus dense : en dessous",
  obj:"Prédire le comportement d'une substance en fonction de sa masse volumique (flotte, coule, etc.) (Activité 1, situation 3).",
  pre:[{ q:"Pourquoi la glace flotte-t-elle dans l'eau ?", a:"Sa masse volumique (≈ 0,91 kg/L) est plus petite que celle de l'eau (1 kg/L).", s:CAH + ", ex. 10" }],
  blank:{ consigne:"Place le fer, le plastique et le bois dans le cocktail et explique pourquoi la glace flotte.", points:["Fer (7,9) : tout au fond, plus dense que tous les liquides", "Plastique (0,82) : entre l'éthanol (0,79) et l'huile (0,85)", "Bois (0,4) : tout en haut, sur la benzine (0,65)", "Glace : 1 kg pour 1,1 L → ≈ 0,91 kg/L, plus petit que l'eau (1 kg/L) : elle flotte"], s:A1S3 + " · " + CAH + ", ex. 10" },
  blocks:[
  { t:"p", s:A1S3 + ", ton dessin", h:"Les solides se rangent comme les liquides, selon leur masse volumique : chacun s'arrête là où il est <b>plus dense que ce qu'il y a au-dessus</b> et <b>moins dense que ce qu'il y a en dessous</b>." },
  { t:"html", s:A1S3 + ", ton tableau et ton dessin", h:tbl(["Solide", "ρ (g/cm³)", "Où il s'arrête"], [["Fer", "7,9", "tout au fond, sous la glycérine (1,26)"], ["Plastique", "0,82", "entre l'éthanol (0,79) et l'huile (0,85)"], ["Bois", "0,4", "tout en haut, sur la benzine (0,65)"]]) },
  { t:"pause", q:"Le plastique (0,82) coule dans l'éthanol mais flotte sur l'huile. Pourquoi ?", a:"0,82 est plus grand que 0,79 (éthanol) et plus petit que 0,85 (huile).", s:A1S3 },
  { t:"h3", h:"L'eau, une exception (S3-5, ex. 10)" },
  { t:"html", s:CAH + ", ex. 10", h:calc(["Si on congèle 1,0 l d'eau pure, on obtient environ 1,1 l de glace.", "ρ glace = m / V = 1 kg / 1,1 L ≈ 0,91 kg/L ; ρ eau = 1 kg/L", "<b>La masse volumique de la glace est plus petite que celle de l'eau. Cela explique pourquoi la glace flotte dans l'eau.</b>"]) },
  { t:"pause", q:"La masse volumique de la glace est-elle égale, plus grande ou plus petite que celle de l'eau ?", a:"Plus petite (≈ 0,91 kg/L contre 1 kg/L).", s:CAH + ", ex. 10" },
  { t:"tip", h:"Phrase-modèle : « Un objet coule dans un liquide quand sa masse volumique est plus grande que celle du liquide, et il flotte quand elle est plus petite. » Compare toujours deux nombres, celui de l'objet et celui du liquide." },
  { t:"see", ids:["O15","O5","O12"] },
  { t:"src", h:"Activité 1, situation 3 · exercices S3-5, ex. 10 · ton cahier" },
]},
];

const LEXIQUE = [
  { t:"Matière", h:"Toute chose qui pèse.", ref:"O1", lab:"Fiche S3-19", book:true, s:S19 },
  { t:"Masse", h:"Le résultat d'une pesée ; en grammes, kilogrammes ou tonnes.", ref:"O1", lab:"Fiche S3-19", book:true, s:S19 },
  { t:"Volume", h:"L'espace occupé par la matière ; en cm³, m³, millilitres ou litres.", ref:"O1", lab:"Fiche S3-19", book:true, s:S19 },
  { t:"Masse volumique (ρ, rhô)", h:"La masse par unité de volume d'une substance : ρ = m / V, en g/cm³ ou kg/m³.", ref:"O1", lab:"Fiche S3-19", book:true, s:S19 },
  { t:"Proportionnalité", h:"Pour une même substance, un volume 10 fois plus grand a une masse 10 fois plus grande.", ref:"O1", lab:"Fiche S3-19", book:true, s:S19 },
  { t:"Tare", h:"La masse du récipient vide, qu'on soustrait de la masse totale.", ref:"O2", lab:"Ton dossier", s:A1S1 },
  { t:"Capacité", h:"Ce que mesure le cylindre gradué, en ml.", ref:"O3", lab:"Aide-mémoire p. 67", book:true, s:AM67 },
  { t:"Ménisque", h:"La surface du liquide dans le cylindre gradué ; le liquide peut remonter sur les bords.", ref:"O3", lab:"Aide-mémoire p. 68", book:true, s:AM68 },
  { t:"Immersion", h:"Mesure du volume d'un objet irrégulier : V = V final − V initial.", ref:"O8", lab:"Ton dossier", s:A2S2 },
  { t:"Lourd, léger", h:"Pour comparer les masses d'objets.", ref:"O12", lab:"Fiche S3-20", book:true, s:S20 },
  { t:"Dense", h:"Se dit d'une substance selon que sa masse volumique est plus ou moins grande.", ref:"O12", lab:"Fiche S3-20", book:true, s:S20 },
  { t:"Tableau ressource (table)", h:"La liste des masses volumiques des substances courantes, pour identifier une substance.", ref:"O12", lab:"Fiche S3-19", book:true, s:S19 + " · " + S20 },
];

/* ============================================================
   PAQUETS — un paquet par objectif (code = id du chapitre ; 6 et 7 : deux paquets du chapitre O6).
   ============================================================ */
/* réponses numériques : la valeur, avec ou sans l'unité, avec ou sans espace ; écrit en apostrophe ou en espaces */
function nb(v, u, ...autres){
  const out = [];
  [v, ...autres].forEach(x => { const y = x.replace(/['\s]/g, ""); [x, y].forEach(z => { if (u){ out.push(z + " " + u); out.push(z + u); } out.push(z); }); });
  return [...new Set(out)];
}
const NIV3 = ["ne change pas", "diminue", "augmente"];
/* conversions Biceps : la réponse des solutions ; distracteurs = la virgule décalée (erreurs de rang typiques) */
function decale(s, k){
  let [e, d = ""] = s.replace(/\s/g, "").split(","); let neg = "";
  let digits = e + d, pos = e.length + k;
  while (pos <= 0){ digits = "0" + digits; pos++; }
  while (pos > digits.length) digits += "0";
  let ent = digits.slice(0, pos).replace(/^0+(?=\d)/, ""), dec = digits.slice(pos).replace(/0+$/, "");
  return neg + ent + (dec ? "," + dec : "");
}
function conv(de, unite, rep, src, chemin){
  const wrong = [...new Set([decale(rep, 3), decale(rep, -3), decale(rep, 1), decale(rep, -1)])].filter(w => w !== rep).slice(0, 3).map(w => w + " " + unite);
  return { front:`Transforme : ${de} = … ${unite} ?`, back:nb(rep, unite), wrong, ans:`${de} = ${chemin ? chemin + " = " : ""}${rep} ${unite} (solution de la fiche).`, src };
}

const DECKS = [
  { key:"definitions", code:"O1", title:"Volume, masse, masse volumique", src:S19, items:[
    { front:"Selon ta fiche S3-19, comment appelle-t-on toute chose qui pèse ?", back:["de la matière","la matière","matière"], wrong:["de la masse","du volume","une substance dense"], ans:"En physique, on convient de dire que toute chose qui pèse est de la matière.", src:S19 },
    { front:"Comment ta fiche S3-19 définit-elle la masse ?", back:["le résultat d'une pesée","résultat d'une pesée","le resultat d'une pesee"], wrong:["l'espace occupé par la matière","la masse d'1 cm³","la place lue dans un cylindre gradué"], ans:"On appelle masse le résultat d'une pesée.", src:S19 },
    { front:"Dans quelles unités mesure-t-on usuellement la masse ?", back:["en grammes, kilogrammes ou tonnes"], wrong:["en cm³, m³, millilitres ou litres","en g/cm³ ou kg/m³","en degrés (°C)"], mcqOnly:true, ans:"La masse se mesure usuellement en grammes, kilogrammes ou tonnes.", src:S19 },
    { front:"Comment ta fiche S3-19 définit-elle le volume ?", back:["l'espace occupé par la matière","espace occupé par la matière"], wrong:["le résultat d'une pesée","la masse par unité de volume","la masse d'un litre d'eau"], ans:"On appelle volume, l'espace occupé par la matière.", src:S19 },
    { front:"Dans quelles unités mesure-t-on usuellement le volume ?", back:["en cm³, m³, millilitres ou litres"], wrong:["en grammes, kilogrammes ou tonnes","en g/cm³ ou kg/m³","en cm seulement"], mcqOnly:true, ans:"Le volume se mesure usuellement en cm³, m³, millilitres ou litres.", src:S19 },
    { front:"Comment s'appelle le rapport m/V d'une substance ?", back:["la masse volumique","masse volumique"], wrong:["la masse","le volume","la proportionnalité"], ans:"Le rapport m/V représente la masse par unité de volume : il est appelé masse volumique de la substance.", src:S19 },
    { front:"Que représente le rapport m/V d'une substance ?", back:["La masse par unité de volume (la masse d'1 cm³)"], wrong:["Le volume par unité de masse","La masse totale de l'objet","L'espace occupé par l'objet"], mcqOnly:true, ans:"Le rapport m/V représente la masse par unité de volume de la substance considérée : chaque cm³ a la même masse.", src:S19 + " · " + A1S2 },
    { front:"Par quelle lettre note-t-on la masse volumique, et comment se prononce-t-elle ?", back:["ρ, prononcée « rhô »"], wrong:["m, prononcée « mu »","V, prononcée « vé »","π, prononcée « pi »"], mcqOnly:true, ans:"La masse volumique d'une substance est notée ρ (et prononcée rhô).", src:S19 },
    { front:"Quelle est la formule de la masse volumique ?", back:["ρ = m / V"], opts:["ρ = m / V","ρ = V / m","ρ = m · V"], keepOrder:true, ans:"Masse volumique = masse / volume, ou ρ = m / V.", src:S19 },
    { front:"Trois échantillons d'une même substance : 2,7 g pour 1 cm³, 27 g pour 10 cm³, 13,5 g pour 5 cm³. Quelle est leur masse volumique ?", back:nb("2,7","g/cm³"), wrong:["27 g/cm³","13,5 g/cm³","0,37 g/cm³"], ans:"2,7 / 1 = 27 / 10 = 13,5 / 5 = 2,7 g/cm³ : les rapports m/V ont la même valeur.", src:S19 },
    { front:"Un échantillon de la même substance qu'un autre a un volume 10 fois plus grand : que vaut sa masse ?", back:["10 fois plus grande"], opts:["la même","10 fois plus grande","10 fois plus petite"], keepOrder:true, ans:"Il y a proportionnalité entre la masse et le volume : un volume 10 fois plus grand a nécessairement une masse 10 fois plus grande.", src:S19 },
    { front:"Comment s'appelle le lien entre la masse et le volume d'une même substance ?", back:["la proportionnalité","proportionnalité"], wrong:["la masse volumique","la densité","la superposition"], ans:"Pour une substance donnée, il y a proportionnalité entre la masse et le volume.", src:S19 },
    { front:"Pourquoi peut-on identifier une substance par sa masse volumique ?", back:["Chaque substance a une masse volumique qui lui est propre"], wrong:["Toutes les substances ont la même masse volumique","La masse volumique dépend de la taille de l'objet","La masse volumique dépend de la forme de l'objet"], mcqOnly:true, ans:"Chaque substance ayant une masse volumique qui lui est propre, une substance peut donc être identifiée par sa masse volumique.", src:S19 },
    { front:"Dans quelles unités les tables donnent-elles généralement la masse volumique ?", back:["en g/cm³ ou en kg/m³"], wrong:["en g ou en kg","en cm³ ou en m³","en ml ou en litres"], mcqOnly:true, ans:"Les masses volumiques sont répertoriées dans les tables, généralement en g/cm³ ou en kg/m³.", src:S19 + " · " + A1S2 + ", « Je retiens »" },
    { front:"Un gros et un petit morceau de la même substance ont-ils la même masse volumique ?", back:["Oui"], opts:["Oui","Non, le gros en a une plus grande","Non, le petit en a une plus grande"], keepOrder:true, ans:"Pour une substance donnée, chaque cm³ a la même masse, que l'échantillon soit grand ou petit.", src:S19 },
  ]},
  { key:"balance", code:"O2", title:"La balance et la tare", src:A1S1 + " · " + EX11, items:[
    { front:"Comment appelle-t-on la masse du cylindre vide qu'on pèse en premier ?", back:["la tare","tare"], wrong:["la masse totale","la masse volumique","le ménisque"], ans:"Peser le cylindre gradué vide (= tare).", src:A1S1 },
    { front:"Comment obtient-on la masse du liquide seul ?", back:["masse totale − tare"], wrong:["masse totale + tare","masse totale : tare","tare − masse totale"], mcqOnly:true, ans:"On soustrait les masses : m = m totale − tare.", src:A1S1 + " · " + A1S2 },
    { front:"Tare 135,5 g ; cylindre avec 100 ml d'eau 234,3 g. Quelle est la masse des 100 ml d'eau ?", back:nb("98,8","g"), wrong:["369,8 g","234,3 g","135,5 g"], ans:"234,3 − 135,5 = 98,8 g.", src:A1S1 },
    { front:"Ex. 11 : cylindre vide 173,6 g, avec le liquide 230,0 g. Quelle est la masse du liquide ?", back:nb("56,4","g"), wrong:["230 g","403,6 g","173,6 g"], ans:"230,0 − 173,6 = 56,4 g. « Le liquide a une masse de 230,0 g » est donc faux.", src:EX11 },
    { front:"Ex. 11 : avec le liquide 230,0 g, avec le liquide et le caillou 297,5 g. Quelle est la masse du caillou ?", back:nb("67,5","g"), wrong:["62,5 g","297,5 g","123,9 g"], ans:"297,5 − 230,0 = 67,5 g (et pas 62,5 g).", src:EX11 },
    { front:"Ex. 11 : pourquoi « le liquide a une masse de 230,0 g » est-il faux ?", back:["230,0 g, c'est le cylindre avec le liquide : il faut enlever la masse du cylindre vide"], wrong:["Parce que la balance est mal réglée","Parce que 230,0 g est la masse du caillou","Parce qu'il faut ajouter la masse du cylindre"], mcqOnly:true, ans:"La balance pèse le cylindre et le liquide : m liquide = 230,0 − 173,6 = 56,4 g.", src:EX11 },
    { front:"Avec quel instrument Martin trouve-t-il la masse de son objet en argent ?", back:["une balance","balance","avec une balance"], wrong:["un cylindre gradué","une règle","un thermomètre"], ans:"Masse : pesée de l'objet avec une balance.", src:FE1 + "1" },
  ]},
  { key:"graduation", code:"O3", title:"Lire une graduation", src:AM67 + " · " + AM68, items:[
    { front:"Que mesure un cylindre gradué ?", back:["une capacité","capacité","la capacité"], wrong:["une longueur","une température","une masse"], ans:"Le cylindre gradué mesure une capacité (en ml).", src:AM67 },
    { front:"Dans quelle unité lit-on un cylindre gradué ?", back:["en ml","ml","millilitre","le millilitre","en millilitres"], wrong:["en cm","en °C","en g"], ans:"Unité de mesure du cylindre gradué : ml.", src:AM67 },
    { front:"Avec quelle précision un cylindre gradué mesure-t-il en général ?", back:["au millilitre","au millilitre près"], wrong:["au litre","au gramme","au centimètre"], ans:"Un cylindre gradué permet de mesurer une capacité avec une précision en général au millilitre.", src:AM68 },
    { front:"Quel instrument mesure une longueur, et dans quelle unité ?", back:["la règle, en cm"], wrong:["le cylindre gradué, en ml","le thermomètre, en °C","la balance, en g"], mcqOnly:true, ans:"Règle → longueur → cm.", src:AM67 },
    { front:"Quel instrument mesure une température, et dans quelle unité ?", back:["le thermomètre, en °C"], wrong:["la règle, en cm","le cylindre gradué, en ml","la balance, en kg"], mcqOnly:true, ans:"Thermomètre → température → °C.", src:AM67 },
    { front:"Pour lire une graduation, quelle est la première étape ?", back:["Choisir 2 graduations"], wrong:["Calculer la valeur d'un intervalle","Compter le nombre d'intervalles","Calculer la valeur"], mcqOnly:true, ans:"1. Choisir 2 graduations (exemple : 30 et 40).", src:AM67 },
    { front:"Après avoir choisi 2 graduations, que calcule-t-on ?", back:["La différence entre les 2 graduations"], wrong:["La somme des 2 graduations","Le produit des 2 graduations","La moitié de la plus grande"], mcqOnly:true, ans:"2. Calculer la différence entre les 2 graduations : 40 − 30 = 10.", src:AM67 },
    { front:"Entre 30 et 40, on compte 5 intervalles : combien vaut un intervalle ?", back:nb("2"), wrong:["5","10","1"], ans:"4. Calculer la valeur d'un intervalle : 10 : 5 = 2.", src:AM67 },
    { front:"Le liquide est 2 intervalles au-dessus de 30, et un intervalle vaut 2 : quelle valeur lis-tu ?", back:nb("34"), wrong:["32","36","40"], ans:"5. Calculer la valeur : 30 + 2 · 2 = 34.", src:AM67 },
    { front:"Avant de lire, sur quoi pose-t-on le cylindre gradué ?", back:["sur un support horizontal","un support horizontal","support horizontal"], wrong:["dans la main","sur un support penché","sur la balance"], ans:"1. Poser le cylindre gradué sur un support horizontal.", src:AM68 },
    { front:"Avec quoi termine-t-on le remplissage pour être plus précis ?", back:["une pipette","pipette","avec une pipette"], wrong:["un entonnoir","une balance","une règle"], ans:"Si nécessaire, utiliser une pipette à la fin du remplissage pour être plus précis.", src:AM68 },
    { front:"Où doit être ton œil pour lire la valeur ?", back:["à hauteur du liquide"], wrong:["au-dessus du cylindre","sous le cylindre","en haut des graduations"], mcqOnly:true, ans:"3. Se placer à hauteur du liquide et lire la valeur.", src:AM68 },
    { front:"Comment s'appelle la surface du liquide dans le cylindre gradué ?", back:["le ménisque","ménisque"], wrong:["la tare","la graduation","l'intervalle"], ans:"Sur le dessin de l'aide-mémoire, la surface du liquide est le ménisque.", src:AM68 },
    { front:"Quel piège l'aide-mémoire signale-t-il quand on lit un cylindre gradué ?", back:["Le liquide peut parfois remonter sur les bords"], wrong:["Le cylindre peut se vider tout seul","Les graduations changent avec la température","Le liquide pèse plus qu'il n'en a l'air"], mcqOnly:true, ans:"ATTENTION : le liquide peut parfois remonter sur les bords.", src:AM68 },
  ]},
  { key:"liquide", code:"O4", title:"La masse volumique d'un liquide", src:A1S2, items:[
    { front:"1 ml, c'est combien de cm³ ?", back:nb("1","cm³","1 cm³"), wrong:["10 cm³","1000 cm³","0,001 cm³"], ans:"1 ml = 1 cm³.", src:A1S2 },
    { front:"Quel protocole donne la masse volumique d'un liquide ?", back:["Peser le cylindre vide, y verser un volume connu, peser, soustraire la tare, diviser la masse par le volume"], wrong:["Peser le liquide avec le cylindre et diviser par le volume","Mesurer le volume à la règle et le multiplier par la masse","Plonger le liquide dans l'eau et lire la graduation"], mcqOnly:true, ans:"Tare, volume, masse totale ; m = m totale − tare ; ρ = m / V.", src:A1S2 },
    { front:"Essai 1 : 100 ml de liquide ont une masse de 121,3 g. Quelle est sa masse volumique ?", back:nb("1,213","g/cm³","1,21"), wrong:["121,3 g/cm³","0,82 g/cm³","12,13 g/cm³"], ans:"ρ = m / V = 121,3 / 100 = 1,213 g/cm³.", src:A1S2 + ", essai 1" },
    { front:"Essai 2 : 70 ml de liquide ont une masse de 85 g. Quelle est sa masse volumique ?", back:nb("1,214","g/cm³","1,21"), wrong:["0,82 g/cm³","5950 g/cm³","1,5 g/cm³"], ans:"ρ = 85 / 70 ≈ 1,214 g/cm³ : presque comme l'essai 1, c'est le même liquide.", src:A1S2 + ", essai 2" },
    { front:"Éthanol : 74,4 g pour 94 cm³. Quelle masse volumique trouve-t-on ?", back:nb("0,79","g/cm³"), wrong:["1,26 g/cm³","7,9 g/cm³","0,85 g/cm³"], ans:"74,4 / 94 ≈ 0,79 g/cm³, comme la table (0,79).", src:A1S2 + ", tableau" },
    { front:"Huile de tournesol : 17 g pour 20 cm³. Quelle masse volumique trouve-t-on ?", back:nb("0,85","g/cm³"), wrong:["1,18 g/cm³","3 g/cm³","0,79 g/cm³"], ans:"17 / 20 = 0,85 g/cm³, comme la table (0,85).", src:A1S2 + ", tableau" },
    { front:"Glycérine : 90 g pour 75 cm³. Quelle masse volumique trouve-t-on ?", back:nb("1,2","g/cm³"), wrong:["0,83 g/cm³","15 g/cm³","6750 g/cm³"], ans:"90 / 75 = 1,2 g/cm³ (la table donne 1,26).", src:A1S2 + ", tableau" },
    { front:"Feuille ex. 4 : 50 ml de méthanol ont une masse de 39,5 g. Quelle est sa masse volumique ?", back:nb("0,79","g/cm³"), wrong:["1,27 g/cm³","7,9 g/cm³","0,82 g/cm³"], ans:"ρ = 39,5 / 50 = 0,79 g/cm³.", src:FE1 + "4" },
    { front:"Feuille ex. 4 : 60 ml d'huile ont une masse de 49,2 g. Quelle est sa masse volumique ?", back:nb("0,82","g/cm³"), wrong:["1,22 g/cm³","0,79 g/cm³","8,2 g/cm³"], ans:"ρ = 49,2 / 60 = 0,82 g/cm³.", src:FE1 + "4" },
    { front:"Ex. 11 : le liquide inconnu a une masse de 56,4 g pour 50 ml. Quelle est sa masse volumique ?", back:nb("1,13","g/cm³","1,128"), wrong:["0,89 g/cm³","1 g/cm³","2,7 g/cm³"], ans:"ρ = m / V = 56,4 / 50 ≈ 1,13 g/cm³.", src:EX11 + ", b)" },
    { front:"Ex. 11 : le liquide inconnu a 1,13 g/cm³. Est-ce de l'eau ?", back:["Non, car l'eau a 1 g/cm³"], opts:["Oui, c'est presque 1","Non, car l'eau a 1 g/cm³"], keepOrder:true, ans:"ρ = 1,13 g/cm³ : ce n'est donc pas de l'eau (ρ eau = 1 g/cm³).", src:EX11 + ", b)" },
  ]},
  { key:"eau", code:"O5", title:"Un litre d'eau", src:A1S1, items:[
    { front:"Combien pèse 1 litre d'eau ?", back:nb("1","kg","1 kilogramme","1000 g"), wrong:["100 g","10 kg","1 g"], ans:"1 litre d'eau pèse 1 kg.", src:A1S1 + ", « Je retiens »" },
    { front:"Quelle est la masse volumique de l'eau en g/cm³ ?", back:nb("1","g/cm³"), wrong:["0,79 g/cm³","1,26 g/cm³","10 g/cm³"], ans:"Eau liquide : 1 g/cm³.", src:S19 + ", table · " + EX11 },
    { front:"Quelle est la masse volumique de l'eau en kg/L ?", back:nb("1","kg/L","1 kg/l"), wrong:["1000 kg/L","0,001 kg/L","10 kg/L"], ans:"ρ eau = 1 kg/L.", src:CAH + ", ex. 8 et 10" },
    { front:"1 kg/L, c'est combien de kg/dm³ ?", back:nb("1","kg/dm³"), wrong:["1000 kg/dm³","0,001 kg/dm³","10 kg/dm³"], ans:"1 L = 1 dm³, donc 1 kg/L = 1 kg/dm³.", src:CAH + ", ex. 8" },
    { front:"Quelle est la masse d'1 cm³ d'eau ?", back:nb("1","g"), wrong:["1 kg","0,1 g","10 g"], ans:"ρ eau = 1 g/cm³ : 1 cm³ d'eau a une masse de 1 g.", src:S19 },
    { front:"En quelle année le kilogramme a-t-il été défini comme la masse d'un litre d'eau ?", back:nb("1795","","en 1795"), wrong:["1789","1859","1905"], ans:"En réalité, le kilogramme a été défini en 1795 comme la masse d'un litre d'eau à 4 °C.", src:A1S1 + ", « Je retiens »" },
    { front:"À quelle température était l'eau dans la définition du kilogramme de 1795 ?", back:nb("4","°C","4 degrés"), wrong:["0 °C","20 °C","100 °C"], ans:"La masse d'un litre d'eau à 4 °C.", src:A1S1 + ", « Je retiens »" },
    { front:"Ton groupe a mesuré 98,8 g pour 100 ml d'eau. Quelle masse pour 1 litre ?", back:nb("988","g"), wrong:["9,88 g","98,8 g","9880 g"], ans:"m 1 L = m 100 ml · 10 = 98,8 · 10 = 988 g.", src:A1S1 },
    { front:"Pour passer de la masse de 100 ml à celle de 1000 ml, par combien multiplie-t-on ?", back:nb("10","","par 10","par dix","dix"), wrong:["100","1000","2"], ans:"En multipliant par dix, on obtient la masse de 1000 ml = 1 L d'eau.", src:A1S1 },
  ]},
  { key:"geometrique", code:"O6", title:"Obj. 6 · Solide géométrique", src:A2S1, items:[
    { front:"Quelles sont les 4 étapes de ton protocole pour un solide géométrique ?", back:["Mesurer à la règle, calculer le volume avec une formule, peser, calculer ρ = m / V"], wrong:["Peser, plonger dans l'eau, lire la graduation, multiplier","Mesurer à la règle, peser, multiplier la masse par les mesures","Plonger dans l'eau, peser, calculer V = m · ρ"], mcqOnly:true, ans:"Prendre les mesures de l'objet à la règle, calculer le volume à l'aide d'une formule mathématique, peser l'objet, calculer ρ = m / V.", src:A2S1 },
    { front:"Avec quel instrument prend-on les mesures d'un solide géométrique ?", back:["une règle","règle","la règle","à la règle"], wrong:["un cylindre gradué","un thermomètre","une pipette"], ans:"Prendre les mesures de l'objet à la règle.", src:A2S1 },
    { front:"Ton cylindre : 248,6 g pour 87,47 cm³. Quelle est sa masse volumique ?", back:nb("2,84","g/cm³","2,8"), wrong:["0,35 g/cm³","21 745 g/cm³","28,4 g/cm³"], ans:"ρ = m / V = 248,6 / 87,47 ≈ 2,84 g/cm³.", src:A2S1 },
    { front:"Ton cylindre a ρ ≈ 2,84 g/cm³ ; la table donne 2,7 g/cm³ pour l'aluminium. De quoi est-il fait ?", back:["d'aluminium","aluminium","en aluminium","de l'aluminium"], wrong:["d'acier","de zinc","de fer"], ans:"C'est de l'aluminium (ρ = 2,7 g/cm³) : corrigé ✓.", src:A2S1 },
    { front:"Ton parallélépipède : 250,6 g pour 32 cm³. Quelle est sa masse volumique ?", back:nb("7,83","g/cm³","7,8"), wrong:["0,13 g/cm³","8019 g/cm³","78,3 g/cm³"], ans:"ρ = 250,6 / 32 ≈ 7,83 g/cm³.", src:A2S1 },
    { front:"Ton parallélépipède a ρ ≈ 7,83 g/cm³ : de quoi as-tu conclu qu'il était fait ?", back:["d'acier","acier","en acier","de l'acier"], wrong:["d'aluminium","d'argent","de cuivre"], ans:"Il s'agit d'un objet en acier : corrigé ✓.", src:A2S1 },
    { front:"Feuille ex. 5 : un cylindre de 525 g a un volume de 66,75 cm³. Quelle est sa masse volumique ?", back:nb("7,86","g/cm³"), wrong:["0,13 g/cm³","7,14 g/cm³","35 044 g/cm³"], ans:"ρ = m / V = 525 / 66,75 ≈ 7,86 g/cm³.", src:FE1 + "5" },
    { front:"Le cylindre d'Edmond a ρ ≈ 7,86 g/cm³. Fer (7,86 g/cm³) ou zinc (7,14 g/cm³) ?", back:["en fer","fer","le fer","de fer"], opts:["en fer","en zinc"], keepOrder:true, ans:"7,86 g/cm³ = ρ fer : il s'agit d'un cylindre en fer.", src:FE1 + "5" },
  ]},
  { key:"volumes", code:"O6", title:"Obj. 7 · Volume du cube, du parallélépipède, du cylindre", src:A2S1 + " · " + FE1 + "2, 3, 5", items:[
    { front:"Quelle formule donne le volume d'un parallélépipède rectangle ?", back:["V = L · l · h","L · l · h","V = L x l x h"], wrong:["V = π · r² · h","V = L + l + h","V = m / ρ"], ans:"V = L · l · h.", src:A2S1 + " · " + FE1 + "3" },
    { front:"Quelle formule donne le volume d'un cylindre ?", back:["V = π · r² · h","π · r² · h","V = pi · r² · h"], wrong:["V = L · l · h","V = π · d · h","V = r² · h"], ans:"V = π · r² · h.", src:A2S1 + " · " + FE1 + "5" },
    { front:"Quel est le volume d'un cube de 15 cm d'arête ?", back:nb("3'375","cm³","3375"), wrong:["45 cm³","225 cm³","337,5 cm³"], ans:"V = 15 · 15 · 15 = 3375 cm³.", src:FE1 + "2" },
    { front:"Plaque de cuivre : L = 10 cm, l = 5 cm, h = 1,5 cm. Quel est son volume ?", back:nb("75","cm³"), wrong:["16,5 cm³","50 cm³","750 cm³"], ans:"V = L · l · h = 10 · 5 · 1,5 = 75 cm³.", src:FE1 + "3" },
    { front:"Parallélépipède à base carrée de 1,5 cm de côté et de 16 cm de haut : quel est son volume ?", back:nb("36","cm³"), wrong:["24 cm³","19 cm³","360 cm³"], ans:"V = 1,5 · 1,5 · 16 = 36 cm³.", src:"exercices S3-4, ex. 3 · " + CAH },
    { front:"Parallélépipède de 4,0 cm sur 4,0 cm sur 2,0 cm : quel est son volume ?", back:nb("32","cm³"), wrong:["10 cm³","16 cm³","64 cm³"], ans:"V = L · l · h = 4 · 4 · 2 = 32 cm³.", src:A2S1 },
    { front:"Cylindre de rayon 2,25 cm et de hauteur 5,5 cm : quel est son volume ?", back:nb("87,47","cm³","87,5"), wrong:["38,9 cm³","12,4 cm³","27,8 cm³"], ans:"V = π · r² · h = π · 2,25² · 5,5 ≈ 87,47 cm³.", src:A2S1 },
    { front:"Un cylindre a 3,2 cm de diamètre : quel rayon mets-tu dans la formule ?", back:nb("1,6","cm"), wrong:["3,2 cm","6,4 cm","0,8 cm"], ans:"Le rayon est la moitié du diamètre : 3,2 : 2 = 1,6 cm.", src:FE1 + "5" },
    { front:"Cylindre de 3,2 cm de diamètre et de 8,3 cm de haut : quel est son volume ?", back:nb("66,75","cm³","66,8"), wrong:["267 cm³","26,6 cm³","83,4 cm³"], ans:"V = π · 1,6² · 8,3 ≈ 66,75 cm³ (attention : r = 1,6, pas 3,2).", src:FE1 + "5" },
  ]},
  { key:"immersion", code:"O8", title:"Solide irrégulier : l'immersion", src:A2S2, items:[
    { front:"Comment mesure-t-on le volume d'un objet irrégulier ?", back:["Par immersion : avec le déplacement de l'eau dans un récipient gradué"], wrong:["Avec une règle et une formule","Avec une balance","En le chauffant"], mcqOnly:true, ans:"Volume : déplacement de l'eau dans un récipient gradué (mesure du volume par immersion).", src:FE1 + "1 · " + A2S2 },
    { front:"Comment calcule-t-on le volume de l'objet plongé ?", back:["V = V final − V initial"], opts:["V = V final + V initial","V = V final − V initial","V = V final · V initial"], keepOrder:true, ans:"V objet = V final − V initial.", src:A2S2 + " · " + FE1 + "1" },
    { front:"Dans ton protocole, comment plonges-tu l'objet dans l'eau ?", back:["totalement","complètement","en entier"], wrong:["à moitié","juste la pointe","après l'avoir pesé dans l'eau"], ans:"Plonger l'objet totalement dans l'eau du cylindre gradué et observer l'augmentation de volume.", src:A2S2 },
    { front:"Caillou : l'eau passe de 68 ml à 74 ml. Quel est son volume ?", back:nb("6","cm³","6 ml"), wrong:["142 cm³","74 cm³","68 cm³"], ans:"V caillou = V f − V i = 74 − 68 = 6 cm³.", src:A2S2 },
    { front:"Caillou : 13,5 g pour 6 cm³. Quelle est sa masse volumique ?", back:nb("2,25","g/cm³"), wrong:["81 g/cm³","0,44 g/cm³","7,5 g/cm³"], ans:"ρ = 13,5 / 6 = 2,25 g/cm³.", src:A2S2 },
    { front:"Barre : l'eau passe de 68 ml à 71 ml. Quel est son volume ?", back:nb("3","cm³","3 ml"), wrong:["139 cm³","71 cm³","13 cm³"], ans:"V barre = V f − V i = 71 − 68 = 3 cm³.", src:A2S2 },
    { front:"Barre : 21,4 g pour 3 cm³. Quelle est sa masse volumique ?", back:nb("7,13","g/cm³","7,1"), wrong:["64,2 g/cm³","0,14 g/cm³","2,25 g/cm³"], ans:"ρ = 21,4 / 3 ≈ 7,13 g/cm³.", src:A2S2 },
    { front:"Ta barre a ρ ≈ 7,13 g/cm³ : de quoi as-tu conclu qu'elle était faite ?", back:["de zinc","zinc","du zinc","en zinc"], wrong:["d'aluminium","d'argent","d'acier"], ans:"C'est du zinc (corrigé ✓) ; la feuille ex. 5 donne ρ zinc = 7,14 g/cm³.", src:A2S2 },
    { front:"Ex. 11 : avec le caillou, le niveau passe de 50 ml à 75 ml. Quel est son volume ?", back:nb("25","cm³","25 ml"), wrong:["35 cm³","125 cm³","75 cm³"], ans:"V = 75 − 50 = 25 ml = 25 cm³ (et pas 35 ml).", src:EX11 },
    { front:"Ex. 11 : un caillou de 67,5 g a un volume de 25 cm³. Quelle est sa masse volumique ?", back:nb("2,7","g/cm³"), wrong:["0,37 g/cm³","1687,5 g/cm³","1,13 g/cm³"], ans:"ρ = m / V = 67,5 : 25 = 2,7 g/cm³.", src:EX11 + ", c)" },
    { front:"Qu'as-tu retenu de l'activité 2, situation 2 ?", back:["La technique de mesure du volume par immersion"], wrong:["La formule du volume du cylindre","La masse d'un litre d'eau","L'ordre des couches du cocktail"], mcqOnly:true, ans:"Je retiens : la technique de mesure du volume par immersion.", src:A2S2 + ", « Je retiens »" },
  ]},
  { key:"rho", code:"O9", title:"Calculer ρ = m / V", src:"exercices S3-4 et S3-5 · " + CAH, items:[
    { front:"S3-4, ex. 3 : 378 g pour 36 cm³. Quelle est la masse volumique ?", back:nb("10,5","g/cm³"), wrong:["0,095 g/cm³","13 608 g/cm³","1,05 g/cm³"], ans:"ρ = m / V = 378 / 36 = 10,5 g/cm³.", src:"exercices S3-4, ex. 3 · " + CAH },
    { front:"Une substance a ρ = 10,5 g/cm³ ; la feuille ex. 1 donne ρ argent = 10,5 g/cm³. De quel métal s'agit-il ?", back:["d'argent","argent","de l'argent","en argent"], wrong:["de cuivre","de zinc","de fer"], ans:"10,5 g/cm³ = ρ argent : c'est de l'argent.", src:"exercices S3-4, ex. 3 · " + FE1 + "1" },
    { front:"S3-4, ex. 4 : 178,4 kg pour 20 dm³. Que convertis-tu avant de diviser ?", back:["178 400 g et 20 000 cm³"], wrong:["178,4 g et 20 cm³","178 400 g et 20 cm³","0,1784 g et 0,02 cm³"], mcqOnly:true, ans:"m = 178,4 kg = 178 400 g ; V = 20 dm³ = 20 000 cm³.", src:"exercices S3-4, ex. 4 · " + CAH },
    { front:"S3-4, ex. 4 : 178 400 g pour 20 000 cm³. Quelle est la masse volumique ?", back:nb("8,92","g/cm³"), wrong:["0,112 g/cm³","89,2 g/cm³","0,892 g/cm³"], ans:"ρ1 = 178 400 / 20 000 = 8,92 g/cm³.", src:"exercices S3-4, ex. 4 · " + CAH },
    { front:"S3-4, ex. 4 : 868,5 g pour 45 cm³. Quelle est la masse volumique ?", back:nb("19,3","g/cm³"), wrong:["0,052 g/cm³","39 082,5 g/cm³","1,93 g/cm³"], ans:"ρ2 = 868,5 : 45 = 19,3 g/cm³.", src:"exercices S3-4, ex. 4 · " + CAH },
    { front:"S3-4, ex. 4 : 8,92 g/cm³ et 19,3 g/cm³. Les deux objets peuvent-ils être du même métal ?", back:["Non : leurs masses volumiques sont différentes"], opts:["Oui : ce sont deux métaux","Non : leurs masses volumiques sont différentes"], keepOrder:true, ans:"Ce ne sont pas les mêmes matières : chaque substance a sa propre masse volumique.", src:"exercices S3-4, ex. 4 · " + CAH },
    { front:"Feuille ex. 2 : un cube en étain de 24,6 kg a un volume de 3375 cm³. Quelle est la masse volumique de l'étain ?", back:nb("7,29","g/cm³","7,3"), wrong:["0,0073 g/cm³","137 g/cm³","0,137 g/cm³"], ans:"24,6 kg = 24 600 g ; ρ = 24 600 / 3375 ≈ 7,29 g/cm³ (✓).", src:FE1 + "2" },
    { front:"S3-4, ex. 6 : 1 l pèse 0,714 kg. Quelle est la masse volumique en g/cm³ ?", back:nb("0,714","g/cm³"), wrong:["714 g/cm³","7,14 g/cm³","0,000714 g/cm³"], ans:"m = 714 g ; V = 1 l = 1000 cm³ ; ρ = 714 / 1000 = 0,714 g/cm³.", src:"exercices S3-4, ex. 6 · " + CAH },
    { front:"S3-4, ex. 6 : 1 m³ pèse 0,72 kg. Quelle est la masse volumique en g/cm³ ?", back:nb("0,00072","g/cm³"), wrong:["0,72 g/cm³","720 g/cm³","0,0072 g/cm³"], ans:"m = 720 g ; V = 1 m³ = 1 000 000 cm³ ; ρ = 720 / 1 000 000 = 0,00072 g/cm³.", src:"exercices S3-4, ex. 6 · " + CAH },
    { front:"S3-4, ex. 6 : 1 cm³ pèse 7,14 g. Quelle est la masse volumique ?", back:nb("7,14","g/cm³"), wrong:["0,14 g/cm³","714 g/cm³","1 g/cm³"], ans:"ρ = 7,14 / 1 = 7,14 g/cm³ (la valeur du zinc donnée par la feuille ex. 5).", src:"exercices S3-4, ex. 6 · " + CAH },
    { front:"S3-4, ex. 5 : les objets 1 et 2 ont le même volume, l'objet 2 a plus de masse. Lequel a la plus grande masse volumique ?", back:["l'objet 2"], opts:["l'objet 1","l'objet 2","ils ont la même"], keepOrder:true, ans:"V1 = V2 et m2 > m1, donc ρ2 > ρ1.", src:"exercices S3-4, ex. 5 · " + CAH },
    { front:"S3-4, ex. 5 : les objets 1 et 3 ont la même masse, l'objet 3 a un plus grand volume. Lequel a la plus grande masse volumique ?", back:["l'objet 1"], opts:["l'objet 1","l'objet 3","ils ont la même"], keepOrder:true, ans:"m1 = m3 et V3 > V1, donc ρ1 > ρ3.", src:"exercices S3-4, ex. 5 · " + CAH },
    { front:"S3-4, ex. 5 : deux de ces trois objets peuvent-ils être formés de la même substance ?", back:["Non : ρ2 > ρ1 > ρ3, les 3 substances sont différentes"], wrong:["Oui : les objets 1 et 3, qui ont la même masse","Oui : les objets 1 et 2, qui ont le même volume","On ne peut rien dire sans calculer"], mcqOnly:true, ans:"ρ2 > ρ1 > ρ3 : les 3 substances sont différentes.", src:"exercices S3-4, ex. 5 · " + CAH },
    { front:"On comprime l'air d'une pompe à vélo : que devient sa masse ?", back:["ne change pas"], opts:NIV3, keepOrder:true, ans:"Masse : ne change pas ; volume : diminue ; masse volumique : augmente.", src:EX2 + ", 1re situation" },
    { front:"On comprime l'air d'une pompe à vélo : que devient sa masse volumique ?", back:["augmente"], opts:NIV3, keepOrder:true, ans:"La même masse dans un volume plus petit : la masse volumique augmente.", src:EX2 + ", 1re situation" },
    { front:"On donne une quinzaine de coups de pompe à un ballon de basket : que devient la masse de l'air dedans ?", back:["augmente"], opts:NIV3, keepOrder:true, ans:"Masse : augmente ; volume : ne change pas ; masse volumique : augmente.", src:EX2 + ", 2e situation" },
    { front:"Ballon de basket regonflé : que devient la masse volumique de l'air dedans ?", back:["augmente"], opts:NIV3, keepOrder:true, ans:"Plus de masse dans le même volume : la masse volumique augmente.", src:EX2 + ", 2e situation" },
    { front:"On chauffe une boule de fer : que devient son volume ?", back:["augmente"], opts:NIV3, keepOrder:true, ans:"Masse : ne change pas ; volume : augmente ; masse volumique : diminue.", src:EX2 + ", 3e situation" },
    { front:"On chauffe une boule de fer : que devient sa masse volumique ?", back:["diminue"], opts:NIV3, keepOrder:true, ans:"La même masse dans un volume plus grand : la masse volumique diminue.", src:EX2 + ", 3e situation" },
  ]},
  { key:"volume", code:"O10", title:"Calculer V = m / ρ", src:FE1 + "1 · " + CAH, items:[
    { front:"Quelle formule donne le volume d'un objet de masse et de substance connues ?", back:["V = m / ρ"], opts:["V = m / ρ","V = ρ / m","V = m · ρ"], keepOrder:true, ans:"V = m / ρ (notes de la feuille d'objectifs, objectif 10).", src:"feuille d'objectifs" },
    { front:"Martin : son objet en argent (ρ = 10,5 g/cm³) a une masse de 308 g. Quel est son volume ?", back:nb("29,33","cm³","29,3"), wrong:["3234 cm³","0,034 cm³","293,3 cm³"], ans:"V = m / ρ = 308 / 10,5 ≈ 29,33 cm³.", src:FE1 + "1" },
    { front:"S3-5, ex. 7 b : 50 g d'huile (ρ = 0,88 g/cm³). Quel volume occupent-ils ?", back:nb("56,82","cm³","56,8","56,81"), wrong:["44 cm³","0,0176 cm³","5,68 cm³"], ans:"V = m / ρ = 50 / 0,88 ≈ 56,82 cm³.", src:"exercices S3-5, ex. 7 b · " + CAH },
    { front:"S3-5, ex. 8 : ton corps a ρ ≈ 1 kg/dm³ (comme l'eau). Pour 50 kg, quel volume en dm³ ?", back:nb("50","dm³"), wrong:["0,02 dm³","500 dm³","5 dm³"], ans:"V = m / ρ = 50 kg / 1 kg/dm³ = 50 dm³.", src:"exercices S3-5, ex. 8 · " + CAH },
    { front:"Si m est en g et ρ en g/cm³, dans quelle unité sort le volume V = m / ρ ?", back:["en cm³","cm³","cm3"], wrong:["en g","en g/cm³","en kg"], ans:"g divisés par g/cm³ donnent des cm³ (ex. de Martin : 29,33 cm³).", src:FE1 + "1" },
  ]},
  { key:"masse", code:"O11", title:"Calculer m = ρ · V", src:FE1 + "3 · " + CAH, items:[
    { front:"Quelle formule donne la masse d'un objet de volume et de substance connus ?", back:["m = ρ · V"], opts:["m = ρ · V","m = ρ / V","m = V / ρ"], keepOrder:true, ans:"m = ρ · V (notes de la feuille d'objectifs, objectif 11).", src:"feuille d'objectifs" },
    { front:"Plaque de cuivre de 75 cm³ (ρ = 8,92 g/cm³) : quelle est sa masse ?", back:nb("669","g"), wrong:["8,41 g","0,119 g","66,9 g"], ans:"m = ρ · V = 8,92 · 75 = 669 g (✓).", src:FE1 + "3" },
    { front:"S3-5, ex. 7 a : combien pèsent 20 ml d'huile (ρ = 0,88 g/cm³) ?", back:nb("17,6","g"), wrong:["22,7 g","0,044 g","176 g"], ans:"20 ml = 20 cm³ ; m = ρ · V = 0,88 · 20 = 17,6 g.", src:"exercices S3-5, ex. 7 a · " + CAH },
    { front:"Feuille ex. 4 : on a 50 ml de méthanol (0,79 g/cm³) et on en ajoute 15 ml. Quelle est la masse totale de méthanol ?", back:nb("51,35","g"), wrong:["39,5 g","11,85 g","82,3 g"], ans:"m = ρ · V = 0,79 · (50 + 15) = 0,79 · 65 = 51,35 g.", src:FE1 + "4 b" },
    { front:"S3-5, ex. 9 : le Sagex a un volume de 3 300 000 cm³ et ρ = 0,015 g/cm³. Quelle masse ?", back:nb("49 500","g","49,5 kg","49500 g"), wrong:["220 000 000 g","4950 g","495 g"], ans:"m1 = 0,015 · 3 300 000 = 49 500 g = 49,5 kg.", src:"exercices S3-5, ex. 9 · " + CAH },
    { front:"S3-5, ex. 9 : quel est le volume de Sagex pour 110 m² (= 1 100 000 cm²) et 3 cm d'épaisseur ?", back:nb("3 300 000","cm³"), wrong:["330 cm³","1 100 003 cm³","366 667 cm³"], ans:"V = A · h = 1 100 000 · 3 = 3 300 000 cm³.", src:"exercices S3-5, ex. 9 · " + CAH },
    { front:"S3-5, ex. 9 : entre quelles masses se trouve le Sagex du toit (ρ entre 0,015 et 0,020 g/cm³) ?", back:["entre 49,5 kg et 66 kg"], wrong:["entre 0,015 kg et 0,020 kg","entre 495 kg et 660 kg","entre 4,95 kg et 6,6 kg"], mcqOnly:true, ans:"m1 = 49 500 g, m2 = 66 000 g : 49,5 kg ≤ m ≤ 66 kg.", src:"exercices S3-5, ex. 9 · " + CAH },
  ]},
  { key:"dense", code:"O12", title:"Lourd ou dense ?", src:S20, items:[
    { front:"Pour comparer les masses de deux objets, quels mots utilise-t-on ?", back:["lourd ou léger","lourds ou légers"], wrong:["dense ou peu dense","grand ou petit","plein ou vide"], ans:"S'agissant d'objets, on dit qu'ils sont plus ou moins lourds ou légers pour comparer leurs masses.", src:S20 },
    { front:"Quel mot utilise-t-on pour une substance selon que sa masse volumique est plus ou moins grande ?", back:["dense","plus ou moins dense"], wrong:["lourde","grosse","pesante"], ans:"S'agissant d'une substance, on dit qu'elle est plus ou moins dense selon que sa masse volumique est plus ou moins grande.", src:S20 },
    { front:"« Plus lourd » compare quelle grandeur ?", back:["la masse (d'un objet)"], opts:["la masse (d'un objet)","la masse volumique (d'une substance)","le volume"], keepOrder:true, ans:"Lourd : associé à la masse d'un objet.", src:S20 + " · feuille d'objectifs" },
    { front:"« Plus dense » compare quelle grandeur ?", back:["la masse volumique (d'une substance)"], opts:["la masse (d'un objet)","la masse volumique (d'une substance)","le volume"], keepOrder:true, ans:"Dense : associé à la masse volumique d'une substance.", src:S20 + " · feuille d'objectifs" },
    { front:"Comment dit-on d'une substance qui a une grande masse volumique ?", back:["qu'elle est plus dense","plus dense","dense"], wrong:["qu'elle est plus lourde","qu'elle est plus grosse","qu'elle est plus légère"], ans:"On dira qu'une substance avec une grande masse volumique est plus dense.", src:A1S2 + ", « Je retiens »" },
    { front:"Dans le cocktail, l'éthanol (23,5 g) est au-dessus de l'eau (22,8 g). Pourquoi ?", back:["Il est moins dense : 0,79 g/cm³ contre 1 g/cm³"], wrong:["Il est plus lourd","Il est plus léger","Il a été versé en dernier"], mcqOnly:true, ans:"La masse n'influence pas la position : l'éthanol est plus lourd que l'eau, mais moins dense.", src:A1S3 },
    { front:"Le morceau de fer du cocktail pèse 0,4 g : est-il lourd ? Est-il dense ?", back:["Il est léger, mais le fer est très dense (7,9 g/cm³)"], wrong:["Il est lourd et très dense","Il est léger et peu dense","Il est lourd, mais peu dense"], mcqOnly:true, ans:"0,4 g : un objet léger. 7,9 g/cm³ : une substance très dense. Il est au fond.", src:A1S3 },
    { front:"La masse d'un objet influence-t-elle sa position dans le cocktail ?", back:["Non"], opts:["Oui","Non"], keepOrder:true, ans:"La masse n'influence pas la position des différentes matières : c'est la masse volumique qui compte.", src:A1S3 + ", « Je retiens »" },
    { front:"Selon la conclusion de ta fiche S3-20, avec quoi compare-t-on la masse volumique calculée pour identifier une substance pure ?", back:["avec les valeurs du tableau ressource","le tableau ressource","la table"], wrong:["avec la masse de l'objet","avec le volume de l'objet","avec la masse volumique de l'eau seulement"], ans:"On identifie une substance pure en calculant sa masse volumique et en la comparant aux valeurs reportées dans le tableau ressource.", src:S20 + ", conclusion" },
  ]},
  { key:"conversions", code:"O13", title:"Convertir masses, volumes, masses volumiques", src:CAH + " · " + BIV, items:[
    { front:"178,4 kg, c'est combien de grammes ?", back:nb("178 400","g","178400 g"), wrong:["17 840 g","1784 g","0,1784 g"], ans:"m1 = 178,4 kg = 178 400 g.", src:CAH + ", ex. 4" },
    { front:"0,714 kg, c'est combien de grammes ?", back:nb("714","g"), wrong:["71,4 g","7140 g","0,000714 g"], ans:"m1 = 0,714 kg = 714 g.", src:CAH + ", ex. 6" },
    { front:"0,72 kg, c'est combien de grammes ?", back:nb("720","g"), wrong:["72 g","7200 g","7,2 g"], ans:"m2 = 0,72 kg = 720 g.", src:CAH + ", ex. 6" },
    { front:"24,6 kg, c'est combien de grammes ?", back:nb("24 600","g","24600 g"), wrong:["2460 g","246 g","0,0246 g"], ans:"m = 24,6 kg = 24 600 g.", src:FE1 + "2" },
    { front:"49 500 g, c'est combien de kilogrammes ?", back:nb("49,5","kg"), wrong:["495 kg","4,95 kg","49 500 000 kg"], ans:"49 500 g = 49,5 kg.", src:CAH + ", ex. 9" },
    { front:"1 dm³, c'est combien de cm³ ?", back:nb("1000","cm³"), wrong:["10 cm³","100 cm³","1 000 000 cm³"], ans:"1 dm³ = 1000 cm³.", src:CAH + ", ex. 6" },
    { front:"1 m³, c'est combien de cm³ ?", back:nb("1 000 000","cm³","1000000 cm³"), wrong:["1000 cm³","100 cm³","10 000 cm³"], ans:"1 m³ = 1000 dm³ = 1 000 000 cm³.", src:CAH + ", ex. 6" },
    { front:"20 dm³, c'est combien de cm³ ?", back:nb("20 000","cm³","20000 cm³"), wrong:["2000 cm³","200 cm³","0,02 cm³"], ans:"V1 = 20 dm³ = 20 000 cm³.", src:CAH + ", ex. 4" },
    { front:"1 kg/L, c'est combien de kg/dm³ ?", back:nb("1","kg/dm³"), wrong:["1000 kg/dm³","0,001 kg/dm³","10 kg/dm³"], ans:"1 L = 1 dm³, donc 1 kg/L = 1 kg/dm³.", src:CAH + ", ex. 8" },
    { front:"0,72 kg pour 1 m³ : combien de g/cm³ ?", back:nb("0,00072","g/cm³"), wrong:["0,72 g/cm³","720 g/cm³","0,072 g/cm³"], ans:"720 g pour 1 000 000 cm³ : 720 / 1 000 000 = 0,00072 g/cm³.", src:CAH + ", ex. 6" },
    conv("630 000 cm³", "dam³", "0,00063", BIV + ", série A, 1"),
    conv("142 m³", "hm³", "0,000142", BIV + ", série A, 2"),
    conv("54,8 mm³", "dm³", "0,0000548", BIV + ", série A, 3"),
    conv("505 m³", "cm³", "505 000 000", BIV + ", série A, 4"),
    conv("805 m³", "dm³", "805 000", BIV + ", série A, 5"),
    conv("486 dm³", "m³", "0,486", BIV + ", série A, 6"),
    conv("167 000 hm³", "km³", "167", BIV + ", série A, 7"),
    conv("17,9 dam³", "hm³", "0,0179", BIV + ", série A, 8"),
    conv("88 dm³", "dam³", "0,000088", BIV + ", série A, 9"),
    conv("38 200 000 000 dm³", "km³", "0,0382", BIV + ", série A, 10"),
    conv("6950 m³", "hm³", "0,00695", BIV + ", série B, 1"),
    conv("949 000 cm³", "dm³", "949", BIV + ", série B, 2"),
    conv("95,3 dm³", "cm³", "95 300", BIV + ", série B, 3"),
    conv("3100 dam³", "km³", "0,0031", BIV + ", série B, 4"),
    conv("80 100 dm³", "m³", "80,1", BIV + ", série B, 5"),
    conv("8240 dam³", "m³", "8 240 000", BIV + ", série B, 6"),
    conv("972 dm³", "m³", "0,972", BIV + ", série B, 7"),
    conv("62 600 dam³", "hm³", "62,6", BIV + ", série B, 8"),
    conv("831 000 m³", "hm³", "0,831", BIV + ", série B, 9"),
    conv("804 000 m³", "dm³", "804 000 000", BIV + ", série B, 10"),
  ]},
  { key:"capacite", code:"O14", title:"Capacité et volume", src:BIC, items:[
    { front:"Quel lien y a-t-il entre 1 ml et 1 cm³ ?", back:["1 ml = 1 cm³"], opts:["1 ml = 1 cm³","1 ml = 1 dm³","1 ml = 1000 cm³"], keepOrder:true, ans:"1 ml = 1 cm³.", src:A1S2 },
    { front:"Quel rappel donne ta fiche Biceps entre dm³ et litre ?", back:["1 dm³ = 1 litre"], opts:["1 dm³ = 1 litre","1 cm³ = 1 litre","1 m³ = 1 litre"], keepOrder:true, ans:"RAPPEL : 1 dm³ = 1 litre.", src:BIC },
    { front:"1 l, c'est combien de cm³ ?", back:nb("1000","cm³"), wrong:["100 cm³","10 cm³","1 000 000 cm³"], ans:"1 l = 1 dm³ = 1000 cm³ (1000 ml).", src:CAH + ", ex. 6" },
    conv("967 000 cm³", "dal", "96,7", BIC + ", série A, 1", "967 dm³ = 967 l"),
    conv("459 dm³", "hl", "4,59", BIC + ", série A, 2", "459 l"),
    conv("91 400 cl", "m³", "0,914", BIC + ", série A, 3", "914 l = 914 dm³"),
    conv("7890 dl", "cm³", "789 000", BIC + ", série A, 4", "789 l = 789 dm³"),
    conv("82,3 ml", "m³", "0,0000823", BIC + ", série A, 5", "0,0823 l = 0,0823 dm³"),
    conv("122 000 cl", "m³", "1,22", BIC + ", série A, 6", "1220 l = 1220 dm³"),
    conv("96 200 cm³", "hl", "0,962", BIC + ", série A, 7", "96,2 dm³ = 96,2 l"),
    conv("3930 dl", "cm³", "393 000", BIC + ", série A, 8", "393 l = 393 dm³"),
    conv("33 700 cm³", "dl", "337", BIC + ", série A, 9", "33,7 dm³ = 33,7 l"),
    conv("25 000 dal", "m³", "250", BIC + ", série A, 10", "250 000 l = 250 000 dm³"),
    conv("76 600 l", "hm³", "0,0000766", BIC + ", série B, 1", "76 600 dm³"),
    conv("594 000 m³", "kl", "594 000", BIC + ", série B, 2", "594 000 000 dm³ = 594 000 000 l"),
    conv("810 000 kl", "dam³", "810", BIC + ", série B, 3", "810 000 000 l = 810 000 000 dm³"),
    conv("9470 hl", "m³", "947", BIC + ", série B, 4", "947 000 l = 947 000 dm³"),
    conv("3140 dm³", "l", "3140", BIC + ", série B, 5"),
    conv("924 000 cl", "dam³", "0,00924", BIC + ", série B, 6", "9240 l = 9240 dm³"),
    conv("857 000 dl", "cm³", "85 700 000", BIC + ", série B, 7", "85 700 l = 85 700 dm³"),
    conv("978 dam³", "hl", "9 780 000", BIC + ", série B, 8", "978 000 000 dm³ = 978 000 000 l"),
    conv("3470 dm³", "dal", "347", BIC + ", série B, 9", "3470 l"),
    conv("426 000 dal", "hm³", "0,00426", BIC + ", série B, 10", "4 260 000 l = 4 260 000 dm³"),
  ]},
  { key:"couches", code:"O15", title:"Les liquides en couches", src:A1S3, items:[
    { front:"Dans le cocktail, quel liquide est tout en bas ?", back:["la glycérine","glycérine"], wrong:["l'eau","l'huile","la benzine"], ans:"La glycérine (1,26 g/cm³), la plus dense des liquides.", src:A1S3 },
    { front:"Dans le cocktail, quel liquide est tout en haut ?", back:["la benzine","benzine"], wrong:["l'éthanol","l'eau","la glycérine"], ans:"La benzine (0,65 g/cm³), la moins dense des liquides.", src:A1S3 },
    { front:"Dans quel ordre sont les liquides du cocktail, de bas en haut ?", back:["glycérine, eau, huile, éthanol, benzine"], wrong:["benzine, éthanol, huile, eau, glycérine","eau, glycérine, huile, benzine, éthanol","glycérine, huile, eau, éthanol, benzine"], mcqOnly:true, ans:"1,26 · 1 · 0,85 · 0,79 · 0,65 : l'ordre décroissant des masses volumiques, de bas en haut.", src:A1S3 },
    { front:"Eau (1 g/cm³) et huile (0,85 g/cm³) : lequel des deux liquides est au-dessus ?", back:["l'huile","huile"], opts:["l'eau","l'huile"], keepOrder:true, ans:"L'huile, moins dense que l'eau.", src:A1S3 },
    { front:"Éthanol (0,79 g/cm³) et huile (0,85 g/cm³) : lequel des deux est au-dessus ?", back:["l'éthanol","éthanol"], opts:["l'éthanol","l'huile"], keepOrder:true, ans:"L'éthanol : sa masse volumique est plus petite.", src:A1S3 },
    { front:"Feuille ex. 4 : méthanol (0,79 g/cm³) et huile (0,82 g/cm³) ne se mélangent pas. Lequel se trouve en haut ?", back:["le méthanol","méthanol"], opts:["le méthanol","l'huile"], keepOrder:true, ans:"Le méthanol se trouve en haut, l'huile en bas.", src:FE1 + "4" },
    { front:"Selon ton « Je retiens », en fonction de quoi les matières se superposent-elles ?", back:["de leur masse volumique","leur masse volumique","masse volumique"], wrong:["de leur masse","de leur volume","de l'ordre où on les verse"], ans:"Les matières se superposent en fonction de leur masse volumique.", src:A1S3 + ", « Je retiens »" },
    { front:"Où se trouve la matière de masse volumique la plus élevée ?", back:["au fond","tout au fond"], opts:["au fond","au milieu","en haut"], keepOrder:true, ans:"La matière de masse volumique la plus élevée est au fond, puis suivent les autres matières dans l'ordre décroissant de leur masse volumique.", src:A1S3 + ", « Je retiens »" },
    { front:"Que forment les liquides et les solides dans le cylindre du cocktail ?", back:["des couches","couches"], wrong:["un mélange","une seule couleur","des bulles"], ans:"Les liquides et les solides forment des « couches ».", src:A1S3 + ", « Je retiens »" },
  ]},
  { key:"flotte", code:"O16", title:"Flotter ou couler", src:A1S3 + " · " + CAH + ", ex. 10", items:[
    { front:"Où se place le morceau de fer (7,9 g/cm³) dans le cocktail ?", back:["tout au fond"], opts:["tout au fond","au milieu","tout en haut"], keepOrder:true, ans:"Tout au fond : 7,9 est plus grand que toutes les masses volumiques des liquides.", src:A1S3 },
    { front:"Où se place le morceau de bois (0,4 g/cm³) dans le cocktail ?", back:["tout en haut, sur la benzine"], opts:["tout au fond","entre l'eau et l'huile","tout en haut, sur la benzine"], keepOrder:true, ans:"Le bois (0,4) est moins dense que la benzine (0,65) : il flotte tout en haut.", src:A1S3 },
    { front:"Le plastique (0,82 g/cm³) : entre quels liquides s'arrête-t-il ?", back:["entre l'éthanol (0,79) et l'huile (0,85)"], wrong:["entre l'eau (1) et la glycérine (1,26)","sur la benzine (0,65)","au fond, sous la glycérine"], mcqOnly:true, ans:"0,82 est plus grand que 0,79 (il coule dans l'éthanol) et plus petit que 0,85 (il flotte sur l'huile).", src:A1S3 },
    { front:"Un objet plus dense qu'un liquide : flotte-t-il ou coule-t-il dedans ?", back:["il coule"], opts:["il flotte","il coule"], keepOrder:true, ans:"La matière de masse volumique la plus élevée va au fond : le fer (7,9) coule sous tous les liquides.", src:A1S3 + ", « Je retiens »" },
    { front:"1,0 l d'eau donne environ 1,1 l de glace. Quelle est la masse volumique de la glace ?", back:nb("0,91","kg/L","0,91 kg/l","0,9"), wrong:["1,1 kg/L","1 kg/L","9,1 kg/L"], ans:"ρ glace = m / V = 1 kg / 1,1 L ≈ 0,91 kg/L.", src:"exercices S3-5, ex. 10 · " + CAH },
    { front:"La masse volumique de la glace est-elle égale, plus grande ou plus petite que celle de l'eau ?", back:["plus petite"], opts:["égale","plus grande","plus petite"], keepOrder:true, ans:"La masse volumique de la glace (≈ 0,91 kg/L) est plus petite que celle de l'eau (1 kg/L).", src:"exercices S3-5, ex. 10 · " + CAH },
    { front:"Pourquoi la glace flotte-t-elle dans l'eau ?", back:["Sa masse volumique est plus petite que celle de l'eau"], wrong:["Elle est plus légère que l'eau du verre","Elle contient de l'air","Elle est plus froide"], mcqOnly:true, ans:"La masse volumique de la glace est plus petite que celle de l'eau. Cela explique pourquoi la glace flotte dans l'eau.", src:"exercices S3-5, ex. 10 · " + CAH },
  ]},
];

/* ============================================================
   NIVEAU ÉPREUVE EN AUTO-ÉVALUATION (demande du papa, 10.12.2026)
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
    const src = q.src ? `<p class="bsrc" style="margin:-4px 0 0">📖 Où vérifier : ${esc(q.src)}</p>` : "";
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
    let h = draftBanner() + `<p class="intro">Ton cours complet, rangé exactement comme ta feuille d'objectifs du TE S3 « Masse volumique » : un chapitre par objectif (le 6 et le 7 ensemble). Commence par le fil rouge, lis un chapitre, puis teste-toi avec ses cartes.</p>${globalPastille()}
    <div class="legend"><p><span class="tag book">Fiche S3-19</span> phrase de tes fiches de synthèse ou de ton aide-mémoire, à savoir mot pour mot.</p><p><span class="tag mine">Ton dossier</span> tes activités, tes exercices et tes calculs.</p><p><span class="tag gen">À vérifier</span> explication générale, pas dans tes pages : jamais interrogée.</p></div>`;
    const intro = pageById("LIENS");
    h += `<section class="toc-ch"><h2>Avant de commencer <span>Le fil rouge de l'épreuve</span></h2><button class="toc-item" data-act="page" data-v="LIENS"><span class="code">ρ</span><span class="toc-t">${esc(intro.titre)}<span class="toc-s">${esc(intro.court)}</span></span></button></section>`;
    CHAPTERS.forEach(c => {
      h += `<section class="toc-ch"><h2>${c.titre} <span>${esc(c.sous)}</span></h2>` + PAGES.filter(p => p.ch === c.key).map(p =>
        `<button class="toc-item" data-act="page" data-v="${p.id}"><span class="code">${p.id === "O6" ? "6-7" : p.id.slice(1)}</span><span class="toc-t">${esc(p.titre)}<span class="toc-s">${esc(p.court)}</span></span>${dPastille(p.id)}</button>`).join("") + `</section>`;
    });
    h += `<section class="toc-ch"><h2>Pour finir</h2>
      <button class="toc-item" data-act="page" data-v="lex"><span class="code">ABC</span><span class="toc-t">Lexique<span class="toc-s">Les ${LEXIQUE.length} mots à connaître, en une ligne chacun</span></span></button>
      <button class="toc-item" data-act="page" data-v="src"><span class="code">SRC</span><span class="toc-t">D'où viennent les questions<span class="toc-s">Les photos qui ont servi et ce qui manque</span></span></button></section>`;
    return h + `<button class="cta" data-act="page" data-v="LIENS">Commencer la lecture</button><p class="version">Version ${VERSION.n} · mise à jour le ${VERSION.date}</p>`;
  },
};

const OUTIL = {
  eleve:"Livio", classe:"10e HarmoS", branche:BRANCHE,
  titre:"Masse volumique", sousTitre:"Sciences · TE S3",
  jersey:"SCN 10",
  ongletFiche:["📖","Dossier"],
  badgeHtml:`<div class="head-code" aria-hidden="true"><span class="cyl"><i></i><i></i><i></i><i></i><i></i></span><b>ρ</b></div>`,
  polices:"https://fonts.googleapis.com/css2?family=Chivo:wght@500;700;800;900&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&family=Atkinson+Hyperlegible:wght@400;700&display=swap",
  introFiche:"",
  labelTout:"Tout le Dossier",
  motPaquet:"Objectif", motPaquets:"objectifs", cePaquet:"Cet objectif",
  compte:"questions",
  sousNiveaux:{ easy:"Je choisis parmi plusieurs réponses", normal:"Je choisis et j'écris les réponses courtes", hard:"Je réponds dans ma tête, puis je dis si je savais" },
  conseilSetup:"Au niveau épreuve, aucune proposition : réponds dans ta tête, regarde la réponse, puis dis honnêtement si tu savais. Les calculs : fais-les sur une feuille avant de regarder.",
  papier:{ titre:"Sciences — Masse volumique (TE S3)", court:"Sciences S3", fichier:FILE_SLUG, code:"#PDF-SCN3" },
  copie:{ titre:"RÉSULTAT — " + SUBJECT_LONG },
  analyse:{
    role:"un professeur de sciences de la nature suisse",
    sujet:"le TE S3 « Masse volumique » : définitions (masse, volume, masse volumique), balance et tare, lecture d'une graduation, masse volumique d'un liquide, d'un solide géométrique (volumes du cube, du parallélépipède, du cylindre) et d'un solide irrégulier (immersion), calcul de ρ, V et m, lourd et dense, conversions d'unités, couches de liquides, flotter ou couler",
    etiquettes:"l'étiquette est la clé du paquet, qui correspond à un objectif de la feuille (O1 à O16 ; O6 a deux paquets, 6 et 7). Au Niveau épreuve, « ✓ Je savais » est une auto-évaluation de l'élève, et une réponse vide veut dire « Je ne savais pas »",
    pistes:"formule inversée (V / m au lieu de m / V), conversion oubliée avant de diviser (kg au lieu de g, dm³ au lieu de cm³), rayon et diamètre confondus, tare oubliée, graduation lue sans calculer la valeur d'un intervalle, « lourd » utilisé à la place de « dense », la masse prise pour ce qui range les couches, décalage de la virgule dans les conversions",
  },
};
