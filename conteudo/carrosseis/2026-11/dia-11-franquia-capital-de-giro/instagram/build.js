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
.shade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(8,8,8,.5) 0%,rgba(8,8,8,0) 16%),linear-gradient(to top,rgba(8,8,8,.98) 0%,rgba(8,8,8,.94) 40%,rgba(8,8,8,0) 70%);z-index:1}
.d1{right:-46px;top:-46px;z-index:3}
.content{position:absolute;left:64px;right:64px;bottom:176px;z-index:4}
.title{font-size:88px;color:#fff}
.dash{margin-top:20px}
.sub{font-weight:600;font-size:30px;color:#F5F4F2;margin-top:18px}
.swipe{position:absolute;left:64px;bottom:64px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
`)+`<img class="bg" src="./img-slide01.jpg" alt=""><div class="shade"></div><div class="diamond d1"></div>
<img class="logo" style="filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))" src="../../../../../marca/logos/logo-branco.png" alt="Fast">
<div class="content"><div class="title">COMO UMA <span class="hl">LOJA NOVA</span><br>SE SUSTENTA NOS<br>PRIMEIROS MESES?</div><div class="dash"></div><div class="sub">Capital de giro: o que é e para que serve</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;
S['02']=head(`
.photo{position:absolute;right:0;top:0;width:580px;height:1350px;clip-path:polygon(24% 0,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.col{position:absolute;left:64px;width:470px;top:250px;z-index:3}
.title{font-size:78px}.body{margin-top:22px;font-size:31px;line-height:1.42}
.d1{left:440px;top:1060px;width:100px;height:100px;z-index:3}
`)+`<div class="dots"></div>
<div class="col"><div class="title">O QUE É <span class="red">CAPITAL DE GIRO</span></div><div class="dash" style="margin-top:20px"></div>
<div class="body">A reserva que mantém a loja operando enquanto o faturamento ainda não sustenta a própria operação.</div></div>
<div class="photo"><img src="./img-slide02.jpg" alt=""></div><div class="diamond d1"></div>
`+tail;
S['03']=head(`
.bg{object-position:50% 30%}
.box{position:absolute;left:64px;right:64px;bottom:80px;z-index:4;background:rgba(8,8,8,.9);border-radius:20px;padding:42px 50px 44px}
.title{font-size:84px;color:#fff}.dash{margin-top:16px}
.body{color:#F5F4F2;margin-top:20px;font-size:29px;line-height:1.42}
.note{margin-top:16px;font-size:20px;color:#D9D9D9;line-height:1.4}
.d1{right:-30px;top:130px;z-index:3}
`)+`<img class="bg" src="./img-slide03.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title"><span class="hl">R$ 45 MIL</span> PARA OS 4<br>PRIMEIROS MESES</div><div class="dash"></div>
<div class="body">Na Fast Franchising, o capital de giro de R$ 45 mil faz parte do investimento inicial e cobre os 4 primeiros meses de operação.</div>
<div class="note">Valor informado pela franqueadora. Condições na Circular de Oferta de Franquia.</div></div>
`+tail;
S['04']=head(`
.col{position:absolute;left:64px;right:64px;top:84px;z-index:3}
.title{font-size:96px}.body{margin-top:22px;font-size:37px;line-height:1.4}
.photo{position:absolute;left:0;right:0;bottom:0;height:690px;clip-path:polygon(0 12%,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 60%}
.d1{right:-40px;top:600px;z-index:3}
`)+`<div class="dots"></div>
<div class="col"><div class="title">ANTES DE ASSINAR,<br><span class="red">LEIA A COF</span></div><div class="dash" style="margin-top:16px"></div>
<div class="body">A Circular de Oferta de Franquia, entregue com no mínimo 10 dias de antecedência da assinatura ou de qualquer pagamento, traz todas as condições.</div></div>
<div class="photo"><img src="./img-slide04.jpg" alt=""></div><div class="diamond d1"></div>
`+tail;
for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
