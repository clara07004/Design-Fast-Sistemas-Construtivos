# Execução aprovada — 31/08/2026 (atualizado 01/09/2026)

## Copy aprovada
- Ângulo: franquia
- Headline da capa: "1ª FRANQUIA DE DRYWALL DO BRASIL CERTIFICADA PELA ABF"
- Ajustes feitos: capa redesenhada 2x a pedido do usuário. V1 (split diagonal off-white + foto) reprovada por causa do corte diagonal. V2 (dissolve suave via mask-image na própria foto) ainda tinha transição perceptível. V3 (aprovada): abandonado o split — foto full-bleed com scrim escuro, headline branco maior (76px), sem nenhuma zona off-white na capa.

## Origem das imagens
Todas fornecidas pelo usuário (fotos reais, pasta local `Desktop/Fast Sistemas/Kit/`) — sem geração via IA neste post. Drive descartado antes: acervo de obra/fábrica não tem fotos de loja.
- Slide 1 (capa): `image.png` — fachada real da loja Fast
- Slide 2: `IMG_9334.JPG` — interior da loja, equipe trabalhando
- Slide 3: `img-slide03.jpg` — `Imagens de Steel\ABF-Associacao-Brasileira-de-Franquias.jpg` (render do selo ABF em parede de recepção corporativa), fornecida pelo usuário em 01/09/2026, substitui a foto anterior (`IMG_5851.JPG`, display "Aqui tem Placo") pra ilustrar melhor o tema do slide (certificação ABF)
- Slide 4: `IMG_5858.JPG` — pallets de placas Placo no estoque
- Slide 5: `IMG_5865.JPG` — rolos de lã Isover em estoque
- Slide 6: `CTA's/cta-franquia (2).png`, copiado sem editar

## O que funcionou bem
- Fotos reais da loja e do estoque deram autenticidade que nenhuma imagem do Drive (só obra/fábrica) ou IA reproduziria pra esse tema específico
- Reduzir de 7 pra 6 slides pra caber exatamente as 5 fotos fornecidas, sem repetir nenhuma imagem, manteve o carrossel enxuto sem perder conteúdo essencial

## O que evitar
- Para carrosséis institucionais/franquia com foto real de fachada como capa, ir direto pro tratamento full-bleed + scrim (como os slides internos) em vez de tentar o split off-white/diagonal — nas duas tentativas anteriores (post #01 split intencional, post #02 split padrão) o split gerou retrabalho; o full-bleed com scrim resolveu de primeira nas fotos de loja/fachada
- Confirmar avatar de destino da franquia (Steel Conecta é empresa diferente, nunca citar) — já respeitado neste post

## Validações
- `validar-dimensao.py`: OK — 6/6 slides em 1080×1350
- `validar-overflow.js`: OK — 5/5 HTMLs sem corte de texto (slide 6 é PNG copiado, não validado por HTML)

## Próximos passos
`/legenda-para-carrossel` para a legenda de publicação.
