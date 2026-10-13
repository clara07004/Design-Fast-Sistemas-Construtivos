# Briefing aprovado — 04/08/2026
**Post:** #02 do calendário de agosto/2026 (05/08, quarta-feira)

## Ângulo aprovado
"O corte que não existe: como o Steel Frame elimina o improviso" — precisão do perfil engenheirado (padrão Framecad), cortado na fábrica conforme o projeto estrutural, sem improviso na obra.

## Correção de estilo aplicada antes da entrega
Reincidência sinalizada pelo usuário em 04/08/2026: hífen usado como travessão em frase e comentário estilo copywriter explicando por que o gancho funciona. Corrigido no briefing e a regra foi ampliada em `_contexto/preferencias.md` e em `.claude/memory/feedback_copy_natural_evitar_formula.md` (agora cobre hífen como pausa e comentário meta sobre o próprio gancho/CTA).

## Origem da imagem
Mista — capa e fecho em IA (conceito), miolo com 3 fotos reais da fábrica Framecad.

## Curadoria das fotos reais
Baixadas e vistas de fato (Read direto no arquivo, já que o Browser pane não renderizou nesta sessão). As 3 primeiras candidatas vieram da curadoria já registrada em `produtos/fotos-obras/README.md` (jul/2026, marcação 🏆), mas 2 delas foram reprovadas na inspeção visual desta sessão e substituídas.

**Reprovadas:**
- `fabrica-framecad-perfilacao-painel-bancada-797` (🏆 no README pela marca "framecad.com" visível na máquina, mas a bancada em primeiro plano tem ferramentas, caixa de papelão e manchas vermelhas espalhadas, poluição visual que rouba a cena).
- `fabrica-panoramica-empilhadeira-perfis-estoque-1021` (🏆 no README pela escala do galpão, mas mostra o próprio galpão da Fast ainda em obra, com fios no piso e tambor misturador em primeiro plano, ambiente de canteiro cru, não transmite processo organizado).

**Aprovadas:**
- Slide 2: `fabrica-framecad-painel-controle-projeto-tela-762`. CAD para máquina, tela do frame mais painel de controle. Prova visual direta do projeto calculado antes do corte.
- Slide 3 (substituta): `fabrica-perfiladeira-conformacao-perfil-1086`. Macro dos roletes conformando a chapa galvanizada, foco técnico e limpo, sem elemento estranho na composição.
- Slide 4 (substituta): `fabrica-operador-perfil-galvanizado-perfiladeira-177`. Operador carregando o perfil recém-formado, close no perfil já cortado e dobrado, conta a história do produto saindo pronto da linha.

Nenhuma das 3 repete ângulo ou enquadramento entre si (tela de controle, macro de roletes, perfil na mão do operador).

## O que evitar em posts futuros sobre este mesmo tema
- Não repetir o gancho "o corte que não existe" em outro post do mês.
- Não citar M90/M140 neste post (é sobre precisão de corte/projeto, não especificação de perfil — regra vale para post 18, 23/08).

## Próximos passos
1. ~~`/gerador-de-prompts-de-imagem` para capa (slide 1) e fecho (slide 5), IA.~~ Feito.
2. ~~Baixar e curar as 3 fotos reais (slides 2, 3, 4) do Drive.~~ Feito, com substituição de 2 candidatas reprovadas na inspeção visual.
3. ~~`/gpt-image2-unity` para gerar as 2 imagens IA aprovadas.~~ Feito.
4. ~~`/carrossel-unity`: HTML + render dos 6 slides.~~ Feito e validado (dimensão 1080x1350 e overflow, ambos OK nos 5 slides de conteúdo).
5. ~~`/legenda-para-carrossel`.~~ Feito, aprovada e salva em `_legenda.md`.
6. Publicação (`/publicar-social-unity`) e decisão sobre versão TikTok, pendentes de decisão do usuário.

## Produção finalizada (04/08/2026)

### Layouts aplicados por slide (nunca repetidos)
- Slide 1 (capa): foto full-bleed clara (perfis de aço, IA) com zona de texto no topo (a própria imagem já reserva espaço claro), losango vermelho no canto, logo colorido, cue "Arrasta"
- Slide 2: painel off-white diagonal à esquerda, foto à direita (tela do sistema Framecad), tag vermelha com a norma
- Slide 3: foto full-bleed (macro dos roletes) + card off-white flutuante na base
- Slide 4: painel off-white diagonal à direita, foto à esquerda (operador com perfil), pill verde de benefício acima do título
- Slide 5: foto full-bleed escura (estrutura montada) + statement tipográfico puro, sem logo
- Slide 6: `cta-educativo.png`, copiado sem edição

### Path do workaround de renderização usado
`npx.cmd playwright screenshot` falhou nesta máquina (erro documentado em `.claude/memory/feedback_playwright_render_windows.md`). Usado o script Node direto (`shot.js`) com `NODE_PATH` apontando pro cache do npx. Script ficou no scratchpad da sessão, não faz parte do repositório.

### Validações
- `validar-dimensao.py`: 5/5 slides de conteúdo em 1080x1350. OK.
- `validar-overflow.js`: 5/5 HTMLs sem corte de texto. OK.

## O que funcionou bem
- Curadoria de foto real pegou 2 candidatas ruins antes de chegar no HTML (bancada bagunçada, galpão em obra com fio no piso) e trocou por opções melhores, sem precisar refazer depois de renderizado.
- Pill verde de benefício (slide 4) aplicando a regra de cor corretamente (verde só para vantagem, vermelho reservado pra herói/CTA).

## Ajuste pedido pelo usuário após a primeira entrega (04/08/2026)
As imagens IA dos slides 1 (capa) e 5 (fecho) tinham a geometria do perfil de aço errada (proporção e forma do canal não correspondem ao perfil real de Steel Frame). Substituídas por fotos reais do Drive:
- Slide 1: `fabrica-framecad-f300i-linha-producao-368` (linha de produção Framecad, galpão catedral).
- Slide 5: `steel-frame-casa-estrutura-completa-fundacao-1457` (🏆 herói do acervo, estrutura residencial completa sobre fundação, geometria de perfil correta).

O usuário também pediu para redesenhar o slide 1 com inspiração num anúncio da Bucomac (peça de referência local, fora do repositório), mantendo cores e tipografia da Fast. Layout adotado: foto industrial full-bleed, logo centralizado no topo sobre um degradê branco (zona de leitura clara), degradê escuro na base com o título em branco e a segunda linha do gancho num bloco vermelho sólido (troca do título bicolor solto por um highlight box vermelho, mais parecido com a referência e ainda dentro da paleta/tipografia oficiais).

## O que evitar em posts futuros sobre este mesmo tema
- Não repetir o gancho "o corte que não existe" em outro post do mês.
- Não citar M90/M140 neste post (é sobre precisão de corte/projeto, não especificação de perfil, regra vale para post 18, 23/08).
- Ao gerar imagem IA de peça técnica (perfil de aço, conexão, ferragem), checar a geometria com atenção antes de aprovar. Ver [[feedback-ia-geometria-tecnica-perfis]].
