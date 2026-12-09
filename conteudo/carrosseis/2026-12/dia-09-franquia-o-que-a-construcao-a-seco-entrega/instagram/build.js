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
.bg{object-position:50% 40%}
.shadeTop{position:absolute;left:0;right:0;top:0;height:240px;background:linear-gradient(to bottom,rgba(8,8,8,.7) 0%,rgba(8,8,8,0) 100%);z-index:1}
.card{position:absolute;left:64px;right:64px;bottom:150px;z-index:3;background:#F5F4F2;border-radius:24px;padding:44px 52px 48px;box-shadow:0 24px 50px rgba(0,0,0,.35)}
.card:before{content:"";position:absolute;left:0;top:44px;bottom:48px;width:12px;background:#D21217;border-radius:0 8px 8px 0}
.title{font-size:80px;line-height:1.2}
.dash{margin-top:16px}
.sub{margin-top:18px;font-weight:600;font-size:30px;color:#3C3C3B}
.swipe{position:absolute;left:64px;bottom:64px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px;background:rgba(8,8,8,.35)}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
.d1{right:-46px;top:150px;z-index:2}
`)+`<img class="bg" src="./img-slide01.jpg" alt=""><div class="shadeTop"></div><div class="diamond d1"></div>
<img class="logo" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))" src="../../../../../marca/logos/logo-branco.png" alt="Fast">
<div class="card"><div class="title">O QUE A CONSTRUÇÃO A SECO ENTREGA PARA QUEM <span class="red">CONSTRÓI?</span></div><div class="dash"></div>
<div class="sub">O que o cliente da loja Fast procura</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;

S['02']=head(`
.col{position:absolute;left:64px;right:64px;top:84px;z-index:3}
.title{font-size:120px;line-height:1.15}
.body{margin-top:22px;font-size:32px;max-width:900px}
.photo{position:absolute;left:0;right:0;bottom:0;height:880px;clip-path:polygon(0 10%,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.d1{right:-40px;top:430px;z-index:3}
`)+`<div class="dots"></div>
<div class="col"><div class="title"><span class="red">OBRA</span> RÁPIDA</div><div class="dash" style="margin-top:14px"></div>
<div class="body">O sistema é leve, preciso e industrializado, e isso dá agilidade na obra.</div></div>
<div class="photo"><img src="./img-slide02.jpg" alt=""></div><div class="diamond d1"></div>
<img class="logo" style="display:none" src="" alt="">
`+tail;

S['03']=head(`
.bg{object-position:60% 50%}
.box{position:absolute;left:64px;right:64px;top:64px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:40px 48px 44px}
.title{font-size:96px;color:#fff;line-height:1.15}
.dash{margin-top:14px}
.box .body{margin-top:20px;font-size:31px;line-height:1.42;color:#F5F4F2}
.d1{right:-40px;bottom:200px;z-index:3}
`)+`<img class="bg" src="./img-slide03.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title"><span class="hl">OBRA LIMPA</span></div><div class="dash"></div>
<div class="body">A montagem a seco reduz a sujeira do canteiro e deixa a obra mais organizada.</div></div>
`+tail;

S['04']=head(`
.strip{position:absolute;top:0;right:0;width:500px;height:1350px;clip-path:polygon(22% 0,100% 0,100% 100%,0 100%);z-index:1}
.strip img{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.col{position:absolute;left:64px;width:500px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3}
.title{font-size:100px;line-height:1.15}
.dash{margin-top:16px}
.body{margin-top:24px;font-size:30px;line-height:1.42;color:#3C3C3B}
.d1{left:440px;top:1110px;z-index:4}
`)+`<div class="dots"></div><div class="strip"><img src="./img-slide04.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">MAIS<br><span class="red">CONFORTO</span></div><div class="dash"></div>
<div class="body">Com a lã e a montagem certas, a parede ajuda no conforto térmico e acústico do ambiente.</div></div>
`+tail;

S['05']=head(`
.frame{position:absolute;left:64px;top:64px;width:952px;height:680px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.d1{right:40px;top:686px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:830px;z-index:3}
.title{font-size:92px;line-height:1.2}
.body{margin-top:20px;font-size:32px;max-width:940px;line-height:1.42}
`)+`<div class="dots"></div><div class="frame"><img src="./img-slide05.png" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">E É ISSO QUE A <span class="red">LOJA FAST</span> VENDE</div><div class="dash" style="margin-top:14px"></div>
<div class="body">Do perfil de aço ao rejunte, o material para quem constrói a seco.</div></div>
`+tail;

for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
