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
.chip{display:inline-block;background:#D21217;color:#fff;border-radius:9999px;padding:6px 22px;font-weight:700;font-size:22px;letter-spacing:.08em;margin-bottom:14px}
${extra}
</style></head><body><div class="canvas">
`;
const tail=`
</div></body></html>
`;
const S={};
const L='../../../../../marca/logos/logo-cor.png';

// 1 capa: texto no alto, foto embaixo com corte diagonal
S['01']=head(`
.top{position:absolute;left:64px;right:64px;top:150px;z-index:4}
.title{font-size:96px;line-height:1.2}
.dash{margin-top:18px}
.sub{margin-top:20px;font-weight:600;font-size:30px;color:#3C3C3B}
.photo{position:absolute;left:0;right:0;bottom:0;height:640px;clip-path:polygon(0 12%,100% 0,100% 100%,0 100%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 60%}
.d1{right:-46px;top:640px;z-index:3}
.swipe{position:absolute;left:64px;bottom:64px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px;background:rgba(8,8,8,.45)}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
`)+`<div class="dots"></div><div class="photo"><img src="./img-slide01.jpg" alt=""></div><div class="diamond d1"></div>
<img class="logo" src="${L}" alt="Fast">
<div class="top"><div class="title">DRYWALL NO BANHEIRO: <span class="red">QUAL PLACA USAR?</span></div><div class="dash"></div>
<div class="sub">ST, RU, Performa RU e RF: cada uma com a sua função</div></div>
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
`+tail;

// 2 faixa vertical a direita com corte diagonal
S['02']=head(`
.strip{position:absolute;top:0;right:0;width:520px;height:1350px;clip-path:polygon(22% 0,100% 0,100% 100%,0 100%);z-index:1}
.strip img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.col{position:absolute;left:64px;width:500px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3}
.title{font-size:104px;line-height:1.15}
.dash{margin-top:16px}
.body{margin-top:24px;font-size:31px;line-height:1.42;color:#3C3C3B}
.d1{left:450px;top:1110px;z-index:4}
`)+`<div class="dots"></div><div class="strip"><img src="./img-slide02.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">ST:<br><span class="red">ÁREA SECA</span></div><div class="dash"></div><div class="body">A placa comum serve para quarto, sala e corredor, onde não há umidade.</div></div>
`+tail;

// 3 foto cheia + caixa escura no alto
S['03']=head(`
.bg{object-position:50% 70%}
.box{position:absolute;left:64px;right:64px;top:64px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:40px 48px 44px}
.title{font-size:100px;color:#fff;line-height:1.15}
.dash{margin-top:14px}
.box .body{margin-top:20px;font-size:32px;line-height:1.42;color:#F5F4F2}
.d1{right:-40px;bottom:200px;z-index:3}
`)+`<img class="bg" src="./img-slide03.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="title">RU: <span class="hl">ÁREA ÚMIDA</span></div><div class="dash"></div>
<div class="body">A placa verde, resistente à umidade, é a indicada para banheiro, cozinha e lavanderia.</div></div>
`+tail;

// 4 faixa a esquerda (espelhada), texto a direita
S['04']=head(`
.strip{position:absolute;top:0;left:0;width:500px;height:1350px;clip-path:polygon(0 0,100% 0,78% 100%,0 100%);z-index:1}
.strip img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.col{position:absolute;left:530px;right:50px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3}
.title{font-size:72px;line-height:1.18}
.dash{margin-top:16px}
.body{margin-top:24px;font-size:29px;line-height:1.42;color:#3C3C3B}
.d1{left:380px;top:1110px;z-index:4}
.strip img.placa{position:absolute;left:70px;top:420px;width:300px;height:456px;object-fit:fill;border-radius:6px;box-shadow:0 22px 44px rgba(0,0,0,.45);transform:rotate(-4deg)}
`)+`<div class="dots"></div><div class="strip"><img src="./img-slide04.jpg" alt=""><img class="placa" src="./img-placa-performa-ru.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">PERFORMA RU: <span class="red">ÁREA ÚMIDA E IMPACTO</span></div><div class="dash"></div>
<div class="body">A placa de cartão azul é indicada para cozinhas, banheiros, lavabos e áreas de serviço, onde há umidade, impacto e objetos para instalar.</div><div class="body" style="margin-top:16px"><b>50% mais resistente a impactos</b> que as placas convencionais, segundo a ficha técnica.</div></div>
`+tail;

// 5 foto emoldurada no alto
S['05']=head(`
.frame{position:absolute;left:64px;top:64px;width:952px;height:700px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:62% 50%}
.d1{right:40px;top:706px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:850px;z-index:3}
.title{font-size:120px;line-height:1.15}
.body{margin-top:20px;font-size:33px;max-width:940px;line-height:1.42}
`)+`<div class="dots"></div><div class="frame"><img src="./img-slide05.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">RF: <span class="red">FOGO</span></div><div class="dash" style="margin-top:14px"></div>
<div class="body">A placa rosa atende ambientes com exigência de resistência ao fogo. O tempo de resistência é do sistema montado, não da placa sozinha.</div></div>
`+tail;

// 6 foto cheia + caixa escura embaixo
S['06']=head(`
.bg{object-position:50% 35%}
.box{position:absolute;left:64px;right:64px;bottom:64px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:36px 48px 42px}
.title{font-size:80px;color:#fff;line-height:1.2}
.dash{margin-top:14px}
.box .body{margin-top:18px;font-size:30px;line-height:1.42;color:#F5F4F2}
.d1{right:-40px;top:240px;z-index:3}
`)+`<img class="bg" src="./img-slide06.jpg" alt=""><div class="diamond d1"></div>
<div class="box"><div class="chip">ERRO 1</div><div class="title"><span class="hl">PLACA COMUM</span><br>NO BANHEIRO</div><div class="dash"></div>
<div class="body">A ST é indicada para áreas secas. Confira a cor da placa antes de fechar a parede: no banheiro, use a RU (verde) ou a Performa RU (azul).</div></div>
`+tail;

// 7 foto no alto com corte diagonal embaixo, texto abaixo
S['07']=head(`
.photo{position:absolute;left:0;right:0;top:0;height:640px;clip-path:polygon(0 0,100% 0,100% 100%,0 88%);z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 38%}
.col{position:absolute;left:64px;right:64px;top:700px;z-index:3}
.title{font-size:92px;line-height:1.15}
.body{margin-top:18px;font-size:30px;line-height:1.42;color:#3C3C3B}
.d1{right:-40px;top:560px;z-index:3}
`)+`<div class="dots"></div><div class="photo"><img src="./img-slide07.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="chip">ERRO 2</div><div class="title">PESO SEM <span class="red">REFORÇO</span></div><div class="dash" style="margin-top:14px"></div>
<div class="body">Armário, bancada e caixa de descarga acoplada pedem reforço entre os montantes, previsto no projeto. A Performa RU suporta até 50 kg direto na placa (carga de cisalhamento) e, em alguns casos, dispensa o reforço.</div></div>
`+tail;

// 8 painel de foto arredondado a esquerda, texto a direita
S['08']=head(`
.card{position:absolute;left:64px;top:64px;width:420px;height:1222px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.card img{width:100%;height:100%;object-fit:cover;object-position:50% 70%}
.col{position:absolute;left:530px;right:64px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3}
.title{font-size:84px;line-height:1.18}
.dash{margin-top:16px}
.body{margin-top:24px;font-size:29px;line-height:1.42;color:#3C3C3B}
.d1{left:400px;top:1090px;z-index:4}
`)+`<div class="dots"></div><div class="card"><img src="./img-slide08.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="title">NO BOX, PEÇA O <span class="red">PROJETO</span></div><div class="dash"></div>
<div class="body">A RU resiste à umidade, mas o contato direto com água pede proteção definida em projeto. Confirme o tratamento do box com o seu projetista.</div></div>
`+tail;

for(const[n,h]of Object.entries(S))fs.writeFileSync(`slide-${n}.html`,h,'utf8');
