const fs=require('fs');
const path=require('path');
const head=(extra)=>`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;font-family:"Poppins",sans-serif;background:#F5F4F2}
.canvas{position:relative;width:1080px;height:1350px;overflow:hidden;background:#F5F4F2}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.title{font-family:"Anton",sans-serif;letter-spacing:.015em;text-transform:uppercase;color:#191A1A;line-height:1.3}
.hl{background:#D21217;color:#fff;padding:2px 14px;border-radius:6px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.red{color:#D21217}
.dash{width:100px;height:8px;background:#D21217;border-radius:4px}
.body{font-size:30px;line-height:1.42;color:#3C3C3B}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(25,26,26,.10) 2px,transparent 2.5px);background-size:34px 34px}
.diamond{position:absolute;width:110px;height:110px;background:linear-gradient(135deg,#D21217 0%,#7D1715 100%);transform:rotate(45deg);border-radius:16px;box-shadow:0 14px 28px rgba(0,0,0,.25)}
.logo{position:absolute;top:48px;left:64px;height:56px;z-index:6}
${extra}
</style></head><body><div class="canvas">
`;
const tail=`
</div></body></html>
`;
const LB='../../../../../marca/logos/logo-branco.png';
const LC='../../../../../marca/logos/logo-cor.png';
const S={};

// 01 CAPA: foto full-bleed + caixa escura
S['01']=head(`
.bg{object-position:50% 40%}
.shade{position:absolute;left:0;right:0;top:0;height:260px;background:linear-gradient(to bottom,rgba(8,8,8,.55),rgba(8,8,8,0));z-index:2}
.box{position:absolute;left:48px;right:48px;bottom:150px;z-index:4;background:rgba(10,12,16,.86);border-radius:22px;padding:40px 44px 36px}
.title{font-size:76px;color:#fff}
.hl{display:inline-block;margin-top:2px}
.sub{margin-top:18px;font-weight:600;font-size:32px;color:#F5F4F2;line-height:1.35}
.swipe{position:absolute;left:64px;bottom:62px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px;background:rgba(10,12,16,.55)}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
`)+`<img class="bg" src="./img-slide01.png" alt=""><div class="shade"></div>
<img class="logo" src="${LB}" alt="Fast">
<div class="box"><div class="title">ATÉ QUE ALTURA UMA PAREDE DE <span class="hl">DRYWALL</span> PODE IR?</div>
<div class="sub">Depende da montagem</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;

// 02: off-white, número grande + moldura de foto embaixo
S['02']=head(`
.col{position:absolute;left:64px;right:64px;top:150px;z-index:3}
.title{font-size:84px}
.big{font-family:"Anton",sans-serif;font-size:150px;line-height:1.1;color:#D21217;margin-top:24px;letter-spacing:.01em}
.body{margin-top:12px;font-size:31px;max-width:900px}
.frame{position:absolute;left:64px;right:64px;top:790px;height:480px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:50% 55%}
.d1{right:-34px;top:740px;z-index:3}
`)+`<div class="dots"></div>
<img class="logo" src="${LC}" alt="Fast">
<div class="col"><div class="title">NÃO EXISTE UMA <span class="red">ALTURA ÚNICA</span></div><div class="dash" style="margin-top:14px"></div>
<div class="big">2,50 A 4,80 M</div>
<div class="body">É a faixa de referência do sistema padrão. A altura máxima muda com a montagem.</div></div>
<div class="frame"><img src="./img-slide02.png" alt=""></div><div class="diamond d1"></div>
`+tail;

// 03: foto full-bleed (montantes) + caixa escura no topo com 3 linhas
S['03']=head(`
.bg{object-position:50% 60%}
.box{position:absolute;left:48px;right:48px;top:150px;z-index:4;background:rgba(8,8,8,.88);border-radius:22px;padding:38px 44px 34px}
.title{font-size:76px;color:#fff}
.dash{margin-top:14px}
.cap{margin-top:16px;font-size:26px;color:#F5F4F2;font-weight:600}
.row{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(255,255,255,.22);padding:14px 0 10px;margin-top:6px}
.row .k{font-size:30px;font-weight:700;color:#fff}
.row .v{font-family:"Anton",sans-serif;font-size:44px;color:#FF5A5F;letter-spacing:.02em}
.src{position:absolute;left:64px;bottom:60px;z-index:4;font-size:22px;color:#fff;font-weight:600;background:rgba(8,8,8,.7);padding:8px 16px;border-radius:8px}
`)+`<img class="bg" src="./img-slide03.jpg" alt="">
<img class="logo" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))" src="${LB}" alt="Fast">
<div class="box"><div class="title">PRIMEIRO FATOR: O <span class="hl">MONTANTE</span></div><div class="dash"></div>
<div class="cap">Com uma chapa por face</div>
<div class="row"><span class="k">Montante 48</span><span class="v">2,50 A 2,90 M</span></div>
<div class="row"><span class="k">Montante 70</span><span class="v">3,00 A 3,60 M</span></div>
<div class="row"><span class="k">Montante 90</span><span class="v">3,50 A 4,60 M</span></div></div>
<div class="src">Referência: guia Placo</div>
`+tail;

// 04: foto lateral recortada na diagonal + texto à esquerda
S['04']=head(`
.photo{position:absolute;right:0;top:0;width:500px;height:1350px;clip-path:polygon(26% 0,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.col{position:absolute;left:64px;width:520px;top:170px;z-index:3}
.title{font-size:78px}.body{margin-top:24px;font-size:31px}
.d1{left:470px;top:1090px;z-index:3}
`)+`<div class="dots"></div>
<img class="logo" src="${LC}" alt="Fast">
<div class="col"><div class="title">ESPAÇAMENTO E LÃ <span class="red">MUDAM O NÚMERO</span></div><div class="dash" style="margin-top:18px"></div>
<div class="body">Montantes a cada 400 ou 600 mm, com ou sem lã na cavidade, dão alturas diferentes para a mesma parede.</div></div>
<div class="photo"><img src="./img-slide04.jpg" alt=""></div><div class="diamond d1"></div>
`+tail;

// 05: topo escuro com 2 cards + foto embaixo com corte diagonal
S['05']=head(`
body,.canvas{background:#19273F}
.photo{position:absolute;left:0;right:0;bottom:0;height:760px;clip-path:polygon(0 14%,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.col{position:absolute;left:64px;right:64px;top:150px;z-index:3}
.title{font-size:80px;color:#fff}
.cards{display:flex;gap:20px;margin-top:30px}
.card{flex:1;background:#fff;border-radius:18px;padding:22px 26px;border-left:8px solid #D21217}
.card .m{font-weight:700;font-size:26px;color:#191A1A}
.card .n{margin-top:6px;font-size:23px;line-height:1.35;color:#3C3C3B}
.card .n b{font-family:"Anton",sans-serif;font-size:46px;color:#D21217;font-weight:400;display:block;line-height:1.2;letter-spacing:.02em}
.src{position:absolute;right:48px;bottom:44px;z-index:4;font-size:22px;color:#fff;font-weight:600;background:rgba(8,8,8,.7);padding:8px 16px;border-radius:8px}
`)+`<div class="photo"><img src="./img-slide05.jpg" alt=""></div>
<img class="logo" src="${LB}" alt="Fast">
<div class="col"><div class="title">MAIS CHAPAS, <span class="hl">MAIS ALTURA</span></div>
<div class="cards">
<div class="card"><div class="m">Montante 48</div><div class="n">1 chapa por face<b>CERCA DE 3,25 M</b>2 chapas por face<b>CERCA DE 3,80 M</b></div></div>
<div class="card"><div class="m">Montante 70</div><div class="n">1 chapa por face<b>CERCA DE 4,05 M</b>2 chapas por face<b>CERCA DE 4,80 M</b></div></div>
</div></div>
<div class="src">Referência: manual ABD</div>
`+tail;

// 06: foto full-bleed + coluna escura à esquerda com corte diagonal
S['06']=head(`
.bg{object-position:70% 50%}
.panel{position:absolute;left:0;top:0;width:760px;height:1350px;background:rgba(14,15,16,.92);clip-path:polygon(0 0,100% 0,78% 100%,0 100%);z-index:3}
.col{position:absolute;left:64px;width:560px;top:210px;z-index:4}
.title{font-size:78px;color:#fff}
.body{margin-top:24px;font-size:30px;color:#F5F4F2;line-height:1.42}
.d1{left:610px;top:1150px;z-index:5}
`)+`<img class="bg" src="./img-slide06.png" alt="">
<div class="panel"></div>
<img class="logo" src="${LB}" alt="Fast">
<div class="col"><div class="title">A ALTURA EXATA É <span class="hl">DE PROJETO</span></div><div class="dash" style="margin-top:18px"></div>
<div class="body">Antes de definir o pé-direito, confira a tabela do sistema escolhido. Acima do padrão, a altura vem de cálculo da estrutura. Parede de drywall é para uso interno.</div></div>
<div class="diamond d1"></div>
`+tail;

// 07: foto no topo com corte diagonal + 4 itens
S['07']=head(`
.photo{position:absolute;left:0;right:0;top:0;height:600px;clip-path:polygon(0 0,100% 0,100% 100%,0 84%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.col{position:absolute;left:64px;right:64px;top:650px;z-index:3}
.title{font-size:78px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:30px}
.it{display:flex;align-items:center;gap:18px;background:#fff;border-radius:16px;padding:22px 24px;border-left:8px solid #D21217;box-shadow:0 6px 18px rgba(0,0,0,.08)}
.it .n{font-family:"Anton",sans-serif;font-size:56px;color:#D21217;line-height:1}
.it .t{font-weight:700;font-size:28px;color:#191A1A;line-height:1.25}
`)+`<div class="photo"><img src="./img-slide07.png" alt=""></div>
<img class="logo" src="${LC}" alt="Fast">
<div class="col"><div class="title">QUATRO COISAS <span class="red">DEFINEM</span> A ALTURA</div><div class="dash" style="margin-top:14px"></div>
<div class="grid">
<div class="it"><span class="n">1</span><span class="t">Largura do montante</span></div>
<div class="it"><span class="n">2</span><span class="t">Espaçamento entre montantes</span></div>
<div class="it"><span class="n">3</span><span class="t">Número de chapas</span></div>
<div class="it"><span class="n">4</span><span class="t">Lã na cavidade</span></div>
</div></div>
`+tail;

for(const[n,h]of Object.entries(S))fs.writeFileSync(path.join(__dirname,`slide-${n}.html`),h,'utf8');
console.log('built',Object.keys(S).length);
