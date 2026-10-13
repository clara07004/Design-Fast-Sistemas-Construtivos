# Execução aprovada — 10/09/2026

Post de Franquia #13 do calendário `setembro-2026`, publicação em 10/09/2026 (Qui).

## Copy aprovada
- Ângulo: oferta comercial agressiva — isenção de royalties + fundo de propaganda nos 12 primeiros meses do franqueado, válida só em 2026 (substitui o tema original do slot, "suporte técnico ao franqueado").
- Headline: "12 MESES" / **"SEM PAGAR ROYALTIES."** (destaque vermelho na afirmação central do gancho)
- Subhead: "Nem fundo de propaganda. Oferta válida só em 2026 pra quem abre a loja agora."
- Rodapé: "Condição válida para novos franqueados em 2026. Consulte as condições completas com um especialista."
- CTA: "Agende uma conversa estratégica" (oficial da trilha franquia)
- Ajustes feitos: nenhum na copy — só no enquadramento da foto (ver abaixo)

## Origem da imagem
Foto real (local) — `IMG_0041.JPG` (pasta `C:\Users\Amanda\OneDrive\Desktop\Fast Sistemas\Kit`): fachada real da Fast, muro com letreiro "FAST Sistemas Construtivos" + faixas "Drywall / Steel Frame / Acústica", céu carregado.

**Curadoria:** comparadas 5 fotos locais ainda não avaliadas (`IMG_9302`, `IMG_9306`, `IMG_5858`, `IMG_5865`, `IMG_9315`) — todas de estoque/logística com marca de fornecedor em destaque (Placo, Isover), mesma linha já usada em posts anteriores. `IMG_0041.JPG` escolhida por ser fachada real nova, ainda não usada este mês (as 2 fotos de loja já conhecidas foram usadas no post de franquia de 08/09 — ver `.claude/memory/project_acervo_fotos_loja_escasso.md`).

**Enquadramento (3 iterações):**
1. Primeira versão (`object-position:32% 38%`) cortava "DRYWALL" e "STEEL FRAME" no meio da palavra — reprovado por corte de texto na foto.
2. Segunda versão (`object-position:100% 100%`) mostrava DRYWALL/STEEL FRAME inteiros e fachada mais alta no quadro, mas cortava o letreiro "FAST" (a marca da loja em si) — usuário apontou que a logo não aparecia.
3. **Versão final aprovada:** troca de `<img object-fit:cover>` para `background-image` com `background-size:2526px 1896px; background-position:-187px -478px`, recorte calculado a partir de coordenadas medidas na foto original (grid de referência) pra enquadrar o letreiro "FAST Sistemas Construtivos" por inteiro, com a fachada ocupando a maior parte do quadro e pouco céu vazio no topo. Os textos "Drywall/Steel Frame/Acústica" ficaram fora do recorte final — nesta composição a prioridade era a logo da loja, não as 3 faixas de produto.

## O que funcionou bem
- Medir a posição dos elementos da foto original com um grid de referência (linhas a cada 100px) antes de calcular `background-position` em vez de tentar várias posições de `object-position` por tentativa — evitou nova rodada de corte de texto.
- Trocar de `<img object-fit:cover>` (sem controle fino de zoom) para `background-image` com `background-size` explícito em pixels — dá controle independente de zoom e posição nos dois eixos, necessário quando o corte ideal não coincide com o comportamento padrão do `cover`.

## O que evitar
- Não aprovar enquadramento de foto real com letreiro/texto sem antes checar se alguma palavra fica cortada ao meio nas bordas do canvas — conferir com um grid/medição antes de finalizar, não só visualmente por cima.
- Quando a foto tem múltiplos elementos de marca (logo da loja + faixas de produto) que não cabem juntos no recorte, perguntar/priorizar qual é o elemento essencial pro post antes de escolher o enquadramento (aqui: a logo "FAST" era mais importante que as faixas de produto).

## Próximos passos
Rodar `/legenda-para-post-estatico`.
