# Execução aprovada — 12/09/2026

Post #15 do calendário de setembro-2026, publicação em 12/09/2026. Tema trocado 2x, mesmo dia (09/09/2026):
1. Original ("Drywall aguenta TV na parede", reforço/quebra de objeção) substituído por já muito abordado recentemente, a pedido do usuário.
2. Primeira versão do dado de mercado (headline "64,5% das obras...", fonte: cobertura secundária/Modern Construction Show) **substituída de novo** depois que o usuário indicou a matéria original da FGV Ibre sobre o Índice Geral de Industrialização da Construção (IGIC) — https://blogdoibre.fgv.br/posts/indice-geral-de-industrializacao-da-construcao (publicado 11/08/2026). **O "64,5%" não existe nessa fonte primária** — foi descartado. Carrossel inteiro refeito com os números reais do IGIC, mais fortes e mais precisos, e capa reformulada pra gerar mais curiosidade (dado gigante sem nomear o sistema, revelado só no slide 2).

## Copy aprovada (versão final)
- Ângulo: o IGIC (FGV Ibre) mostra que o steel frame mais que dobrou de uso na construção de edificações em 1 ano (15,6% → 32,0%), e o drywall segue como o sistema mais presente nesse segmento (65,8%) — autoridade/prova por validação de terceiro, não dado técnico de produto Fast.
- Headline da capa: "EM 1 ANO, O USO DESSE SISTEMA MAIS QUE DOBROU NAS OBRAS DO BRASIL." / "E não é força de expressão: o dado é de um índice novo da FGV Ibre." — pergunta implícita (qual sistema?) resolvida só no slide 2, pra gerar mais swipe que a versão anterior.
- 7 slides de conteúdo + 1 slide de CTA (`cta-educativo.png`, usado como está).
- Fonte: Índice Geral de Industrialização da Construção (IGIC), FGV Ibre, com base na Sondagem da Construção (jun/2025 e jun/2026). Números de steel frame (15,6%→32,0%) e drywall (65,8%) são do recorte "Edificações", não do índice geral (por isso mais altos que a Adoção geral de 48,2%) — atribuição feita corretamente no slide 2/3/4.

## Origem das imagens
Foto real (Drive + 1 local), curadoria crítica aplicada a todas antes do uso. Fotos remapeadas de posição quando a copy foi refeita (mesmas 7 fotos já curadas, ordem ajustada à nova narrativa):
- Slide 1 (capa, dado gigante sem nomear sistema): `IMG_1482.JPG` — foto local fornecida pelo usuário em 10/09/2026 (substituiu `steel-frame-loteamento-residencial-vista-aerea-1821.jpg`, Drive, reprovada por qualidade). Panorâmica de obra em Steel Frame de grande porte, serra ao fundo, céu azul profundo, vigas de piso em treliça no primeiro plano. Fonte ultra-wide (1920×658) — crop horizontal ajustado pra manter estrutura + montanhas no quadro.
- Slide 2 (reveal: "o sistema é o steel frame" + fonte FGV): `steel-frame-montagem-painel-equipe-residencial-1113.jpg` — equipe de 3 instaladores com EPI montando painel estrutural de Steel Frame em obra residencial. Ação real de montagem, reforça o reveal.
- Slide 3 (15,6%→32,0%, salto do steel frame): `obra-panoramica-condominio-steel-frame-residencial-919.jpg` — vista panorâmica de condomínio com estrutura de Steel Frame, mesma região da capa.
- Slide 4 (drywall 65,8%): `drywall-parede-instalacao-vao-janela-equipe-fast-7302.jpg` — foto local fornecida pelo usuário em 09/09/2026. Equipe Fast (logo vermelho no uniforme) instalando parede de drywall com vão de passagem/janela, placas empilhadas no chão, escada com segundo instalador ao fundo. Orientação corrigida via EXIF antes do uso (veio rotacionada 90°). Salva também como referência em `produtos/fotos-obras/locais/`.
- Slide 5 (índice geral 14,8→15,7 pontos, "setor avançando"): `obra-residencial-condominio-pronto-fachada-pintura-822.jpg` — rua residencial pronta, fachadas pintadas, carro estacionado, pessoas caminhando.
- Slide 6 (33,6% das empresas adotaram): `IMG_3184.JPG` — foto local fornecida pelo usuário em 09/09/2026. Galpão comercial/industrial em Steel Frame, estrutura de treliças e pórticos em grande escala, sem fechamento ainda.
- Slide 7 (fechamento): `IMG_1044.JPG` — foto local fornecida pelo usuário em 10/09/2026 (pedido inicial dizia "slide 6", corrigido pra slide 7 após o usuário esclarecer). Estrutura residencial em Steel Frame sobre fundação, encosta verde e céu azul com nuvens ao fundo, andaime interno visível. Substituiu `steel-frame-detalhe-montante-guia-ligacao-301.jpg` (macro, Drive). Sem EXIF de orientação, já veio correta.
- Slide 7 (fechamento): `steel-frame-detalhe-montante-guia-ligacao-301.jpg` — macro do encaixe entre montante e guia galvanizados, prova de precisão técnica do sistema.

**Descartadas na curadoria:**
- `obra-residencial-visita-tecnica-patio-1707.jpg` — foto veio com orientação errada (rotacionada), trecho escurecido/contraluz e arame farpado visível no quadro (não condiz com a identidade da marca).
- `obra-residencial-litoral-telhado-vista-mar-860.jpg` — a arquitetura (telhados de telha colonial, ilhas tropicais ao fundo) não parece condizer com obra brasileira, aparenta ser resort do sudeste asiático; descartada por risco de representar como brasileira uma obra que talvez não seja.

## Render
7 HTMLs (`instagram/slide-01.html` a `slide-07.html`, layout foto diagonal + card off-white, variando clip/posição por slide) + `cta-educativo.png` copiado como slide-08. Renderizados via Playwright (workaround Node script, ver `.claude/memory/feedback_playwright_render_windows.md`) para `instagram/posts prontos/`. Refeito do zero na 2ª versão (copy e ordem das fotos mudaram). Validação de dimensão (1080×1350) e de overflow de texto: ambas OK nas duas versões, nenhum corte.

## v3 (09/09/2026, mesmo dia) — capa mais forte + slide de ranking novo
Usuário pediu: capa com mais curiosidade, slides "melhor explicados", e destaque pro ranking atual (drywall opção mais assinalada, steel frame com 51%). Mudanças:
- Capa virou pergunta pura ("Qual sistema construtivo mais cresceu no Brasil no último ano?"), sem nomear steel frame nem dar o número "dobrou" — mais curiosidade que a v2.
- Slide 2 agora explica o que é o IGIC (Índice Geral de Industrialização da Construção), não só cita a fonte.
- Slide 4 é novo: ranking numerado (1. Drywall 65,8% · 2. Pré-fabricados 61,2% · 3. Steel frame 51,0%) — o usuário achou essa parte da matéria pertinente e pediu destaque. Layout com números em círculo (vermelho pro 1º lugar, preto pros demais).
- Slide 5 (índice geral) reescrito pra explicar melhor a relação entre adoção e intensidade ("mais empresas usando, e usando mais").
- Slide 7 (fechamento) reescrito pra amarrar os dois dados centrais: "Drywall lidera. Steel frame é quem mais cresce."
- Fotos e mapeamento por slide mantidos iguais à v2 (mesmas 7 já curadas).
- Checagem: o usuário mencionou "62,8%" pro drywall: não bate com a fonte (que diz 65,8%); usuário confirmou que o certo é 65,8%. O "51%" do steel frame já era real, só não tinha destaque — agora tem o slide 4.

## v4 (09/09/2026, mesmo dia) — mais texto no fechamento + destaque verde
Dois ajustes pedidos pelo usuário:
- **Slide 7 (fechamento):** corpo expandido de 1 pra 2 frases ("Especificar steel frame ou drywall hoje é acompanhar uma tendência consolidada, com números que só crescem a cada ano."). Foto reduzida de 820px pra 720px de altura pra abrir espaço, sem gerar overflow.
- **Cor dos destaques:** termos em vermelho nos slides viraram verde (`#1E7A3D`, cor de "benefício/vantagem" do `marca/DESIGN.md`), reforçando leitura positiva dos dados de crescimento. Mantive vermelho só nos **nomes de produto** (STEEL FRAME no slide 2, DRYWALL no slide 4), seguindo a regra já existente do DESIGN.md ("vermelho: nome de produto · verde: ganho/vantagem, nunca vermelho pra isso"). Trocado: slide 1 ("mais cresceu"), slide 3 (15,6% e 32,0%), slide 4 (os 3 percentuais do ranking, mantendo "DRYWALL" vermelho), slide 5 ("acompanha"), slide 6 (33,6%), slide 7 ("cresce").

## v5 (10/09/2026) — corrige proporção foto/branco + nova foto do slide 6
Usuário apontou: "a parte branca está muito grande cortando a foto" nos slides 2-7. Causa: o container da foto (altura 720-840px) tinha um corte diagonal agressivo (cortando até 22% da altura), deixando um vão morto só com textura de pontinho entre o fim visível da foto e o início do texto (200-330px de espaço vazio).
Correção: aumentei a altura do container da foto pra 880-1000px (conforme a quantidade de texto do slide) e reduzi o corte diagonal pra só 10% da altura, além de aproximar o texto do fim da foto (`bottom` de 110px pra 70-80px). Resultado: foto ocupa a maior parte do canvas em todos os slides, faixa branca proporcional ao texto que ela carrega, sem vão vazio. Slide 1 (capa) não foi alterado — usa um mecanismo diferente (card flutuante sobre foto full-bleed, não painel de fundo), proporção já adequada.
Slide 6 também recebeu nova foto local do usuário (`IMG_3184.JPG`, galpão comercial em Steel Frame, estrutura de treliças em grande escala) nessa mesma sessão, antes do ajuste de proporção.

## v6 (11/09/2026) — clareza do slide 5 (linguagem de leitura rápida)
Usuário apontou: "mais empresas usando, e usando mais" fica confuso pra quem lê rápido no Instagram — repetição de "usando" com sentidos diferentes (adoção × intensidade) exige atenção que o formato não permite.
Correção: reescrito pra nomear as duas dimensões sem ambiguidade — "mais empresas adotando esses sistemas, e aplicando em mais etapas da obra." Sem estourar o espaço do slide (conferido no render).

## O que aprender
- Antes de cravar um número de pesquisa citado por imprensa secundária, checar a matéria/fonte primária quando possível — a cobertura de terceiros (Modern Construction Show, Grandes Construções etc.) simplificou/arredondou o dado real do IGIC de um jeito que gerou um número ("64,5%") que não existe na fonte da FGV Ibre.
- Capa "dado gigante sem nomear o sujeito" (revelado só no slide 2) gera mais curiosidade que "dado gigante + nome do sujeito já na capa" — aplicar esse padrão em posts futuros de dado de mercado.
- Post de Instagram é lido com pressa: frases com repetição de palavra em sentidos diferentes ("usando... usando mais") ou paralelismo ambíguo confundem mesmo quando o dado está certo — nomear as dimensões explicitamente em vez de depender do paralelismo.

## Próximos passos
Legenda em `_legenda.md` já atualizada pra bater com o novo gancho. Perguntar se quer versão TikTok.
