# Execução aprovada — 02/09/2026

## Copy aprovada
- Ângulo: educacional, direto no gap prioritário #1 da estratégia (percepção de fragilidade da construção a seco)
- Headline da capa (revisada 02/09/2026): "VOCÊ CONFIARIA SEU PESO NESSA ESTRUTURA?" / "Spoiler: ela é dimensionada pra aguentar muito mais que isso."
- **Ajuste feito (02/09/2026):** primeira versão da capa ("NO STEEL FRAME, A ESTRUTURA DE AÇO CARREGA O PESO DA CASA") entregava a tese inteira no próprio slide 1, sem motivo pra continuar deslizando — usuário apontou capa "pouco chamativa e pouco convidativa para continuar deslizando". Reescrita como pergunta com gancho de curiosidade (sem resolver a resposta), mantendo a resolução técnica pros slides seguintes.
- Imagem da capa trocada junto (ver seção de imagens abaixo) — a foto documental estática de #v1 virou o slide 2 (visão geral do sistema), e entrou uma foto dinâmica com pessoa em ação na capa.

## Prompts de imagem
Não se aplica — carrossel 100% com fotos reais do Drive (ver curadoria no `_briefing.md`).

## O que funcionou bem
- Curadoria descartou 2 candidatas por motivo errado de sistema construtivo (painéis de concreto pré-moldado, não Steel Frame) — checagem técnica da foto evitou erro de conteúdo, não só de estética
- Recorte por `object-position` no slide 4 (Glasroc) resolveu o problema de entulho no rodapé da foto sem precisar buscar outra imagem
- Slide de CTA em vermelho sólido (template T7) para post regular, sem forçar um dos 5 PNGs prontos de `CTA's/` (regra é só pra trilha Franquia)

## O que evitar
- Fotos com textura de marca (nome do produto) repetida em mosaico cobrindo a parede inteira pedem recorte cuidadoso — cabe usar, mas nunca como a primeira opção sem comparar com outras
- Manter a checagem "essa foto é do sistema construtivo certo?" na curadoria, não só "essa foto é bonita?" — normas e sistemas diferentes (Steel Frame vs. estrutura de concreto) parecem tecnicamente parecidos em fotos de obra genéricas
- **Capa não pode entregar a tese inteira do carrossel.** Testar mentalmente: depois de ler o slide 1, o leitor ainda tem um motivo pra arrastar? Se a resposta já está toda ali, reescrever como pergunta/gancho que abre a curiosidade sem resolver.
- **Variar o tipo de imagem entre posts consecutivos, não só o arquivo.** Curadoria por Drive checava arquivo repetido, mas não o "tipo" de foto — vários posts seguidos usando estrutura/estoque vazio sem pessoa cansa visualmente mesmo sendo fotos diferentes. Ver [[feedback-variedade-visual-fotos-obra]].

## Imagens (revisão 02/09/2026)
- Slide 1 (capa): `steel-frame-portico-trabalhador-altura-1844.jpg` — trabalhador em altura na estrutura, ângulo baixo dramático, presença humana. Substituiu a foto estática de estrutura vazia (`casa-estrutura-montanhas-1917`), que passou a ser o slide 2.
- Slide 2 (o que é): `steel-frame-casa-estrutura-montanhas-1917.jpg` — realocada da capa original.
- Slides 3 e 4: mantidos sem alteração (ver seção original acima).

## Ajuste de CTA (03/09/2026)
Slide 5 trocado de um CTA vermelho sólido montado em HTML pra `CTA's/cta-educativo.png`, copiado
sem editar. Ver `.claude/memory/feedback_cta_png_obrigatorio_todo_carrossel.md`.

## Validações
- `validar-dimensao.py`: OK — 5/5 slides em 1080×1350
- `validar-overflow.js`: OK — 5/5 HTMLs sem corte de texto

## Próximos passos
`/legenda-para-carrossel` para a legenda de publicação (CTA: "Fale com um especialista").
