const fs=require('fs');
const head=(extra)=>`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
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

// CAPA: foto full-bleed descida, titulo direto sobre o teto claro, etiquetas das linhas no piso
S['01']=head(`
.canvas{background:#E0D4C7}
.bg{transform:translateY(170px);object-position:50% 0}
.fade{position:absolute;left:0;right:0;top:0;height:420px;background:linear-gradient(to bottom,#E0D4C7 0%,#E0D4C7 38%,rgba(224,212,199,0) 100%);z-index:1}
.d1{right:-46px;top:-46px;z-index:3}
.content{position:absolute;left:64px;top:150px;width:900px;z-index:4}
.title{font-size:88px}
.dash{margin-top:22px}
.sub{font-weight:600;font-size:32px;color:#3C3C3B;margin-top:20px}
.tags{position:absolute;left:64px;bottom:150px;width:760px;z-index:4;display:flex;flex-wrap:wrap;gap:12px}
.tag{background:#F5F4F2;border-radius:9999px;padding:10px 22px;font-weight:700;font-size:22px;color:#191A1A;text-transform:uppercase;letter-spacing:.04em;box-shadow:0 6px 14px rgba(0,0,0,.18);display:flex;align-items:center;gap:10px;white-space:nowrap}
.tag i{display:block;width:12px;height:12px;background:#D21217;transform:rotate(45deg)}
.swipe{position:absolute;left:64px;bottom:64px;z-index:4;background:#191A1A;border-radius:9999px;padding:14px 28px;display:flex;gap:12px}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
`)+`<img class="bg" src="./img-slide01.png" alt=""><div class="fade"></div><div class="diamond d1"></div>
<img class="logo" src="../../../../../marca/logos/logo-cor.png" alt="Fast">
<div class="content"><div class="title">O QUE VOCÊ VAI<br>VENDER NA SUA<br><span class="hl">LOJA FAST?</span></div><div class="dash"></div><div class="sub">Do perfil de aço ao rejunte</div></div>
<div class="tags"><div class="tag"><i></i>Steel Frame</div><div class="tag"><i></i>Drywall e placas</div><div class="tag"><i></i>Forros e pisos</div><div class="tag"><i></i>Argamassas e rejuntes</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;

// SLIDE 2: foto real do Drive, titulo direto sobre o concreto
S['02']=head(`
.bg{object-position:50% 0}
.wash{position:absolute;inset:0;background:linear-gradient(to top,rgba(245,244,242,.88) 0%,rgba(245,244,242,.74) 34%,rgba(245,244,242,0) 52%);z-index:1}
.d1{right:-46px;top:-46px;z-index:3}
.col{position:absolute;left:64px;right:64px;bottom:110px;z-index:3}
.title{font-size:124px}
.dash{margin-top:20px}
.body{margin-top:22px;font-size:35px;line-height:1.42;color:#191A1A;font-weight:500;width:880px}
`)+`<img class="bg" src="./img-slide02.jpg" alt=""><div class="wash"></div><div class="diamond d1"></div>
<div class="col"><div class="title"><span class="hl">STEEL FRAME</span></div><div class="dash"></div>
<div class="body">Perfis de aço galvanizado para estruturar casas, sobrados e ampliações.</div></div>
`+tail;

// SLIDE 3: painel off-white diagonal a esquerda, estrutura de aco da foto a direita
S['03']=head(`
.bg{object-position:50% 0}
.panel{position:absolute;left:0;top:0;width:720px;height:1350px;background:#F5F4F2;clip-path:polygon(0 0,100% 0,76% 100%,0 100%);z-index:2}
.panel .dots{position:absolute;inset:0}
.col{position:absolute;left:64px;width:460px;top:440px;z-index:3}
.title{font-size:104px}
.dash{margin-top:20px}
.body{margin-top:24px;font-size:32px;line-height:1.45}
.d1{right:-46px;top:-46px;z-index:3}
`)+`<img class="bg" src="./img-slide03.png" alt=""><div class="panel"><div class="dots"></div></div><div class="diamond d1"></div>
<div class="col"><div class="title">DRYWALL<br><span class="red">E PLACAS</span></div><div class="dash"></div>
<div class="body">Paredes, divisórias, forros e fachadas, com a placa certa para cada ambiente.</div></div>
`+tail;

// SLIDE 4: titulo direto sobre o forro claro, no topo
S['04']=head(`
.bg{object-position:50% 0}
.wash{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(245,244,242,.78) 0%,rgba(245,244,242,.5) 34%,rgba(245,244,242,0) 55%);z-index:1}
.d1{right:-46px;top:-46px;z-index:3}
.col{position:absolute;left:64px;top:96px;width:640px;z-index:3}
.title{font-size:108px}
.dash{margin-top:20px}
.body{margin-top:22px;font-size:32px;line-height:1.45;color:#191A1A;font-weight:500}
`)+`<img class="bg" src="./img-slide04.png" alt=""><div class="wash"></div><div class="diamond d1"></div>
<div class="col"><div class="title">FORROS<br><span class="hl">E PISOS</span></div><div class="dash"></div>
<div class="body">Forros para acabamento e acústica, e pisos vinílicos para o chão da obra.</div></div>
`+tail;

// SLIDE 5: titulo a direita, sobre o porcelanato claro
S['05']=head(`
.bg{object-position:50% 0}
.wash{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(245,244,242,.7) 0%,rgba(245,244,242,.4) 40%,rgba(245,244,242,0) 60%);z-index:1}
.d1{left:-46px;bottom:-46px;z-index:3}
.col{position:absolute;right:64px;width:520px;top:64px;z-index:3}
.title{font-size:80px}
.dash{margin-top:20px}
.body{margin-top:22px;font-size:32px;line-height:1.45;color:#191A1A;font-weight:500}
`)+`<img class="bg" src="./img-slide05.png" alt=""><div class="wash"></div><div class="diamond d1"></div>
<div class="col"><div class="title">ARGAMASSAS E<br><span class="hl">REJUNTES</span></div><div class="dash"></div>
<div class="body">O material de assentar e acabar que fecha a obra.</div></div>
`+tail;

// SLIDE 6: foto real da loja, cartao escuro embaixo sobre o piso
S['06']=head(`
.bg{object-position:50% 0}
.box{position:absolute;left:64px;right:64px;bottom:80px;z-index:4;background:rgba(25,26,26,.94);border-radius:20px;padding:42px 50px 44px}
.title{font-size:84px;color:#fff}.dash{margin-top:16px}
.body{color:#F5F4F2;margin-top:20px;font-size:29px;line-height:1.42}
.d1{right:-46px;top:-46px;z-index:3}
`)+`<img class="bg" src="./img-slide06.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title">A OBRA INTEIRA<br><span class="hl">NO MESMO BALCÃO</span></div><div class="dash"></div>
<div class="body">O estoque inicial com esse mix é comprado direto da fábrica, para a loja vender desde o primeiro dia.</div></div>
`+tail;

for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
