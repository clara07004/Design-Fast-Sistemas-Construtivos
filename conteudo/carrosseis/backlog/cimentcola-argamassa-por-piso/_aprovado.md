# Execução aprovada — 17/09/2026

## Copy aprovada
Ver `_briefing.md`. Headline "Argamassa certa pra cada tipo de piso", spec bar com classificação
NBR 14081 (ACI/ACII ≥0,5 MPa, ACIII ≥1,0 MPa), CTA "Ver na loja".

## Origem da imagem
100% foto real do Drive, decisão do usuário no gate de aprovação do briefing.

## Curadoria de fotos (Drive)
- **Aprovada:** `drywall-acabamento-ceramica-operario-interior-1125.jpg` — operário assentando
  placa cerâmica com desempenadeira dentada e argamassa fresca visível, balde de argamassa e
  ferramentas no piso. Ressalva: a cena mostra assentamento em parede/canto (não piso
  horizontal), mas é a melhor foto real do acervo que mostra o processo de aplicação de
  argamassa colante com ferramenta correta — mantém a mensagem tecnicamente correta (o post fala
  do produto Cimentcola por tipo de ambiente/piso, não afirma que a foto é de piso).
- **Reprovada:** `fabrica-amostra-argamassa-porcelanato-argamont-1200.jpg` — na verdade é um
  painel de amostra da marca **ArgaMont**, concorrente, fotografado em feira/loja. Não é produto
  Quartzolit/Fast. Descartada imediatamente para não atribuir à Fast um produto de outro
  fabricante (ver `.claude/memory/feedback_marcas_nao_comercializadas.md`).

## Ajuste de design (1 rodada)
Primeira renderização tinha o botão CTA "Ver na loja" sobrepondo a última linha do corpo de texto
("...sobre piso exi[stente]", cortado atrás do botão). Corrigido: CTA movido pra dentro do fluxo
do bloco de texto (abaixo do parágrafo, não mais posicionado absoluto por cima). Text overflow
zero na validação seguinte.

## Validações
- `validar-dimensao.py`: OK — 1080×1350
- `validar-overflow.js`: OK — sem corte de texto

## Próximos passos
`/legenda-para-post-estatico` para a legenda de publicação (CTA: "Ver na loja").
