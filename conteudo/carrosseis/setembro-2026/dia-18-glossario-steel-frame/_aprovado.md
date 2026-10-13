# Execução aprovada — 17/09/2026

## Copy aprovada
Ver `_briefing.md` (gancho, 6 slides, CTA). Aprovado sem edições no gate.

## Origem da imagem
100% foto real do Drive (pasta "Fotos de Obra"), decisão do usuário no gate de aprovação do briefing.

## Curadoria de fotos (Drive)
- **Slide 1 (capa):** `steel-frame-montagem-painel-parede-equipe-litoral-839.jpg` — equipe de 5 pessoas erguendo um painel de parede inteiro (guias + montantes visíveis), enquadramento amplo, litoral com coqueiros. Boa foto de "quebra-cabeça" para a pergunta da capa: mostra várias peças sem dizer qual é qual.
- **Slide 2 (guia):** `steel-frame-guia-impermeabilizacao-fundacao-detalhe-1114.jpg` — guia horizontal na fundação com manta de impermeabilização, close-up nítido, montantes encaixados visíveis. Aprovada de primeira.
- **Slide 3 (montante):** `steel-frame-parede-montagem-equipe-canteiro-1456.jpg` — ângulo dramático de baixo pra cima, montantes verticais dominando o quadro, equipe ao fundo. Composição diferente do slide 1 (mesma obra em geral de estrutura, ângulo e distância diferentes) pra não repetir o mesmo tipo de enquadramento.
- **Slide 4 (cantoneira):** `fachada-fita-massa-junta-vao-janela-1024.jpg` — **ressalva de curadoria:** o acervo não tem nenhuma foto de cantoneira isolada/identificável como peça (buscas por "cantoneira", "canto", "acabamento" não trouxeram esse close-up específico). Esta foto mostra o reforço de junta/fita ao redor do vão de uma janela na fachada, que é exatamente onde a cantoneira atua na prática (proteção de quinas e vãos) — usada como a melhor foto real disponível do *conceito* (acabamento de quina/vão), não um close-up do perfil em si. Registrado aqui pra não passar como se fosse uma foto da peça isolada.
- **Slide 5 (reforço):** `fabrica-perfil-aco-galvanizado-bancada-1097.jpg` — textura de material real (perfil galvanizado + lã na bancada da fábrica), usada como fundo com scrim escuro pesado. Ajuste feito durante a produção: o DESIGN.md exige foto/textura real em TODO slide (exceção só pro CTA final), então a ideia inicial de slide só-tipografia foi substituída por esta foto de textura.

**Reprovadas/descartadas:**
- `steel-frame-montante-trelica-estrutura-986.jpg` — apesar do nome do arquivo sugerir "montante", a foto real mostra um trabalhador aplicando argamassa sobre uma placa Glasroc X (aplicação de fachada), sem montante visível. Nome de arquivo não bateu com o conteúdo real — descartada pra evitar erro de conteúdo (mesmo tipo de checagem já registrado em `dia-04-steel-frame-de-verdade/_aprovado.md`).
- `steel-frame-galpao-montante-trelica-subcobertura-574.jpg` e `steel-frame-fachada-abertura-porta-detalhe-1936.jpg` / `steel-frame-estrutura-trelica-fachada-detalhe-3-1945.jpg` — contexto de galpão industrial (telha metálica, treliça de cobertura), sistema visualmente diferente da parede residencial que o post está explicando. Descartadas.
- `steel-frame-vao-porta-estrutura-interna-1352.jpg` — foto de casa pronta com portas empilhadas, não comunica o conceito de vão/cantoneira. Descartada.

## O que evitar (repetição de aprendizado)
- Sempre conferir o conteúdo real da foto contra o nome do arquivo antes de aprovar — o nome pode estar errado (caso do 986 acima).
- Quando o acervo não tiver a peça exata que o post está explicando (cantoneira, neste caso), documentar a ressalva explicitamente em vez de deixar implícito que é uma foto da peça.

## Validações
- `validar-dimensao.py`: OK — 6/6 slides em 1080×1350 (incluindo o CTA copiado)
- `validar-overflow.js`: OK — 5/5 HTMLs sem corte de texto (slide 6 é PNG pronto, não tem HTML)

## Composição (variação entre slides)
- Slide 1: foto full-bleed + painel off-white diagonal à esquerda (estilo capa T1)
- Slide 2: foto full-bleed + scrim escuro na base
- Slide 3: split diagonal foto/painel vermelho (estilo T4)
- Slide 4: foto full-bleed + card off-white flutuante com linhas de acento vermelhas (estilo T5)
- Slide 5: foto de textura + scrim pesado + highlight vermelho na palavra-chave "o aço"
- Slide 6: CTA pronto `cta-educativo.png`, copiado sem editar

## Próximos passos
`/legenda-para-carrossel` para a legenda de publicação (CTA: "Fale com um especialista").
