# Aprovação — Post Estático · Dia do Cliente (parceria)

**Data:** 15/09/2026

## ⚑ ARTE FINAL APROVADA (posts prontos/post-01.png)
Depois de testar 4 direções internas (corte diagonal, full-bleed+card, split horizontal, selo circular — todas com a foto de fachada real da loja em `img-post-loja.png`), o usuário montou a peça final **fora do CCOS** (via chat externo) e aprovou essa versão como definitiva: `C:\Users\Amanda\Downloads\post_diadocliente\9.png`, copiada pra `posts prontos/post-01.png` (1080×1350, validado).

**Copy final usada na peça (difere da copy original do briefing abaixo — esta é a que vale):**
- Overline: "15 DE SETEMBRO • DIA DO CLIENTE"
- Headline bicolor: "TUDO COMEÇA COM QUEM **CONFIA NA FAST**"
- Corpo: "Especificador, construtor, lojista ou dono de obra: a sua confiança move o nosso trabalho todos os dias. Neste Dia do Cliente, o nosso agradecimento é para quem constrói junto com a gente."
- CTA: "Fale com um especialista →"

**Layout final:** foto da fachada da loja full-bleed à direita/fundo, com fade suave off-white no canto superior esquerdo (sem clip-path diagonal nítido — é um blend radial/gradiente, diferente da regra interna de corte nítido, mas funcionou bem aqui por ser um fade curto e proposital, não um dissolve longo borrado), painel de texto no fade, linha vermelha curva fina decorativa no canto superior direito. Não usa nenhuma das 4 direções produzidas internamente — é uma 5ª composição, mais próxima da Direção 1 (full-bleed) mas com fade radial em vez de diagonal reta.

**O post-01.html neste diretório reflete a última tentativa interna (Selo de Confiança), NÃO a arte final.** Não usar o HTML como fonte de verdade pra esse conteúdo — a imagem final é a autoridade.

---

## Gancho aprovado
"TUDO QUE A FAST CONSTRÓI COMEÇA COM QUEM CONFIA NA GENTE" — ancorado na frase de posicionamento oficial da marca ("parceiro completo e confiável de quem constrói a seco"), não em frase genérica de data comemorativa.

## Ângulo
Institucional/relacional — celebra os 4 perfis de cliente da Fast (especificador, construtor, lojista/franqueado, cliente final) sem focar em produto específico. CTA de consideração ("Fale com um especialista"), não de venda nem franquia.

## Origem da imagem
IA (gpt-image2-unity) — decidido pelo usuário. Acervo de fotos de loja/atendimento é escasso, não dava pra garantir uma foto real que capturasse "parceria/confiança" com qualidade de peça.

## Prompt de imagem aprovado
img-post: "Wide shot of a warm handshake in the foreground between two construction professionals at a bright modern dry-construction site, one wearing a plain red-accented work vest and white hard hat (no visible logos, no text, no brand marks), the other in casual site clothing holding rolled architectural blueprints, two to three additional professionals visible mid-ground reviewing plans and working with steel frame profiles, light drywall panels and steel frame structure clearly visible in the bright background, warm late-morning daylight streaming in from the side, clean airy atmosphere, warm off-white tones with slight cool tone on the steel structure, photorealistic, professional architectural photography, sharp focus on the handshake with soft falloff to the background, generous empty negative space in the upper left third of the frame for text overlay, no text overlay, no watermarks, no logos, no brand names, portrait format, 8k detail"

## Layout renderizado
Estilo `full_bleed_photo`: foto à esquerda (handshake protagonista) com clip-path diagonal nítido (sem dissolve/blur — ver `feedback_dissolve_gradiente_borrado`), painel off-white à direita com logo-cor, overline, headline bicolor Anton, tracinho vermelho, corpo Poppins e CTA pill outline. Fontes carregadas via Google Fonts (`@import`/`<link>`), Anton local não está instalado na máquina.

**Cuidado técnico registrado:** como a foto (1024×1536) cobre o canvas (1080×1350) sem sobra horizontal (`object-fit:cover` já fecha exato na largura), `object-position` horizontal não desloca nada — o enquadramento do assunto (aperto de mão) depende só de onde ele caiu no prompt/geração, não dá pra ajustar via CSS depois. A largura do painel de texto (diagonal) precisa ser calculada considerando isso: topo mais estreito (perto do logo) e base mais larga (onde geralmente cai o sujeito principal da foto vertical), nunca o contrário — variar caso a caso pois a região do sujeito muda a cada prompt novo.

## O que evitar em posts futuros desse tipo
- Não citar as outras empresas do ecossistema (Fast Obras, Fast Homes, LOG EXPRESS) — perfil é só a loja/varejo.
- Não usar fórmula "não é X, é Y" nem travessão na copy.
- Não prometer desempenho técnico sem dado — este post é relacional, não técnico, então não precisa (e não deve) citar número de laudo.
- Diagonal de foto mais larga no topo que na base causou sobreposição do overline/logo com a foto (1ª tentativa) — corrigido invertendo (topo estreito, base larga).
