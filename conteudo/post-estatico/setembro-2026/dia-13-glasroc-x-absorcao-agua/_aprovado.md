# Execução aprovada — 13/09/2026

Post #16 do calendário de setembro-2026, publicação em 13/09/2026. Formato estático confirmado pelo usuário (calendário já indicava estático).

## Copy aprovada
- Ângulo: objeção de fachada ("90% das patologias de Steel Frame estão na fachada") resolvida com dado técnico real do Glasroc X (absorção de água < 5%).
- Headline: "90% dos problemas de fachada em Steel Frame começam aqui." / sub: "Glasroc X foi feito pra resolver isso, com dado testado: absorção de água abaixo de 5%."
- Spec bar: GLASROC X · ABSORÇÃO < 5% · INCOMBUSTÍVEL · 11 KG/M²

## Origem da imagem
Foto real do Drive, curadoria crítica aplicada (comparadas 4 candidatas antes de escolher):
- **Escolhida:** `glasroc-reboco-aplicacao-operario-1460.jpg` (Drive, ID `1-Bz1LY1tCefvG0j4DimoAsW4ifHNZA6x`) — instalador com capacete aplicando reboco/basecoat sobre placa "GlasrocX" (texto nitidamente legível, confirma a linha exata do produto), ação real, vegetação ao fundo. Conecta diretamente com o dado de absorção de água (é o momento em que a proteção é aplicada).
- **Descartadas:**
  - `glasroc-predio-multipavimentos-terreo-1514.jpg` e `glasroc-casa-finalizada-cobertura-1466.jpg` — placas cruas, texto "Glasroc" (sem "X") repetido em excesso no quadro, visual poluído demais pra competir com headline + spec bar.
- **Nota de marca:** aparece um balde amarelo com logo "sto" (Sto, sistema EIFS, não é o basecoat oficial Placoplast do sistema Glasroc X) no canto inferior direito da foto original — enquadramento no HTML cortado pra excluir/minimizar o balde do card final.

## Render
`post-01.html` montado (full-bleed foto + scrim gradiente + diamante vermelho de marca + label "Glasroc X" + headline bicolor + sub + spec bar de 3 linhas com badge verde + rodapé com nota de fonte + CTA pill "Fale com um especialista"). Imagem-fonte pré-cortada via PIL (`img-post.jpg`, corte vertical 0–2150px do original 3024×4032) pra excluir o balde de marca "sto" (Sto, sistema EIFS de terceiro) que aparecia no canto inferior direito da foto original — o corte por CSS/object-position sozinho não tinha força suficiente porque a proporção original já era próxima da do card. Renderizado via Playwright (workaround Node script) para `posts prontos/post-01.png`. Validação de dimensão (1080×1350): OK.

## Ajuste pós-render
Usuário pediu mais espaço pra foto aparecer. Bloco de texto deslocado pra baixo (bottom de 246px→170px) e espaçamentos internos comprimidos (label, sub, rule, specs) sem reduzir tamanho de fonte; rodapé também desceu (70px→56px). Resultado: mais área da foto visível acima do texto, sem colisão entre blocos. Revalidado (1080×1350, OK).

## Próximos passos
`/legenda-para-post-estatico`.
