# Aprovação — 13/08/2026 · Isolamento acústico (drywall)

**Gancho aprovado:** "Parede de drywall é oca, então escuta tudo."
**Ângulo:** acústico, público leigo (cliente final).
**Origem da imagem:** mista (ver tabela slide→origem em `_briefing.md`).
**CTA final:** `cta-educativo.png`.

## Ajustes feitos durante a ideação
- Substitui o post 07 do calendário de agosto (11/08), que tratava o tema de forma genérica demais e ficaria redundante.
- Nasceu de uma sessão de brainstorm que também gerou ideias de stories complementares (enquete, quiz, slider, caixinha de pergunta) — não usadas neste carrossel, ficam disponíveis para a semana.

## O que evitar (para conteúdos futuros sobre lã de vidro / acústica)
- Não cravar o Rw (43–58 dB) como número único válido para qualquer parede — é dado ⚠️ referência, sempre condicionado a espessura e sistema (simples/dupla).
- Não chamar a lã de vidro de elemento estrutural — é isolamento/vedação, quem estrutura é o aço.
- Não prometer eliminação de 100% do ruído.

## Produção final (2026-08-10) — 6 slides, validados 1080×1350, sem overflow

**Slide 3 (reveal técnico):** rótulo "Placa de gesso" foi removido do plano original — a foto real disponível (`drywall-parede-la-vidro-instalacao-1562`, Drive) mostra a parede antes do fechamento ser instalado, então rotular algo que não aparece na imagem seria enganoso. Ficou só com "Estrutura" e "Lã de vidro". Ao reaproveitar essa foto em outro conteúdo, considerar o mesmo cuidado — rotular só o que está visível.

**Bug corrigido:** no primeiro render do slide 3, o texto do título ("TEM UMA CAMADA QUE") saiu preto (#191A1A) sobre fundo preto do canvas — invisível. Corrigido para branco. Atenção ao reutilizar esse layout (foto full-bleed + área de canvas escuro exposta abaixo): sempre conferir a cor do texto contra a cor real do fundo *que vai aparecer atrás dele*, não assumir a cor padrão de título escuro do DESIGN.md.

**Curadoria de fotos do Drive:** de ~8 candidatas buscadas para "ambiente decorado/finalizado", só 1 passou (`quarto-decorado-sem-obra-1413`, usada no slide 2, mesmo fora do padrão visual claro/moderno da marca — decisão do usuário) e 1 acervo de instalação real serviu perfeitamente sem nenhuma ressalva (`drywall-parede-la-vidro-instalacao-1562`, slide 3, reaproveitada também no carrossel de 16/08). As demais (salas decoradas estilo mediterrâneo, quarto giradas, fotos de bastidor/sala de treinamento) foram descartadas por não representarem obra Fast ou por qualidade/composição ruim.

**Prompts de imagem IA aprovados (slides 1, 4, 5):** ver `_prompts-imagens.md` (esse arquivo documenta apenas o slide 3 histórico — os prompts de 1/4/5 estão registrados no texto da conversa, replicáveis: interior claro com parede em destaque para capa; macro da lã de vidro para o dado; corte tipo sanduíche placa-lã-placa para a analogia).

**Ajuste final (2026-08-10) — slide 3 trocado outra vez:** usuário forneceu uma foto real de feira (3 painéis de fachada Steel Frame + lã de vidro + placa cimentícia, já com rótulos pretos aplicados por outra IA) e pediu para usar como fundo do slide 3, substituindo a foto do acervo Drive. Foi sinalizado que a placa da foto traz a marca **Glasroc X impressa fisicamente na chapa** (não é um rótulo removível) — produto de fachada, enquanto o post fala de parede interna de drywall. Usuário optou conscientemente por manter mesmo assim. Rótulos HTML (Estrutura/Lã de vidro) que tinham sido feitos por nós foram removidos do slide, já que a imagem final já vem com sua própria legenda embutida.
**Para a próxima vez:** se pedirem pra usar uma imagem com marca impressa de um produto diferente do tema do post, sinalizar o mismatch uma vez com a evidência visual (como foi feito aqui) e, se o usuário confirmar que quer usar mesmo assim, seguir sem insistir de novo.
