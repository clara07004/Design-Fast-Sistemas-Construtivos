# Execução aprovada — 03/09/2026

## Copy aprovada
- Ângulo: educacional, quebra de objeção ("drywall é frágil"), mesmo eixo do #06 mas aplicado a Drywall/parede interna
- Headline da capa (revisada 03/09/2026): "VOCÊ CONFIARIA NESSA PAREDE DO JEITO QUE ELA TÁ?" / "Spoiler: ela já tá mais forte do que parece."
- **Ajuste feito (03/09/2026):** usuário considerou as fotos de parede do Drive fracas ("referências ruins de paredes de drywall") e enviou 3 fotos reais próprias (IMG_6310.jpg, IMG_6296.jpg, IMG_9047.JPG) pra substituir o slide 2 e pedir uma capa mais chamativa. Capa trocada de `drywall-bancada-estrutura-metalica-1410.jpg` pra `IMG_6310.jpg` (instalador ajustando janela, luz natural quente, boa profundidade); slide 2 trocado de `drywall-instalacao-parede-interna-1409.jpg` pra `IMG_9047.JPG` (sala com escada, conduítes aparentes no teto, vista pra Glasroc+ferragem ao fundo — sensação mais completa de sistema em obra). Headline da capa reescrita pra dialogar com a foto nova (parede com aspecto de "ainda não pronta" pela textura de massa PVA, mantendo o gancho de pergunta sem entregar a resposta).

## Prompts de imagem
Não se aplica — carrossel 100% com fotos reais do Drive.

## O que funcionou bem
- Curadoria priorizou uma foto pouco comum (bancada estrutural em drywall) pra capa em vez de mais uma foto de parede/estrutura genérica — aplica a lição de variedade visual do post #06
- Dado técnico da Placa Performa (50 kg fixados direto, 50% mais resistente a impacto) documentado em `produtos/placas.md` deu prova concreta sem precisar inventar número
- Reduzir de um plano inicial maior pra 3 slides de conteúdo + CTA, pra caber exatamente as fotos aprovadas na curadoria, evitou forçar uma 4ª foto mais fraca (mesmo padrão dos posts #02 e #04)

## O que evitar
- Duas buscas por fileId retornaram a mesma foto de painel perfurado acústico (`drywall-placa-performa-fechamento-parede-1390` e `drywall-forro-acustico-sanca-1358`) — parece erro de indexação do Drive; se acontecer de novo, tratar como sinal pra tentar outro fileId em vez de insistir
- Ao citar dado de carga/resistência de placa, sempre conferir se é da linha específica (Performa) e não generalizar pra "toda placa de drywall"

## Ajuste de CTA (03/09/2026)
Slide 4 trocado de um CTA vermelho sólido montado em HTML pra `CTA's/cta-educativo (2).png`
(especificação técnica — combina com o dado de carga da Placa Performa), copiado sem editar. Ver
`.claude/memory/feedback_cta_png_obrigatorio_todo_carrossel.md`.

## Validações
- `validar-dimensao.py`: OK — 4/4 slides em 1080×1350
- `validar-overflow.js`: OK — 4/4 HTMLs sem corte de texto

## Próximos passos
`/legenda-para-carrossel` para a legenda de publicação (CTA: "Fale com um especialista").
