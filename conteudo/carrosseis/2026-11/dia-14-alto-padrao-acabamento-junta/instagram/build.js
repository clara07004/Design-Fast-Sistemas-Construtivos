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
body,.canvas{background:#19273F}
.bg{top:340px;height:1110px;object-position:50% 100%;-webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 18%);mask-image:linear-gradient(to bottom,transparent 0%,#000 18%)}
.content{position:absolute;left:64px;right:64px;top:128px;z-index:4}
.label{font-weight:700;font-size:22px;letter-spacing:.18em;color:#FFCE00;text-transform:uppercase;margin-bottom:10px}
.title{font-size:84px;color:#fff;line-height:1.3}
.hl{display:inline-block;margin-top:4px}
.box{position:absolute;left:48px;right:48px;bottom:130px;z-index:4;background:rgba(10,12,16,.84);border-radius:20px;padding:26px 32px}
.sub{font-weight:600;font-size:30px;color:#F5F4F2;line-height:1.4}
.swipe{position:absolute;left:64px;bottom:56px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px;background:rgba(10,12,16,.5)}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
`)+`<img class="bg" src="./img-slide01.jpg" alt="">
<img class="logo" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))" src="../../../../../marca/logos/logo-branco.png" alt="Fast">
<div class="content"><div class="label">Steel Frame</div><div class="title">COMO FICA UMA CASA<br>DE ALTO PADRÃO<br><span class="hl">SEM JUNTA APARENTE?</span></div></div>
<div class="box"><div class="sub">Fachada e parede interna, produto por produto</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;
S['02']=head(`
.frame{position:absolute;left:64px;top:64px;width:952px;height:700px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:50% 62%}
.d1{right:-40px;top:720px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:800px;z-index:3}
.title{font-size:80px}.body{margin-top:16px;font-size:29px;line-height:1.4;max-width:930px}
`)+`<div class="dots"></div><div class="frame"><img src="./img-slide02.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">NA FACHADA:<br><span class="red">SISTEMA COMPLETO</span></div><div class="dash" style="margin-top:14px"></div>
<div class="body">Placa Glasroc X, membrana Tyvek HW com Tyvek Tape (barreira de ar e água), parafusos Glasroc, Placoplast Basecoat e malha GRX de fibra de vidro, que ajuda a reduzir trincas.</div></div>
`+tail;
S['03']=head(`
.bg{object-position:50% 50%}
.box{position:absolute;left:64px;right:64px;top:64px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:36px 44px 40px}
.title{font-size:80px;color:#fff}.dash{margin-top:14px}
.body{color:#F5F4F2;margin-top:18px;font-size:27px;line-height:1.42}
.d1{right:-30px;top:700px;z-index:3}
`)+`<img class="bg" src="./img-slide03.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title">JUNTA INVISÍVEL NA <span class="hl">CIMENTÍCIA</span></div><div class="dash"></div>
<div class="body">Sistema de juntas Brasilit: primer, cordão delimitador, massa para junta com FibroTape e massa de acabamento, em demãos e na ordem. A garantia do sistema só vale se todas as etapas forem seguidas.</div></div>
`+tail;
S['04']=head(`
.photo{position:absolute;right:0;top:0;width:520px;height:1350px;clip-path:polygon(24% 0,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:60% 50%}
.col{position:absolute;left:64px;width:490px;top:150px;z-index:3}
.title{font-size:80px}.body{margin-top:22px;font-size:31px;line-height:1.42}
.d1{left:440px;top:1060px;width:100px;height:100px;z-index:3}
`)+`<div class="dots"></div>
<div class="col"><div class="title">POR DENTRO:<br><span class="red">MASSA E FITA</span><br>NA ORDEM</div><div class="dash" style="margin-top:18px"></div>
<div class="body">Na parede de drywall, massa para juntas (Placomix, da Placo), fita e cantoneira nas quinas. Para alto padrão, a cartilha de pintura indica massa corrida lixada e tinta premium.</div></div>
<div class="photo"><img src="./img-slide04.jpg" alt=""></div><div class="diamond d1"></div>
`+tail;
for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
