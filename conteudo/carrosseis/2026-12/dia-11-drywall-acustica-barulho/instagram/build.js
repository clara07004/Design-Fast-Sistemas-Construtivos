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
.hl{display:inline-block;background:#D21217;color:#fff;line-height:1.0;padding:6px 16px 3px;margin:8px 0 6px;border-radius:6px}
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
const LC='../../../../../marca/logos/logo-cor.png';

// 1 capa: foto cheia + caixa off-white embaixo
S['01']=head(`
.bg{object-position:50% 30%}
.card{position:absolute;left:64px;right:64px;bottom:64px;z-index:4;background:#F5F4F2;border-radius:24px;padding:44px 52px 48px;box-shadow:0 24px 50px rgba(0,0,0,.3)}
.card:before{content:"";position:absolute;left:0;top:44px;bottom:48px;width:12px;background:#D21217;border-radius:0 8px 8px 0}
.title{font-size:84px;line-height:1.2}
.dash{margin-top:18px}
.body{margin-top:16px;font-size:31px;font-weight:600}
.swipe{position:absolute;right:64px;top:64px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px;background:rgba(8,8,8,.5)}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
`)+`<img class="bg" src="./img-slide01.png" alt="">
<img class="logo" src="../../../../../marca/logos/logo-branco.png" alt="Fast">
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
<div class="card"><div class="title">A PAREDE DE DRYWALL <span class="red">DEIXA PASSAR BARULHO?</span></div><div class="dash"></div>
<div class="body">Depende de como ela é montada.</div></div>
`+tail;

// 2 texto no alto, foto com corte diagonal embaixo
S['02']=head(`
.col{position:absolute;left:64px;right:64px;top:70px;z-index:4}
.title{font-size:92px;line-height:1.2}
.dash{margin-top:16px}
.body{margin-top:20px;font-size:31px;max-width:940px}
.photo{position:absolute;left:0;right:0;bottom:0;height:700px;clip-path:polygon(0 14%,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 35%}
.d1{right:-46px;top:520px;z-index:3}
`)+`<div class="dots"></div><div class="photo"><img src="./img-slide02.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">ISOLA DE <span class="red">34 A 60 <span style="text-transform:none">dB</span></span></div><div class="dash"></div>
<div class="body">Conforme a montagem, a parede de drywall isola de cerca de 34 a 60 dB (referência de projeto).</div></div>
`+tail;

// 3 faixa vertical a direita
S['03']=head(`
.strip{position:absolute;top:0;right:0;width:500px;height:1350px;clip-path:polygon(22% 0,100% 0,100% 100%,0 100%);z-index:1}
.strip img{width:100%;height:100%;object-fit:cover;object-position:40% 55%}
.col{position:absolute;left:64px;width:520px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3}
.title{font-size:84px;line-height:1.2}
.dash{margin-top:16px}
.body{margin-top:24px;font-size:31px;line-height:1.42}
.d1{left:430px;top:1110px;z-index:4}
`)+`<div class="dots"></div><div class="strip"><img src="./img-slide03.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title"><span class="red">LÃ</span> DENTRO DA PAREDE</div><div class="dash"></div>
<div class="body">Colocar lã de vidro no vão da parede soma de 6 a 12 dB de isolamento.</div></div>
`+tail;

// 4 foto cheia + caixa escura no alto
S['04']=head(`
.bg{object-position:50% 30%}
.box{position:absolute;left:64px;right:64px;bottom:64px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:40px 48px 44px}
.title{font-size:84px;color:#fff;line-height:1.15}
.dash{margin-top:14px}
.box .body{margin-top:20px;font-size:32px;line-height:1.42;color:#F5F4F2}
.d1{right:-40px;top:200px;z-index:3}
`)+`<img class="bg" src="./img-slide04.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title"><span class="hl">MAIS PLACAS</span><br>MAIS SILÊNCIO</div><div class="dash"></div>
<div class="body">Com 2 placas e perfil estreito, a parede com lã fica em torno de 43 dB. Com 4 placas e perfil mais largo, passa de 50 dB.</div></div>
`+tail;

// 5 foto emoldurada no alto + texto embaixo
S['05']=head(`
.frame{position:absolute;left:64px;top:64px;width:952px;height:620px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:50% 60%}
.d1{right:40px;top:626px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:790px;z-index:3}
.title{font-size:88px;line-height:1.18}
.dash{margin-top:14px}
.body{margin-top:20px;font-size:33px;max-width:940px;line-height:1.42}
`)+`<div class="dots"></div><div class="frame"><img src="./img-slide05.png" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title"><span class="red">BANDA ACÚSTICA</span> NÃO PODE FALTAR</div><div class="dash"></div>
<div class="body">Ela vai nos perfis que tocam piso, teto e outras paredes. Sem ela, o isolamento não se sustenta.</div></div>
`+tail;

// 6 foto cheia + caixa escura embaixo (IA cobre)
S['06']=head(`
.bg{object-position:50% 60%}
.box{position:absolute;left:64px;right:64px;top:48px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:30px 48px 34px}
.title{font-size:72px;color:#fff;line-height:1.2}
.dash{margin-top:14px}
.box .body{margin-top:14px;font-size:28px;line-height:1.4;color:#F5F4F2}
.d1{right:-40px;bottom:260px;z-index:3}
`)+`<img class="bg" src="./img-slide06.png" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title">PARA QUARTO E ESTÚDIO,<br><span class="hl">PAREDE DUPLA</span></div><div class="dash"></div>
<div class="body">Estrutura dupla com lã de vidro chega perto de 60 dB.</div></div>
`+tail;

// 7 painel arredondado a esquerda, texto a direita
S['07']=head(`
.card{position:absolute;left:64px;top:64px;width:440px;height:1222px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.card img{width:100%;height:100%;object-fit:cover;object-position:30% 50%}
.col{position:absolute;left:550px;right:64px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3}
.title{font-size:76px;line-height:1.2}
.dash{margin-top:16px}
.body{margin-top:24px;font-size:29px;line-height:1.42}
.d1{left:420px;top:1090px;z-index:4}
`)+`<div class="dots"></div><div class="card"><img src="./img-slide07.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title"><span class="red">CONTE</span> PARA QUE SERVE A PAREDE</div><div class="dash"></div>
<div class="body">Quarto, home office ou sala de TV: diga o uso ao pedir orçamento, porque a montagem certa muda.</div></div>
`+tail;

for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
