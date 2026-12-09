const fs=require('fs');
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
.body{font-size:30px;line-height:1.45;color:#3C3C3B}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(25,26,26,.10) 2px,transparent 2.5px);background-size:34px 34px}
.diamond{position:absolute;width:120px;height:120px;background:linear-gradient(135deg,#D21217 0%,#7D1715 100%);transform:rotate(45deg);border-radius:18px;box-shadow:0 14px 28px rgba(0,0,0,.25)}
.logo{position:absolute;top:48px;left:64px;height:56px;z-index:5}
${extra}
</style></head><body><div class="canvas">
`;
const tail=`
</div></body></html>
`;
const S={};

// 1 CAPA: foto no topo, painel off-white embaixo com corte diagonal
S['01']=head(`
.photo{position:absolute;left:0;right:0;top:0;height:820px;z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 18%}
.shadeTop{position:absolute;left:0;right:0;top:0;height:260px;background:linear-gradient(to bottom,rgba(8,8,8,.78) 0%,rgba(8,8,8,0) 100%);z-index:2}
.panel{position:absolute;left:0;right:0;bottom:0;height:700px;background:#F5F4F2;clip-path:polygon(0 14%,100% 0,100% 100%,0 100%);z-index:3}
.dots{z-index:3;clip-path:polygon(0 14%,100% 0,100% 100%,0 100%);top:auto;height:700px;bottom:0}
.d1{right:-46px;top:560px;z-index:4}
.content{position:absolute;left:64px;right:64px;top:782px;z-index:5}
.title{font-size:84px;line-height:1.2}
.dash{margin-top:18px}
.sub{margin-top:22px;font-weight:600;font-size:30px;color:#3C3C3B}
.swipe{position:absolute;left:64px;bottom:72px;z-index:5;border:2px solid #191A1A;border-radius:9999px;padding:12px 26px;display:flex;gap:12px}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#191A1A;text-transform:uppercase}
`)+`<div class="photo"><img src="./img-slide01.jpg" alt=""></div><div class="shadeTop"></div>
<div class="panel"></div><div class="dots"></div><div class="diamond d1"></div>
<img class="logo" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))" src="../../../../../marca/logos/logo-branco.png" alt="Fast">
<div class="content"><div class="title">COMO INSTALAR A<br>FACHADA COM<br><span class="red">GLASROC X?</span></div><div class="dash"></div>
<div class="sub">Passo a passo em estrutura de Steel Frame</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;

// 2 foto full-bleed, titulo sobre o ceu, texto em caixa escura na base
S['02']=head(`
.bg{object-position:50% 30%}
.shade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(8,20,45,.55) 0%,rgba(8,20,45,0) 38%);z-index:1}
.col{position:absolute;left:64px;right:64px;top:84px;z-index:4}
.title{font-size:92px;color:#fff}
.dash{margin-top:18px}
.box{position:absolute;left:64px;right:64px;bottom:80px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:40px 48px 44px}
.box .body{color:#F5F4F2;font-size:30px;line-height:1.45}
.d1{right:-40px;top:520px;z-index:3}
`)+`<img class="bg" src="./img-slide02.jpg" alt=""><div class="shade"></div><div class="diamond d1"></div>
<div class="col"><div class="title">1. <span class="hl">ESTRUTURA E MEMBRANA</span><br>PRIMEIRO</div><div class="dash"></div></div>
<div class="box"><div class="body">Com a estrutura de aço conferida, vai a membrana hidrófuga Tyvek, com fita nas juntas. Ela funciona como barreira contra ar e água.</div></div>
`+tail;

// 3 faixa vertical de foto a direita com corte diagonal, texto a esquerda
S['03']=head(`
.strip{position:absolute;top:0;right:0;width:520px;height:1350px;clip-path:polygon(22% 0,100% 0,100% 100%,0 100%);z-index:1}
.strip img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.col{position:absolute;left:64px;width:470px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3}
.title{font-size:84px;line-height:1.22}
.dash{margin-top:18px}
.body{margin-top:26px;font-size:30px}
.d1{left:420px;top:1080px;z-index:4}
`)+`<div class="dots"></div><div class="strip"><img src="./img-slide03.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">2. <span class="red">PLACA E PARAFUSO</span> GLASROC</div><div class="dash"></div>
<div class="body">A placa Glasroc X de 12,5 mm é fixada com o parafuso Glasroc, de ponta broca, que resiste a mais de 720 horas de névoa salina.</div></div>
`+tail;

// 4 foto emoldurada no topo (detalhe), texto embaixo
S['04']=head(`
.frame{position:absolute;left:64px;top:64px;width:952px;height:760px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:45% 50%}
.d1{right:40px;top:766px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:892px;z-index:3}
.title{font-size:80px;line-height:1.22}
.body{margin-top:18px;font-size:29px;max-width:940px;line-height:1.42}
`)+`<div class="dots"></div><div class="frame"><img src="./img-slide04.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">3. <span class="red">BASECOAT, MALHA</span><br>E ACABAMENTOS</div><div class="dash" style="margin-top:14px"></div>
<div class="body">O basecoat vai em duas etapas, antes e depois da malha de fibra de vidro, e fecha cerca de 6 mm. Cantoneira, pingadeira e junta de dilatação completam os detalhes.</div></div>
`+tail;

for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
