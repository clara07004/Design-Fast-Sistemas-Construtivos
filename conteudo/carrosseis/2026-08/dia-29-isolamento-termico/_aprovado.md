# Aprovação — 29/08/2026 · Isolamento térmico 5x (Steel Frame)

**Tema trocado (2026-08-27):** o post 23 do calendário original era "SF — diferenças entre Steel Frame e Drywall". Usuário pediu troca pra um ângulo de curiosidade técnica antes da produção começar. Ângulo escolhido entre 3 opções apresentadas (bucha que solta com 11kg / aço que não enferruja no mar / parede que isola 5x mais): **parede que isola 5x mais**, usando o dado térmico de `produtos/desempenho-tecnico.md` (seção 1, status ⚠️ referência — estimativa de engenharia, não ensaio publicado).

**Gancho aprovado:** "Uma parede de Steel Frame isola até 5x mais do que uma parede comum. Você sabia?"

**Origem da imagem:** foto real do Drive (todos os slides) — usuário optou por autenticidade em vez de IA ou mista.

**Pasta renomeada** de `dia-29-steel-frame-drywall` para `dia-29-isolamento-termico` pra refletir o tema final (nomenclatura por data de publicação + tema curto, regra do `CLAUDE.md`).

## O que evitar
- Nunca enquadrar o dado térmico (3-5x) como "conforme norma" ou "a norma exige" — é estimativa de engenharia (⚠️ referência), não ensaio publicado.
- Não prometer número de economia de energia — não há dado citável pra isso na base técnica.
- Capa não pode reaproveitar layout de comparação (split lado a lado) — repertório de capa é uma foto + off-white + diagonal.

## Status
Briefing aprovado em 27/08/2026. Curadoria de fotos concluída (Drive) → `/carrossel-unity` executado e aprovado em 27/08/2026.

## Execução do carrossel — aprovada em 27/08/2026

**Ângulo:** curiosidade técnica (isolamento térmico do Steel Frame).
**Headline da capa:** "Uma parede de Steel Frame ISOLA ATÉ 5X MAIS" + "do que uma parede comum. Você sabia?"

**Fotos usadas (Drive, curadas):**
- Slide 1 (capa): `la-vidro-porta-1539.jpg` — lã de vidro como protagonista clara, composição full-bleed com painel off-white diagonal na base
- Slide 2: `parede-la-vidro-1562.jpg` (recorte sem as latas de tinta) — texto no topo, lã de vidro visível sem obstrução na base
- Slide 3: `estrutura-trelica-1945.jpg` — textura escurecida, número "3 A 5X" em destaque tipográfico
- Slide 4: `drywall-quarto-acabado-piso-vinilico-ar-condicionado-623.jpg` — ambiente off-white, ar-condicionado visível reforça o conceito
- Slide 5: `CTA's/cta-educativo.png` copiado sem edição

**Ajustes feitos:**
- Capa: 1ª versão (split lateral texto/foto) trocada por composição foto-topo + painel diagonal na base — usuário pediu mudança de composição.
- Capa v2 inicial usava a foto errada (treliça+colinas), deixando a lã de vidro pouco evidente — corrigido trocando pela foto que mostra a lã de vidro como protagonista (e realocando a foto de treliça+colinas pro slide 2).
- Slide 2: gradiente e bloco de texto invertidos (do rodapé pro topo) pra não obstruir a lã de vidro, que fica na parte inferior dessa foto.

## O que funcionou bem
- Fotos reais do Drive curadas com critério (descartadas 2 salas decoradas datadas/poluídas visualmente antes de achar o quarto com ar-condicionado, que reforça literalmente o conceito térmico do post).
- Validação de dimensão e overflow passou de primeira em todos os slides.

## O que evitar
- Ao reaproveitar uma foto ampla (landscape) em canvas retrato via `object-fit:cover`, lembrar que a altura da fonte geralmente vira o fator limitante — não há crop vertical disponível, só horizontal. Se o assunto principal da foto está numa faixa vertical específica (ex.: perto da base), o texto/gradiente do slide precisa se adaptar a essa posição (não o contrário) — testar sempre antes de aprovar.
