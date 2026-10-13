# Execução aprovada — 08/09/2026

Post #10 do calendário de setembro-2026, publicação em 08/09/2026 (franquia, adicional ao post regular #09 do mesmo dia).

## Copy aprovada
- Ângulo: franquia — o que o franqueado recebe (abastecimento, logística, marca/método, suporte), sem citar entidades do grupo fora do escopo do perfil.
- Headline da capa: "ABRIR UMA LOJA NÃO É COMEÇAR DO ZERO." / "Na Fast Franchising, você entra numa rede que **já roda**."
- 7 slides de conteúdo + 1 slide de CTA (`cta-franquia (2).png`, usado como está).

## Origem das imagens
Foto real — mista Drive + pasta local do usuário, curadoria crítica aplicada a todas:
- Slide 1 (capa): `2589c4b8-a20b-40f5-a1d3-121d2d844d20.jpg` (local) — caminhão carregado de perfis de aço.
- Slide 2 (ABF): `IMG_9310.JPG` (local) — perfis de aço estocados, closeup.
- Slide 3 (abastecimento estruturado): `fabrica-galpao-estrutura-cobertura-1971.jpg` (Drive) — interior de fábrica, teto em treliça.
- Slide 4 (logística/estoque): `IMG_5851.JPG` (local) — baldes Placo com placa "Aqui tem Placo" (marca parceira oficial do mix, não concorrente).
- Slide 5 (marca/método): `image.png` (local) — fachada da loja Fast, mesma foto do post #09. Trocada pós-aprovação (ver "Iterações pós-render" — usuário pediu foto de loja, a original (`steel-frame-montagem-reforco-performa-equipe-1540.jpg`, Drive) era foto de obra/canteiro.
- Slide 6 (suporte técnico): `IMG_9334.JPG` (local) — interior de loja com estações de atendimento, mesma foto do post #09. Trocada pelo mesmo motivo (original era `steel-frame-interior-equipe-organizando-materiais-1549.jpg`, Drive, foto de obra).
- Slide 7 (fechamento): reuso de `fabrica-galpao-estrutura-cobertura-1971.jpg` como textura discreta sob overlay vermelho quase sólido (regra: todo slide precisa de foto/textura real, exceto o CTA final).

**Descartadas na curadoria:** `fabrica-nova-metalica-galpao-1648.jpg`, `fabrica-perfis-aco-estoque-kit-galpao-534.jpg` (id 14hgI97...) — banners de outro fornecedor ("Nova Metálica", "metalsolimeira") visíveis no fundo; `obra-canteiro-urbano-caminhao-descarga-andaime-1119.jpg` — entulho de obra em destaque, perspectiva ruim.

## Iterações pós-render
1. **Capa:** versão inicial usava foto recortada por clip-path diagonal (mesmo padrão do post #09 antes da correção) — usuário apontou que o design estava prejudicando a leitura do headline. Redesenhada para foto full-bleed + card branco flutuante na base (mesma solução já validada no post #09).
2. **Cor de destaque:** "já roda" (slide 1) e "estoque na loja" (slide 4) estavam em vermelho — usuário pediu para trocar para verde `#1E7A3D`, já que são benefícios/vantagens, não herói/urgência/alerta (regra de marca fixada em 2026-07-22, ver `marca/DESIGN.md`). Corrigido nos dois slides.
3. **Logo do slide 6:** `logo-cor.png` (preto+vermelho) ficava com baixo contraste sobre o telhado metálico claro da foto — trocado para `logo-branco.png` com drop-shadow (mantido depois da troca de foto, já que a nova imagem também é escura).
4. **Fotos de obra trocadas por fotos de loja (slides 5 e 6):** usuário notou que o carrossel de franquia tinha "muita imagem de obra" (equipe instalando reforço, interior de canteiro residencial) — pediu para trocar por imagens de loja, mantendo a capa. Como as únicas 2 fotos de loja de boa qualidade disponíveis (fachada e interior com atendimento) já tinham sido usadas no post #09 do mesmo dia, e não havia mais fotos de loja no Drive nem na pasta local, o usuário optou por reaproveitá-las aqui também em vez de gerar via IA. Ajustes de CSS: `object-position` da foto do slide 5 recalibrado (32% em vez de 42%) para centralizar melhor o letreiro da fachada.

## O que funcionou bem
- Reaplicar a solução de capa (full-bleed + card) do post #09 assim que o mesmo problema apareceu neste carrossel — é o padrão a seguir sempre que a foto da capa tiver elemento importante que não pode ficar cortado por clip-path diagonal.
- Checar a regra de cor benefício=verde/herói=vermelho ativamente em cada highlight de texto, não só quando alguém aponta — vale revisar todos os `span`/`b` de destaque antes de finalizar um carrossel.

## O que evitar
- Não usar vermelho para destacar uma vantagem/benefício explícito no texto (estoque, prazo, resultado positivo) — reservar vermelho para o argumento central/herói do gancho ou para urgência/alerta.
- Ao usar clip-path diagonal em capa com foto que tem elemento textual ou de leitura importante, testar sempre se o headline não cruza a diagonal antes de aprovar.
- Num carrossel de franquia/loja, evitar preencher a maioria dos slides com fotos de obra/canteiro só porque é o que sobrou de disponível no acervo — o tema pede predominância de loja/rede, e vale sinalizar cedo se o acervo de fotos de loja é escasso (é o caso hoje: só 2 fotos de loja de boa qualidade existem no total).

## Próximos passos
Gerar a legenda com `/legenda-para-carrossel` (CTA oficial da trilha franquia: "Agende uma conversa estratégica").
