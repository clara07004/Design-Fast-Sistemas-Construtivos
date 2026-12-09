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
.diamond{position:absolute;width:120px;height:120px;background:linear-gradient(135deg,#D21217 0%,#7D1715 100%);transform:rotate(45deg);border-radius:18px;box-shadow:0 14px 28px rgba(0,0,0,.25)}
.logo{position:absolute;top:48px;left:64px;height:56px;z-index:5}
${extra}
</style></head><body><div class="canvas">
`;
const tail=`
</div></body></html>
`;
const S={};

// CAPA: foto full-bleed clara, titulo direto sobre a parede clara (sem base escura)
S['01']=head(`
.bg{object-position:50% 6%}
.wash{position:absolute;inset:0;background:linear-gradient(to right,rgba(245,244,242,.6) 0%,rgba(245,244,242,.25) 45%,rgba(245,244,242,0) 62%);z-index:1}
.d1{right:-46px;top:-46px;z-index:3}
.content{position:absolute;left:64px;top:160px;width:560px;z-index:4}
.title{font-size:80px}
.dash{margin-top:22px}
.sub{font-weight:600;font-size:30px;line-height:1.35;color:#3C3C3B;margin-top:20px;width:460px}
.swipe{position:absolute;left:64px;bottom:64px;z-index:4;background:#191A1A;border-radius:9999px;padding:14px 28px;display:flex;gap:12px}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
`)+`<img class="bg" src="./img-slide01.png" alt=""><div class="wash"></div><div class="diamond d1"></div>
<img class="logo" src="../../../../../marca/logos/logo-cor.png" alt="Fast">
<div class="content"><div class="title">O QUE É A <span class="hl">COF</span><br>E POR QUE LER<br>ANTES DE<br>ASSINAR?</div><div class="dash"></div><div class="sub">Circular de Oferta de Franquia, explicada</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;

// SLIDE 2: titulo direto sobre a mesa clara, documento embaixo
S['02']=head(`
.bg{object-position:50% 20%}
.wash{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(245,244,242,.6) 0%,rgba(245,244,242,.3) 50%,rgba(245,244,242,0) 62%);z-index:1}
.col{position:absolute;left:64px;right:64px;top:96px;z-index:3}
.title{font-size:80px}
.dash{margin-top:20px}
.body{margin-top:22px;font-size:31px;line-height:1.42;color:#191A1A;font-weight:500;width:900px}
.d1{right:-46px;top:-46px;z-index:3}
`)+`<img class="bg" src="./img-slide02.png" alt=""><div class="wash"></div><div class="diamond d1"></div>
<div class="col"><div class="title">A <span class="hl">COF</span> TRAZ TODAS<br>AS CONDIÇÕES<br>POR ESCRITO</div><div class="dash"></div>
<div class="body">É o documento em que a franqueadora apresenta a franquia, com investimento, taxas e condições da oferta, para você analisar antes de decidir.</div></div>
`+tail;

// SLIDE 3: calendario com circulo vermelho visivel, cartao claro embaixo
S['03']=head(`
.bg{object-position:50% 100%}
.box{position:absolute;left:64px;right:64px;bottom:80px;z-index:4;background:#F5F4F2;border-radius:20px;padding:42px 50px 44px;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.title{font-size:84px}.dash{margin-top:16px}
.body{margin-top:20px;font-size:29px;line-height:1.42}
.d1{right:-40px;top:90px;z-index:3}
`)+`<img class="bg" src="./img-slide03.png" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title"><span class="hl">10 DIAS</span> PARA<br>LER COM CALMA</div><div class="dash"></div>
<div class="body">Na Fast Franchising, a COF é entregue com no mínimo 10 dias de antecedência da assinatura ou de qualquer pagamento. Anote as dúvidas e, se quiser, mostre o documento a um advogado de sua confiança.</div></div>
`+tail;

for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
