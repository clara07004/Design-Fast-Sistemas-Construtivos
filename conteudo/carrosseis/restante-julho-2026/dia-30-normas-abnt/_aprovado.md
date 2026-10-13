# Execução aprovada — 27/07/2026
Post #21 do calendário de restante-julho-2026, publicação em 30/07/2026 (Qui).

## Copy aprovada
- Ângulo: Educacional (quebra de objeção — construção a seco tem base normativa completa)
- Headline da capa: "As normas que garantem sua obra"
- Ajustes feitos: nenhum na copy.

## Origem das fotos (Drive, curadoria aplicada)
- Slide 1 (capa): `steel-frame-painel-montante-contraventamento-trelica-890.jpg`
- Slide 2 (o mito): `fabrica-perfis-montante-guia-estoque-kit-784.jpg`
- Slide 3 (quem estrutura): `steel-frame-galpao-estrutura-completa-montanhas-1759.jpg` (reaproveitada do dia-31)
- Slide 4 (placa é vedação): `drywall-parede-verde-finalizada-interior-1546.jpg` (reaproveitada do dia-31)
- Slide 5 (diferença modelo americano): `steel-frame-parede-montante-densglass-performa-833.jpg` — detalhe real de contraventamento em fita + gusset de OSB
- Slide 6 (galvanização): `fabrica-perfil-aco-galvanizado-detalhe-zinco-948.jpg` — macro da "flor de zinco"
- Slide 7 (implicação): `obra-corredor-casa-finalizada-portas-1557.jpg` (reaproveitada do dia-31)
- Slide 8 (CTA): `CTA's/cta-educativo.png`, copiado como está

## O que funcionou bem
- Reaproveitar fotos já curadas de outro post do mesmo período (dia-31) funcionou bem e acelerou a produção, sem prejudicar a qualidade.
- Foto do contraventamento em fita + gusset (slide 5) encaixou perfeitamente no conceito técnico da "diferença do modelo americano" — achado forte da curadoria.

## O que evitar / ajuste feito
- **Logo com baixo contraste no fundo claro (céu):** slide 1 tinha o topo da foto muito claro (céu), e o logo branco sem fundo próprio ficou quase ilegível. Corrigido com uma caixa escura translúcida (`rgba(8,8,8,0.55)`, `border-radius:16px`) atrás do logo — mesmo princípio já registrado em `.claude/memory/feedback_carrossel_contraste_texto_foto_clara.md`, agora estendido ao elemento de logo (não só badge/texto). Vale considerar aplicar esse padrão de "logo com fundo próprio" por padrão em capas com foto clara no topo.
