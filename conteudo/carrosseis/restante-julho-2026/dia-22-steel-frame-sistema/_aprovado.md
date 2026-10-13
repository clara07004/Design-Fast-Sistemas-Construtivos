# Execução aprovada — 21/07/2026
Post #07 do calendário de restante-julho-2026, publicação em 22/07/2026.

## Copy aprovada
- Ângulo: educacional — funil de Descoberta
- Headline da capa: "A ESTRUTURA QUE SUBSTITUI O TIJOLO." / "Entenda o sistema por trás da construção a seco."
- Ajustes feitos: nenhum no texto

## Imagens — fotos reais do Drive (pasta "Fotos de Obra")
Origem definida na sessão: priorizar fotos reais do Drive por contexto, em vez de recomendar IA por padrão.
- Slide 1 (capa): `steel-frame-casa-estrutura-completa-vista-lateral-1462.jpg` — base de alvenaria + estrutura de aço subindo, contraste literal com o título
- Slide 2 (contexto): `steel-frame-parede-montagem-equipe-canteiro-1456.jpg` — equipe montando estrutura residencial
- Slide 3 (camadas): `steel-frame-securock-hidraulica-eletrica-parede-1122.jpg` — montantes + isolamento + placa Securock visíveis
- Slide 4 (aço Z275): `steel-frame-perfil-etiqueta-framecad-gypsteel-obra-1840.jpg` — perfil com etiqueta de fabricante em destaque
- Slide 5 (montagem): `steel-frame-montagem-painel-equipe-residencial-1113.jpg` — equipe com marreta e ferramentas, EPI correto
- Slide 6 (térmico): `steel-frame-galpao-fechamento-performa-isolamento-1523.jpg` — isolamento visível; tem leve reflexo/flare de luz na foto original, aceito pelo usuário
- Slide 7 (escala): `steel-frame-panoramica-obra-dois-pavimentos-fundacao-montanha-1193.jpg` — obra de dois pavimentos, panorâmica
- Slide 8 (quebra objeção): `obra-panoramica-steel-frame-residencia-baldrame-rural-1004.jpg` — edificação praticamente fechada
- Slide 9 (CTA): não gerado — copiado como está de `CTA's/cta-educativo.png`

## O que funcionou bem
- Busca no Drive por palavras-chave específicas do tema ("steel-frame-residencial", "steel-frame-parede", "steel-frame-casa" etc.) trouxe candidatas de alta qualidade, com pessoas em EPI correto (capacete, luvas) em praticamente todas as fotos de ação.
- A foto da capa (base de alvenaria + estrutura de aço) reforça visualmente o conceito central do texto sem precisar de gráfico adicional.
- Object-position ajustado por CSS em 3 slides (`center 30%`, `center 65%`, `center 40%`, `center 35%`) para direcionar o enquadramento do cover em fotos muito largas (panorâmicas 3:1) ou compensar elementos indesejados (ex.: flare) ficando fora da área de leitura do texto.

## O que evitar
- Um dos 11 candidatos baixados (`sf-09`) veio corrompido (era um vídeo salvo com extensão .jpg) — sempre validar que o arquivo abre como imagem antes de decidir usá-lo.
- Não citar Knauf/Aquapanel — a Fast não comercializa essa marca/sistema (correção do usuário, 2026-07-22).

## Ajustes de design (2026-07-22)
- Slide 3: título aumentado de 58px para 80px (mesma medida do slide 2), a pedido do usuário.
- Slide 4: subtítulo "Camada de zinco do aço galvanizado" ganhou box de fundo (rgba(10,10,10,0.72), padding 8px 16px) — antes ficava sem contraste suficiente sobre o céu/aço na parte da foto onde o overlay escuro já está quase transparente. Nenhum outro texto, estrutura ou elemento do layout foi alterado.

## Correção (2026-07-22)
Slide 7 citava "Aquapanel Residential" com a afirmação de fachadas até 5 andares — dado incorreto (a Fast não trabalha com Knauf/Aquapanel). Reescrito para afirmar apenas que a altura suportada depende do projeto e do dimensionamento estrutural de cada obra, sem citar sistema/marca específica. HTML e PNG final já corrigidos e revalidados (dimensão 1080×1350 + sem overflow de texto).
