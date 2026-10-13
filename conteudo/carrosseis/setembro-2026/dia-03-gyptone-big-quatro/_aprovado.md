# Aprovação — Carrossel — 03/09/2026
Aprovado em: 01/09/2026 (formato alterado de Estático para Carrossel a pedido do usuário)

## Gancho aprovado
"Teto liso já não é a única opção pra quem cuida do acabamento."

## Origem da imagem
**Foto real** — Google Drive, pasta "Fotos de Obra" (`10mzjRSxlVcF-u63TxDM87f3HdtTLfs3r`).

Curadoria entre 7 candidatas de forro/estrutura encontradas na busca:
- `drywall-forro-perfurado-acustico-1400.jpg` — reprovada: fiação elétrica exposta pendurada, obra inacabada
- `drywall-forro-acustico-perfurado-detalhe-teto-977.jpg` — reprovada: anotação "MARROM" a lápis visível
- `drywall-forro-perfis-montagem-cobertura-1045.jpg` — reprovada: parece cobertura industrial/telhado, não forro de gesso
- `drywall-forro-aplicacao-epi-operario-1446.jpg` — reprovada: parece aplicação de pintura/textura, não instalação de placa
- **`drywall-forro-acustico-perfurado-936.jpg` (usada, cropada) → `img-slide04.jpg`** — close da textura perfurada, mesma foto já curada e aprovada no post estático anterior
- **`drywall-forro-acustico-obra-acabamento-1372.jpg` (usada, 2 crops) → `img-slide02.jpg` e `img-slide05.jpg`** — forro perfurado finalizado em obra real; original tinha anotação "AZUL" a lápis na moldura, cropada para excluir
- **`drywall-forro-instalacao-1268.jpg` (usada, rotacionada 90°) → `img-slide03.jpg`** — mostra estrutura de perfis metálicos de drywall + 2 profissionais com EPI completo (capacete, cinto de segurança); é instalação de PAREDE, não de forro especificamente, mas contextualiza bem "existe uma estrutura de perfis por trás do acabamento" sem afirmar processo específico não documentado

## CTA
Slide final: `CTA's/cta-educativo (2).png` (dúvida de especificação → fale com especialista) — usado
como está, sem edição.

## O que evitar
- Não afirmar coeficiente de absorção acústica (NRC) sem laudo documentado
- Não descrever passo a passo de instalação específico da Gyptone como se fosse documentado — usar
  linguagem genérica de sistema drywall (estrutura de perfis + placa)
- Cuidado com line-height/padding de headline Anton com box de destaque vermelho (acento pode
  cortar se muito apertado) — usar line-height ≥1.3 e padding ≥8px sempre que houver hl-box

## Execução aprovada — 01/09/2026

### Ajustes feitos após primeira renderização
- Slide 4: imagem de fundo trocada pelo usuário para uma foto de escritório corporativo fornecida
  localmente (`C:\Users\Amanda\Downloads\Imagens de Steel\3fbc2673-1c5e-4565-8087-16846b5777a5.png`,
  1122×1402) — mostra forro perfurado em padrão diagonal/grade num escritório amplo com vista pra
  cidade, encaixe melhor para "onde aplicar" do que a foto de obra crua usada antes
- **Bug de scrim corrigido (afetava slides 2, 3, 4, 5):** o overlay escuro usava um `<div>` de
  altura fixa ancorado no `bottom:0`, com o gradiente indo até uma opacidade > 0 na borda superior
  do próprio div — isso criava uma linha reta visível onde o div terminava e a foto ficava sem
  nenhum tratamento acima. Corrigido trocando para `inset:0` (scrim cobre o canvas inteiro) com o
  gradiente terminando em opacidade 0 antes do topo — fade totalmente suave, sem corte. Aplicar essa
  estrutura de scrim (`inset:0` + fade a 0%) em vez de div de altura fixa em todo carrossel futuro.

### Origem da imagem — resultado
Mistura funcionou bem: 3 fotos do Drive (estrutura, textura perfurada, forro finalizado) + 1 foto
fornecida diretamente pelo usuário para o slide de "onde aplicar", que tinha melhor qualidade
visual para esse contexto específico do que o acervo cru disponível.

## Reangulamento — 03/09/2026 (ACTIV'Air)

O usuário pediu pra reangular o post incluindo um "novo benefício": a placa absorveria odor,
sugerindo aplicação em banheiro (enviou foto de instalação sobre banheira e a ficha técnica
`ftp_-_gyptone_quattro_41.pdf`). A própria ficha técnica contradisse o ângulo sugerido:
- O benefício real é a tecnologia **ACTIV'Air**, que decompõe compostos orgânicos voláteis (COVs)
  como formaldeído — reduz até 70% a concentração de formaldeído no cômodo. É melhoria de
  qualidade do ar, não eliminação de odor de banheiro/umidade.
- A ficha diz explicitamente que a placa é recomendada só pra "forros internos de áreas secas" e
  que placas Gyptone são **inadequadas pra áreas continuamente úmidas acima de 70% UR** (exclui
  banheiro).

Apontado ao usuário antes de produzir qualquer coisa; ele escolheu reangular corretamente. Dado
documentado em `produtos/placas.md` (seção Gyptone Big Quattro 41, adicionada nesta sessão).

**Slides alterados:**
- Slide 3: de "por trás do acabamento" (estrutura de perfis genérica) pra "Melhora o ar do
  ambiente, não só o eco" (ACTIV'Air, dado de 70% de redução de formaldeído, "ambientes internos
  de área seca" explícito no texto). Imagem trocada pra `drywall-forro-acustico-perfurado-936.jpg`
  (textura perfurada em sala/home theater — candidata já curada anteriormente, não usada até
  então).
- Slide 5: headline atualizada de "design que também resolve o som" pra "design, acústica e ar
  mais saudável", incorporando o terceiro benefício no fechamento.
- Slide 4 ("onde aplicar") não precisou de ajuste — já listava só ambientes secos (escritório,
  sala de reunião, recepção, home theater), nenhuma menção a banheiro.

**Foto do banheiro (`IMG_3679.jpg`) não utilizada** — mantida fora do post por contradizer a
restrição de umidade da ficha técnica.

## Correção crítica — produto errado nas fotos (03/09/2026)

Usuário apontou: a Gyptone Big Quattro tem **perfuração quadrada**; todas as fotos reais usadas no
carrossel (Drive) mostravam **perfuração redonda** — na prática, fotos de `Rigitone Redondo`, um
produto diferente. Erro afetava o post inteiro (slides 2, 3 originais e 4, 5), não só o slide
adicionado no reangulamento de hoje.

**Erro adicional encontrado na checagem:** a dimensão citada no post e em `produtos/placas.md`
(1,20×2,40 m) também estava errada — a ficha técnica confirma **1,20×1,80 m**. Corrigido em
`produtos/placas.md`.

**Recuração completa com fotos oficiais do fabricante:** como o acervo do Drive não tem essa SKU
específica (é decorativa, pouco fotografada em obra), usei as 2 fotos reais da própria ficha
técnica `ftp_-_gyptone_quattro_41.pdf` (extraídas do PDF em alta resolução), que são garantidamente
o produto certo:
- `p1_img8` (1440×810) — aplicação real em auditório/teatro, perfuração quadrada nas paredes,
  iluminação dramática. Usada full-bleed na capa (crop amplo) e cropada mais de perto (textura da
  parede) no slide 3 (ACTIV'Air) — dois enquadramentos distintos da mesma foto-fonte, não
  duplicada literalmente.
- `p1_img16` (533×587) — peça isolada em fundo branco, mostra claramente os 8 quadrantes de
  perfuração quadrada. Usada no slide 2 ("o que é"), como product shot centralizado em fundo
  off-white (template T6, não full-bleed, já que é imagem de produto isolado, não foto de
  ambiente).

**Estrutura reduzida de 5 pra 3 slides de conteúdo + CTA** (6 → 4 slides totais), já que só havia 2
fotos-fonte confiáveis do produto certo. O slide "onde aplicar" (lista de ambientes) foi removido
por não ter mais uma foto própria não repetida; a menção a ambientes (escritório, sala, home
theater) permanece na copy do slide 3. Nome do produto corrigido nas peças visíveis (badge/headline)
de "GYPTONE BIG QUATRO" pra "GYPTONE BIG QUATTRO" (grafia oficial da ficha técnica).

## Expansão — 03/09/2026 (foco total em Gyptone)

Usuário pediu um post com a Gyptone Big Quattro como protagonista total, aproveitando mais dados
da ficha técnica. Adicionado slide 3 ("Prova técnica"): NRC 0,70 (plenum 58mm/lã 50mm) + reação ao
fogo Classe IIA, d0, ambos citáveis e documentados na ficha (`ftp_-_gyptone_quattro_41.pdf`, ver
tabela de absorção acústica por frequência e classificação de reação ao fogo).

**Nova imagem:** o desenho técnico de dimensão do módulo de perfuração (487×487mm por quadrante,
margem 56.5mm, zona perfurada 113mm) foi renderizado em alta resolução direto do PDF (`pymupdf`,
`page.get_pixmap` com `clip` na região do desenho, zoom 10x) — não é foto, é o próprio desenho
técnico do fabricante, usado como fundo do slide de prova técnica (estética "blueprint",
reforça precisão/engenharia).

**Estrutura final: 5 slides de conteúdo + CTA (6 total).**
1. Capa — auditório (hook), headline ajustada pra "Teto liso não é a única opção" (usuário pediu
   pra tirar o "já")
2. O que é — peça isolada (dimensão 1,20×1,80m)
3. Prova técnica (NOVO) — desenho técnico + specs NRC/fogo
4. ACTIV'Air — auditório, crop diferente (qualidade do ar)
5. Onde faz diferença (reintroduzido) — lista de ambientes (escritório, sala de reunião,
   recepção, estúdio/home theater)
6. CTA — `cta-educativo (2).png`

**Ajuste final:** usuário pediu pra trocar a imagem da capa pela do slide 5 (uma pela outra). Capa
agora usa a foto de escritório (`img-slide05.png`) e o slide 5 ("onde faz diferença") usa a foto
do auditório (`img-slide01.jpg`) — só as imagens trocaram, textos/headlines de cada slide
permaneceram os mesmos, com o enquadramento (`object-position`) reajustado pra cada foto.

### Curadoria do slide "onde aplicar" — 2 fotos de escritório recusadas/aprovadas
Usuário queria reaproveitar a foto de escritório da versão original do post
(`3fbc2673-1c5e-4565-8087-16846b5777a5.png`). Comparei o teto com a Big Quattro: **padrão errado**
— telhas em diamante/diagonal (giradas 45°) com furo redondo, não bate com o módulo reto/furo
quadrado da placa real. Usuário enviou uma segunda foto (`ad5e5b31-8c77-48c8-b642-b3926e96e1cd.png`)
— essa sim bate: grade reta (não diagonal), furo quadrado, mesma divisão em blocos/quadrantes do
produto oficial. Usada como `img-slide05.png`.

### O que evitar (reforço)
Pra SKUs decorativas/específicas como esta, o acervo genérico do Drive tem alta chance de não ter
a peça exata — antes de aceitar qualquer foto "parecida" pelo nome do arquivo, comparar
visualmente contra a ficha técnica do fabricante (formato do furo, proporção, textura). Quando o
usuário fornece a ficha técnica do fabricante, ela é a fonte mais confiável de referência visual,
inclusive pra extrair fotos oficiais de aplicação real quando o Drive não tem a SKU específica.
