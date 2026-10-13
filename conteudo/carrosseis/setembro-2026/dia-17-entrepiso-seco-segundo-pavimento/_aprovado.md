# Aprovação — dia 17/09/2026 (Post #20)

**Aprovado em:** 14/09/2026 (sessão de produção antecipada, publicação em 17/09)

## Gancho aprovado
"COMO UM SEGUNDO ANDAR FICA PRONTO SEM ESPERAR CONCRETO SECAR?" / "O entrepiso seco do Steel Frame, explicado."

## Ângulo
Explorar outra parte do Steel Frame além de fachada (já coberta em 13/09 e no tema original deste slot). Ângulo: como funciona o entrepiso seco (perfis + treliça) e o que a norma diz sobre pavimentos. Sem comparação de peso/prazo com laje de concreto — não há dado real consolidado no repositório para isso.

## Histórico do slot
Tema original "Fechamento externo Aquapanel: kit fachada" → corrigido pra "Glasroc X" (Aquapanel não é do mix) → trocado pelo usuário pra "Estrutura de piso/entrepiso seco" pra variar de fachada.

## Origem da imagem
100% foto real do Drive, usando o catálogo já curado em `produtos/fotos-obras/README.md` (seção Entrepisos). Nenhuma imagem gerada por IA neste carrossel.

## Execução (14/09/2026)
**Fotos finais (uma por slide):**
- Slide 1 (capa): `steel-frame-estrutura-dois-pavimentos-contraventamento-rural-1027` — trocada 2x: 1ª versão (`viga-trelicada-ligacao-chapa-489`) não comunicava "2 pavimentos"; 2ª candidata (`estrutura-completa-dois-pavimentos-1343`) tinha resolução baixa (800×450); esta comunica bem a escala vertical de múltiplos andares (andaimes internos, pé-direito alto)
- Slide 2: `steel-frame-entrepiso-viga-metalica-placa-gesso-576`
- Slide 3: `steel-frame-entrepiso-montagem-equipe-litoral-334`
- Slide 4: `steel-frame-entrepiso-laje-viga-painel-escada-litoral-135` (escada de acesso ao segundo nível + mar ao fundo — combina muito bem com o dado da NBR)
- Slide 5: `steel-frame-entrepiso-vigas-trelicadas-ligacao-379`
- Slide 6: `steel-frame-entrepiso-trelica-performa-898`
- Slide 7: `steel-frame-entrepiso-viga-painel-comercial-1109`
- Slide 8: CTA `cta-educativo (2).png`

**Correção de design (2 rodadas, a pedido do usuário):**
1. Composição repetitiva: vários slides reciclavam o mesmo molde (foto-topo+painel-base, ou foto-lateral+painel-lateral) só trocando cor. Reformulado pra composições distintas: floating card (slide 2), texto centralizado sobre foto full-bleed (slide 3), moldura de alerta com ícone circular (slide 5), painel lateral estreito com corte reto (slide 6), faixa diagonal verde invertida (slide 7).
2. Capa: texto cobrindo mal a imagem com o padrão "foto 62% + painel lateral". Trocado pra foto ocupando o canvas inteiro com gradiente escuro na base sustentando o texto branco — pedido explícito do usuário ("pegando o design inteiro e com o blur embaixo"). Adicionado box vermelho sólido atrás de "CONCRETO SECAR" pra reforçar o destaque.

## Dado técnico questionado e atualizado (14/09/2026)
Usuário perguntou se a norma permite 4-5 pavimentos em Steel Frame (não 2). Primeira verificação interna: `produtos/base-normativa-abnt.md:40` documentava só "NBR 16970-1:2022... até 2 pavimentos". Pesquisa externa (WebSearch) confirmou o quadro completo:
- NBR 16970-1 cobre o **enquadramento simplificado** de até 2 pavimentos — acima disso precisa de projeto estrutural específico (NBR 14762/NBR 8800), não é proibido.
- Na **prática de mercado** (fontes ligadas ao CBCA), Steel Frame 100% estrutural é usado com segurança em edificações de **até 4-5 pavimentos**, limitado por ação do vento e flambagem dos perfis.
- Verificado e descartado como exemplo: "prédio de 37 pavimentos" (Palácio Triunfo, Itapema/SC) é estrutura híbrida (concreto + LSF só na vedação), não LSF estrutural puro.

`produtos/base-normativa-abnt.md` atualizado com nota completa e fontes. **Slide 4 do carrossel atualizado** para refletir os dois dados (enquadramento normativo de 2 + prática de mercado de 4-5), em vez de só "até 2 pavimentos".

## Refinamento final do dado técnico (2026-09-15)
Usuário confirmou: Steel Frame estrutural puro vai com segurança até 5 pavimentos (não "4 ou 5"); quando a construção soma Steel Frame com aço pesado na estrutura principal (sistema híbrido), dá pra acrescentar mais pavimentos além disso.

Segundo ajuste (mesmo dia): usuário pediu para tirar a menção à NBR 16970-1 (enquadramento de "até 2 pavimentos") do slide e da legenda — a contradição entre "norma cobre só 2" e "mercado constrói até 5" tirava credibilidade do dado de 5 pavimentos. Slide 4 e legenda reescritos focando só no dado de mercado (até 5 puro, mais com aço pesado), sem citar o limite normativo de 2. A nota completa com os dois dados (normativo + mercado) permanece documentada em `produtos/base-normativa-abnt.md` para uso interno/futuro — só a comunicação pública deste post não cita mais o "2 pavimentos".

## Troca de imagem — slide 7 (2026-09-15)
Imagem trocada de `steel-frame-entrepiso-viga-painel-comercial-1109` (Drive, ambiente comercial ainda com estrutura exposta) para foto fornecida diretamente pelo usuário (quarto de hotel/pousada 100% acabado — parede azul, forro rebaixado com sanca de luz indireta, piso porcelanato) — comunica muito melhor "resultado pronto, sem diferença visível pro método tradicional".
Enquadramento ajustado em 2 rodadas a pedido do usuário ("mostra mais o teto"): imagem-fonte cropada progressivamente (80% depois 55% da altura original, mantendo só a parte superior) até o forro rebaixado com sanca de luz indireta dominar a composição do slide.

## O que evitar
- Não citar número de prazo/peso comparando entrepiso seco x laje de concreto — sem dado real consolidado.
- Não estender "até 2 pavimentos" como se fosse um teto estrutural absoluto do sistema sem qualificar que é o escopo padrão da norma — se o tema voltar a aparecer, considerar buscar a fonte de projetos multipavimento antes de cravar outro número.
- Ao montar composição de capa full-bleed com gradiente na base, preferir esse padrão (foto inteira + vinheta) a "foto lateral + painel lateral" quando o texto for longo — evita cobrir mal a imagem.
