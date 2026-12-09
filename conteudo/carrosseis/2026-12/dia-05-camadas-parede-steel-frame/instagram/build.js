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
.track{position:absolute;left:64px;bottom:56px;z-index:6;display:flex;gap:10px}
.track span{border-radius:9999px;padding:8px 22px;font-weight:700;font-size:20px;letter-spacing:.06em;text-transform:uppercase;background:rgba(25,26,26,.85);color:#fff}
.track span.on{background:#D21217}
${extra}
</style></head><body><div class="canvas">
`;
const tail=`
</div></body></html>
`;
const S={};

// 1 CAPA: texto no alto (off-white), foto embaixo com corte diagonal, chips das 3 camadas
S['01']=head(`
.top{position:absolute;left:64px;right:64px;top:140px;z-index:4}
.title{font-size:92px;line-height:1.2}
.dash{margin-top:18px}
.chips{margin-top:26px;display:flex;gap:12px}
.chips span{background:#191A1A;color:#fff;border-radius:9999px;padding:8px 24px;font-weight:700;font-size:24px;letter-spacing:.06em;text-transform:uppercase}
.chips span:first-child{background:#D21217}
.photo{position:absolute;left:0;right:0;bottom:0;height:790px;clip-path:polygon(0 11%,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.d1{right:-46px;top:560px;z-index:3}
.swipe{position:absolute;left:64px;bottom:64px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px;background:rgba(8,8,8,.45)}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
`)+`<div class="dots"></div>
<div class="photo"><img src="./img-slide01.jpg" alt=""></div><div class="diamond d1"></div>
<img class="logo" src="../../../../../marca/logos/logo-cor.png" alt="Fast">
<div class="top"><div class="title">DE QUE É FEITA A PAREDE DE <span class="red">STEEL FRAME?</span></div><div class="dash"></div>
<div class="chips"><span>Por fora</span><span>No meio</span><span>Por dentro</span></div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;

// 2 foto em tela cheia, caixa escura no topo
S['02']=head(`
.bg{object-position:50% 60%}
.box{position:absolute;left:64px;right:64px;top:64px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:36px 48px 42px}
.title{font-size:70px;color:#fff;line-height:1.25}
.dash{margin-top:14px}
.box .body{margin-top:18px;font-size:28px;line-height:1.42;color:#F5F4F2}
.d1{right:-40px;bottom:200px;z-index:3}
`)+`<img class="bg" src="./img-slide02.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title">POR FORA: <span class="hl">PLACA, MEMBRANA E ACABAMENTO</span></div><div class="dash"></div>
<div class="body">Placa externa (como a Glasroc X) fixada com parafuso próprio. Por trás, a membrana hidrófuga que barra a água. Por cima, basecoat com malha de fibra de vidro.</div></div>
<div class="track"><span class="on">Por fora</span><span>No meio</span><span>Por dentro</span></div>
`+tail;

// 3 foto emoldurada no alto, texto embaixo
S['03']=head(`
.frame{position:absolute;left:64px;top:64px;width:952px;height:600px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.d1{right:40px;top:546px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:740px;z-index:3}
.title{font-size:92px;line-height:1.2}
.body{margin-top:20px;font-size:32px;max-width:940px;line-height:1.45}
`)+`<div class="dots"></div><div class="frame"><img src="./img-slide03.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">NO MEIO: <span class="red">AÇO E LÃ</span></div><div class="dash" style="margin-top:16px"></div>
<div class="body">Os perfis de aço galvanizado formam a estrutura da casa. Entre eles, a lã de vidro, de rocha ou de PET cuida do conforto térmico e acústico.</div></div>
<div class="track"><span>Por fora</span><span class="on">No meio</span><span>Por dentro</span></div>
`+tail;

// 4 faixa vertical de foto a direita, texto a esquerda
S['04']=head(`
.strip{position:absolute;top:0;right:0;width:470px;height:1350px;clip-path:polygon(24% 0,100% 0,100% 100%,0 100%);z-index:1}
.strip img{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.col{position:absolute;left:64px;width:520px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3}
.title{font-size:78px;line-height:1.22}
.dash{margin-top:16px}
.body{margin-top:24px;font-size:29px;line-height:1.42}
.d1{left:470px;top:1090px;z-index:4}
`)+`<div class="dots"></div><div class="strip"><img src="./img-slide04.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">POR DENTRO: <span class="red">PLACA DE GESSO</span></div><div class="dash"></div>
<div class="body">Placa de gesso acartonado com as juntas tratadas, pronta para pintura. ST em área seca, RU em área úmida e Performa onde há impacto e fixação de peso.</div></div>
<div class="track"><span>Por fora</span><span>No meio</span><span class="on">Por dentro</span></div>
`+tail;

for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
