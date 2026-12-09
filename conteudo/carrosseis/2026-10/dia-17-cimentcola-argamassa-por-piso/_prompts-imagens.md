# Prompts de imagem: Cimentcola 17/10 (slides 2 a 6, IA)
Slide 1 = foto real (`instagram/img-slide01.jpg`). Slide 7 = `CTA's/cta-franquia.png`.
Formato: portrait 1024x1536 (script faz a proporção "portrait"). Estética clara, luz natural, sem texto.
Embalagens: saco branco/neutro liso, sem rótulo, sem logo, sem texto (IA erra marca). Identificação do produto vai no texto do slide.
Variação de tipo de foto e de molde entre slides (detalhe, ambiente pronto, obra em ação).

## Slide 2: textura (detalhe_material)
Macro close-up of fresh light-grey tile adhesive mortar combed with a notched trowel, clean parallel ridges and sharp shadows, a corner of a ceramic tile being pressed on top, shallow depth of field, clean natural daylight, bright airy, light neutral background, technical yet elegant, true-to-material color, no text overlay, no watermarks, no people, photorealistic, portrait format

## Slide 3: interno (obra_em_acao)
Brazilian professional tiler's hands laying large light-grey porcelain floor tiles in a bright empty living room, notched trowel and bucket of mortar beside him, a plain unbranded white cement bag with no printing in the foreground left, large windows with clean natural daylight, bright airy, light background, real construction finish stage, no text overlay, no watermarks, photorealistic, portrait format

## Slide 4: cozinha e banheiro (ambiente_pronto)
Finished modern Brazilian bathroom with wall and floor ceramic tiles in warm light beige, walk-in shower area, perfectly even grout lines, clean natural daylight from a small window, bright airy, aspirational but real, a plain unbranded white mortar bag with no printing resting on the floor in the foreground corner, no text overlay, no watermarks, no people, photorealistic, portrait format

## Slide 5: externo (ambiente_pronto)
Finished contemporary Brazilian veranda with large-format outdoor porcelain floor, wooden pergola, green plants, open sunny day with soft natural daylight, bright airy, light background, clean stone-look tiles with regular joints, a plain unbranded white mortar bag with no printing at the edge of the frame, no text overlay, no watermarks, no people, photorealistic, portrait format

## Slide 6: piso sobre piso (obra_em_acao)
Worker's hands placing a new light porcelain tile directly over an existing old ceramic floor in a bright apartment hallway, notched trowel with fresh mortar visible on the old tile surface, old tile edge visible next to the new one, clean natural daylight, bright airy, light background, no demolition mess, no text overlay, no watermarks, no faces, photorealistic, portrait format

## Comandos (rodar após aprovação)
python ".claude/skills/gpt-image2-unity/gerar-imagem.py" "<PROMPT>" "conteudo/carrosseis/2026-10/dia-17-cimentcola-argamassa-por-piso/instagram/img-slideXX.png" "portrait"

## Revisão (15/10)
Slides 4 e 5: o "saco de argamassa" saiu parecendo almofada. Regerados sem saco/objeto no piso
(slide 4: banheiro bege com piso e parede alinhados; slide 5: varanda em ângulo baixo com foco no piso e nas juntas).
Versões descartadas em `instagram/_descartadas/`. Identificação do produto fica no texto dos slides.
