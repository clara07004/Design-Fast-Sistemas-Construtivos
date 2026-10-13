# Aprovação — dia 16/09/2026 (Post #19)

**Aprovado em:** 14/09/2026 (sessão de produção antecipada, publicação em 16/09)

## Gancho aprovado
"TEM PISO CERTO PRA CADA CÔMODO. VOCÊ SABE QUAL É O SEU?" / "Nem todo piso vinílico aguenta o mesmo tanto de uso."
(3 opções apresentadas; usuário escolheu a opção B — pergunta/provocação, sem entregar a resposta na capa)

## Ângulo
Como escolher piso vinílico Ruffino por tipo de ambiente concreto (quarto/sala, home office, comercial, efeito Studio, reforma rápida) — diferente do post de 02/09, que comparou as 3 linhas régua por classe de movimento/tráfego.

## Origem da imagem
Mista: fotos reais do catálogo Ruffino (quarto, cozinha/Studio) + IA para home office, loja/comercial e reforma rápida (sem foto real disponível para esses ambientes).

## CTA
Slide final: `cta-educativo (2).png`. CTA de texto na legenda: "Ver na loja".

## Ajustes feitos
Capa reescrita como pergunta/provocação (3 opções geradas a pedido do usuário) em vez da afirmação original — segue [[feedback-capa-pergunta-curiosidade]].

## Execução (14/09/2026)
- Capa: adicionado label "PISO VINÍLICO RUFFINO" a pedido do usuário, pra deixar clara a marca do produto.
- Slide 2: ajuste de texto, "capa de uso" → "forma de uso" a pedido do usuário.
- Slide 7: imagem trocada — em vez da foto gerada por IA (que tinha um efeito de blur/movimento estranho no braço), usada uma foto fornecida pelo usuário (pessoa aplicando piso autocolante, rosto visível, ambiente residencial claro).
- **Correção de design (todos os slides):** o gradiente de dissolução usado para misturar a foto com o painel de texto (opacidade variando ao longo de ~15-20% da largura/altura) deixava uma faixa "lavada"/borrada em vez de uma transição elegante — o usuário identificou isso como "blur ruim" em todos os slides. Trocado por cortes diagonais nítidos via `clip-path` (sem zona de mistura de opacidade), consistente com a regra de "máscaras de foto diagonais" do DESIGN.md. Ao reposicionar a foto do slide 7, o clip-path inicial invadiu a área do texto (sobreposição sobre cabeça/braço da pessoa) — corrigido restringindo a largura da foto (540px) e a posição do texto (left:500px), com margem de segurança testada visualmente antes de aprovar.

## O que evitar
- Não repetir o ângulo "linha por classe de movimento" do post de 02/09.
- Não usar `ambiente-sala-piso-claro.png` (já usada no post de 02/09).
- Não estender garantia de 10 anos das linhas régua pra Arkhé (não documentado).
- Não chamar as linhas régua (Sofisticato/Nobile/Bravo) de autocolantes — só Arkhé Easy é autocolante.
