# Execução aprovada — 03/08/2026
**Post:** #01 do calendário de agosto/2026 (04/08, terça-feira)

## Ângulo aprovado
Curiosidade progressiva sobre a Placa RU (Placo): "Banheiro em drywall? Existe placa pra isso." — revelado devagar em 6 slides (mito → cor → explicação → engajamento → CTA), em vez de responder tudo de uma vez.

## Ajuste feito em relação ao calendário original
Formato mudou de **Estático** para **Carrossel pequeno (6 slides)**, a pedido do usuário, pra gerar mais curiosidade e comentário. Objetivo (Venda) e produto (Placa RU) mantidos; o CTA final passou de texto solto ("Ver na loja") para o modelo pronto `cta-educativo (2).png`, coerente com a régua de CTA de carrossel do `CLAUDE.md`.

## Correção de estilo aplicada
Copy revisada antes da entrega: removido travessão e a fórmula de contraste "não é X, é Y" (reincidência sinalizada pelo usuário em 2026-08-03 — ver `.claude/memory/feedback_copy_natural_evitar_formula.md`, atualizada com checklist obrigatório).

## Origem da imagem
Foto real do Drive (opção [2] do gate). Curadoria feita baixando e vendo de fato as 5 candidatas antes de decidir — detalhe completo em `_briefing.md`. 3 fotos aprovadas (`838`, `1363`, `732`), 2 reprovadas (`927` não mostra sistema; `228` não mostra a cor verde com clareza).

## O que evitar em posts futuros sobre este mesmo tema
- Não repetir o mesmo gancho ("banheiro em drywall? existe placa pra isso") em outro post do mês.
- Não citar percentual de absorção de água da placa RU — não documentado (diferente do Glasroc X).
- Não usar `obra-banheiro-banheira-janela-vista-montanha-927` pra conteúdo educativo de especificação — é foto de resultado, não de sistema.

## Produção finalizada (2026-08-03)

### Layouts aplicados por slide (nunca repetidos)
- Slide 1 (capa): foto full-bleed + gradiente escuro na base + logo branco + chevron vermelho + título bicolor + cue "Arrasta"
- Slide 2: painel off-white diagonal à esquerda (foto à direita)
- Slide 3: foto full-bleed + card off-white flutuante na base
- Slide 4: painel off-white diagonal à direita (foto à esquerda) — espelhado do slide 2
- Slide 5: foto full-bleed + gradiente escuro + statement direto (sem título Anton, sem logo)
- Slide 6: `cta-educativo (2).png`, copiado sem edição

### Ajuste feito durante a renderização
Slide 4: o primeiro `clip-path` do painel (`polygon(22% 0, 100% 0, 100% 100%, 0 100%)`) cortava o topo do painel e clipava a tag e o início do título. Corrigido para `polygon(0 0, 100% 0, 100% 100%, 24% 100%)` — mantém o topo do painel sempre 100% intacto (como no padrão original de painel à esquerda) e só afunila o canto inferior esquerdo. Re-renderizado e validado.

### Validações
- `validar-dimensao.py`: 6/6 PNGs em 1080×1350. OK.
- `validar-overflow.js`: 5/5 HTMLs sem corte de texto. OK.

## Ajustes pedidos pelo usuário após a primeira entrega (2026-08-03)
- **Slide 4:** texto colado demais na foto — aumentado o padding do painel (56px → 100px à esquerda, 120px → 128px no topo). Mais respiro entre a costura diagonal e o texto.
- **Slide 5:** trocada a foto por ser repetitiva (reaproveitava `1363`, já usada no slide 1). Nova foto aprovada: `drywall-placa-cimenticia-impermeabilizacao-banheiro-juntas-277` — banheiro estreito em obra, operário aplicando impermeabilizante, luz lateral forte. Composição bem distinta das outras 4 fotos do carrossel (nenhuma repete ambiente/enquadramento).
- **CTA (slide 6):** trocado de `cta-educativo (2).png` (dúvida de especificação → especialista) para `cta-educativo.png` (parceiro técnico Steel Frame/Drywall → especialista/WhatsApp). Ambos cabiam no tema; o usuário pediu variação e este é o próximo mais coerente com o conteúdo (educação sobre drywall).

Re-renderizado e revalidado (dimensão + overflow) após os 3 ajustes — 6/6 e 5/5 OK.

## Legenda finalizada (2026-08-03)
Aprovada via `/legenda-para-carrossel`, salva em `_legenda.md`. Hook não repete o cover ("A diferença entre um banheiro que aguenta e um que mofa em um ano cabe numa cor de placa"), CTA de salvamento com razão específica, fecho com WhatsApp (21) 99288-2282 em destaque. Checklist de estilo aplicado (zero travessão, zero fórmula de contraste).

## Ajuste pedido pelo usuário após a entrega (04/08/2026)
Usuário pediu para identificar no slide 5 que a placa da cena é a **Performa RU**, com foto de referência local (`Performa_RU.jpg.webp`).

**Ressalva técnica sinalizada ao usuário:** `produtos/placas.md` documenta "RU 13" (verde, resistente à umidade) e "Performa" (resistente a impacto, ficha REV3/2023 diz uso em **área seca**) como linhas separadas — não existe "Performa RU" documentada. A foto enviada mostra uma placa impressa "PERFORMA RU", provavelmente uma variante real ainda não catalogada. Usuário optou por só sinalizar o produto no slide 5 (selo com foto + nome), sem alterar a tag "RU 13 (Placo)" dos slides 2 e 4 e sem citar spec técnica nova (sem ficha da Performa RU documentada).

Implementado como card flutuante off-white no canto superior direito do slide 5 ("Placa usada aqui: Performa RU" + thumbnail da foto), sem tocar no texto/estatement principal do slide. Rerenderizado e revalidado (dimensão + overflow, 6/6 e 5/5 OK).

**Pendência registrada:** se o usuário quiser citar essa placa com dado técnico em post futuro, precisa antes trazer a ficha técnica da Performa RU pra documentar em `produtos/placas.md` (ver `.claude/memory/feedback_confirmar_produto_exato_da_fonte.md`).

## Próximos passos
Conteúdo pronto pra publicação (`/publicar-social-unity`). Perguntado ao usuário se quer também a versão TikTok.
