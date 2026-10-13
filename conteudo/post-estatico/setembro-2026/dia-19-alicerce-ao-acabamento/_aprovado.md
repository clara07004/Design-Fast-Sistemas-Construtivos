# Execução aprovada — 17/09/2026

## Copy aprovada
Ver `_briefing.md`. Headline "Do alicerce ao acabamento", spec bar listando as frentes de produto
(Steel Frame, Drywall, Pisos, Forros, Quartzolit), CTA "Fale com um especialista" (institucional,
sem push de venda de item específico).

## Origem da imagem
100% foto real do Drive.

## Curadoria de fotos
- **Trocada a pedido do usuário (17/09/2026):** post é institucional, precisa mostrar a loja, não
  um ambiente de obra genérico. Substituída a foto de "ambiente pronto" (Drive) pela foto real da
  **loja Fast por dentro** — `IMG_9334.JPG`, pasta local `Desktop/Fast Sistemas/Kit` (já
  catalogada em `.claude/memory/project_acervo_fotos_loja_escasso.md` como uma das 3 únicas fotos
  de loja de boa qualidade do acervo). Mostra estações de atendimento, vendedores, prateleiras de
  produto e o losango vermelho da marca ao fundo — muito mais alinhada ao post institucional do
  que a foto de ambiente residencial usada antes.
- Ajustado `object-position` do CSS (38% 32%) pra manter o losango da marca e as estações de
  atendimento visíveis atrás do texto.

## Ajuste de contraste (17/09/2026)
Usuário apontou que "ALICERCE" em vermelho direto sobre a foto (mesmo com scrim) ficou apagado.
Corrigido conforme a regra de `marca/DESIGN.md`/`feedback_linha_visual_fast.md` ("vermelho de
texto nunca sobre foto sem checar contraste"): a palavra passou a usar o padrão `text_highlight_box`
(caixa vermelha sólida #D21217, texto branco) em vez de texto vermelho solto. Resolve o contraste
e mantém o destaque de marca.

## Validações
- `validar-dimensao.py`: OK — 1080×1350
- `validar-overflow.js`: OK — sem corte de texto

## Histórico do slot (mesma sessão, 17/09/2026)
Este é o 3º tema produzido pro post #23 (19/09): Cimentcola (virou carrossel avulso) → Framecad
(virou backlog de Venda) → Institucional "Do alicerce ao acabamento" (este, aprovado).

## Próximos passos
`/legenda-para-post-estatico` para a legenda de publicação (CTA: "Fale com um especialista").
