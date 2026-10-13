# Aprovação — Post Estático — 02/09/2026
Aprovado em: 01/09/2026

## Gancho aprovado
"Piso vinílico não é só estética: o que muda é o tráfego que ele aguenta."

## Ângulo
Comparação técnica das 3 linhas régua Ruffino (Sofisticato/Nobile/Bravo) por classe de uso, não por preço/estética — ajuda o cliente a decidir a linha certa pro ambiente antes de ir na loja.

## Origem da imagem
**Foto real** — catálogo oficial Ruffino (material de divulgação liberado pro parceiro).
Curadoria entre as 3 fotos disponíveis em `dados/catalogos/ruffino/fotos-catalogo/`:
- `ambiente-cozinha-studio-claro.png` — cozinha, piso Studio efeito concreto, boa luz mas menos área vazia de piso
- `ambiente-quarto-piso-medio.png` — quarto, vista de topo, enquadramento mais técnico/frio
- **`ambiente-sala-piso-claro.png` (escolhida)** — sala de estar, piso claro, ampla área vazia de piso na parte inferior (espaço pra overlay de specs), luz natural, ambiente aspiracional condizente com post de Venda

Salva como `img-post-raw.png` nesta pasta.

## CTA
"Ver na loja" — post de Venda, decisão de compra.

## O que evitar
- Não estender a garantia de 10 anos das linhas régua pra outras linhas (ex.: Arkhé) — não documentado
- Não chamar nenhuma linha régua (Sofisticato/Nobile/Bravo) de autocolante — só a linha Arkhé Easy é autocolante

---

## Execução aprovada — 01/09/2026

### Copy aprovada
- Headline: "A LINHA CERTA DEPENDE DO **MOVIMENTO**"
- 3 specs: Sofisticato (quarto/sala leve, residencial moderado) · Nobile (escritório/consultório, residencial geral + comercial) · Bravo (loja/alto movimento, comercial pesado)
- Nota de rodapé: "Bravo tem garantia de 10 anos residencial + 10 anos comercial."
- CTA: "Ver na loja"

### Ajustes feitos
- Headline original usava "TRÁFEGO" — trocado para "MOVIMENTO" a pedido do usuário (termo mais natural do setor de piso; "tráfego" soa a trânsito viário, não a uso de ambiente)
- Acento do "Á" cortado pela caixa de destaque vermelha (line-height 1.16 + padding 2px insuficientes) — corrigido para line-height 1.35 + padding 8px (mesmo padrão da regra de cedilha/acento em `.claude/memory/feedback_render_cedilha_lineheight.md`)
- Linha do "Bravo" quebrou em 2 linhas ao trocar por "movimento" (texto mais longo) — encurtada para "Loja e alto movimento · comercial pesado", com a garantia 10+10 anos realocada para a nota de rodapé (sem perder o dado técnico)
- Label "PISO VINÍLICO RUFFINO" aumentado de 20px para 30px a pedido do usuário

### Origem da imagem — resultado
Foto real (catálogo Ruffino, `ambiente-sala-piso-claro.png`) funcionou bem como fundo: boa área vazia de piso na parte inferior para overlay de texto, luz natural, ambiente aspiracional condizente com post de Venda.

### O que evitar (produção)
- Cuidado com line-height/padding de headline Anton com box de destaque — acento pode cortar se muito apertado (checar sempre com zoom antes de aprovar)
- Ao trocar palavra do headline por uma mais longa, conferir se o texto dependente (specs) ainda cabe em 1 linha — texto mais longo pode quebrar e desalinhar
