# Execução aprovada — 27/07/2026
Post #17 do calendário de restante-julho-2026, publicação em 28/07/2026.

## Copy aprovada
- Ângulo: educacional (isolamento acústico, "recheio" da parede)
- Headline da capa: "O 'RECHEIO' QUE FAZ A PAREDE ISOLAR SOM"
- Ajustes feitos: copy original tinha termos técnicos empilhados sem explicação (feedback do usuário) — reescrita puxando a explicação simples antes do dado técnico. Travessão removido dos slides 02/06/07 (regra permanente).

## Origem das fotos (Drive, curadoria aplicada)
- Slide 1 (capa): `steel-frame-interior-isolamento-la-vidro-porta-1539.jpg`
- Slide 2: `drywall-interior-montagem-placa-gesso-la-de-vidro-isolamento-91.jpg`
- Slide 3: `drywall-isolamento-la-de-vidro-painel-amostra-acustico-124.jpg`
- Slide 4: `drywall-isolamento-la-vidro-isover-operario-1181.jpg` (corrigida rotação EXIF)
- Slide 5: `revisar-produto-la-de-rocha-estudio-1371.jpg`
- Slide 6: `revisar-produto-la-de-rocha-estudio-1356.jpg`
- Slide 7: `drywall-forro-isolamento-la-vidro-dutos-1333.jpg`
- Slide 8 (CTA): `CTA's/cta-educativo.png`, copiado como está

## O que funcionou bem
- Acervo do Drive tinha material forte o suficiente pra cobrir as 7 fotos sem repetir nenhuma (regra de imagem única por slide) — cruzando fotos de estúdio de produto (lã de vidro e lã de rocha, fundo preto) com fotos reais de obra (parede em montagem, operário com lã Isover, forro/dutos).
- Duas fotos do acervo estavam mal identificadas pelo nome (uma mostrava a fachada do concorrente "Nova Metálica", outra mostrava núcleo de OSB em vez de lã de rocha) — só foram descartadas porque a curadoria abriu e viu a imagem de verdade, não confiou no nome do arquivo.
- Padrão visual replicado do dia-18 (fundo full-bleed foto real + gradiente escuro + Anton bicolor + badge de citação técnica) funcionou bem de novo para conteúdo técnico com prova de laudo.

## Ajuste pós-render
- Slide 6 (bônus/fogo) tinha contraste fraco: o painel claro da foto de lã de rocha cortava boa parte do bloco de texto, deixando a leitura ruim (confirmado por amostragem de brilho médio de pixel na zona de texto: 134,6 no slide 6 vs. 50-82 nos demais). Corrigido com uma caixa escura translúcida (`rgba(8,8,8,0.66)`, `border-radius:24px`) atrás do badge/stat/texto, mantendo a lã visível abaixo da caixa.
- Slide 5 (prova real, 57 dB) tinha o mesmo problema no rótulo vermelho "PAREDE DUPLA DE DRYWALL COM LÃ DE ROCHA", que cruzava a borda do painel claro do produto e perdia contraste. Aplicada a mesma caixa escura translúcida atrás do badge/stat/label/texto. Ambos os slides re-renderizados e revalidados (dimensão + overflow) após os ajustes.
- **Padrão a repetir:** sempre que o fundo real tiver uma área clara/reflexiva sob o bloco de texto (especialmente texto vermelho, que tem menos contraste natural que branco), usar caixa escura translúcida (`rgba(8,8,8,0.6-0.7)`, `border-radius:16-24px`) atrás do texto em vez de confiar só no gradiente linear — o gradiente sozinho não cobre bem fotos com áreas claras fora do eixo do degradê.

## O que evitar
- Não confiar no nome do arquivo do acervo pra aprovar foto sem abrir e conferir — recorrente nesse Drive não curado.
- Foto do operário com lã Isover (slide 4) estava com orientação EXIF ausente/incorreta, veio de lado na pré-visualização — sempre aplicar `ImageOps.exif_transpose` e conferir visualmente antes de usar.
