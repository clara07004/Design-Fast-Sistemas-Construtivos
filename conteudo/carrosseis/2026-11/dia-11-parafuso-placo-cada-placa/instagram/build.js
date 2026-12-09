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
S['01']=head(`
.bg{object-position:50% 100%}
.shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(8,8,8,.55) 0%,rgba(8,8,8,0) 40%);z-index:1}
.box{position:absolute;left:48px;right:48px;bottom:140px;z-index:4;background:rgba(8,8,8,.88);border-radius:22px;padding:40px 44px 42px}
.title{font-size:92px;color:#fff}
.dash{margin-top:18px}
.sub{font-weight:600;font-size:30px;color:#F5F4F2;margin-top:16px}
.d1{right:-46px;top:-46px;z-index:3}
.swipe{position:absolute;left:64px;bottom:56px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px;background:rgba(8,8,8,.5)}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
`)+`<img class="bg" src="./img-slide01.jpg" alt=""><div class="shade"></div><div class="diamond d1"></div>
<img class="logo" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))" src="../../../../../marca/logos/logo-branco.png" alt="Fast">
<div class="box"><div class="title">QUAL <span class="hl">PARAFUSO PLACO</span><br>USAR EM CADA PLACA?</div><div class="dash"></div><div class="sub">Placa de gesso, Glasroc X e cimentícia</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;
S['02']=head(`
.frame{position:absolute;left:64px;top:64px;width:952px;height:634px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover}
.pill{position:absolute;bottom:22px;z-index:2;background:#D21217;color:#fff;font-weight:700;font-size:22px;letter-spacing:.08em;text-transform:uppercase;padding:8px 22px;border-radius:9999px}
.d1{right:-40px;top:690px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:752px;z-index:3}
.title{font-size:70px}.body{margin-top:16px;font-size:26px;line-height:1.4;max-width:880px}
.body p+p{margin-top:8px}.body b{color:#191A1A}
`)+`<div class="dots"></div><div class="frame"><img src="./img-slide02.jpg" alt=""><span class="pill" style="left:22px">Placa de gesso</span><span class="pill" style="right:22px">Glasroc X</span></div><div class="diamond d1"></div>
<div class="col"><div class="title"><span class="red">GESSO E GLASROC X:</span><br>O PERFIL DEFINE O PARAFUSO</div><div class="dash" style="margin-top:14px"></div>
<div class="body"><p><b>Gesso, perfil até 0,7 mm:</b> Parafuso TTPC, ponta agulha.</p><p><b>Gesso, perfil acima de 0,7 até 2,0 mm:</b> Parafuso TTPF, ponta broca.</p><p><b>Glasroc X:</b> Parafuso Glasroc PA ou PB, conforme a espessura do perfil.</p></div></div>
`+tail;
S['03']=head(`
.photo{position:absolute;right:0;top:0;width:560px;height:1350px;clip-path:polygon(24% 0,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:55% 50%}
.pill{position:absolute;left:150px;z-index:2;background:#D21217;color:#fff;font-weight:700;font-size:21px;letter-spacing:.08em;text-transform:uppercase;padding:8px 20px;border-radius:9999px}
.col{position:absolute;left:64px;width:470px;top:170px;z-index:3}
.title{font-size:76px}.body{margin-top:22px;font-size:30px;line-height:1.42}
.body p+p{margin-top:14px}.body b{color:#191A1A}
.d1{left:430px;top:1080px;z-index:3;width:100px;height:100px}
`)+`<div class="dots"></div>
<div class="col"><div class="title"><span class="red">CIMENTÍCIA</span> E <span class="red">STEEL FRAME:</span> PARAFUSO PRÓPRIO</div><div class="dash" style="margin-top:18px"></div>
<div class="body"><p><b>Placa cimentícia:</b> parafuso específico, conforme o fabricante e o sistema.</p><p><b>Steel Frame:</b> parafuso metal/metal (TRPF), adequado à ligação entre os perfis, conforme a especificação do sistema.</p></div></div>
<div class="photo"><img src="./img-slide03.jpg" alt=""><span class="pill" style="top:690px">Cimentícia</span><span class="pill" style="top:1250px">Steel Frame</span></div>
`+tail;
const nums=[[.105,'1'],[.285,'2'],[.475,'3'],[.67,'4'],[.88,'5']];
S['04']=head(`
.col{position:absolute;left:64px;right:64px;top:64px;z-index:3}
.title{font-size:88px}
.list{margin-top:18px;font-size:29px;line-height:1.38;color:#3C3C3B}
.list div{display:flex;gap:14px;align-items:baseline}
.list i{font-style:normal;font-family:"Anton",sans-serif;color:#D21217;font-size:34px;width:26px}
.list b{color:#191A1A}
.note{margin-top:14px;font-size:25px;color:#3C3C3B;font-weight:600}
.photo{position:absolute;left:0;right:0;bottom:0;height:610px;clip-path:polygon(0 10%,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.n{position:absolute;top:130px;width:54px;height:54px;border-radius:50%;background:#D21217;color:#fff;font-family:"Anton",sans-serif;font-size:30px;display:flex;align-items:center;justify-content:center;transform:translateX(-50%);box-shadow:0 6px 14px rgba(0,0,0,.35);z-index:2}
`)+`<div class="dots"></div>
<div class="col"><div class="title"><span class="red">CADA PARAFUSO</span><br>NO SEU LUGAR</div><div class="dash" style="margin-top:14px"></div>
<div class="list"><div><i>1</i><span><b>Drywall TTPC:</b> ponta agulha, perfis até 0,7 mm</span></div><div><i>2</i><span><b>Drywall TTPF:</b> ponta broca, perfis acima de 0,7 até 2,0 mm</span></div><div><i>3</i><span><b>Glasroc X:</b> parafusos PA ou PB, conforme a espessura do perfil</span></div><div><i>4</i><span><b>Placa cimentícia:</b> parafuso específico, conforme o fabricante e o sistema</span></div><div><i>5</i><span><b>Steel Frame:</b> parafuso metal/metal adequado à ligação</span></div></div>
<div class="note">Na dúvida, consulte o projeto técnico e as recomendações do fabricante.</div></div>
<div class="photo"><img src="./img-slide04.jpg" alt="">${nums.map(([x,t])=>`<span class="n" style="left:${x*100}%">${t}</span>`).join('')}</div>
`+tail;
for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
