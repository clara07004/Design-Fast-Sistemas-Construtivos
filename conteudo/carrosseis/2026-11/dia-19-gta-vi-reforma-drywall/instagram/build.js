// Gera slide-02..05.html (capa slide-01 é a imagem aprovada, usada como está)
const fs = require('fs');
const path = require('path');

const css = `
@import url('https://fonts.googleapis.com/css2?family=Lilita+One&family=Rubik:ital,wght@0,500;0,700;1,500;1,700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden;background:#1c0b2e}
.slide{position:relative;width:1080px;height:1350px;overflow:hidden;font-family:'Rubik',sans-serif;color:#fff}
.abs{position:absolute}
.photo{position:absolute;object-fit:cover}
.h{font-family:'Lilita One',sans-serif;text-transform:uppercase;color:#fff;line-height:1.14;letter-spacing:.01em;
  -webkit-text-stroke:12px #2a0a4a;paint-order:stroke fill;
  filter:drop-shadow(0 0 14px rgba(255,63,164,.65)) drop-shadow(0 6px 0 rgba(20,5,40,.55))}
.pill{display:inline-flex;align-items:center;gap:12px;background:#ffcf33;color:#1c0b2e;font-weight:700;font-style:italic;
  font-size:30px;letter-spacing:.04em;text-transform:uppercase;padding:10px 26px 10px 18px;transform:skewX(-10deg);
  box-shadow:0 0 0 3px #1c0b2e,0 0 0 6px #ff3fa4}
.pill span{display:inline-block;transform:skewX(10deg)}
.dialog{background:rgba(24,8,44,.88);border:4px solid #ff3fa4;border-radius:18px;padding:26px 34px;
  font-size:38px;font-weight:500;font-style:italic;line-height:1.3;box-shadow:0 0 28px rgba(255,63,164,.45)}
.dialog b{color:#ffcf33;font-weight:700}
.prog{display:flex;align-items:center;gap:20px;font-weight:700;font-style:italic;font-size:28px;letter-spacing:.05em;text-transform:uppercase}
.prog .bar{flex:1;height:26px;border-radius:14px;background:rgba(255,255,255,.18);border:3px solid rgba(255,255,255,.55);overflow:hidden}
.prog .bar i{display:block;height:100%;background:linear-gradient(90deg,#c13bff,#ff3fa4,#ffa23a)}
.prog em{font-style:normal;color:#ffcf33;font-size:34px}
.logo{height:56px;object-fit:contain}
.check{display:flex;align-items:center;gap:18px;font-size:34px;font-weight:500;font-style:italic}
.box{width:38px;height:38px;border:4px solid #ffcf33;border-radius:8px;display:flex;align-items:center;justify-content:center;flex:none}
.box.off{border-color:rgba(255,255,255,.5)}
.box svg{width:28px;height:28px}
.cur{background:linear-gradient(90deg,rgba(193,59,255,.45),rgba(193,59,255,0));border-radius:10px;padding:8px 14px;margin:0 -14px;font-weight:700}
`;

const tick = '<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#ffcf33" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const flag = '<svg width="34" height="34" viewBox="0 0 24 24"><path d="M5 21V3" stroke="#1c0b2e" stroke-width="3" stroke-linecap="round"/><path d="M6 4h13v9H6z" fill="#1c0b2e"/><path d="M6 4h4v3H6zM14 4h5v3h-5zM10 7h4v3h-4zM6 10h4v3H6zM14 10h5v3h-5z" fill="#fff"/></svg>';
const bulb = '<svg width="38" height="38" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" fill="#ffcf33"/><rect x="8.5" y="18.5" width="7" height="2.5" rx="1.2" fill="#ffcf33"/></svg>';
const run = '<svg width="52" height="52" viewBox="0 0 24 24"><circle cx="15" cy="4.5" r="2.3" fill="#fff"/><path d="M9 21l3-6-3-3 2-5 4 2 3 3M12 15l4 2.5M7 11l3-4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const sofa = '<svg width="52" height="52" viewBox="0 0 24 24"><path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M3 12a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v6H3z" fill="#fff"/><path d="M5 18v2M19 18v2" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
const heart = '<svg width="52" height="52" viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z" fill="#fff"/></svg>';

const logo = '<img class="logo abs" style="top:56px;right:56px" src="../../../../../marca/logos/logo-branco.png">';
const pill = (t) => `<div class="pill"><span>${flag}</span><span>${t}</span></div>`;
const prog = (pct) => `<div class="prog"><span>Progresso da reforma</span><div class="bar"><i style="width:${pct}%"></i></div><em>${pct}%</em></div>`;
const checks = (states) => states.map(([t, s]) => `<div class="check ${s === 'cur' ? 'cur' : ''}"><div class="box ${s === 'todo' ? 'off' : ''}">${s === 'done' ? tick : ''}</div><span>${t}</span></div>`).join('');

const page = (body) => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><style>${css}</style></head><body><div class="slide">${body}</div></body></html>`;

const slides = {};

// 02 — Missão 1: estrutura (foto no topo, painel diagonal embaixo)
slides['02'] = page(`
  <img class="photo" src="./img-slide02.png" style="left:0;top:0;width:1080px;height:700px;object-position:12% 40%">
  <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(20,5,40,.55) 0%,rgba(20,5,40,0) 22%)"></div>
  ${logo}
  <div class="abs" style="left:0;top:560px;width:1080px;height:790px;background:linear-gradient(90deg,#ff3fa4,#ffa23a);clip-path:polygon(0 120px,100% 0,100% 100%,0 100%)"></div>
  <div class="abs" style="left:0;top:572px;width:1080px;height:778px;background:linear-gradient(165deg,#2a0f55,#5b1b8f 70%,#8a2290);clip-path:polygon(0 120px,100% 0,100% 100%,0 100%)"></div>
  <div class="abs" style="left:56px;top:706px">${pill('Missão 1 de 4')}</div>
  <div class="abs h" style="left:56px;top:772px;font-size:120px">Preparar a<br>estrutura</div>
  <div class="abs dialog" style="left:56px;top:1062px;width:968px;font-size:34px;padding:20px 30px">Reforma bem feita começa pelo que ninguém vê. Com a estrutura no prumo, o resto da missão flui.</div>
  <div class="abs" style="left:56px;right:56px;top:1262px">${prog(25)}</div>
`);

// 03 — Missão 2: placas (painel no topo, foto embaixo)
slides['03'] = page(`
  <img class="photo" src="./img-slide03.png" style="left:0;top:470px;width:1080px;height:880px;object-position:34% 40%">
  <div class="abs" style="left:0;top:0;width:1080px;height:700px;background:linear-gradient(90deg,#ff3fa4,#ffa23a);clip-path:polygon(0 0,100% 0,100% 100%,0 calc(100% - 110px))"></div>
  <div class="abs" style="left:0;top:0;width:1080px;height:688px;background:linear-gradient(195deg,#2a0f55,#5b1b8f 65%,#8a2290);clip-path:polygon(0 0,100% 0,100% 100%,0 calc(100% - 110px))"></div>
  <div class="abs" style="left:56px;top:56px">${pill('Missão 2 de 4')}</div>
  <div class="abs h" style="left:56px;top:122px;font-size:120px">Instalar<br>as placas</div>
  <div class="abs dialog" style="left:56px;top:410px;width:968px;font-size:34px;padding:20px 30px">Placas de drywall fixadas na estrutura com parafuso próprio. Parede fechada rápido, em obra limpa.</div>
  <div class="abs" style="left:56px;right:56px;top:1262px;padding:20px 28px;background:rgba(24,8,44,.82);border-radius:18px;border:3px solid #ff3fa4">${prog(50)}</div>
  <img class="logo abs" style="top:56px;right:56px" src="../../../../../marca/logos/logo-branco.png">
`);

// 04 — Missão 3: acabamento (foto full-bleed + dica)
slides['04'] = page(`
  <img class="photo" src="./img-slide04.png" style="inset:0;width:1080px;height:1350px;object-position:66% 50%">
  <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(20,5,40,.82) 0%,rgba(20,5,40,.3) 26%,rgba(20,5,40,0) 42%,rgba(20,5,40,.35) 62%,rgba(20,5,40,.9) 100%)"></div>
  ${logo.replace('top:56px;right:56px', 'top:56px;right:56px')}
  <div class="abs" style="left:56px;top:56px">${pill('Missão 3 de 4')}</div>
  <div class="abs h" style="left:56px;top:128px;font-size:118px">Acabamento<br>nas juntas</div>
  <div class="abs dialog" style="left:56px;top:850px;width:760px;font-size:34px;padding:20px 30px">Massa e fita fazem as emendas sumirem. Depois, lixar com calma.</div>
  <div class="abs" style="left:56px;top:1020px;width:968px;background:linear-gradient(90deg,#ffcf33,#ffa23a);color:#1c0b2e;border-radius:16px;padding:22px 32px;transform:skewX(-6deg);box-shadow:0 0 0 4px #1c0b2e,0 0 0 8px #ff3fa4">
    <div style="transform:skewX(6deg);display:flex;gap:20px;align-items:center"><div style="flex:none;display:flex">${bulb.split('#ffcf33').join('#1c0b2e')}</div><div style="font-size:34px;font-weight:700;font-style:italic;line-height:1.25"><span style="text-transform:uppercase;letter-spacing:.05em">Dica do modo história:</span><br>lixe sempre com um taco de madeira. Só com a mão, a parede ondula.</div></div>
  </div>
  <div class="abs" style="left:56px;right:56px;top:1262px">${prog(75)}</div>
`);

// 05 — Missão concluída: pintura + recompensas
const palms = `<svg class="abs" style="left:0;bottom:0" width="1080" height="260" viewBox="0 0 1080 260" preserveAspectRatio="none"><g fill="#1a0833">
  <path d="M0 260V170l30-10 10 90zM1080 260V140l-26 10-6 110z"/>
  <rect x="62" y="110" width="9" height="150"/><path d="M66 112c-30-40-70-40-96-20 40-6 70 4 96 20zM66 112c30-40 70-40 96-20-40-6-70 4-96 20zM66 112c-10-45-40-60-70-60 36 14 52 34 70 60zM66 112c10-45 40-60 70-60-36 14-52 34-70 60z"/>
  <rect x="1000" y="90" width="9" height="170"/><path d="M1004 92c-30-40-70-40-96-20 40-6 70 4 96 20zM1004 92c30-40 70-40 96-20-40-6-70 4-96 20zM1004 92c-10-45-40-60-70-60 36 14 52 34 70 60zM1004 92c10-45 40-60 70-60-36 14-52 34-70 60z"/>
  <path d="M760 260v-60h22v-40h26v60h18v-30h24v70zM830 260v-100h30v-30h24v130zM910 260v-70h28v70z"/></g></svg>`;
slides['05'] = page(`
  <img class="photo" src="./img-slide05.png" style="left:0;top:0;width:1080px;height:640px;object-position:62% 45%">
  <div class="abs" style="inset:0;background:linear-gradient(to bottom,rgba(20,5,40,.5) 0%,rgba(20,5,40,0) 22%)"></div>
  <div class="abs" style="left:0;top:500px;width:1080px;height:850px;background:linear-gradient(180deg,#2a0f55 0%,#6a1d96 45%,#c2307f 78%,#ff7a4d 100%);clip-path:polygon(0 0,100% 120px,100% 100%,0 100%)"></div>
  ${palms}
  <div class="abs" style="left:56px;top:56px">${pill('Missão 4 de 4')}</div>
  <div class="abs h" style="left:56px;top:122px;font-size:100px">Missão concluída!</div>
  <div class="abs" style="left:56px;top:640px;width:968px;background:rgba(24,8,44,.92);border:4px solid #ff3fa4;border-radius:22px;padding:20px 34px;box-shadow:0 0 28px rgba(255,63,164,.45)">
    <div style="font-family:'Lilita One';font-size:44px;text-transform:uppercase;color:#ffcf33;letter-spacing:.03em;margin-bottom:8px">Recompensas desbloqueadas</div>
    ${[[run, 'Agilidade na reforma'], [sofa, 'Conforto'], [heart, 'Relacionamento com a Lucia']].map(([ic, t]) => `<div style="display:flex;align-items:center;gap:22px;padding:8px 0;border-top:2px solid rgba(255,63,164,.6)"><div style="width:68px;height:68px;border-radius:14px;background:linear-gradient(135deg,#8a35d8,#5b1b8f);display:flex;align-items:center;justify-content:center;flex:none">${ic}</div><div style="flex:1;font-size:36px;font-weight:700;font-style:italic">${t}</div><div style="font-family:'Lilita One';font-size:44px;color:#ffcf33">+100 XP</div></div>`).join('')}
  </div>
  <div class="abs" style="left:56px;top:1030px;width:968px;background:linear-gradient(90deg,#ffcf33,#ffa23a);color:#1c0b2e;padding:18px 32px;transform:skewX(-6deg);font-size:34px;font-weight:700;font-style:italic;line-height:1.25;box-shadow:0 0 0 4px #1c0b2e"><div style="transform:skewX(6deg)">No GTA é uma missão. Na vida real, a Fast tem os materiais para a sua reforma.</div></div>
  <div class="abs" style="left:56px;top:1172px;width:968px;text-align:center;font-size:34px;font-weight:700;font-style:italic;line-height:1.25;text-shadow:0 3px 0 rgba(20,5,40,.8)">Qual ambiente da sua casa viraria uma missão?<br>Conta nos comentários!</div>
  <img class="logo abs" style="left:56px;top:1262px;height:64px" src="../../../../../marca/logos/logo-branco.png">
`);

for (const [n, html] of Object.entries(slides)) fs.writeFileSync(path.join(__dirname, `slide-${n}.html`), html);
console.log('ok', Object.keys(slides).join(','));
