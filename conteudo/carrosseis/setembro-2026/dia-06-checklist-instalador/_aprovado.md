# Execução aprovada — 03/09/2026

## Copy aprovada
- Ângulo: educacional, checklist prático pro cliente avaliar instalador
- Headline da capa: "VOCÊ SABE O QUE PERGUNTAR ANTES DE CONTRATAR O INSTALADOR?" / "3 perguntas que separam um serviço bem feito de uma dor de cabeça."
- Nenhum retrabalho de render — os 4 slides passaram de primeira nas validações

## Correção prévia importante
Antes deste briefing, corrigida uma linha desatualizada em `_contexto/empresa.md` (tabela de
objeções) que atribuía "formação e certificação de instaladores" à Fast — contradizia a regra
permanente de `_contexto/preferencias.md` (isso é da Steel Conecta, empresa diferente). O post foi
escrito já enquadrado corretamente: checklist de perguntas pro cliente fazer a terceiros, não
credencial da Fast.

## O que funcionou bem
- Curadoria evitou repetir qualquer arquivo ou categoria de foto já usada nos posts #01-#07 do mês
- Foto da Placa Performa com identificação legível na própria placa deu prova visual direta sem precisar de texto extra explicando o produto
- Foto do banheiro em obra com placas verdes (RU) visíveis deu prova visual direta pra pergunta sobre área molhada, sem precisar de texto extra

## O que evitar
- Sempre checar `_contexto/empresa.md` e `_contexto/preferencias.md` juntos antes de escrever conteúdo sobre "quem instala"/"quem certifica" — são áreas onde claims desatualizados ou mal atribuídos aparecem com facilidade
- Continuar evitando reuso de fotos/categorias visuais entre posts do mesmo mês (ver `.claude/memory/feedback_variedade_visual_fotos_obra.md`)
- Ao reduzir/expandir o número de itens de um checklist, atualizar a capa (headline/subheadline) junto — a promessa numérica da capa tem que bater com a contagem real de slides de conteúdo. Esse post publicou com a capa dizendo "3 perguntas" e só 2 slides de pergunta; usuário identificou o furo no dia seguinte à publicação (03/09/2026) e pediu a correção. Corrigido restaurando a 3ª pergunta em vez de reduzir a capa.

## Ajuste de CTA (03/09/2026)
Slide de CTA (agora slide 5) trocado de um CTA vermelho sólido montado em HTML pra
`CTA's/cta-educativo.png`, copiado sem editar — erro meu de interpretar a regra do `CLAUDE.md`
como se os 5 PNGs prontos fossem só pra trilha Franquia. Corrigido aqui e nos posts #06 e #07. Ver
`.claude/memory/feedback_cta_png_obrigatorio_todo_carrossel.md`.

## Ajuste de estrutura — 3ª pergunta adicionada (03/09/2026)
Capa prometia "3 perguntas" desde a aprovação original, mas o carrossel só tinha 2 slides de
pergunta (redução decidida na produção, sem atualizar a capa). Adicionado slide 4 — "Em banheiro
e cozinha, você usa placa verde?" (linha RU, área molhada, lastreado em `produtos/placas.md`) —
com foto curada do Drive (`drywall-banheiro-placa-verde-bancada-pedra-838.jpg`). CTA renumerado
de slide 4 pra slide 5.

## Validações
- `validar-dimensao.py`: OK — 5/5 slides em 1080×1350
- `validar-overflow.js`: OK — 4/4 HTMLs sem corte de texto

## Próximos passos
`/legenda-para-carrossel` para a legenda de publicação (CTA: "Fale com um especialista").
