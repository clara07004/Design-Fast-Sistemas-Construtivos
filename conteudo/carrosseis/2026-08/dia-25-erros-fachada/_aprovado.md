# Execução aprovada — 2026-08-24

## Copy aprovada
- Ângulo: educacional / especificação técnica — sistema completo de fachada como resposta ao dado de patologia.
- Headline da capa: "Você sabia que 90% dos problemas de Steel Frame estão no mesmo lugar?" (ajustada pelo usuário de afirmação direta para pergunta).
- Ajustes feitos:
  - Slide 2: cortado o fechamento "...quando há patologia na fachada" para "...quando há patologia." (a pedido do usuário).
  - Slides 2 e 4: reescritos pra tirar a fórmula "não é X, é Y" e a inserção de "a Fast" no meio de frase técnica (ver `.claude/memory/feedback_copy_natural_evitar_formula.md`).

## Origem das imagens
- Slides 1, 2, 4, 5: fotos reais do Drive (acervo "Fotos de Obra"), curadoria crítica feita — 1 candidata reprovada por composição confusa (`obra-fachada-protecao-lona-detalhe-1739`, girada e ilegível).
- Slide 3: diagrama técnico 3D fornecido pelo usuário (`61bc3194-8a05-49d1-b3b4-7cac5fb877ad.png`, arquivo local) — substituiu a foto real do Drive por explicar melhor as 5 camadas do sistema. Layout trocado pra `object-fit:contain` (fundo off-white) pra exibir o diagrama inteiro, sem cortar.
- Slide 6 (CTA): `cta-educativo (2).png` — encaixe por ser tema de especificação técnica.

## O que funcionou bem
- Fotos da série "fachada-glasroc" do Drive (mesmo canteiro, ângulos diferentes) deram consistência visual ao carrossel inteiro sem repetir a mesma imagem.
- Crop com `transform:scale()` + `transform-origin:top center` resolveu o problema de terra/entulho aparecendo na base da foto do slide 2, sem precisar trocar a foto.

## O que evitar
- Reincidência da fórmula "não é X, é Y" (violado de novo neste post, mesmo já documentado) — checklist frase por frase é obrigatório antes de mostrar copy, não só depois que o usuário aponta.
- `object-position` sozinho não resolve crop de foto vertical com muito primeiro plano de chão/entulho — preferir `transform:scale()` a partir do topo.
