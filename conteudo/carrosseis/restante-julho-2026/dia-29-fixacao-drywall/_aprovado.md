# Execução aprovada — 27/07/2026
Post #19 do calendário de restante-julho-2026, publicação em 29/07/2026.

## Copy aprovada (REVISADA — ver correção abaixo)
- Ângulo final: educacional/especificação (Placa Performa resolve fixação sozinha)
- Headline da capa: "A placa que já resolve sozinha"
- **Correção de fonte (2026-07-27):** a primeira versão citava ">120 kgf/ponto" e "65 kg sem bucha especial" de `produtos/biblioteca-tecnica/lp-ensaios-lsf.md` — mas esses números são de um sistema de reforço separado atrás do gesso comum (laudo IPT de outro fabricante, 2009/2010), não da Placa Performa usada sozinha. Usuário identificou a confusão de fonte. Corrigido pra usar só o dado real e específico da Performa: **suporta até 50 kg fixados direto na placa (carga de cisalhamento)**, ficha técnica Placo REV3/2023 (`produtos/placas.md`, linha 31). Carrossel reduzido de 8 pra 7 slides (removidos "3 caminhos" e "bucha certa/S6", que não fazem mais sentido com a nova mensagem).

## Fotos reais adicionadas (2026-07-27, correção posterior)
Usuário forneceu 2 fotos reais próprias pra substituir/complementar as imagens de IA:
- `img-slide03-inset.jpg`: foto real da Placa Performa (produto físico), recortada de uma peça de marketing da "PlacoCenter Goiânia" (revenda de terceiro) — **removido o cabeçalho com logo e o texto promocional**, mantendo só o produto isolado. Usada como card flutuante no slide 3 ("A resposta"), rótulo "Placa Performa real".
- Slide 3 passou por 3 iterações de imagem a pedido do usuário: 1) IA `img-slide03-juntas.png` (mão aplicando massa/fita); 2) foto real do Drive `img-slide03-real.jpg` (junta com "PERFORMA" gravado na placa); 3) **versão final** — usuário forneceu 2 fotos próprias (arquivos locais, não Drive): `img-slide03-parede.jpg` (parede inteira com todas as juntas tratadas, fundo do slide) e `img-slide03-inset.jpg` (foto de catálogo do produto, fundo branco, "PERFORMA" nítido em alta resolução 1200×1200) — card aumentado de 260×340 pra 400×520px a pedido do usuário ("a placa em tamanho maior"). Origem final do slide 3: fotos reais fornecidas pelo usuário (não Drive, não IA).
- `img-slide04-real.jpg`: foto real de uma TV montada diretamente num painel com "Performa" impresso (demonstração física). Usada como fundo principal do slide 4 ("Prova real", 50kg).
  - **Ressalva registrada:** a tela da TV nessa foto exibe conteúdo da **Fast Homes** ("Embaúba — Um lar vertical com alma expansiva"), outra frente do ecossistema que a regra de escopo do perfil (`_contexto/preferencias.md`) normalmente exclui deste perfil. Usuário optou explicitamente por manter a foto como está, mesmo com esse conteúdo visível na tela (não é o assunto do post, é só o que aparecia ligado na TV da demonstração).

## Prompts de imagem aprovados (IA, gpt-image2-unity)
- Slide 1 (capa): TV montada em parede de drywall, sala clara e moderna, luz natural
- Slide 2: mão pressionando parede de drywall clara, ambiente minimalista
- Slide 3: parede de steel frame em montagem, montantes de aço aparentes, luz natural
- Slide 4: mão instalando prateleira flutuante com furadeira, interior claro
- Slide 5: macro do corte técnico da parede (placa + reforço + montante)
- Slide 6: sala de estar clara com TV e móvel/armário instalados na parede
- Slide 7: macro de bucha basculante (toggle) e parafuso contra chapa de gesso

## O que funcionou bem
- Fluxo principal (briefing → prompts → gpt-image2-unity → carrossel-unity) rodou sem regeneração de nenhuma imagem.
- Caixa escura translúcida (`rgba(8,8,8,0.66-0.68)`) aplicada por padrão desde o início, antecipando o problema de contraste do carrossel anterior (dia-28).

## O que evitar / ajustado durante a produção
- **Ghosting de objeto claro atrás da caixa translúcida:** no slide 2, os dedos da mão (tom de pele claro) apareciam "fantasmados" através da caixa com opacidade 0,68. Corrigido subindo a opacidade pra 0,92 só nesse slide. **Padrão a observar:** quando um objeto de tom claro/pele cruza atrás da caixa de texto, opacidade abaixo de ~0,85 deixa o objeto vazar visualmente — usar opacidade mais alta nesses casos.
- **Badge (pill) fora da caixa principal cai sobre área clara da foto:** nos slides 3, 6 e 7 o badge do topo ficava fora da caixa de texto (que está no rodapé) e pousava direto sobre céu/janela/gesso claro, ficando ilegível com o estilo `background: rgba(255,255,255,0.12)` (herdado de carrosséis com fundo escuro). Corrigido pra `background: rgba(8,8,8,0.6); border: rgba(255,255,255,0.45)` — badge com fundo escuro próprio, independente da posição do texto principal. **Padrão a repetir:** em fotos claras (estilo `ambiente_pronto`/luz de dia), todo elemento de UI solto (badge, ícone) precisa de fundo escuro próprio, não só o bloco principal de texto.
- **Caixa grande demais cobrindo a imagem gerada:** a primeira versão da caixa usava `left/right` fixos (largura do canvas inteiro) com altura fixa generosa, tampando boa parte da foto de IA (sofá, sala, plano geral). Usuário apontou. Corrigido: a caixa deixou de ser uma div decorativa separada e passou a ser o próprio `background`/`padding`/`border-radius` do container `.content`, com só `left` (sem `right`) e `max-width` — isso faz a caixa encolher pro tamanho do texto (shrink-to-fit), em vez de esticar pro canvas inteiro. **Padrão a repetir:** caixa de contraste deve abraçar o texto (padding + max-width), nunca usar `left+right` fixos que forçam largura total do slide.
