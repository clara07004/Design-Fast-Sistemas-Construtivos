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
// 1 CAPA: foto a direita com corte diagonal, titulo a esquerda
S['01']=head(`
.strip{position:absolute;top:0;right:0;width:600px;height:1350px;clip-path:polygon(26% 0,100% 0,100% 100%,0 100%);z-index:1}
.strip img{width:100%;height:100%;object-fit:cover;object-position:50% 60%}
.col{position:absolute;left:64px;width:560px;top:170px;z-index:4}
.title{font-size:82px;line-height:1.2}
.dash{margin-top:20px}
.sub{margin-top:24px;font-weight:600;font-size:30px;color:#3C3C3B}
.d1{left:500px;top:900px;z-index:4}
.swipe{position:absolute;left:64px;bottom:64px;z-index:4;border:2px solid #191A1A;border-radius:9999px;padding:12px 26px;display:flex;gap:12px}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#191A1A;text-transform:uppercase}
`)+`<div class="dots"></div><div class="strip"><img src="./img-slide01.jpg" alt=""></div><div class="diamond d1"></div>
<img class="logo" src="../../../../../marca/logos/logo-cor.png" alt="Fast">
<div class="col"><div class="title">DE ONDE VEM O ESTOQUE DA SUA <span class="red">LOJA FAST?</span></div><div class="dash"></div><div class="sub">Da fábrica ao balcão</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;
// 2 tela cheia, caixa escura no topo
S['02']=head(`
.bg{object-position:30% 70%}
.box{position:absolute;left:64px;right:64px;top:64px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:36px 48px 42px}
.title{font-size:78px;color:#fff;line-height:1.22}
.dash{margin-top:16px}
.box .body{margin-top:18px;font-size:29px;line-height:1.42;color:#F5F4F2}
.d1{right:-40px;bottom:200px;z-index:3}
`)+`<img class="bg" src="./img-slide02.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title"><span class="hl">5 CENTROS</span> DE DISTRIBUIÇÃO NA REDE</div><div class="dash"></div>
<div class="body">A rede Fast conta com 5 centros de distribuição para abastecer as lojas.</div></div>
`+tail;
// 3 foto emoldurada no alto, texto embaixo
S['03']=head(`
.frame{position:absolute;left:64px;top:64px;width:952px;height:760px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.d1{right:40px;top:706px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:910px;z-index:3}
.title{font-size:84px;line-height:1.2}
.body{margin-top:20px;font-size:30px;max-width:940px;line-height:1.45}
`)+`<div class="dots"></div><div class="frame"><img src="./img-slide03.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">O PRIMEIRO ESTOQUE <span class="red">VEM DA FÁBRICA</span></div><div class="dash" style="margin-top:16px"></div>
<div class="body">O estoque inicial da loja é comprado direto da fábrica, para a loja vender desde o primeiro dia.</div></div>
`+tail;
// 4 faixa vertical a direita, texto a esquerda
S['04']=head(`
.strip{position:absolute;top:0;right:0;width:470px;height:1350px;clip-path:polygon(24% 0,100% 0,100% 100%,0 100%);z-index:1}
.strip img{width:100%;height:100%;object-fit:cover;object-position:35% 50%}
.col{position:absolute;left:64px;width:520px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3}
.title{font-size:74px;line-height:1.22}
.dash{margin-top:16px}
.body{margin-top:24px;font-size:29px;line-height:1.42}
.d1{left:470px;top:1090px;z-index:4}
`)+`<div class="dots"></div><div class="strip"><img src="./img-slide04.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">INDÚSTRIA, LOGÍSTICA E LOJA <span class="red">NO MESMO FLUXO</span></div><div class="dash"></div>
<div class="body">A rede integra a indústria, a logística e a loja, para a reposição do estoque acompanhar o que a loja vende.</div></div>
`+tail;
for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
