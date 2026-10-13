# Execução aprovada — 28/09/2026

Post de Franquia Nº 34 do calendário `setembro-2026` (29/09, Ter). Tema original do calendário era "processo de abertura, passo a passo" em Carrossel; reangulado e reformatado pra Post Estático seguindo a atualização de `_contexto/estrategia.md` (2026-09-10: franquia prioriza estático agressivo em vez de carrossel/reel como default).

## Copy aprovada
- Ângulo: o processo de abertura em si (candidatura → inauguração), acompanhado em cada etapa. Evita duplicar royalties (`dia-10-royalties-franquia`), ABF (`dia-01`, `dia-03-franquia-rede-abf`), "o que o franqueado recebe" (`dia-08-fast-franchising`) e suporte contínuo pós-abertura (`dia-06-suporte-franqueado`, agosto).
- Headline: "DA CANDIDATURA" / "À INAUGURAÇÃO."
- Subhead: "Você não caminha sozinho em nenhuma etapa de abertura da sua loja Fast."
- CTA no card: "Agende uma conversa estratégica" (CTA oficial de texto da trilha franquia)
- Ajustes feitos: headline-top corrigido de 56px para 70px (estava abaixo do mínimo `heading.fontSize` do DESIGN.md)

## Origem da imagem
Foto real do Drive (pasta "Fotos de Obra"). Primeira curadoria comparou 3 candidatas de equipe/obra:
1. `steel-frame-entrepiso-trelicas-equipe-obra-699.jpg` — descartada: logo "UNITEC" legível na manga de um trabalhador (marca de terceiro).
2. `obra-transporte-modulo-icamento-guindaste-testemunhas-1584.jpg` — descartada após já ter sido renderizada uma vez: no zoom, um trabalhador tinha a marca "GYPCENTER" (concorrente) legível na calça E estava sem capacete embaixo da carga suspensa pelo guindaste (risco de segurança visível).
3. `steel-frame-cobertura-trelica-munck-icamento-865.jpg` — usada na primeira versão aprovada do card.

**Troca pedida pelo usuário (2026-09-29):** trocar por uma foto de fachada. Comparadas 3 candidatas de fachada comercial: `steel-frame-fachada-comercial-balanco-estrutura-1180.jpg` (estrutura ainda exposta, clima de obra em andamento, não de inauguração), `fachada-comercial-eifs-vidro-panoramica-375.jpg` (prédio grande demais, mais industrial/corporativo que loja) e **`fachada-comercial-verde-vidro-1339.jpg` — ESCOLHIDA**: fachada comercial verde com vidro, quase pronta, luz de entardecer — combina com o tom de "chegar até a inauguração" sem parecer obra em andamento. Sem pessoas nem logos de concorrente visíveis. `object-position: 38% 42%`.

Salva como `img-post.jpg` (e `img-post-raw.jpg`).

## O que funcionou bem
- Comparar 3 candidatas com zoom nos detalhes (não só na composição geral) pegou dois problemas que passariam batido numa curadoria só visual rápida: marca de concorrente em roupa e capacete ausente sob carga suspensa.

## O que evitar
- Não aprovar foto de obra real pro feed só pela composição/ângulo — sempre dar zoom em roupas/crachás/adesivos visíveis em busca de marca de terceiro, e conferir EPI de cada pessoa visível, antes da primeira renderização.
- Esse tipo de checagem deveria acontecer ANTES de montar o HTML, não depois de já ter renderizado uma vez (aqui exigiu descartar um render já pronto).

## Próximos passos
`/legenda-para-post-estatico` para a legenda final de publicação (rascunho já compartilhado com o usuário em `_legenda.md`, formato franquia/geração de leads).
