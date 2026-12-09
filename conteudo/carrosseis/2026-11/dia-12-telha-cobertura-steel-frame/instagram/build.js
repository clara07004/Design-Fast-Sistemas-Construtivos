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
.bg{object-position:50% 60%}
.shade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(8,8,8,.88) 0%,rgba(8,8,8,.6) 30%,rgba(8,8,8,0) 48%),linear-gradient(to top,rgba(8,8,8,.95) 0%,rgba(8,8,8,.7) 18%,rgba(8,8,8,0) 34%);z-index:1}
.d1{right:-46px;bottom:150px;z-index:3}
.content{position:absolute;left:64px;right:64px;top:132px;z-index:4}
.title{font-size:92px;color:#fff}
.dash{margin-top:20px}
.swipe{position:absolute;left:64px;bottom:64px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
.sub{position:absolute;left:64px;bottom:140px;z-index:4;font-weight:600;font-size:30px;color:#F5F4F2;text-shadow:0 2px 8px rgba(0,0,0,.6)}
`)+`<img class="bg" src="./img-slide01.jpg" alt="">
<div class="shade"></div><div class="diamond d1"></div>
<img class="logo" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))" src="../../../../../marca/logos/logo-branco.png" alt="Fast">
<div class="content"><div class="title">QUAL TELHA USAR<br>EM UMA COBERTURA<br>DE <span class="hl">STEEL FRAME?</span></div><div class="dash"></div></div>
<div class="sub">A estrutura de aço e as três telhas mais comuns</div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;
S['02']=head(`
.frame{position:absolute;left:64px;top:64px;width:952px;height:640px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:35% 40%}
.d1{right:40px;top:646px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:772px;z-index:3}
.title{font-size:84px}.body{margin-top:18px;font-size:29px;max-width:930px}
`)+`<div class="dots"></div><div class="frame"><img src="./img-slide02.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">A <span class="red">TRELIÇA</span> DE AÇO<br>FAZ O TELHADO</div><div class="dash" style="margin-top:16px"></div>
<div class="body">No Steel Frame, a cobertura se apoia em treliças de aço, que podem vir pré-montadas. A telha é escolhida depois.</div></div>
`+tail;
S['03']=head(`
.bg{object-position:50% 40%}
.box{position:absolute;left:64px;right:64px;bottom:80px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:40px 48px 44px}
.title{font-size:80px;color:#fff}.dash{margin-top:16px}
.body{color:#F5F4F2;margin-top:20px;font-size:27px;line-height:1.4}
.body p+p{margin-top:12px}.body b{color:#fff}
.d1{right:-30px;top:130px;z-index:3}
`)+`<img class="bg" src="./img-slide03.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title">TRÊS TELHAS, <span class="hl">TRÊS USOS</span></div><div class="dash"></div>
<div class="body"><p><b>Trapezoidal de galvalume:</b> galpões, comércio e casas.</p><p><b>Shingle:</b> acabamento residencial, leve, sobre base de placa.</p><p><b>Sanduíche:</b> conforto térmico e acústico.</p></div></div>
`+tail;
S['04']=head(`
.photo{position:absolute;left:0;right:0;bottom:0;height:830px;clip-path:polygon(0 10%,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.col{position:absolute;left:64px;right:64px;top:90px;z-index:3}
.title{font-size:92px}.body{margin-top:20px;font-size:32px}
.d1{right:-40px;top:560px;z-index:3}
`)+`<div class="dots"></div>
<div class="col"><div class="title">A <span class="red">INCLINAÇÃO</span> MUDA<br>DE TELHA PARA TELHA</div><div class="dash" style="margin-top:16px"></div>
<div class="body">Cada telha tem inclinação mínima e fixação próprias. Leve o projeto de cobertura ao especialista e confirme na ficha do fabricante.</div></div>
<div class="photo"><img src="./img-slide04.jpg" alt=""></div><div class="diamond d1"></div>
<img class="logo" style="display:none" src="" alt="">
`+tail;
for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
