const fs=require('fs');
const head=`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;font-family:"Poppins",sans-serif;background:#F5F4F2}
.canvas{position:relative;width:1080px;height:1350px;overflow:hidden;background:#F5F4F2}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.title{font-family:"Anton",sans-serif;letter-spacing:.015em;text-transform:uppercase;color:#191A1A;line-height:1.2}
.hl{display:inline-block;background:#D21217;color:#fff;line-height:1.0;padding:6px 16px 3px;margin:8px 0 6px;border-radius:6px}
.red{color:#D21217}
.dash{width:100px;height:8px;background:#D21217;border-radius:4px}
.body{font-size:31px;line-height:1.42;color:#3C3C3B}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(25,26,26,.10) 2px,transparent 2.5px);background-size:34px 34px}
.diamond{position:absolute;width:120px;height:120px;background:linear-gradient(135deg,#D21217 0%,#7D1715 100%);transform:rotate(45deg);border-radius:18px;box-shadow:0 14px 28px rgba(0,0,0,.25)}
.logo{position:absolute;top:48px;left:64px;height:56px;z-index:5}
.pill{display:inline-block;background:#D21217;color:#fff;font-weight:700;font-size:22px;letter-spacing:.12em;text-transform:uppercase;padding:9px 22px;border-radius:9999px;margin-bottom:20px}
`;
const S={};
S['01']=[`.bg{object-position:50% 50%}
.title{position:absolute;left:64px;right:64px;top:150px;z-index:4;font-size:92px}
.swipe{position:absolute;right:64px;top:64px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px;background:rgba(8,8,8,.7)}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
.sub{position:absolute;left:64px;right:64px;bottom:64px;z-index:4;background:rgba(8,8,8,.86);border-radius:20px;padding:30px 44px 32px;border-left:12px solid #D21217}
.sub div{font-size:32px;font-weight:600;color:#fff;line-height:1.3}`,
`<img class="bg" src="./img-slide01.png" alt=""><img class="logo" src="../../../../../marca/logos/logo-cor.png" alt="Fast">
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
<div class="title">SUA PAREDE DE DRYWALL <span class="hl">AGUENTA UMA TV?</span></div>
<div class="sub"><div>A resposta muda conforme o peso.</div></div>`];
S['02']=[`.frame{position:absolute;left:64px;top:64px;width:952px;height:640px;border-radius:30px;overflow:hidden;z-index:1;box-shadow:0 18px 40px rgba(0,0,0,.22)}
.frame img{width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.d1{right:40px;top:646px;z-index:3}
.col{position:absolute;left:64px;right:64px;top:770px;z-index:3}
.title{font-size:80px}
.dash{margin-top:16px}
.body{margin-top:18px;font-size:31px}`,
`<div class="dots"></div><div class="frame"><img src="./img-slide02.jpg" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="pill">Resposta curta</div><div class="title">AGUENTA, SE O PESO FOR NO <span class="red">LUGAR CERTO</span></div><div class="dash"></div>
<div class="body">A placa de gesso comum sozinha não segura peso. Quem segura é a estrutura de aço por trás, um reforço dentro da parede ou uma placa feita para isso.</div></div>`];
S['03']=[`.bg{object-position:50% 0%}
.col{position:absolute;left:64px;right:64px;top:640px;z-index:3}
.title{font-size:92px}
.dash{margin-top:16px}
.body{margin-top:20px;font-size:33px;font-weight:600;color:#191A1A;max-width:930px}
.d1{right:60px;top:1130px;z-index:3}`,
`<img class="bg" src="./img-slide03.png" alt=""><div class="diamond d1"></div>
<div class="col"><div class="pill">Coisa leve</div><div class="title">QUADRO E PRATELEIRA VÃO EM <span class="red">BUCHA</span></div><div class="dash"></div>
<div class="body">Quadro de 5 a 15 kg: bucha de expansão. Prateleira e armário pequeno, até 20 kg: bucha basculante, a que abre atrás da placa. Toalheiro e extintor, até 30 kg.</div></div>`];
S['04']=[`.bg{object-position:50% 50%}
.box{position:absolute;right:40px;top:150px;width:430px;z-index:4;background:rgba(8,8,8,.9);border-radius:20px;padding:32px 34px 36px;border-top:10px solid #D21217}
.title{font-size:58px;color:#fff;line-height:1.18}
.dash{margin-top:14px}
.box .body{margin-top:14px;font-size:28px;color:#F5F4F2;line-height:1.38}
.box .pill{margin-bottom:16px;font-size:19px}
.note{margin-top:14px;font-size:19px;color:#C9C9C9}`,
`<img class="bg" src="./img-slide04.png" alt="">
<div class="box"><div class="pill">Placa Performa</div><div class="title">TV E ARMÁRIO MÉDIO NA <span class="red">PLACA PERFORMA</span></div><div class="dash"></div>
<div class="body">Ela suporta até 50 kg fixados direto na placa e, em alguns casos, dispensa o reforço.</div><div class="note">Valor de referência do produto isolado.</div></div>`];
S['05']=[`.bg{object-position:50% 0%}
.box{position:absolute;left:64px;right:64px;top:48px;z-index:4;background:rgba(8,8,8,.9);border-radius:20px;padding:30px 48px 36px}
.title{font-size:74px;color:#fff}
.dash{margin-top:14px}
.box .body{margin-top:14px;font-size:28px;color:#F5F4F2;line-height:1.4}
.box .pill{margin-bottom:16px}`,
`<img class="bg" src="./img-slide05.png" alt="">
<div class="box"><div class="pill">Peso maior</div><div class="title">PESO MAIOR PEDE <span class="red">REFORÇO</span></div><div class="dash"></div>
<div class="body">Armário grande e peso de 50 a 60 kg pedem reforço de metal entre os montantes, que são os perfis de aço da parede. A Fast tem reforço metálico de 40 e 60 cm.</div></div>`];
S['06']=[`.bg{object-position:50% 100%}
.top{position:absolute;left:64px;right:64px;top:48px;z-index:3;background:rgba(245,244,242,.94);border-radius:24px;padding:36px 48px 40px;box-shadow:0 18px 40px rgba(0,0,0,.18)}
.title{font-size:84px}
.dash{margin-top:14px}
.body{margin-top:16px;font-size:31px;font-weight:600;color:#191A1A}
.d1{right:50px;top:560px;z-index:2}`,
`<img class="bg" src="./img-slide06.png" alt="">
<div class="top"><div class="pill">Bancada de pedra</div><div class="title">PEDRA PESA MUITO. <span class="red">PLANEJE ANTES</span></div><div class="dash"></div>
<div class="body">O reforço e o apoio da bancada saem do projeto, antes de fechar a parede. Em cozinha, banheiro e lavanderia, use a Placa Performa RU, feita para área úmida.</div></div>`];
S['07']=[`.bg{object-position:50% 100%}
.card{position:absolute;left:64px;right:64px;bottom:64px;z-index:4;background:rgba(245,244,242,.95);border-radius:24px;padding:40px 52px 44px;box-shadow:0 24px 50px rgba(0,0,0,.3)}
.card:before{content:"";position:absolute;left:0;top:40px;bottom:44px;width:12px;background:#D21217;border-radius:0 8px 8px 0}
.title{font-size:80px}
.dash{margin-top:16px}
.body{margin-top:16px;font-size:30px}`,
`<img class="bg" src="./img-slide07.png" alt="">
<div class="card"><div class="pill">Antes de fechar</div><div class="title">DECIDA <span class="red">ANTES</span><br>DE FECHAR A PAREDE</div><div class="dash"></div>
<div class="body">Marque no projeto onde vão TV, armário e bancada. Depois que a parede fecha, o reforço não entra mais. A Fast ajuda a listar o que usar.</div></div>`];
for(const [n,[css,html]] of Object.entries(S)){
  fs.writeFileSync(`slide-${n}.html`,head+css+`</style></head><body><div class="canvas">\n${html}\n</div></body></html>\n`);
}
