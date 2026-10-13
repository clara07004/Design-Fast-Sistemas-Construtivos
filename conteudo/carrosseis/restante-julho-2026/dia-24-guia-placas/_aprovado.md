# Execução aprovada — 22/07/2026

## Copy aprovada
- Ângulo: educacional (guia rápido de especificação)
- Headline da capa: "CADA AMBIENTE PEDE UMA PLACA DIFERENTE."
- Ajustes feitos: travessão removido do slide 07 (regra "sem travessão" de `_contexto/preferencias.md`); slides 03/04/05/06 receberam packshot do produto isolado + imagem de ambiente regenerada pra deixar a aplicação óbvia (ver `.claude/memory/feedback_imagem_produto_em_destaque.md`, nova regra padrão).

## Prompts de imagem aprovados
- Slide 1 (capa): "Professional installer applying drywall boards on a steel frame partition wall inside a contemporary Brazilian residential construction site, several gypsum board panels of slightly different tones stacked and leaning nearby suggesting different board types, clean natural daylight flooding through a window opening, bright airy atmosphere, light off-white toned background on the left third of the frame for text overlay space, professional architectural photography, high-end Brazilian construction context, photorealistic, ultra detailed, sharp focus, no text overlay, no watermarks, portrait format"
- Slide 2 (problema): ver `_prompts-imagens.md`
- Slide 3 (ST) — ambiente: "Wide shot of a bright dry residential bedroom under construction with steel frame drywall partition walls partially closed..." + produto: "Single standard gray-white gypsum drywall board standing upright isolated against a plain light neutral background..."
- Slide 4 (RU) — ambiente: "Wide shot of a bright modern bathroom under construction, clearly showing a bathtub, tile flooring and plumbing fixtures..." + produto: "Single green-tinted moisture-resistant gypsum drywall board standing upright isolated..."
- Slide 5 (RF) — ambiente: "Wide shot of a bright commercial building corridor near a stairwell, clearly showing a red fire extinguisher cabinet mounted on the wall and fire-rated door signage context..." + produto: "Single pink-tinted fire-resistant gypsum drywall board standing upright isolated..."
- Slide 6 (Performa) — ambiente: "Wide shot of a bright high-traffic school or commercial hallway with multiple doors and lockers..." + produto: "Single dense reinforced gypsum drywall board standing upright isolated..."
- Slide 7 (resumo): ver `_prompts-imagens.md`
- Slide 8: CTA pronto `cta-educativo (2).png`, copiado sem edição.

## Imagem do slide 4 (RU) — trocada para foto real do Drive (2026-07-22)
Ambiente original era IA; trocado por `drywall-banheiro-placa-verde-bancada-pedra-838.jpg` (banheiro real em obra, placa verde visível, bancada de pedra, vaso e piso já instalados). Packshot da placa (produto isolado, `img-slide04-produto.png`) continua IA — o acervo real não tem fotos de estúdio isoladas do produto.

## Curadoria do acervo real (2026-07-22) — por que os outros slides continuam IA
Busquei no Drive por ST, RF, Performa, mofo/infiltração e comparação lado a lado das 4 placas. Resultado:
- **RF (rosa):** nenhuma foto no acervo de ~500 imagens.
- **ST:** só instalações genéricas sem identificação clara da placa.
- **Performa:** existem 2 fotos com "performa" no nome, mas mostram produtos diferentes do real (uma parece placa cimentícia/madeira, outra é um painel acústico perfurado tipo Rigitone) — descartadas por não representarem o produto descrito no texto.
- **Problema (mofo) e resumo (comparação):** não existem no acervo (documentação de obra não registra "problema" nem flatlay comparativo).
Mantido IA nesses 5 slides por decisão do usuário, já que forçar foto real incorreta seria pior que a imagem gerada.

## Prompts de imagem aprovados (IA, slides 1/2/3/5/6/7 — origem mantida)
- Slide 1 (capa): "Professional installer applying drywall boards on a steel frame partition wall inside a contemporary Brazilian residential construction site, several gypsum board panels of slightly different tones stacked and leaning nearby suggesting different board types, clean natural daylight flooding through a window opening, bright airy atmosphere, light off-white toned background on the left third of the frame for text overlay space, professional architectural photography, high-end Brazilian construction context, photorealistic, ultra detailed, sharp focus, no text overlay, no watermarks, portrait format"
- Slide 2 (problema): ver `_prompts-imagens.md`
- Slide 3 (ST) — ambiente: "Wide shot of a bright dry residential bedroom under construction with steel frame drywall partition walls partially closed..." + produto: "Single standard gray-white gypsum drywall board standing upright isolated against a plain light neutral background..."
- Slide 5 (RF) — ambiente: "Wide shot of a bright commercial building corridor near a stairwell, clearly showing a red fire extinguisher cabinet mounted on the wall and fire-rated door signage context..." + produto: "Single pink-tinted fire-resistant gypsum drywall board standing upright isolated..."
- Slide 6 (Performa) — ambiente: "Wide shot of a bright high-traffic school or commercial hallway with multiple doors and lockers..." + produto: "Single dense reinforced gypsum drywall board standing upright isolated..."
- Slide 7 (resumo): ver `_prompts-imagens.md`
- Slide 8: CTA pronto `cta-educativo (2).png`, copiado sem edição.

## O que funcionou bem
- Verde/rosa das placas RU/RF geradas pela IA bateram exatamente com a identificação real do catálogo (`produtos/placas.md`).
- Benefícios da Performa em box verde #1E7A3D (regra nova de cor, fixada 2026-07-22) renderizaram com bom contraste.
- Packshot isolado + imagem de ambiente mais legível resolveu a falta de clareza da aplicação (feedback aplicado nos slides 03-06).
- Banheiro real do Drive (slide 4) ficou mais autêntico que a versão IA, mantendo o packshot IA da placa por cima.

## O que evitar
- Travessão (—) em qualquer texto publicado — usar dois-pontos ou reformular a frase.
- Imagem de ambiente abstrata/macro demais que não deixa claro o tipo de cômodo — sempre validar se dá pra reconhecer o espaço à primeira vista.
- Não usar foto real só porque o nome do arquivo bate com o produto — conferir visualmente se o produto na foto é mesmo o descrito no texto (ver `.claude/memory/feedback_curadoria_fotos.md`).
