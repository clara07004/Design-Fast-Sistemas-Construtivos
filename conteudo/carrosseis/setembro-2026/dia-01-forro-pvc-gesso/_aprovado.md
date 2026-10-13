# Execução aprovada — 31/08/2026 (atualizado 01/09/2026)

## Copy aprovada
- Ângulo: educacional
- Headline da capa (atualizada 01/09/2026): "FORRO DE PVC OU REMOVÍVEL? — A escolha certa começa pelo ambiente."
- Ajustes feitos: removida uma barra decorativa vermelha do slide 2 que vazava por trás do headline entre as linhas (artefato visual); nenhum outro ajuste.
- **Atualização 01/09/2026:** por pedido do usuário, toda menção a "Gypclean" no post foi trocada para "Forro removível" (badges, labels e copy dos slides 1, 4, 5 e 6). Slide 6 deixou de citar "banheiro" especificamente e passou a falar em "área úmida", pra casar com a nova foto (varanda/área de serviço com pia).

## Origem das imagens
Fornecidas pelo usuário (não geradas por `/gpt-image2-unity`), exceto o slide 2:
- Slide 1 (capa, split): reaproveita as fotos dos slides 3 e 4
- Slide 2: gerado via `/gpt-image2-unity` — prompt: "Macro close-up photograph of a modular suspended ceiling grid system under installation: metal T-bar profile track (clicked grid) with one square ceiling tile panel lifted, exposing the grid structure and edge of the panel, construction detail shot, soft natural daylight, neutral warm tones, photorealistic, professional architecture photography, shallow depth of field, no text overlay, no watermarks, no people" (portrait)
- Slide 3: `img-slide03.jpg` — `arteforropvc_1778538681_3894987115267924500_46625819039.jpg`, foto real de área de serviço/cozinha com teto PVC ripado (fornecida pelo usuário em 01/09/2026, substitui a foto anterior)
- Slide 4: `ChatGPT Image 31_08_2026, 10_07_55.png` (fornecida pelo usuário)
- Slide 5: `Imagens de Steel\a0510948-6e65-46ee-82b3-8ed448d89b0d.png` (fornecida pelo usuário — placa "Horizon Wellness Centre" visível, mantida por decisão do usuário)
- Slide 6: `img-slide06.jpg` — `arteforropvc_1778010656_3890557408158782394_46625819039.jpg`, foto real de varanda/área úmida com pia e teto PVC ripado (fornecida pelo usuário em 01/09/2026, substitui a foto anterior de banheiro — usuário confirmou usar a foto da pia como "área úmida")
- Slide 7: `CTA's/cta-educativo (2).png`, copiado sem editar

## Imagens novas recebidas em 01/09/2026 e não utilizadas neste post
- `arteforropvc_1778538681_3894987078567944131_46625819039 (1).jpg` (sala, teto em ripas de madeira)
- `arteforropvc_1778010656_3890557288629531407 (1).jpg` (mesma varanda/área úmida do slide 6, ângulo alternativo)
- `arteforropvc_1778538681_3894987104203451824_46625819039 (1).jpg` (sala de jantar com pendentes)
Guardadas em Downloads — avisar se alguma delas deveria substituir outra foto do post.

## O que funcionou bem
- Estrutura de 4 fotos de exemplo (2 PVC + 2 Gypclean) alternando posição do texto (base/topo, esquerda/direita) deu ritmo visual sem repetir a mesma composição em slides consecutivos
- Card flutuante off-white no slide 6 (regra simples de decisão) resolveu bem o fechamento do argumento sem precisar de slide extra

## O que evitar
- Capa em split de duas fotos foi usada por pedido explícito do usuário — **não repetir por hábito** em próximos posts; voltar ao padrão de 1 foto + diagonal (ver `.claude/memory/feedback_capa_reaproveitando_layout_conteudo.md`)
- Conferir imagens fornecidas por terceiros/stock quanto a marcas ou sinalização visível antes de sugerir o uso

## Validações
- `validar-dimensao.py`: OK — 7/7 slides em 1080×1350
- `validar-overflow.js`: OK — 6/6 HTMLs sem corte de texto (slide 7 é PNG copiado, não validado por HTML)

## Próximos passos
`/legenda-para-carrossel` para a legenda de publicação.
