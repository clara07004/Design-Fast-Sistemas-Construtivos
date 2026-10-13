# Execução aprovada — 22/07/2026

## Copy aprovada
- Ângulo: educacional — depende do projeto e do cálculo estrutural de cada obra
- Headline da capa: "QUANTOS ANDARES O STEEL FRAME AGUENTA?" / "Cada projeto tem seu próprio cálculo estrutural."
- Ajustes feitos: reescrita completa a partir da versão original (que citava Aquapanel/Knauf, "até 5 andares" e perfis M90/M140) — ver `_briefing.md` para o histórico da correção.

## Ajuste de legibilidade (2026-07-22)
Slides 2, 3 e 4: título ganhou box de fundo (rgba(10,10,10,0.55), padding 10px 18px, radius 8px) — as fotos reais têm elementos claros que furavam o degradê escuro na altura do título (chapa de conexão metálica no slide 2, prancha branca de projeto no slide 3, caixote de madeira no slide 4 — o vermelho "SEU PRÓPRIO CÁLCULO." no slide 3 ficava quase ilegível sobre o papel branco). Nenhum texto, posição ou outro elemento do layout foi alterado.

## Imagens — trocadas para fotos reais do Drive (2026-07-22)
Origem original: IA (ver `_prompts-imagens.md`, mantido como histórico). Trocada por decisão do usuário — acervo "Fotos de Obra" tinha match forte pra todos os 6 slides:
- Slide 1 (capa): `steel-frame-edificio-urbano-multipavimentos-fachada-1179.jpg` — estrutura multiandar real
- Slide 2 (aço=estrutura): `steel-frame-detalhe-ligacao-chapa-parafusada-viga-contraventamento-89.jpg` — conexão parafusada real
- Slide 3 (cálculo/projeto): `steel-frame-projeto-painel-montante-trelica-contraventamento-desenho-108.jpg` — prancha técnica real (peso/comprimento/planta)
- Slide 4 (casa térrea ao comercial): `steel-frame-edificio-comercial-placa-performa-andaimes-1322.jpg` — prédio comercial real, operários com EPI correto
- Slide 5 (galvanização): `fabrica-perfil-aco-galvanizado-detalhe-zinco-948.jpg` — macro real da textura de zinco
- Slide 6 (resumo): `fabrica-perfis-etiquetados-projeto-empilhados-1882.jpg` — perfis + fichas de projeto empilhados

## O que funcionou bem
- Imagens de estrutura de aço sem fechamento (skeleton exposto) reforçaram visualmente o conceito "quem sustenta é o aço" sem precisar de texto extra.
- Blueprint real no slide 3 comunicou "cálculo de projeto" com mais autenticidade que a versão IA.
- Reescrita sem marca/sistema específico ficou tecnicamente mais segura e ainda assim educativa.
- Acervo real teve match forte pros 6 slides — steel frame é o tema com melhor cobertura fotográfica do Drive.

## O que evitar
- Não citar Knauf/Aquapanel (não comercializado pela Fast) — ver `.claude/memory/feedback_marcas_nao_comercializadas.md`.
- Não usar a fórmula de copy "a resposta não está em X, está em Y" — ver `.claude/memory/feedback_copy_natural_evitar_formula.md`.
- Não citar modelo de perfil (M90/M140) em post de abordagem geral.
