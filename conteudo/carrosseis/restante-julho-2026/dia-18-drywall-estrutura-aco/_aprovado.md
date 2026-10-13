# Execução aprovada — 17/07/2026
Post #01 do calendário de restante-julho-2026, publicação em 18/07/2026.

## Copy aprovada
- Ângulo: educacional (quebra de objeção)
- Headline da capa: "DRYWALL É FRÁGIL?" / "A resposta está na estrutura, não na placa."
- Ajustes feitos: nenhum no texto; logo da capa aumentada de 46px para 68px de altura após revisão visual.

## Prompts de imagem aprovados
- Slide 1 (capa): "Professional photography, interior of a modern Brazilian residential construction site mid-build, exposed galvanized steel frame stud wall structure before drywall installation, natural daylight through a window, shallow depth of field emphasizing the metal frame, cinematic and technical mood, photorealistic, no text overlay, no watermarks, portrait orientation."
- Slide 2: "Professional photography, close-up detail of a finished drywall wall surface showing subtle joint tape lines and smooth painted finish, off-white wall texture, soft natural side lighting, minimalist composition, photorealistic, no text overlay, no watermarks, portrait orientation."
- Slide 3: "Professional photography, interior construction detail showing an open steel frame wall mid-assembly with glass wool insulation installed between galvanized steel studs before drywall closing, natural daylight, technical and precise mood, photorealistic, no text overlay, no watermarks, portrait orientation."
- Slide 4: "Professional macro photography, close-up detail of a galvanized steel stud profile used in steel frame construction, visible zinc coating texture, natural side lighting, industrial and precise mood, photorealistic, no text overlay, no watermarks, portrait orientation."
- Slide 5: "Professional photography, exterior facade under construction showing cement board panels being installed over a steel frame structure, close-up of panel joints and fixing screws, natural outdoor daylight, technical construction detail, photorealistic, no text overlay, no watermarks, portrait orientation."
- Slide 6: "Professional macro photography, close-up of glass wool thermal and acoustic insulation material texture installed between metal steel frame studs, soft natural light, fibrous texture detail, photorealistic, no text overlay, no watermarks, portrait orientation."
- Slide 7: "Professional photography, finished modern living room interior with a drywall partition wall, a wall-mounted TV securely installed on the drywall surface, natural daylight, clean residential Brazilian home, photorealistic, no text overlay, no watermarks, portrait orientation."
- Slide 8: "Professional architectural photography, exterior of a modern Brazilian residential house built with steel frame construction nearly finished, clean geometric lines, natural daylight, aspirational and clean mood, photorealistic, no text overlay, no watermarks, portrait orientation."
- Slide 9 (CTA): não gerado — copiado como está de `CTA's/cta-educativo.png` (educacional Steel Frame/Drywall, "Fale com um especialista")

## O que funcionou bem
- Origem de imagem IA aprovada de primeira, sem regeneração.
- Composição variando o repertório (dark-gradient-bottom, painel diagonal off-white, texto-no-topo) entre os 8 slides, evitando repetir a mesma estrutura em slides consecutivos.
- Stats grandes em Anton (Z275, >120 KGF) funcionaram bem como "visual protagonista" sobre foto, reforçando dado técnico citável (✅ NBR 16970-1 / ensaio IPT).

## O que evitar
- Conflito identificado entre a skill `/carrossel-unity` (máx. 3 imagens) e a memória `feedback_linha_visual_fast.md` (toda slide precisa de foto/textura real, regra endurecida jul/2026) — resolvido a favor da memória (fonte de verdade). Considerar atualizar a skill para refletir isso e evitar reperguntar em toda execução.
- Painel diagonal (`clip-path`) em slide com texto próximo à borda esquerda do painel: cuidado ao definir o polígono — testar se o corte no TOPO do painel não invade a área de padding do título. No slide 5 o primeiro polígono cortou a primeira linha do título; corrigido invertendo a direção do corte (full width no topo, diagonal só na base). `validar-overflow.js` não pega esse tipo de corte (é clipping interno, não overflow do canvas) — exige checagem visual manual.
- Render via `npx.cmd playwright screenshot` falhou neste ambiente (path com espaço em "Program Files" quebrando o subprocess). Alternativa que funcionou: script Node próprio (`shot.js`) usando a API do Playwright diretamente, com `NODE_PATH` apontando pro cache do npx (`%LOCALAPPDATA%\npm-cache\_npx\<hash>\node_modules`). Reaproveitar esse approach em execuções futuras neste ambiente.
