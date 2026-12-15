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
const logo='<img class="logo" src="../../../../../marca/logos/logo-branco.png" alt="Fast">';
const S={};
S['01']=`.bg{object-position:50% 50%}
.title{position:absolute;left:64px;right:64px;top:150px;z-index:4;font-size:92px;color:#fff;line-height:1.2;text-shadow:0 3px 18px rgba(0,0,0,.35)}
.swipe{position:absolute;right:64px;bottom:196px;z-index:4;border:2px solid #fff;border-radius:9999px;padding:12px 26px;display:flex;gap:12px;background:rgba(8,8,8,.5)}
.swipe span{font-weight:700;font-size:20px;letter-spacing:.1em;color:#fff;text-transform:uppercase}
.sub{position:absolute;left:64px;right:64px;bottom:64px;z-index:4;background:rgba(8,8,8,.86);border-radius:20px;padding:30px 44px 32px;border-left:12px solid #D21217}
.sub div{font-size:32px;font-weight:600;color:#fff;line-height:1.3}
@@
<img class="bg" src="./img-slide01.jpg" alt="">${logo}
<div class="swipe"><span>Arraste e confira</span><span>▶</span></div>
<div class="title">VOCÊ PODE FINANCIAR UMA CASA EM <span class="hl">STEEL FRAME?</span></div>
<div class="sub"><div>O que a Caixa pede para liberar o dinheiro.</div></div>`;
S['02']=`.bg{object-position:50% 40%}
.card{position:absolute;left:64px;right:64px;bottom:64px;z-index:4;background:rgba(245,244,242,.93);border-radius:24px;padding:40px 52px 44px;box-shadow:0 24px 50px rgba(0,0,0,.25)}
.card:before{content:"";position:absolute;left:0;top:40px;bottom:44px;width:12px;background:#D21217;border-radius:0 8px 8px 0}
.title{font-size:80px}
.dash{margin-top:16px}
.body{margin-top:16px;font-size:30px}
@@
<img class="bg" src="./img-slide02.png" alt="">
<div class="card"><div class="pill">Resposta curta</div><div class="title">PODE, MAS <span class="red">TEM REGRA</span></div><div class="dash"></div>
<div class="body">Casa de até 2 andares (térreo + 1) em Steel Frame entra na Caixa como construção convencional, desde que siga a norma do sistema, a NBR 16970.</div></div>`;
S['03']=`.band{position:absolute;left:0;right:0;top:0;height:800px;clip-path:polygon(0 0,100% 0,100% 100%,0 90%);z-index:1}
.band img{width:100%;height:100%;object-fit:cover;object-position:50% 58%}
.col{position:absolute;left:64px;right:64px;top:850px;z-index:3}
.title{font-size:84px}
.dash{margin-top:16px}
.body{margin-top:20px;font-size:32px;max-width:900px}
.d1{right:-46px;top:700px;z-index:4}
@@
<div class="dots"></div><div class="band"><img src="./img-slide03.png" alt=""></div><div class="diamond d1"></div>
<div class="col"><div class="pill">Mais de 2 andares</div><div class="title">PASSOU DE 2 ANDARES? ENTRA OUTRA <span class="red">REGRA</span></div><div class="dash"></div>
<div class="body">Aí a Caixa pede um documento que aprova o sistema construtivo, o DATec. Sem ele, a Caixa não financia.</div></div>`;
S['04']=`.bg{object-position:50% 60%}
.box{position:absolute;left:64px;right:64px;top:48px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:30px 48px 36px}
.title{font-size:74px;color:#fff}
.dash{margin-top:14px}
.box .body{margin-top:14px;font-size:30px;color:#F5F4F2}
.box .pill{margin-bottom:16px}
@@
<img class="bg" src="./img-slide04.jpg" alt="">
<div class="box"><div class="pill">Papelada</div><div class="title">TENHA OS <span class="red">PAPÉIS</span> EM DIA</div><div class="dash"></div>
<div class="body">Projeto, orçamento detalhado, cronograma da obra e o registro do engenheiro ou arquiteto responsável (ART ou RRT), já pago.</div></div>`;
S['05']=`.bg{object-position:30% 50%}
.box{position:absolute;right:48px;top:150px;width:520px;z-index:4;background:rgba(8,8,8,.88);border-radius:20px;padding:32px 36px 38px;border-top:10px solid #D21217}
.title{font-size:70px;color:#fff}
.dash{margin-top:14px}
.box .body{margin-top:16px;font-size:29px;color:#F5F4F2}
.box .pill{margin-bottom:16px;font-size:19px}
@@
<img class="bg" src="./img-slide05.png" alt="">
<div class="box"><div class="pill">Liberação</div><div class="title">O DINHEIRO SAI <span class="red">POR ETAPA</span></div><div class="dash"></div>
<div class="body">Um engenheiro confere o andamento da obra e libera cada parte. Planeje o caixa para tocar a obra entre uma liberação e outra.</div></div>`;
S['06']=`.top{position:absolute;left:64px;right:64px;top:70px;z-index:3}
.title{font-size:76px}
.dash{margin-top:14px}
.body{margin-top:16px;font-size:30px}
.pill{margin-bottom:16px}
.band{position:absolute;left:0;right:0;bottom:0;height:790px;clip-path:polygon(0 12%,100% 0,100% 100%,0 100%);z-index:1}
.band img{width:100%;height:100%;object-fit:cover;object-position:50% 45%}
.d1{right:60px;top:420px;z-index:4}
@@
<div class="dots"></div><div class="band"><img src="./img-slide06.jpg" alt=""></div><div class="diamond d1"></div>
<div class="top"><div class="pill">Quanto financia</div><div class="title">ATÉ <span class="red">80% DA OBRA</span><br>O RESTO É SEU</div><div class="dash"></div>
<div class="body">As parcelas já começam durante a obra, não só depois que a casa fica pronta.</div></div>`;
S['07']=`.bg{object-position:50% 0%}
.top{position:absolute;left:64px;right:64px;top:64px;z-index:3}
.title{font-size:72px}
.dash{margin-top:14px}
.body{margin-top:16px;font-size:30px;font-weight:600;color:#191A1A}
.pill{margin-bottom:16px}
.bar{position:absolute;left:64px;right:64px;bottom:56px;z-index:4;background:rgba(8,8,8,.9);border-radius:20px;padding:26px 40px;border-left:12px solid #D21217}
.bar div{font-size:27px;font-weight:700;color:#fff;line-height:1.3}
@@
<img class="bg" src="./img-slide07.png" alt="">
<div class="top"><div class="pill">Antes de fechar</div><div class="title">ANTES DE COMPRAR, <span class="red">CONFIRME</span></div><div class="dash"></div>
<div class="body">Pergunte à engenharia do banco, por escrito, como a sua obra será enquadrada. A Fast ajuda a montar a lista de material.</div></div>
<div class="bar"><div>Regras mudam: confirme com o banco antes de fechar.</div></div>`;
for(const [n,v] of Object.entries(S)){
  const [css,html]=v.split('@@\n');
  fs.writeFileSync(`slide-${n}.html`,head+css+`</style></head><body><div class="canvas">\n${html}\n</div></body></html>\n`);
}
