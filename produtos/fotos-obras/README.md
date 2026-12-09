# Acervo Visual — Fotos de Obras e Projetos

> Fonte real conectada no Drive. A origem foto real × IA é **escolha do usuário** (definida no briefing / perguntada no fluxo rápido) — não é prioridade automática. Quando o Drive for escolhido, usar **só as fotos curadas** (autenticidade que a IA não reproduz, desde que a foto tenha qualidade de peça).

**Pasta no Google Drive:** Fotos de Obra — ID `10mzjRSxlVcF-u63TxDM87f3HdtTLfs3r`
**Escala real do acervo:** ~1.696 fotos únicas vistas (pasta plana, sem subpastas) — JPEG + HEIC (Apple, converter) + PNG. Acervo cru e não curado; a curadoria é o filtro.

**Fotos locais (fora do Drive):** quando o usuário fornece uma foto diretamente (ex.: `C:\Users\...\Downloads\`), ela não tem ID de Drive. Se aprovada como referência reutilizável, salvar uma cópia em `produtos/fotos-obras/locais/` (corrigir orientação EXIF antes) e catalogar no tema correspondente abaixo, marcada com **"LOCAL, não Drive"**. Um lote grande (várias fotos de um mesmo projeto/obra) ganha subpasta própria em `produtos/fotos-obras/locais/[nome-do-projeto]/` com seu próprio `inventario.md` (ver template em `produtos/fotos-obras/projeto-exemplo/`) em vez de entrar linha a linha no catálogo abaixo.

**Fotos locais avulsas (LOCAL, não Drive):**
- **`locais/loja-fachada-fast-empilhadeira-0312.png`** (adicionada em 03/12/2026, indicada pela usuária como **fachada de loja**). Fachada real de uma loja Fast: letreiro "FAST Sistemas Construtivos" com faixa de marcas parceiras, vitrines com produto, empilhadeira amarela Hyster carregando placas na frente, céu azul. ⚠️ É uma **captura de tela de baixa resolução (cerca de 713 × 591 px)**: serve só pequena (miniatura, caixa de foto, fundo desfocado), ampliada a tela cheia em 1080 × 1350 fica serrilhada. ⚠️ Ressalvas de marca: o letreiro mostra logos de parceiras (Isover, Placo, Ecophon, Brasilit, Biancogres, entre outras) e a empilhadeira mostra "Hyster"; as marcas Saint-Gobain são do mix, mas conferir as demais antes de usar em destaque. Usar em franquia/institucional de loja; avisar que o acervo de loja continua escasso.

**Lotes locais por projeto:**
- **`locais/reforma-escritorio/`** — 100 fotos (09/09/2026), documentação completa de uma reforma de escritório em drywall: materiais → estrutura → vão de janela interna → fechamento → tratamento de juntas → pintura/resultado. Indicado pelo usuário pra conteúdo de **transformação/reforma de ambientes com drywall**. Ver `locais/reforma-escritorio/inventario.md` pra fases e destaques.

---

## Como usar — CURADORIA obrigatória (não é "pegar a primeira")

Regras completas em [`.claude/memory/feedback_curadoria_fotos.md`](../../.claude/memory/feedback_curadoria_fotos.md). Resumo:

1. `search_files` com `parentId = '10mzjRSxlVcF-u63TxDM87f3HdtTLfs3r'`
2. Baixar as candidatas para pasta temporária e **ver de verdade** (a qualidade não dá pra julgar pela listagem). HEIC → converter para JPG antes; aplicar orientação EXIF (`ImageOps.exif_transpose`) antes de julgar.
3. **Avaliar criticamente** (resolução, nitidez, luz, composição, limpeza; "usaria numa campanha de alto padrão?"). Reprovar desfoque/bagunça/lixo/poluição visual/improviso.
4. **Comparar e escolher a melhor** que reforça a copy e cabe na composição — nunca a primeira disponível.
5. Baixar só a aprovada → salvar como `img-slideXX.jpg` na pasta do conteúdo.
6. Nenhuma no padrão? Descartar todas e ir de IA (estética clara da Fast). **Foto ruim < IA boa.**

> **O catálogo abaixo é um atalho, não um passe livre.** Mesmo para uma foto já aprovada aqui, reveja o arquivo no contexto da copy antes de usar — e sempre confira as **ressalvas de marca** (logos de terceiros no quadro exigem recorte/edição).

---

## Placar geral da curadoria — EXAUSTIVA (jul/2026)

**Esta curadoria substitui a curadoria por amostragem anterior** (que via ~232 fotos). Agora o acervo foi visto de ponta a ponta, foto a foto (thumbnails com EXIF corrigido, HEIC convertido).

| Métrica | Total |
|---|---|
| **Fotos vistas de verdade** | **~1.696** |
| ✅ Aprovadas | **708** |
| ⚠️ Ressalva (usáveis com recorte/tratamento) | **498** |
| **Utilizáveis (aprovadas + ressalva)** | **1.206 (~71%)** |
| ❌ Reprovadas | **460** |
| ⛔ Falhas de download | **14** |

**Leitura do acervo:** o acervo é muito mais forte do que a amostragem sugeria — cerca de 7 em cada 10 fotos são aproveitáveis. Os pontos altos são **steel frame a céu aberto** (operário + treliça + céu azul, o "padrão de ouro" que se repete em dezenas de fotos), **fábrica de perfis FrameCAD/Metalso** (autoridade industrial), **coberturas/treliças** e **fachadas em placa cimentícia/Glasroc**. O tema mais escasso continua sendo **ambiente pronto/lifestyle decorado**. O que puxa pra baixo: baixa resolução (arquivos ~627–836px serrilham em canvas 1080×1350), entulho/motos no primeiro plano, logos de terceiros (Placo/Saint-Gobain, DensGlass, Tyvek, Sto) e rotação EXIF.

> **Correção importante desta curadoria:** a sessão anterior tratava **"Nova Metálica"** e **"Steel F Design"** como concorrentes e reprovou ~69 fotos por isso. **Ambas são marcas do próprio Ecossistema Fast** (Nova Metálica = siderúrgica interna; Steel F Design = braço de projetos). Essas 69 foram reavaliadas: **37 resgatadas** (29 aprovadas + 8 ressalva de composição) e 32 seguem reprovadas por defeito real (baixa resolução, veículo/entulho dominando, prancha de projeto sem valor de design). Fotos com banner Nova Metálica/Steel F Design são usáveis **sem** necessidade de recortar a marca.

---

## Catálogo curado por tema

Legenda: `nome-do-arquivo` (sem extensão) | **uso sugerido** | por que passou.
🏆 = herói do tema (primeira escolha). ⚠️ nota de recorte quando houver marca de terceiro.

---

### 1. Steel frame — estrutura de aço (montantes, entrepisos, vigas, ligações, contraventamento)

🏆 **steel-frame-casa-estrutura-completa-fundacao-1457** — casa completa sobre fundação de blocos, mata tropical, operário no topo, luz perfeita. A mais "capa de catálogo".
🏆 **steel-frame-entrepiso-placa-performa-vigas-litoral-1318** — vigas de entrepiso em Performa com skyline/lagoa ao fundo, operários em ação: produto + escala urbana + emoção.
🏆 **steel-frame-viga-trelicada-ligacao-chapa-489** — ligação de vigas treliçadas vista de baixo contra céu azul em gradiente; aço galvanizado limpo, altíssimo padrão.
🏆 **steel-frame-estrutura-completa-dois-pavimentos-1343** — edifício comercial em SF quase pronto, dois pavimentos, ângulo dramático, escala e porte.

**Entrepisos / lajes secas / vigas**
- `steel-frame-entrepiso-la-de-rocha-litoral-mar-492` | hero litoral | estrutura de entrepiso emoldurando o mar, luz perfeita
- `steel-frame-entrepiso-montagem-equipe-litoral-334` | ação/medição | operário medindo estrutura, canteiro tropical, luz impecável
- `steel-frame-entrepiso-trelica-operario-913` | panorâmica/capa | treliças de entrepiso com serra, operário em ação
- `steel-frame-entrepiso-trelica-performa-898` | detalhe técnico | close das treliças com fechamento Performa
- `steel-frame-entrepiso-trelica-vigota-laje-507` | panorâmica/capa | vigotas de entrepiso, montanhas
- `steel-frame-entrepiso-viga-metalica-placa-gesso-576` | detalhe engenharia | vigas treliçadas, boa nitidez
- `steel-frame-entrepiso-viga-painel-comercial-1109` | interior comercial | ambiente limpo, paredes de gesso fechadas
- `steel-frame-entrepiso-vigas-obra-montanhas-panoramica-889` | panorâmica/capa | céu azul vibrante, escala do canteiro
- `steel-frame-entrepiso-vigas-trelicadas-interior-741` | corredor/varanda | vista de montanhas pela lateral
- `steel-frame-entrepiso-vigas-trelicadas-ligacao-379` | detalhe/engenharia | close de conexão parafusada
- `steel-frame-entrepiso-vigas-trelicas-vista-inferior-976` | panorâmica/capa | treliças com serra, luz forte
- `steel-frame-entrepiso-laje-concreto-tela-equipe-obra-92` | ação de concretagem | operários em movimento
- `steel-frame-entrepiso-laje-seca-performa-910` | fachada diagonal | céu azul, arquitetura de linhas
- `steel-frame-entrepiso-laje-viga-painel-escada-litoral-135` | vista mar/ilha | ótima composição costeira
- `steel-frame-entrepiso-perfis-estocados-laje-litoral-953` | paisagem serrana | perfis organizados, céu vibrante
- `steel-frame-entrepiso-placa-performa-laje-491` | material/detalhe de piso | Performa aplicado bem visível
- `steel-frame-entrepiso-placa-performa-montantes-janelas-402` | interior claro | boa luz natural
- `steel-frame-entrepiso-placa-performa-operario-366` | ação | operário no andaime, céu azul
- `steel-frame-entrepiso-trelica-mezanino-placa-cimenticia-521` | paisagem serrana | varanda/mezanino com vista
- `steel-frame-entrepiso-baldrame-equipe-litoral-1331` | lifestyle tropical | palmeiras, luz perfeita
- `steel-frame-entrepiso-cobertura-montagem-serra-483` | paisagem + estrutura | montanhas ao fundo, composição ampla
- `entrepiso-trelicas-equipe-699` (`steel-frame-entrepiso-trelicas-equipe-obra-699`) 🏆 | equipe da marca montando entrepiso, cenário tropical | produto + marca + emoção
- `steel-frame-laje-entrepiso-placa-performa-627` | detalhe de piso | Performa em composição diagonal
- `steel-frame-laje-seca-placa-1232` | detalhe de produto | laje seca com lagoa ao fundo
- `steel-frame-laje-steel-deck-predio-1393` | escala urbana | steel deck + prédios, golden hour
- `steel-frame-vigas-trelicadas-entrepiso-cobertura-telha-90` | técnico | treliças de entrepiso + cobertura, didático
- `steel-frame-varanda-entrepiso-pilares-acabamento-211` | institucional/fachada | varanda longa com pilares e entrepiso

**Montantes / contraventamento / interiores estruturais**
- `steel-frame-comercial-montante-viga-entrepiso-corredor-202` | interior corredor | boas linhas de fuga
- `steel-frame-contraventamento-canto-litoral-1142` | detalhe contraventamento | vegetação ao fundo
- `steel-frame-corredor-entrepiso-montantes-interior-250` | interior corredor | boa perspectiva
- `steel-frame-corredor-interno-montantes-entrepiso-trelicado-81` | interior | luz quente, treliça no teto
- `steel-frame-corredor-montantes-entrepiso-contraventamento-216` | detalhe contraventamento | corredor limpo
- `steel-frame-corredor-trelica-entrepiso-laje-1030` | corredor estrutural | limpo, céu ao fundo
- `steel-frame-corredor-vigas-trelicadas-1075` | storytelling | cachorro na varanda pronta, serra, emocional
- `steel-frame-detalhe-ligacao-chapa-parafusada-viga-contraventamento-89` | detalhe engenharia | chapa parafusada, céu azul
- `interior-montantes-contraventamento-960` (`steel-frame-interior-montantes-contraventamento-...`) | slide "contraventamento" | grade de montantes + X do travamento
- `steel-frame-estrutura-contraventamento-detalhe-canteiro-1328` | detalhe técnico | contraventamento em close, geométrico
- `steel-frame-interior-montantes-entrepiso-trelica-415` | corredor estrutural | linhas limpas
- `steel-frame-interior-parede-performa-la-vidro-688` | interior com vista | janelas emolduram colina, Performa + lã
- `steel-frame-interior-parede-placa-performa-trelica-cobertura-1192` | interior/showroom | ambiente limpo, luz zenital
- `steel-frame-interior-trelicas-montantes-entrepiso-panoramica-69` | panorâmica industrial | colunas e treliças em profundidade
- `steel-frame-ligacao-base-contraventamento-eletrica-533` | detalhe técnico | conexão de base com eletroduto
- `steel-frame-ligacao-chapa-parafusada-detalhe-1166` | detalhe técnico | conexão parafusada, mãos-francesas
- `steel-frame-ligacao-montante-guia-placa-gesso-parafuso-155` | detalhe técnico | macro guia/montante com placa
- `steel-frame-ligacao-placa-performa-detalhe-1376` | detalhe de produto | textura/borda da Performa
- `steel-frame-ligacao-viga-chapa-parafuso-detalhe-738` | detalhe técnico | macro de conexão parafusada
- `steel-frame-escada-estrutural-montantes-canteiro-529` | detalhe técnico | escada estrutural, montanhas
- `steel-frame-escada-estrutural-painel-montante-equipe-montagem-170` | ação | dois operários instalando painel
- `steel-frame-escada-estrutural-placa-performa-1367` | interior/detalhe | escada com degraus em Performa
- `steel-frame-escada-estrutural-placa-performa-montantes-510` | detalhe técnico | escada em Performa com etiquetas
- `steel-frame-estrutura-completa-escada-1278` | interior/composição | jogo de luz e sombra, escada ao fundo
- `steel-frame-interior-escada-estrutura-1744` | detalhe arquitetônico | escada com degraus em Performa
- `steel-frame-interior-andaime-1299` | interior estrutural | andaime + piso Performa, profundidade
- `steel-frame-interior-contraventamento-placa-performa-eletrica-1066` | educativo | contraventamento X + eletrodutos + Performa
- `steel-frame-interior-entrepiso-fechamento-placa-670` | estrutura interna | teto/entrepiso com fechamento
- `steel-frame-interior-fechamento-lateral-detalhe-1892` | detalhe técnico | fechamento metálico + contraventamento
- `steel-frame-interior-montagem-andaime-1294` | interior + vista | estrutura emoldura serra, boa luz
- `steel-frame-interior-montantes-contraventamento-laje-litoral-960` | interior/exterior dramático | contraluz, tropical
- `steel-frame-interior-montantes-entrepiso-placa-performa-teto-444` | estrutura + isolamento | luz quente, tropical
- `steel-frame-vao-placa-performa-1296` | interior arquitetônico | ambiente iluminado, vista de montanhas, Performa
- `steel-frame-placa-performa-telhado-vao-1344` | interior estrutural | cobertura e parede com Performa
- `steel-frame-piso-estrutura-chapa-fechamento-1756` | detalhe técnico | fechamento tipo Performa, bem iluminado
- `steel-frame-detalhe-montante-guia-ligacao-301` | ⚠️ macro do conector (fundo de bancada, uso técnico)
- `estrutura-metalica-viga-montante-110` (`steel-frame-estrutura-metalica...110`) | hero residencial | estrutura nítida contra floresta
- `steel-frame-ligacao-placa-performa-detalhe-1376` | detalhe de produto | borda da Placa Performa

**Estruturas completas / residências e comerciais em estrutura**
- `steel-frame-estrutura-casa-terrea-1387` | residência/vista externa | casa térrea, base em pedra, montanhas
- `steel-frame-estrutura-dois-pavimentos-base-pedra-1382` | residência | base em pedra, boa fachada
- `steel-frame-estrutura-dois-pavimentos-contraventamento-rural-1027` | estrutura/escala | andaime dourado, montanhas
- `steel-frame-estrutura-dois-pavimentos-guindaste-590` | escala/porte | guindaste TRIMAK (equipamento ok)
- `steel-frame-estrutura-fachada-comercial-1414` | fachada finalizada | prédio comercial pintado, cobertura treliçada
- `steel-frame-estrutura-grande-vao-1442` | detalhe estrutural | vão grande, boa perspectiva
- `steel-frame-comercial-dois-pavimentos-placa-performa-1127` | obra comercial | fechamento tratar como Placa Performa
- `steel-frame-comercial-multipavimento-fechamento-performa-cimenticia-305` | obra comercial | fechamento = Placa Performa
- `steel-frame-comercial-multipavimento-placa-performa-guindaste-303` | escala/porte | guindaste reforça grande porte
- `steel-frame-comercial-placa-performa-plataforma-1124` | obra comercial | plataforma TRIMAK (ok)
- `steel-frame-condominio-fechamento-obra-1397` | fechamento externo | céu limpo
- `steel-frame-duas-residencias-estrutura-placa-performa-943` | comparação/escala | duas residências em paralelo
- `steel-frame-edificio-comercial-placa-performa-andaimes-1322` | obra comercial multipav | andaimes, céu azul
- `steel-frame-edificio-multipavimento-entrepiso-placa-performa-709` | obra comercial | operário acenando, emoção
- `steel-frame-edificio-multipavimentos-vista-mar-1459` | aérea urbana/litorânea | ⚠️ prancha cruza o quadro
- `steel-frame-edificio-telhado-pronto-1298` 🏆 menção | paisagem serrana, telhado pronto
- `steel-frame-predio-multipavimentos-estrutura-1512` | obra multipav urbana | ⚠️ fios cruzam o quadro
- `steel-frame-residencia-aerea-montagem-1291` | aérea de montagem | estrutura sobre laje, vale verde
- `steel-frame-obra-comercial-rua-estrutura-1064` | urbano/comercial | edificação vista da rua
- `steel-frame-obra-estrutura-metalica-dois-pavimentos-panoramica-96` | urbano/comercial | dois pavimentos, boa nitidez
- `casa-vista-lateral-1462` (`steel-frame-casa-estrutura-completa-vista-lateral-1462`) | ⚠️ variação do hero 1457 com contraluz

---

### 2. Fábrica / produção — perfis de aço, FrameCAD, Nova Metálica, kits (autoridade industrial)

🏆 **fabrica-framecad-perfilacao-painel-bancada-797** — "framecad.com" nítido na máquina: melhor peça de autoridade/tecnologia.
🏆 **fabrica-panoramica-empilhadeira-perfis-estoque-1021** — plano amplo, pé-direito e escala do parque fabril.
🏆 **fabrica-maquina-perfiladeira-detalhe-1975** — roletes + válvulas hidráulicas + tira de aço sendo conformada; precisão de engenharia.
🏆 **fabrica-perfilacao-bobinas-perfis-estoque-1022** — panorama completo da fábrica (paisagem 4032px), máquinas + bobinas + perfis.
🏆 **fabrica-galpao-operarios-perfilacao-perfil-aco-producao-43** — dois operários diante de parede de montantes, luz natural, cinematográfica.
🏆 **revisar-concorrente-nova-metalica-trabalhador-trelica-1826** — operário no topo da treliça, céu azul profundo, banner Nova Metálica; escala + ação + autoridade (marca do grupo).
🏆 **framecad-f300i-linha-producao-368** — "money shot" da linha automatizada FrameCAD em fuga, galpão catedral.

**Linha / máquinas FrameCAD / Metalso**
- `fabrica-framecad-operadores-perfil-aco-1008` | humaniza a indústria | dois operadores em ação, luz natural
- `fabrica-framecad-desbobinador-perfiladeira-916` | linha de produção | desbobinador verde + perfiladeira
- `fabrica-interior-framecad-bobina-verde-1858` | início do processo | desbobinador alimentando tira de aço
- `fabrica-framecad-perfiladeira-bobina-linha-producao-331` | processo | tira de aço entrando na máquina
- `fabrica-perfiladeira-tela-controle-estoque-perfis-863` | detalhe/tecnologia | CNC touchscreen + torre de sinalização
- `fabrica-framecad-perfiladeira-painel-controle-903` | tecnologia/precisão | painel CNC + torre de sinalização
- `framecad-painel-controle-projeto-tela-762` | CAD→máquina | desenho do frame na tela + botões de emergência
- `fabrica-duas-maquinas-framecad-f350-1911` | capa/escala (landscape 5712px) | linha F350 + empilhadeira
- `fabrica-bobina-aco-desbobinador-maquina-25` | capa/institucional | fileira de desbobinadeiras sob telhado treliçado
- `fabrica-duas-maquinas-framecad-f300i-1918` | tecnologia | F300i limpa contra parede em SF galvanizado
- `fabrica-desbobinador-bobina-aco-perfiladeira-galpao-974` | institucional | duas desbobinadeiras Metalso limpas
- `fabrica-duas-maquinas-framecad-f300i-2-1930` | variante landscape | conjunto + solda ao fundo
- `fabrica-duas-maquinas-framecad-verdes-1910` | linha (landscape) | máquinas + perfis prontos
- `fabrica-bobina-aco-galvanizado-desbobinadeira-1597` | matéria-prima | close da bobina no mandril
- `fabrica-corte-perfil-metalsol-guia-galpao-456` | detalhe de processo | corte/puncionamento de perfil guia
- `framecad-f350-f450-galpao-1009` | máquina beauty | F450 em 3/4, faixa verde
- `framecad-f350-perfiladeira-769` | máquina beauty | ângulo baixo dramático
- `framecad-f450-f300i-linha-producao-409` | duas máquinas em linha | conjunto limpo
- `framecad-maquina-perfilacao-galpao-247` | cabeça da máquina | tela FrameCAD + telhado catedral
- `fabrica-framecad-perfiladeira-linha-producao-901` | linha FrameCAD | F450+F300i em perspectiva
- `fabrica-interior-empilhadeira-framecad-1855` | linha em operação | operário operando FrameCAD
- `fabrica-interior-framecad-bobina-1899` | máquina FrameCAD | F300i com faixa verde
- `fabrica-interior-linha-producao-framecad-1670` | linha FrameCAD (vertical) | perfis em 1º plano + máquina verde
- `fabrica-interior-galpao-framecad-1662` | linha FrameCAD (vertical) | perfis + linha ao fundo
- `fabrica-framecad-perfiladeira-f450-f300i-926` | par de perfiladeiras | F450+F300i, faixa verde
- `fabrica-interior-maquina-framecad-f300i-1852` | equipamento/autoridade | F300i em destaque
- `fabrica-interior-maquina-verde-trabalhadores-mesa-1940` | produção com pessoas | linha + 2 operários
- `fabrica-interior-maquinas-mesa-corte-1864` | linha limpa (horizontal) | perfiladeira + carros azuis
- `fabrica-interior-maquinas-verdes-faixa-1856` | equipamento (horizontal) | desbobinadores verdes, bem iluminado
- `fabrica-interior-perfiladeira-estoque-perfis-1040` | escala/matéria-prima | parede SF alta + desbobinadores
- `fabrica-interior-perfis-maquinas-verdes-1909` | profundidade produto+produção | perfis em 1º plano + linha
- `fabrica-interior-trabalhadores-perfis-empilhados-2-1919` | escala industrial | linha FrameCAD + montantes
- `fabrica-linha-framecad-operarios-producao-933` | ação com pessoas (horizontal) | operários na linha
- `fabrica-linha-framecad-perfilacao-desbobinador-bobina-814` | linha completa (horizontal) | desbobinadores + bobina
- `fabrica-linha-producao-framecad-perfis-estoque-535` | escala | parede SF dramática + máquinas + estoque
- `fabrica-linha-producao-operadores-perfiladeira-galpao-853` | acabamento/amarração | 2 operários, luz natural
- `fabrica-linha-perfilacao-desbobinador-perfiladeira-923` | capa/autoridade | fila de desbobinadores em perspectiva
- `fabrica-maquina-framecad-f350-1676` | máquina/capacidade | F350 inteira, galpão iluminado
- `fabrica-maquina-framecad-f350-detalhe-1854` | detalhe de marca de máquina | logo "FRAMECAD F350" nítido
- `fabrica-maquina-framecad-perfilacao-perfis-10` | estabelecendo | visão ampla da linha FrameCAD
- `fabrica-maquina-metalsolimeira-bobina-aco-1850` | matéria-prima | desbobinador com bobina
- `fabrica-maquina-metalsolimeira-galpao-1646` | equipamentos/linha | posicionador Metalso + fileira
- `fabrica-maquina-perfiladeira-engrenagens-detalhe-1870` | detalhe/precisão | roletes e engrenagens
- `fabrica-operador-framecad-perfil-aco-galpao-720` | contexto/linha + produto | operador com perfis na bancada
- `fabrica-operador-maquina-perfilacao-perfil-aco-22` | linha completa/escala | operador (abafador) na linha longa
- `fabrica-operadores-framecad-painel-clp-producao-203` | equipe/linha (paisagem 5712px) | dois operadores na CNC
- `fabrica-operadores-corte-perfil-aco-bancada-727` | corte/medição + equipe | dois operadores na estação
- `fabrica-operador-framecad-perfiladeira-cnc-monitor-293` | operação CNC | operador comandando a linha
- `fabrica-perfilacao-rolete-conformacao-perfil-aco-586` | detalhe técnico | fileira de roletes do perfilador
- `fabrica-perfiladeira-conformacao-chapa-rolos-270` | detalhe técnico | rolete formando a chapa
- `fabrica-perfil-aco-puncionado-saida-perfiladeira-882` | equipamento (wide) | Metalso centralizada
- `fabrica-perfiladeira-framecad-f450-galpao-561` | tecnologia (wide) | linha F450+F300i, marcas ok
- `fabrica-perfiladeira-framecad-montante-saida-181` | pessoas + produto | operador conferindo feixe
- `fabrica-perfiladeira-maquina-galpao-1133` | equipamento (wide) | Metalso limpa e centralizada
- `fabrica-perfil-mesa-azul-detalhe-1894` | detalhe de produto | seção dos perfis vistos de topo
- `fabrica-perfiladeira-conformacao-perfil-1086` 🏆 | detalhe de conformação | roletes + chapa, landscape nítido
- `fabrica-perfiladeira-rolos-conformacao-tira-aco-947` 🏆 | como o perfil nasce | macro da tira passando no rolete
- `fabrica-perfiladeira-operador-painel-perfil-614` | story vertical | operador no comando, parede SF ao fundo
- `fabrica-perfiladeira-operador-perfil-aco-832` | quem faz/humano | operador sorrindo na Metalso
- `fabrica-perfiladeira-perfil-formado-operadores-602` | perfil sendo formado | perfil em foco + 2 operadores
- `fabrica-perfiladeira-perfil-aco-operador-1205` | workshop com produto | linhas de fuga + operador
- `fabrica-perfiladeira-perfilacao-roletes-galpao-241` | detalhe tecnologia | linha conformadora sob a cúpula
- `fabrica-perfiladeira-roletes-detalhe-galpao-245` | processo em close | roletes com tira galvanizada
- `fabrica-perfiladeira-rolos-conformadores-detalhe-1570` | beleza de ferramental | par de roletes polidos
- `fabrica-perfiladeira-tira-aco-galvanizado-detalhe-344` | matéria-prima entra | tira com flor de zinco
- `fabrica-operador-perfil-galvanizado-perfiladeira-177` 🏆 | produto com contexto | perfis recém-conformados + operador
- `fabrica-operador-framecad-perfil-aco-713` 🏆 | pessoas/autoridade | operador inspecionando perfil na FrameCAD
- `fabrica-operador-perfis-cintamento-framecad-635` | kit/expedição | cintamento do fardo de perfis
- `fabrica-operadores-empacotamento-kit-framecad-349` | embalagem/kit | dois operadores cintando kits
- `fabrica-operadores-perfil-aco-saida-perfiladeira-1016` | processo (vertical) | 2 operadores + monitor + perfil
- `fabrica-operadores-perfiladeira-framecad-perfis-montante-75` | produção (vertical) | operador na máquina + montantes
- `fabrica-operadores-perfiladeira-perfil-monitor-galpao-83` | linha (vertical) | dois operadores ao longo da linha
- `fabrica-operario-controle-perfiladeira-monitor-1613` | tecnologia/controle | operador tocando o monitor
- `fabrica-operario-guilhotina-corte-perfil-1608` | detalhe operação (vertical) | operador na guilhotina
- `fabrica-operario-perfilacao-framecad-linha-1063` | processo/produto | operário caminhando ao longo do perfil C
- `fabrica-operario-perfis-aco-montagem-painel-galpao-961` | hero horizontal | operário manipulando perfis, luz lateral
- `fabrica-operarios-estrapando-perfis-1664` | logística/embalagem | dois operários cintando feixe (Lanmax ok)
- `fabrica-perfilacao-operador-perfil-linha-831` | pessoas + máquina | operador na punção FrameCAD
- `revisar-concorrente-nova-metalica-perfil-corte-1577` | produção de perfil | perfiladeira Metalso + operários
- `revisar-concorrente-nova-metalica-perfil-producao-1599` | produção de perfil | perfil C saindo da perfiladeira
- `revisar-concorrente-nova-metalica-desbobinadeira-interior-1612` | autoridade industrial | desbobinadeira/perfilação
- `revisar-concorrente-nova-metalica-maquinas-framecad-1885` | autoridade industrial | duas máquinas F350/F450 nítidas
- `revisar-concorrente-nova-metalica-tres-maquinas-framecad-1889` 🏆 | parque fabril | três máquinas FrameCAD enfileiradas

**Estoque / kits / produto (perfis)**
- `estoque-perfis-aco-kit-montante-guia-719` 🏆 | matéria-prima/perfis | leque de perfis apontando pra câmera
- `fabrica-perfis-metalicos-empilhados-reflexo-1853` 🏆 | produto (capa) | macro da seção C galvanizada, brilho
- `fabrica-perfis-aco-estoque-empilhados-galpao-259` 🏆 | estoque/produto | seções "C" de topo em fuga, gráfico
- `fabrica-perfis-pretos-galvanizados-empilhados-1868` 🏆 | volume/estoque | pilhas em perspectiva + empilhadeira
- `steel-frame-coluna-trelicada-pilar-framecad-identificado-273` | detalhe engenharia | pilar treliçado com etiqueta
- `fabrica-perfis-cortados-identificados-kit-estoque-634` | produto | fardos de perfis C etiquetados
- `fabrica-estoque-perfis-aco-montante-guia-kit-galpao-94` | produto detalhe | montantes e guias empilhados
- `fabrica-perfis-pretos-estoque-bobina-empilhadeira-513` | produto + contexto | perfis + bobinas, profundidade
- `fabrica-perfis-aco-kit-projeto-estoque-399` | kit por projeto | fardos com etiquetas de projeto
- `fabrica-perfis-precortados-bobinas-aco-desbobinador-estoque-77` | matéria-prima→produto | perfis + bobina bruta atrás
- `estoque-perfil-aco-kit-palete-808` | estoque/capacidade | pilhas organizadas, alta res, banner Fast
- `estoque-perfis-metalicos-empilhados-1590` | estoque | pilha limpa e paletizada
- `framecad-identificacao-perfil-operario-1107` | operador marcando perfil | candid profissional
- `framecad-operador-perfilacao-galpao-1105` | operador + escala | homem ao fundo da linha, profundidade
- `framecad-operador-protetor-auricular-1116` | operação/EPI | operador com abafador no painel
- `fabrica-kit-perfil-aco-precortado-estoque-179` 🏆 | close de produto | feixes de perfis pré-cortados, luz quente
- `fabrica-kit-paineis-perfis-precortados-comercial-estoque-290` 🏆 | produto/kit | pilhas contra parede SF
- `fabrica-lote-perfis-metalicos-patio-1677` | produto | feixe de perfis tubulares, centrado
- `fabrica-guia-perfilada-bancada-empilhadeira-estoque-639` 🏆 | detalhe de produto | perfil guia em foco, fundo desfocado
- `fabrica-interior-empilhadeira-maquinas-grande-1873` 🏆 | escala/autoridade | perspectiva simétrica do galpão
- `fabrica-galpao-operarios-maquina-perfilacao-perfis-aco-40` | produção com gente | operário na bancada
- `fabrica-galpao-perfilacao-empilhadeira-estrutura-metalica-466` | bancada de perfilação | perfil + parede SF
- `fabrica-galpao-interior-estrutura-metalica-trelica-perfis-estoque-98` | estrutura + estoque | montantes/treliça + perfis
- `fabrica-galpao-interno-linha-producao-1974` | história de produção | perfis + máquinas azuis + operários
- `fabrica-galpao-perfilacao-metalsolimeira-779` | perspectiva da linha | fileira de máquinas Metalso
- `fabrica-interior-galpao-linha-perfiladeiras-1578` | perspectiva da linha | perfiladeiras ao longo da parede SF
- `fabrica-empilhadeira-carga-kit-perfis-expedicao-346` | logística/expedição | empilhadeira carregando kit
- `fabrica-empilhadeira-perfis-longos-patio-1872` | expedição/entrega | empilhadeira + tubos longos, linhas de fuga
- `fabrica-empilhadeira-estoque-bobina-perfil-aco-722` | logística (landscape) | operador movendo pallet
- `fabrica-perfilacao-perfis-aco-operador-galpao-951` | processo (cintagem) | operador na enfardadeira
- `fabrica-perfil-aco-estocado-framecad-1146` | produto limpo | feixe + linha FrameCAD ("FrameCAD.com" ok)
- `fabrica-perfil-aco-longo-estoque-pallet-1168` | produto/estoque | perfis longos, linhas de fuga
- `fabrica-perfil-aco-montante-estoque-empilhadeira-176` | hero produto (vertical) | pilha de seções C, grafismo forte
- `fabrica-perfil-aco-galvanizado-detalhe-zinco-948` 🏆 | textura/detalhe | macro da flor de zinco (spangle)
- `fabrica-perfis-aco-galvanizado-flor-zinco-895` 🏆 | galvanização/proteção | macro da flor de zinco em diagonal
- `fabrica-perfis-aco-empilhados-estoque-413` | produto/estoque limpo | dois feixes cintados, parede SF
- `fabrica-perfis-aco-estoque-vigas-galpao-391` | estoque com perspectiva | pilha de "C" em fuga
- `fabrica-perfis-aco-framecad-vigas-furadas-estoque-galpao-117` | engenharia/autoridade | vigas com furação + FrameCAD
- `fabrica-perfis-aco-estoque-bobinas-galpao-555` | verticalização | perfis + bobinas galvanizadas
- `fabrica-perfis-aco-estoque-kit-galpao-240` | kit pronto | feixes longos cintados, piso limpo
- `fabrica-perfis-aco-estoque-kit-galpao-400` | escala de produção | galpão cheio de kits paletizados
- `fabrica-perfis-operadores-bancada-galpao-436` 🏆 | humana/autoridade | dois operários na máquina de cintamento
- `fabrica-perfis-aco-secao-montante-guia-543` 🏆 | geometria do perfil | leque de seções C + cantoneiras
- `fabrica-perfis-metalicos-estoque-detalhe-1626` | capa impacto/escala | centenas de seções C, profundidade
- `fabrica-perfis-metalicos-producao-fardos-1644` | produção em ação | perfis pretos em diagonal + 2 operários
- `fabrica-perfis-empilhados-reflexo-1651` | escala industrial | perfis C escuros + galpão treliça
- `fabrica-perfis-identificados-bancada-estoque-365` | engenharia/precisão | peças codificadas na bancada
- `fabrica-perfis-aco-precortados-estoque-658` | detalhe técnico | perfis pré-cortados e perfurados
- `fabrica-perfis-aco-precortados-kit-bobinas-estoque-121` | matéria-prima→produto | fardo + bobina Arcelor
- `fabrica-perfis-cortados-bancada-perfiladeira-421` | processo | perfis na bancada + operário desfocado
- `fabrica-perfis-aco-pre-cortados-bancada-empilhadeira-968` | escala da linha | bancada + perfis + empilhadeira
- `fabrica-perfis-kit-framecad-estoque-338` | produção FrameCAD | fardo + máquina, espaço p/ texto
- `fabrica-perfis-etiquetados-projetos-1685` | capacidade produtiva (landscape) | vários projetos simultâneos
- `fabrica-perfis-etiquetados-closeup-1888` | kits por projeto | fardos com etiquetas
- `fabrica-perfis-montante-guia-estoque-kit-784` | componentes do sistema | montante + guia (o par do SF)
- `fabrica-perfis-montantes-amarrados-estoque-1053` | volume | perfis tubulares empilhados, espaço p/ texto
- `fabrica-perfis-estocados-kit-framecad-686` | produção FrameCAD | fardos + máquina FrameCAD
- `fabrica-perfis-empilhados-chapa-dobrada-1830` | detalhe de guia | guias/perfis U furados, close
- `fabrica-perfil-etiqueta-closeup-1666` 🏆 | rastreabilidade | mãos com luva + perfil com marcação
- `fabrica-perfilacao-bobinas-perfis-estoque-1022` (ver herói) | panorama da fábrica
- `fabrica-perfis-pretos-closeup-1869` | linha de perfis | pilhas preta+galvanizada limpas
- `fabrica-perfis-pretos-empilhados-grande-volume-1862` | escala/estoque | volume grande de perfis
- `fabrica-perfis-tubos-empilhados-maquina-1883` | overview (landscape) | chão de fábrica + perfiladeira verde
- `fabrica-tubos-retangulares-pretos-bobina-1965` | matéria-prima→produto | tubos + bobina + atividade
- `fabrica-perfis-vigas-pre-cortados-furados-estoque-506` | perfis pré-cortados/furados | precisão do corte
- `fabrica-trabalhador-perfil-metalico-maquina-1833` | retrato operário + produto | operário segurando perfil
- `fabrica-trabalhadores-framecad-grande-1907` 🏆 | autoridade industrial | linha FrameCAD, dois operários, plano largo
- `fabrica-trabalhadores-framecad-f300i-perfil-1879` | tecnologia FrameCAD | F300i + trabalho em equipe
- `fabrica-trabalhadores-estrapando-perfis-1839` | kit por obra | amarração com etiqueta (Escola Kennedy)
- `fabrica-trabalhador-maquina-painel-controle-1887` | operação/CNC | operário no painel + monitor + sinalização
- `fabrica-trabalhador-estrapando-perfis-ferramenta-1931` | expedição/embalagem | ação de amarração
- `fabrica-transporte-perfil-kit-bobina-operadores-813` | logística/kit | dois operários carregando feixe
- `fabrica-perfil-aco-galvanizado-detalhe-zinco-948` (ver herói) | textura de fundo
- `fabrica-perfil-etiqueta-framecad-detalhe-1835` | ⚠️ precisão (gravação a laser; cropar "GYPSTEEL")
- `fabrica-perfilacao-rolete-conformacao-perfil-aco-586` (ver linha) | coração do roll-forming
- `fabrica-perfis-pretos-estoque-bobina-empilhadeira-513` | da bobina ao perfil | perfis + bobina + empilhadeira
- `fabrica-perfil-aco-perfilado-mesa-saida-...` (variações) | perfis na mesa de saída
- `fabrica-perfil-aco-estocado-framecad-1146` | produto limpo | feixe estocado + linha
- `revisar-concorrente-nova-metalica-faixa-obra-1849` | estoque/produção | estrutura de aço + bobinas + banner
- `fabrica-perfis-aco-kit-identificado-escola-kennedy-497` 🏆 | kit pré-cortado | operários cintando kit identificado por obra
- `fabrica-kit-perfil-projeto-prancha-trelica-nova-metalica-827` | história do kit | perfis com projetos plastificados
- `fabrica-perfis-aco-identificados-projeto-painel-parede-kit-13` | kit identificado | perfil com projeto plastificado
- `steel-frame-viga-trelicada-operario-galpao-471` 🏆 | escala humana | operário sobre viga treliçada, banner Nova Metálica (grupo)

**Amostras / detalhe de produto (fábrica)**
- `drywall-isolamento-la-de-vidro-painel-amostra-acustico-124` | foto de produto | amostra de lã de vidro em estúdio
- `fabrica-amostra-placa-cimenticia-nucleo-corte-249` | técnico | corte de placa cimentícia, estúdio verde
- `drywall-placa-cimenticia-la-de-rocha-isolamento-corte-detalhe-99` | técnico | corte sanduíche placa + lã de rocha
- `fabrica-placa-performa-corte-secao-lateral-624` 🏆 | o que tem dentro da placa | macro do miolo da Performa
- `fabrica-placa-gesso-detalhe-miolo-macro-1025` | macro produto | seção da borda da placa
- `fabrica-bobina-aco-desbobinadeira-detalhe-1600` | autoridade industrial | desbobinadeira com bobina
- `fabrica-bobina-aco-desbobinador-framecad-1012` | linha de produção | bobina no desbobinador FrameCAD
- `fabrica-bancada-perfis-montante-galpao-786` | autoridade industrial | bancada com perfis e painéis
- `fabrica-placa-gesso-linha-producao-inspecao-821` | ⚠️ indústria do gesso (CONFIRMAR propriedade — provável planta de fornecedor)
- `fabrica-producao-placa-gesso-linha-operadora-522` | ⚠️ produção (CONFIRMAR propriedade)
- `fabrica-linha-producao-placa-esteira-rolos-275` | linha de placas (horizontal) | esteira "ZONA 12", planta ampla
- `fabrica-linha-producao-placa-operador-galpao-1026` | máquina + operador | manipulador de placas

---

### 3. Fachada — sistema externo a seco (placa cimentícia, Glasroc X, Performa, EIFS, esquadria, casa pronta)

🏆 **fachada-placa-cimenticia-instalacao-andaime-canteiro-739** — 3 operários içando/fixando painel cimentício sobre SF, céu azul profundo e serra: ação, escala e emoção.
🏆 **fachada-steel-frame-comercial-placa-performa-contraventamento-330** — edifício comercial em SF com Performa + contraventamento, céu azul, alta-res: flagship do sistema.
🏆 **fachada-placa-performa-esquina-1309** — esquina de grande edifício comercial em SF com fechamento Performa, escala imponente, leitura ótima em miniatura.
🏆 **fachada-residencia-placa-cimenticia-varanda-serra-297** — casa contemporânea com placa cimentícia aparente e varanda de vidro, serra ao fundo: vitrine de acabamento.
🏆 **fachada-glasroc-placa-steel-frame-andaime-804** — SF de 2 pavimentos em progresso, estrutura protagonista, 2 operários, céu azul (⚠️ recortar logos Placo/Glasroc nas placas).

**Processo / sistema em obra (fechamento)**
- `fachada-placa-performa-steel-frame-andaime-instalacao-819` 🏆 | processo/mão de obra | operário no andaime, montanha + céu
- `fachada-fechamento-glasroc-terreno-1986` 🏆 | montagem/altura | operário com cinto sobre treliças, sem logo terceiro
- `fachada-galpao-montagem-placa-performa-operario-andaime-445` | montagem de fechamento | operário instalando Performa
- `fachada-placa-performa-predio-multiandares-1293` | SF comercial multiandar | estrutura + Performa/cimentícia
- `fachada-placa-performa-steel-frame-edificio-comercial-528` | SF comercial (2 faces) | volume com Performa
- `fachada-placa-cimenticia-montagem-1313` | processo/detalhe | operário aplicando fita/tela na junta
- `fachada-placa-cimenticia-steel-frame-rural-1002` | conceito de sistema | um lado revestido, outro em estrutura
- `fachada-placa-cimenticia-equipe-andaime-361` | equipe/processo | montagem sobre frame de aço, 2 operários
- `fachada-placa-performa-predio-1308` | comercial c/ humano | edifício SF com Performa + operário
- `fachada-placa-performa-manta-termica-1290` | técnico (isolamento) | parede SF + Performa + manta refletiva
- `fachada-operario-massa-placa-cimenticia-tela-eifs-193` | detalhe EIFS | operário aplicando massa sobre tela
- `steel-frame-parede-montante-densglass-performa-833` | detalhe técnico | montantes + placa cimentícia + Performa
- `steel-frame-parede-montante-placa-performa-contraventamento-479` | detalhe técnico | parede fechada com Performa
- `steel-frame-parede-reforco-performa-tubulacao-1527` | técnico/instalações | reforço + passagem de tubulação
- `fachada-tyvek-instalacao-placa-cimenticia-1541` | ⚠️ vedação (operário + placa; recorte fecha no operário)
- `obra-fachada-tyvek-membrana-andaime-edificio-343` | ⚠️ obra vertical SF (Tyvek sem logo legível; cropar fios/carro)
- `steel-frame-residencia-estrutura-tyvek-canteiro-542` | contexto Tyvek | dois pavimentos com Tyvek aplicado
- `steel-frame-residencia-tyvek-dois-pavimentos-rural-1185` | fechamento | Tyvek aplicado, dois pavimentos
- `steel-frame-residencia-entrepiso-montantes-viga-framecad-468` | detalhe técnico | perfil FrameCAD legível + Tyvek

**Obra pronta / prova de resultado (fachada residencial e comercial)**
- `obra-casa-pronta-fachada-cimenticia-montanha-1471` 🏆 | resultado final | casa contemporânea, placa cimentícia + porta pivotante
- `fachada-casa-terrea-terracota-cachorro-1520` 🏆 | casa pronta residencial | térrea finalizada, cachorro, luz quente
- `fachada-placa-cimenticia-junta-aparente-vao-vidro-rural-168` 🏆 | acabamento | pavilhão em cimentícia + vão envidraçado
- `steel-frame-fachada-lateral-avancada-1347` 🏆 | resultado final | fachada residencial com argamassa clara, volumetria moderna
- `steel-frame-estrutura-telhado-1418` | fachada cimentícia moderna | céu azul, arquitetura contemporânea
- `steel-frame-fechamento-cimenticio-fachada-1444` | arquitetura | ⚠️ mato no 1º plano + faixa Tyvek parcial — cropar base
- `fachada-obra-pronta-pintura-externa-varanda-telha-34` 🏆 | prova social | casa terracota finalizada, varanda/paisagismo, sem marca
- `fachada-residencia-terracota-pergolado-rural-1379` | resultado c/ paisagismo | casa terracota com pergolado
- `obra-casa-fachada-amarela-acabada-1275` | ⚠️ residência acabada (tratar contraluz/céu estourado)
- `fachada-casa-terrea-finalizada-jardim-1415` | ⚠️ residência finalizada (céu chapado)
- `fachada-residencia-branca-deck-panoramica-1370` | aspiracional | residência alto padrão branca, deck
- `fachada-residencia-eifs-reboco-branco-varandas-609` | residência EIFS | volume branco e varandas, geometria forte
- `fachada-residencia-janelas-ar-condicionado-1201` | residência finalizada | sobrado com bay windows, esquadrias
- `fachada-residencia-reboco-branco-telha-acabada-632` | fundo c/ espaço p/ texto | quina branca minimalista + céu
- `fachada-reboco-branco-telha-metalica-calha-janelas-223` | residência multifamiliar | sobrado siding + reboco branco
- `steel-frame-residencia-fachada-placa-cimenticia-406` | fachada pronta | casa com cimentícia, céu dramático + serra
- `steel-frame-residencia-cobertura-placa-performa-montanha-1321` | fechamento/cobertura | casa com Performa, serra
- `fachada-comercial-eifs-vidro-panoramica-375` | referência comercial | prédio branco (EIFS + vidro), montanhas
- `fachada-comercial-verde-vidro-1339` | comercial ao entardecer | prédio verde-petróleo, céu crepuscular
- `steel-frame-fachada-comercial-balanco-estrutura-1180` | comercial com balanço | fechamento cimentício visível
- `steel-frame-fachada-placa-performa-predio-comercial-975` | comercial em obra | fechamento (Placa Performa) em escala
- `steel-frame-obra-panoramica-estrutura-fechamento-cimenticia-73` | residencial serrana | casa com cimentício, montanhas
- `steel-frame-panoramica-comercial-cimenticia-serra-320` | residencial (ângulo de 73) | boa luz alternativa
- `steel-frame-obra-sobrado-estrutura-metalica-fechamento-fundacao-93` | residencial | sobrado 2 pavimentos com vista de serra
- `obra-acabamento-pintura-fachada-eifs-vermelha-operario-520` | acabamento / mão de obra | operário em ação, cores fortes
- `obra-condominio-casas-prontas-fachada-1324` | condomínio pronto | fileira de sobrados acabados

**Esquadrias / EIFS / detalhes de acabamento**
- `fachada-detalhe-esquadria-janela-1207` 🏆 | acabamento/esquadria | janela PVC + peitoril + reboco raspado
- `fachada-detalhe-fixacao-esquadria-calco-1203` | ⚠️ detalhe de fixação (leve reflexo no vidro)
- `fachada-eifs-camadas-detalhe-1273` | educativo EIFS | corte-amostra com camadas nítidas
- `fachada-eifs-amostra-tecnica-corte-1018` | educativo EIFS | corte do sistema no piso (logo "sto" fraco, recorte fácil)
- `fachada-eps-eifs-predio-concreto-icamento-745` | painéis EIFS em concreto | grid de painéis, história de produto
- `fachada-eifs-descarga-noturna-munck-1136` | autoridade/logística | descarga noturna com SKYTRAK, atmosfera
- `fachada-comercial-eifs-reboco-tijolo-janela-319` | painel pré-fabricado | painel pronto sobre caminhão
- `steel-frame-entrepiso-laje-viga-painel-escada-litoral-135` (ver estrutura)
- `fachada-reboco-aplicacao-operario-epi-1317` | mão de obra/segurança | operário com EPI aplicando acabamento
- `steel-frame-instalacao-janela-fachada-operario-844` | produto em contexto | instalação de janela com mão-francesa

**Telha shingle (fachada/cobertura acabada)**
- `fachada-cobertura-telha-shingle-impermeabilizacao-equipe-220` 🏆 | processo/equipe | assentamento de shingle sobre manta, passo a passo
- `fachada-telha-shingle-cobertura-instalacao-1175` | shingle (produto+equipe) | instalação em progresso, serra
- `fachada-telha-shingle-instalacao-equipe-1319` | shingle (craftsmanship) | close da instalação, floresta
- `obra-cobertura-telha-shingle-equipe-cumeeira-243` | instalação/equipe | boa energia e paisagem

---

### 4. Drywall — interior (forros, paredes de gesso, juntas, placa verde RU)

🏆 **parede-la-vidro-eletrica-placa-gesso-934** (`drywall-parede-la-vidro-eletrica-placa-gesso-934`) — corte com lã de vidro + elétrica + placa: a foto-aula da anatomia do sistema.
🏆 **drywall-interior-quadro-eletrico-tubulacao-1526** — 4284×5712: estrutura de aço + contraventamento X + hidráulica/elétrica + placa verde. O corte perfeito do sistema.
🏆 **drywall-forro-acustico-perfurado-interior-acabado-74** — forro perfurado acabado, ambiente amplo, luz natural e vista verde: limpo e sofisticado.
🏆 **drywall-forro-perfurado-vitrais-interior-lounge-464** — forro acústico perfurado coferado + vitrais em lounge acabado, sofisticado.
🏆 **drywall-parede-acustica-perfurada-interior-comercial-352** — parede acústica perfurada em corredor comercial, iluminação embutida, área negativa para texto.

**Forro acústico / perfurado / sanca**
- `drywall-forro-acustico-perfurado-936` | resultado final residencial | forro perfurado vs teto preto, contraste
- `drywall-forro-acustico-perfurado-sanca-luminaria-511` | design de forro | caixotão de placas perfuradas + pendente
- `drywall-forro-acustico-sanca-iluminada-1361` | resultado sofisticado | forro perfurado + sanca de LED, parede marinho
- `drywall-forro-acustico-sancas-duplas-1383` | detalhe de textura | close de dois padrões de perfuração
- `drywall-forro-acustico-paineis-decorativos-interior-537` | forro decorativo | grelha metálica + painéis terracota
- `drywall-forro-acabamento-interno-1341` | forro em execução | painel perfurado embutido + sancas
- `drywall-forro-sanca-iluminacao-interior-comercial-248` 🏆-vice | sanca em gesso | teto comercial escalonado, dramático
- `drywall-forro-parede-acustica-perfurada-interior-acabado-71` | post "forro acústico" | ambiente sofisticado + cadeira suspensa
- `drywall-interior-comercial-forro-gesso-sanca-bilheteria-322` | forro gesso + sanca | venue acabada, iluminação
- `drywall-forro-modular-luminaria-interior-539` | forro modular acústico | placa perfurada + luminária
- `drywall-forro-modular-luminaria-interior-comercial-238` | forro modular comercial | grid modular limpo
- `forro-acustico-placa-perfurada-luminaria-interior-205` (`drywall-...-205`) 🏆-vice | forro comercial LED | sanca curva + iluminação linear
- `drywall-placa-perfurada-acustica-forro-914` | forro acústico acabado | painel finalizado com rasgo azul, arquitetônico
- `forro-acustico-luminaria-embutida-604` (`drywall-forro-acustico-luminaria-embutida-604`) | forro modular | placa mineral + luminária embutida
- `forro-sanca-janela-acabamento-376` (`drywall-forro-sanca-janela-acabamento-376`) | sanca + placa verde RU | cenário de montanha
- `drywall-forro-acustico-placa-mineral-559` | textura de placa mineral | composição diagonal com contraste

**Parede / anatomia / tratamento de juntas**
- `drywall-instalacao-hidraulica-operario-tubo-840` 🏆 | instalações embutidas | rough-in hidráulico na parede drywall
- `medicao-vao-porta-1445` (`drywall-medicao-vao-porta-1445`) | execução/precisão | operário medindo vão com trena
- `parede-tratamento-juntas-piso-vinilico-1381` (`drywall-...-1381`) | acabamento | junta tratada + piso vinílico ao fundo
- `tratamento-juntas-fita-massa-parede-1042` (`drywall-tratamento-juntas-fita-massa-parede-1042`) | fase "antes da pintura" | canto de sala limpo, juntas nítidas
- `placas-gesso-montantes-contraventamento-interior-63` (`drywall-placas-gesso-montantes-contraventamento-interior-63`) | estrutura SF + fechamento | montantes + contraventamento + Performa
- `ligacao-perfil-placa-gesso-detalhe-793` (`drywall-ligacao-perfil-placa-gesso-detalhe-793`) | detalhe técnico | close da ligação de perfil de forro
- `drywall-instalacao-acabamento-tratamento-juntas-1411` | processo | operário na escada aplicando massa no teto
- `drywall-instalacao-hidraulica-parede-performa-541` | hidráulica embutida | rough-in limpo sobre montantes + placa
- `drywall-interior-comercial-placa-cimenticia-trelica-476` | estrutura + fechamento | treliça + fechamento + bancada
- `drywall-interior-comercial-placa-performa-aparente-sala-reuniao-127` | Performa aparente/design | sala de reunião acabada
- `drywall-interior-parede-placa-gesso-tratamento-junta-fita-massa-operario-116` | tratamento de juntas | operário com EPI, laje ampla
- `drywall-interior-tratamento-juntas-teto-placa-gesso-244` | tratamento de teto | grid de juntas tratadas
- `drywall-operario-instalacao-placa-gesso-parede-175` | instalação em ação | operário parafusando placas no forro
- `drywall-parede-placa-gesso-interior-equipe-vistoria-54` | equipe/vistoria | dois profissionais uniformizados, laje alta com vista
- `drywall-parede-tratamento-juntas-entrepiso-steel-deck-798` | tratamento em escala | parede longa + laje steel deck
- `drywall-tratamento-juntas-fita-massa-placa-gesso-operario-144` | operário em ação | massa no teto, ângulo baixo dinâmico
- `drywall-tratamento-juntas-massa-parede-operario-208` | segurança/EPI | operário com EPI completo aplicando massa
- `drywall-perfis-forro-clipes-ligacao-611` | detalhe técnico | close de perfis de forro e clipes
- `drywall-pintura-textura-1419` | acabamento/ação | operário de EPI pintando teto com airless
- `drywall-teto-tratamento-juntas-interior-1518` | estrutura + forro | treliças steel deck + forro com juntas
- `drywall-vistoria-fachada-envidracada-1306` 🏆-vice | institucional alto padrão | vistoria em torre corporativa, vista da cidade
- `drywall-steel-frame-montagem-parede-montante-forro-obra-corporativa-157` | steel frame/sistema | partição em laje corporativa
- `drywall-tratamento-juntas-fita-massa-parede-1042` (ver acima)
- `drywall-acabamento-massa-corrida-detalhe-1412` | detalhe de acabamento | mão espatulando massa em peitoril
- `drywall-corredor-interior-forro-equipe-800` | equipe/EPI | equipe caminhando em obra acabada
- `drywall-detalhe-placa-cimenticia-la-rocha-perfil-752` | detalhe técnico | macro de perfil + seção da placa
- `drywall-espatulas-tratamento-junta-massa-929` | still de ferramenta | duas espátulas sobre kraft
- `drywall-esquadria-pvc-vao-espuma-vedacao-detalhe-963` | detalhe esquadria/vedação | fixação + espuma PU
- 🆕 `drywall-parede-instalacao-vao-janela-equipe-fast-7302` 🏆 | **LOCAL, não Drive** — salva em `produtos/fotos-obras/locais/` | instalação/equipe própria | fornecida pelo usuário em 2026-09-09 (orig. `IMG_7302.JPG`, orientação corrigida via EXIF); dois instaladores da equipe Fast (logo vermelho no uniforme) fechando parede de drywall com vão de passagem/janela recortado, placas empilhadas no chão, escada em uso — boa prova de mão de obra própria em ação. Usada no carrossel `dia-12-fgv-construcao-industrializada` (slide 5).

**Isolamento / lã / placa verde (RU) / ambiente acabado**
- `interior-placa-verde-forro-cobertura-732` (`drywall-interior-placa-verde-forro-cobertura-732`) | RU em ambiente | sala em placa verde, juntas prontas
- `parede-placa-verde-ru-forro-interior-228` (`drywall-parede-placa-verde-ru-forro-interior-228`) | RU | ambiente em placa verde + forro tratado
- `isolamento-la-vidro-montante-obra-1167` (`drywall-isolamento-la-vidro-montante-obra-1167`) 🏆 | conforto térmico/acústico | lã entre montantes, treliça, montanha
- `drywall-instalacao-la-vidro-isolamento-forro-steel-frame-204` | isolamento SF | operários instalando lã em telhado
- `drywall-forro-isolamento-la-vidro-dutos-1333` | parede + isolamento | montagem com lã aparente + dutos HVAC
- `drywall-interior-sala-acabada-decorada-780` | resultado final | sala decorada, forro em caixotão, cobogó, vitrais
- `drywall-placa-cimenticia-impermeabilizacao-banheiro-juntas-277` 🏆 | processo/prova | operário impermeabilizando placa cimentícia em banheiro
- `drywall-placa-cimenticia-piso-elevado-interior-acabamento-33` | comercial premium | mármore + parede drywall verde
- `drywall-varanda-parede-forro-massa-litoral-995` | RU / área externa | varanda litorânea, forro verde, palmeiras
- `placas-gesso-empilhadas-estoque-galpao-02` (`drywall-placas-gesso-empilhadas-estoque-galpao-02`) | ⚠️ estoque/logística (etiquetas de terceiro — recortar)
- `drywall-forro-aplicacao-epi-operario-1446` 🏆-vice | mão de obra/segurança | operário Tyvek + respirador com airless

---

### 5. Obra / canteiro / Fast Homes modular (fundação, radier, módulos, logística, condomínios)

🏆 **obra-descarga-modulo-caminhao-munck-897** — módulo volumétrico SF içado por munck, operário amarrando cintas, céu azul: industrialização/modularidade.
🏆 **obra-icamento-modulo-guindaste-munck-laje** (`obra-icamento-modulo-guindaste-munck-laje-27`/`902`) — módulo descendo sobre a fundação: símbolo de VELOCIDADE.
🏆 **obra-banheiro-banheira-janela-vista-montanha-927** — banheiro finalizado, banheira freestanding, mármore + vista: o RESULTADO que vende.
🏆 **obra-estrutura-piso-drywall-acabamento-1417** — vigamento de piso em aço (laje seca) + pergolado + equipe, céu azul (⚠️ cropar balde "Sto" no canto).
🏆 **steel-frame-modulo-pre-fabricado-guindaste-montagem-laje-obra-01** — módulo pré-fabricado içado por guindaste, operários, montanhas: produção em série/modular.

**Transporte / módulos / logística Fast Homes**
- `obra-transporte-modulo-placa-performa-guindaste-1573` 🏆 | obra em dias | içamento do módulo pré-montado, montanhas
- `obra-transporte-modulo-icamento-guindaste-testemunhas-1584` 🏆 | logística/montagem | módulo assentado na laje, guindaste + equipe
- `obra-transporte-modulo-placa-performa-amarracao-1580` | slide de processo | operário amarrando cintas no topo
- `obra-transporte-modulo-drywall-placa-performa-detalhe-1583` | anatomia do módulo | close do SF + placas de vedação + cinta
- `obra-transporte-painel-pronto-caminhao-placa-performa-764` | autoridade industrial | painel pré-montado no caminhão
- `obra-transporte-painel-preformado-placa-performa-1508` | ⚠️ industrialização (cachorro no 1º plano) | painel pré-montado
- `obra-transporte-modulo-detalhe-cinta-fixacao-canto-1585` | detalhe técnico | canto do módulo (aço + lã + placa + cinta)
- `obra-descarga-modulo-caminhao-munck-897` (ver herói) | pré-fabricação
- `obra-descarga-placa-cimenticia-caminhao-andaime-urbano-286` | ⚠️ entrega de placa em obra urbana (fios/andaimes)
- `obra-empilhadeira-painel-steel-frame-descarga-canteiro-44` | pré-fabricação/manuseio | HYSTER (ok); res 1280px
- `obra-descarga-caminhao-munck-perfis-canteiro-664` | ⚠️ logística + fundação (munck PHD ok; terra no 1º plano)
- `obra-logistica-caminhao-modulo-fundacao-serra-312` | transporte casa modular | caminhão longo + serra
- `obra-logistica-caminhao-modulo-fundacao-serra-48` (`obra-logistica-caminhao-modulo-fundacao-serra`) | entrega/modular | caminhão com módulo + cimentícia, serra
- `obra-logistica-descarga-caminhao-carga-kit-operario-149` | ⚠️ entrega do kit (contraluz + lonas soltas)
- `obra-transporte-carga-canteiro-1399` | entrega/kit | caminhão munck com kit, céu de tempestade
- `obra-comercial-canteiro-empilhadeira-descarga-placas-estrutura-metalica-09` | logística/descarga | Skytrak descarregando placas
- `steel-frame-modulo-painel-icamento-munck-993` | contexto rural | treliças contra serra, cavalo ao fundo
- `steel-frame-modulo-painel-piso-trelica-rural-1038` | galpão rural | treliças contra montanhas verdes
- `steel-frame-modulo-box-prefabricado-galpao-trelica-200` | ⚠️ linha de módulos (chão molhado — uso técnico)

**Fundação / radier / baldrame / laje**
- `obra-fundacao-vigas-baldrame-1212` (`obra-fundacao-vigas-baldrame-16`/`1212`) | etapa fundação | grid de baldrame, morro verde, céu azul
- `obra-laje-concreto-radier-fundacao-serra-662` | início da estrutura | radier + guias de aço
- `obra-fundacao-terreno-marcacao-1349` | fundação + barreira de vapor | radier c/ lona
- `obra-fundacao-laje-radier-baldrame-canteiro-rural-41` | radier pronto p/ SF | laje + guia de base + perfis
- `obra-fundacao-baldrame-munck-07` | fundação + entrega | radier + manta + munck PHD (ok)
- `obra-laje-entrepiso-armadura-concreto-steel-frame-43` | laje armada litorânea | tela + painel SF + mar
- `obra-laje-concreto-medicao-equipe-40` | processo/precisão/marca | operário camisa Fast medindo radier
- `obra-laje-concreto-cobertura-litoral-37` | concretagem de laje | mangote como linha condutora + mar
- `obra-laje-steel-deck-armadura-tela-comercial-45` | laje steel deck | steel deck + tela armada, céu dramático
- `obra-fundacao-radier-terreno-14` | etapa de baldrame | layout de baldrame + serra + céu azul
- `obra-fundacao-baldrame-impermeabilizacao-membrana-06` | detalhe impermeabilização | manta refletiva no baldrame
- `obra-laje-entrepiso-placa-cimenticia-litoral-580` | herói de estrutura | treliças de cobertura vistas de baixo, luz dramática
- `steel-frame-laje-fundacao-encosta-1758` | paisagem + fundação | montanhas exuberantes, formas de madeira
- `steel-frame-laje-marcacao-equipe-litoral-703` | arquitetura + paisagem | casa em construção contra serra
- `steel-frame-obra-edificacao-fundacao-armadura-945` | escala/progresso | edificação quase pronta ao entardecer
- `steel-frame-panoramica-entrepiso-fundacao-serra-434` | porte da obra | fundação + estrutura completa, montanhas
- `steel-frame-panoramica-fundacao-paineis-canteiro-rural-1320` | vista aérea | fundação em andamento

**Case / residência pronta / condomínio (Fast Homes)**
- `obra-varanda-decorada-revestimento-pedra-1757` 🏆 | estático premium | pedra + pergolado + rede, céu azul
- `obra-varanda-pedra-acabada-1267` | acabamento premium | varanda em pedra, luz de tarde
- `obra-residencia-sobrado-pronta-reboco-varanda-498` | ⚠️ case residencial (lixeira/cantos — recortar)
- `obra-residencia-rural-pronta-colinas-599` | ⚠️ case + paisagem (sujeito distante)
- `obra-residencia-pronta-piscina-serra-874` | ⚠️ herói de sistema (cimentícia em obra; luz chapada)
- `obra-residencia-cobertura-cimenticia-litoral-696` | ⚠️ cobertura/fechamento | telhado piramidal cimentício
- `obra-residencia-pronta-fachada-pedra-varanda-panoramica-rural-171` 🏆 | acabamento alto padrão | casa em pedra, varanda, colinas (5712px)
- `obra-residencia-pronta-litoral-fachada-jardim-758` 🏆 | alto padrão litoral | casa coral/creme, jardim tropical
- `obra-residencia-pronta-fachada-eifs-vermelha-serra-508` | portfólio residencial | casa terracota, montanha verde
- `obra-residencia-rural-fachada-pronta-1163` | portfólio residencial | terracota, luz quente + cão
- `obra-residencia-pronta-fachada-vermelha-varanda-pergola-rural-224` | portfólio residencial | terracota com pérgola
- `obra-residencia-interior-sala-janelas-vista-843` | interior aspiracional | sala pé-direito duplo, janelas altas, lareira
- `obra-varanda-corredor-pousada-fachada-vermelha-524` | ⚠️ pousada (luz chapada, poste intruso)

**Comercial / corporativo / obra vertical**
- `obra-corporativo-pavimento-vidro-vista-cidade-846` | pavimento corporativo | laje steel deck + vidro, luz dourada
- `obra-andar-comercial-vidro-vista-cidade-1327` | pavimento corporativo | fachada de vidro, boa profundidade
- `obra-galpao-cobertura-trelica-panoramica-1173` | galpão/vão livre | estrutura de cobertura em treliça
- `obra-edificio-fachada-andaime-equipe-litoral-458` | obra vertical + equipe | boa luz, litorâneo
- `obra-edificio-concreto-guindaste-munck-canteiro-718` | ⚠️ estrutura comercial + painel + grua (chão vazio)
- `obra-comercial-fachada-cimenticia-trelicas-drywall-1055` | ⚠️ treliça + cimentícia + drywall (cão/material — cropar)
- `obra-comercial-estrutura-metalica-fachada-cimenticia-guindaste-568` | detalhe fixação | dois operários parafusando placa
- `obra-casa-finalizada-fechamento-cimenticio-pedra-1558` | fechamento + paisagem | parede cinza limpa, céu azul
- `obra-escada-interna-acabada-pintura-1326` | ⚠️ escada interna em balanço (portão no canto)
- `obra-corredor-casa-finalizada-portas-1557` | ⚠️ acabamento interno (plástico nas janelas — cara de obra)
- `steel-frame-loteamento-residencial-vista-aerea-1821` | ⚠️ escala de loteamento (LP/TYPAR legíveis — uso técnico)

---

### 6. Ambiente pronto — lifestyle/decorado (tema mais escasso — reforçar com IA ou sessão nova)

🏆 **steel-frame-estrutura-cobertura-trelica-1563** — cachorro caminhando sob a cobertura pronta, luz entrando pelas treliças, paisagem verde: storytelling emocional raro.
🏆 **obra-banheiro-banheira-janela-vista-montanha-927** (ver Obra) — banheiro finalizado premium.

- `obra-residencia-interior-sala-janelas-vista-843` | lifestyle | sala pé-direito duplo, lareira, serra
- `drywall-interior-sala-acabada-decorada-780` | resultado final | sala decorada, cobogó, vitrais
- `steel-frame-corredor-vigas-trelicadas-1075` | storytelling | cachorro na varanda pronta, emocional
- `sala-estar-decorada-1304` | ⚠️ resultado decorado (foto ótima, mas sem evidência de sistema construtivo)

> Continua o tema mais fraco do acervo. Boa parte do "decorado" que existia era de terceiros (Airbnb/hotel/restaurante — reprovado no lote 22). Para posts aspiracionais de resultado, **complementar com IA** (estética clara da Fast) ou solicitar sessão de foto de imóvel pronto.

---

### 7. Galpões — steel frame industrial/comercial

🏆 **steel-frame-estrutura-trelica-galpao-montagem-1160** — galpão de grande porte em montagem, guindaste amarelo + caminhão vermelho dão escala, céu azul.
🏆 **steel-frame-galpao-cobertura-trelica-espacial-banner-casas-modulares-525** — treliça espacial vista de baixo, quase arquitetônica, banner "Casas Modulares".
🏆 **steel-frame-galpao-estrutura-completa-montanhas-1759** — galpão em ângulo dinâmico com serra verde e céu limpo.
🏆 **obra-galpao-steel-frame-munck-montagem-sol-341** (resgatada) — sol em estrela, silhueta da treliça, operário no topo, munck: capa de campanha.

- `obra-galpao-steel-frame-munck-montagem-sol-26` (`obra-galpao-steel-frame-munck-montagem`) 🏆 | capa industrial | montagem em contraluz com estrela de sol
- `obra-steel-frame-baldrame-montagem-rural-583` 🏆 | capa | galpão em treliça a céu aberto, nuvens dramáticas, operários
- `obra-panoramica-galpao-steel-frame-gabarito-canteiro-353` | capa/estrutura | galpão em treliça, céu azul limpo
- `obra-galpao-comercial-steel-frame-telhado-18` | autoridade/galpão | esqueleto completo de galpão SF
- `obra-galpao-estrutura-metalica-caminhao-munck-19` | industrial/logística | treliça + sombras no piso + munck vermelho
- `obra-galpao-comercial-steel-frame-telhado-584` (resgatada) | autoridade/técnico | esqueleto de aço e treliças legíveis
- `steel-frame-estrutura-trelicas-rural-canteiro-556` 🏆 | abertura de carrossel | treliças empilhadas + galpão + colinas
- `steel-frame-estrutura-completa-galpao-trelica-cobertura-canteiro-28` | galpão industrial | panorâmica com linha de transmissão
- `steel-frame-estrutura-galpao-cobertura-canteiro-754` | galpão industrial | céu azul, torre ao fundo
- `steel-frame-estrutura-galpao-cobertura-montagem-763` | ação dramática | operário em silhueta contra o céu
- `steel-frame-estrutura-galpao-montagem-1215` | ação/escala | empilhadeira + equipe montando
- `steel-frame-estrutura-galpao-trelica-contraventamento-712` | estrutura/capa | céu azul, piso branco polido
- `steel-frame-estrutura-interna-telhado-1391` | interior/cobertura | treliças vistas de dentro
- `steel-frame-estrutura-metalica-cobertura-trelica-galpao-interno-41` | detalhe técnico | textura industrial
- `steel-frame-estrutura-metalica-fachada-1217` | comercial grande porte | guindaste Genie (ok), escala urbana
- `steel-frame-estrutura-metalica-fachada-laje-piso-obra-50` 🏆-vice | composição excelente, colinas, estrutura organizada
- `steel-frame-estrutura-metalica-fachada-placa-performa-galpao-42` | fechamento visível | tratar como Placa Performa
- `steel-frame-estrutura-metalica-galpao-montagem-equipe-canteiro-35` | montagem | dois operários no telhado
- `steel-frame-estrutura-metalica-interior-montantes-vigas-obra-31` | corredor estrutural | linhas de fuga fortes
- `steel-frame-estrutura-montada-trelicas-montantes-345` | bastidores | contêiner ao fundo, uso técnico
- `steel-frame-estrutura-telhado-galpao-1530` | detalhe cobertura | textura industrial, tubulação
- `steel-frame-estrutura-telhado-tubulacao-1529` | detalhe de vigas | textura paralela
- `steel-frame-estrutura-trelica-vertical-estoque-galpao-517` | estoque organizado | perfis etiquetados
- `steel-frame-estrutura-vista-aerea-1231` | aérea comercial | método construtivo e escala
- `steel-frame-fachada-abertura-porta-detalhe-1936` | detalhe abertura | treliças + telhas onduladas
- `steel-frame-fachada-abertura-porta-telhado-1948` | detalhe (mesmo ângulo) | boa nitidez
- `steel-frame-fechamento-placa-performa-pedra-989` | bastidores de fábrica | FrameCAD + perfis organizados
- `steel-frame-galpao-cobertura-fechamento-montagem-514` | detalhe cobertura | manta reflexiva + treliça
- `steel-frame-galpao-estrutura-andaime-amarelo-1766` | montagem | andaime amarelo, serra, céu
- `steel-frame-galpao-estrutura-cobertura-trelica-830` | interior de cobertura | treliça + fechamento metálico
- `steel-frame-galpao-estrutura-completa-externa-1182` | galpão pronto | volumetria clara
- `steel-frame-galpao-estrutura-fechamento-metalico-interior-254` | interior | canto estrutural
- `steel-frame-galpao-estrutura-metalica-trelica-pilares-cobertura-113` | estrutura externa | banner "Casas Modulares"
- `steel-frame-galpao-estrutura-panoramica-1660` | panorâmica externa | operário no topo, caminhão
- `steel-frame-galpao-estrutura-trelica-cobertura-922` | estrutura externa | volumetria, serra
- `steel-frame-galpao-fechamento-performa-construcao-1550` | obra com paisagem | Performa + serra + contraluz
- `steel-frame-galpao-industrial-1300` | equipe em obra | EPI completo, plataforma TRIMAK, Performa
- `steel-frame-galpao-interior-cobertura-fechamento-1926` | detalhe interior | canto estrutural limpo
- `steel-frame-galpao-interior-estrutura-telhado-1551` | interior de cobertura | treliça + máquinas ao fundo
- `steel-frame-galpao-interior-manta-trelica-1866` | detalhe manta/treliça | boa textura
- `steel-frame-galpao-interior-painel-montante-contraventamento-telha-140` | interior estrutural | luz natural
- `steel-frame-galpao-interior-trelica-cobertura-pilar-isolamento-119` | interior diagonal | profundidade
- `steel-frame-galpao-interior-trelica-parede-performa-1188` | interior amplo | galpão espaçoso, Performa
- `steel-frame-galpao-interior-trelica-pilar-1197` | interior amplo | vista de serra pelas janelas
- `steel-frame-galpao-montagem-perfis-estoque-1538` | paisagem + estoque | perfis empilhados, serra
- `steel-frame-galpao-panoramica-concluido-1681` | estrutura concluída | ângulo diagonal dramático
- `steel-frame-galpao-portico-vazio-1843` | abertura de carrossel | pórtico contra céu azul
- `steel-frame-galpao-serra-panoramica-1307` 🏆 | panorâmica | obra comercial/industrial com montanhas
- `steel-frame-galpao-trelica-curva-pe-direito-alto-1035` | interior | pé-direito alto, luz natural
- `steel-frame-galpao-trelica-estrutura-montagem-1195` | estrutura pré-fechamento | colunas azuis + treliças
- `steel-frame-galpao-trelicas-cobertura-interior-1067` | interior industrial | teto iluminado, isolamento
- `steel-frame-galpao-trelicas-vao-laje-concreto-337` | simetria/capa | corredor central, fuga forte
- `steel-frame-portico-galpao-cobertura-trelica-fachada-canteiro-57` | capa institucional | pórtico + banner Nova Metálica (grupo)
- `steel-frame-tesoura-trelica-cobertura-patio-galpao-199` | capa institucional | tesoura em 1º plano, galpão Nova Metálica
- `steel-frame-estrutura-residencia-trelica-937` | interior de galpão residencial | boa luz
- `steel-frame-estrutura-montagem-terreno-1980` 🏆-vice | interior com luz natural entre árvores
- `steel-frame-estrutura-paineis-empilhados-1432` | fachada + telhado pronto | empilhamento organizado
- `steel-frame-estrutura-montante-contraventamento-placa-performa-canteiro-21` | vista de dentro | praça + montanhas
- `steel-frame-galpao-dois-pavimentos-fechamento-1279` | obra comercial 2 pav | tratar como Placa Performa
- `steel-frame-fachada-placa-performa-predio-comercial-975` (ver fachada)
- `steel-frame-fachada-contraventamento-montantes-trelicas-externo-79` | fachada com painéis | Performa na base
- `steel-frame-fachada-comercial-balanco-estrutura-1180` (ver fachada)
- `steel-frame-estrutura-metalica-montada-trelica-viga-montante-obra-110` 🏆-vice | telhado treliçado + serra, luz perfeita
- `steel-frame-estrutura-metalica-obra-dois-pavimentos-canteiro-38` | contexto litorâneo | palmeiras, tela de fechamento
- `steel-frame-estrutura-metalica-residencia-montagem-canteiro-49` | residência em montagem | colinas, céu azul
- `steel-frame-estrutura-metalica-sobrado-comercial-montagem-439` | multipavimento | palmeiras, céu dramático, costeiro
- `steel-frame-estrutura-montada-sobrado-baldrame-litoral-957` | estrutura isolada | colina verde
- `steel-frame-estrutura-montagem-residencia-equipe-1111` | obra dupla | telha vermelha, tropical
- `steel-frame-estrutura-trelica-cobertura-rural-1108` | galpão rural | paisagem serrana
- `steel-frame-estrutura-trelica-abertura-detalhe-1947` | detalhe contraventamento | céu azul, diagonal
- `steel-frame-estrutura-trelica-fachada-detalhe-3-1945` | detalhe treliça/fechamento | enquadramento limpo
- `steel-frame-estrutura-paredes-cobertura-montagem-canteiro-obra-26` | montagem de cobertura | telhado cerâmico, operários
- `steel-frame-galpao-estrutura-completa-montanhas-1759` (ver herói)

---

### 8. Telhados / coberturas — treliças, telha metálica, montagem de cobertura

🏆 **steel-frame-cobertura-trelica-telhado-aerea-894** — treliças em pirâmide vistas de cima, simetria quase abstrata, céu limpo. Hook visual forte.
🏆 **steel-frame-trelica-cobertura-galpao-munck-404** — treliça sendo montada com munck, céu azul intenso, canteiro limpo: produto + processo + escala.
🏆 **trelicas-cobertura-1079** (`steel-frame-trelicas-cobertura-montagem-1079`) — hangar visto de baixo, céu azul profundo, munck: força gráfica.
🏆 **steel-frame-trelica-viga-ligacao-chapa-parafuso-740** — macro de nó estrutural contra céu azul: conteúdo técnico/engenharia.

- `steel-frame-cobertura-trelica-munck-icamento-865` 🏆 | processo/equipe | equipe montando treliça, litorâneo
- `steel-frame-cobertura-entrepiso-interior-obra-405` | interior técnico | estrutura + entrepiso, vista ao fundo
- `steel-frame-cobertura-entrepiso-montagem-serra-495` | aérea de processo | vista entre montanhas, operário na telha
- `steel-frame-cobertura-montagem-serra-1077` | atmosférico | dois operários instalando telha, neblina
- `steel-frame-cobertura-trelica-aerea-extensa-1316` | aérea grande escala | treliças extensas, vale verde
- `steel-frame-cobertura-trelica-contraluz-1624` | textura dramática | treliça em contraluz com sol
- `steel-frame-cobertura-trelica-fechamento-performa-1007` | detalhe técnico Performa | painéis + estrutura, luz natural
- `steel-frame-cobertura-trelica-laje-montagem-operario-47` | aérea litoral | operário instalando laje, mata
- `steel-frame-cobertura-trelica-montagem-equipe-andaime-824` | equipe em ação | 3 operários uniformizados no telhado
- `steel-frame-cobertura-trelica-montagem-munck-1611` | processo de montagem | treliça + munck, céu limpo
- `steel-frame-cobertura-trelica-tesoura-canteiro-rural-186` | aérea processo | treliças + colinas verdes
- `steel-frame-cobertura-trelicas-aerea-entrepiso-residencia-463` | aérea residencial | estrutura completa vista de cima
- `steel-frame-cobertura-trelicas-contraventamento-ceu-428` | dramático/hook | ângulo de baixo com sol entre treliças
- `steel-frame-cobertura-trelicas-munck-galpao-549` | processo com contraluz | pórtico + munck, raios de sol
- `steel-frame-cobertura-trelicas-panoramica-1357` | panorâmica litorânea | estrutura residencial + mar
- `steel-frame-cobertura-trelica-fechamento-parcial-interior-1938` | manta/estrutura | parede amarela dá contraste
- `steel-frame-cobertura-trelicas-panoramica-canteiro-553` | abertura de carrossel | panorâmica aérea de treliças
- `steel-frame-cobertura-viga-trelica-placa-cimenticia-879` | bastidores de fábrica | Lanmax, operários EPI
- `steel-frame-colunas-trelicadas-fileira-lateral-1946` | detalhe de cobertura | composição diagonal
- `trelicas-cobertura-canteiro-540` (`steel-frame-trelicas-cobertura-canteiro-540`) | slide cobertura | vista ascendente + vale verde
- `trelicas-cobertura-1079` (ver herói)
- `steel-frame-trelica-cobertura-galpao-panoramica-1117` | interior técnico | treliças sob manta térmica
- `steel-frame-trelica-cobertura-icamento-munck-560` | processo/canteiro | munck, piso limpo, céu azul
- `steel-frame-trelica-cobertura-montagem-rural-441` | paisagem rural | treliça vista de baixo + montanhas
- `steel-frame-trelica-contraventamento-fechamento-1020` | detalhe técnico | canto de contraventamento
- `steel-frame-trelica-icamento-guindaste-galpao-253` | processo/canteiro | munck amarelo, céu azul
- `steel-frame-trelica-icamento-guindaste-galpao-261` | processo/canteiro | mesma cena, ângulo diferente
- `steel-frame-trelica-metalica-viga-detalhe-estrutura-06` | detalhe técnico | nó estrutural em close, céu azul
- `steel-frame-trelica-montante-membrana-forro-295` | detalhe técnico | treliça + membrana + fechamento
- `steel-frame-trelica-viga-cobertura-tyvek-577` | bastidores de fábrica | máquinas de perfilagem + perfis
- `steel-frame-trelicas-cobertura-detalhe-1178` | detalhe técnico | treliças sob telhado
- `steel-frame-trelicas-cobertura-detalhe-telha-1187` | detalhe técnico | conexões de treliça e telha
- `steel-frame-trelicas-cobertura-galpao-770` | ação/processo | operário em altura, céu azul
- `steel-frame-trelicas-cobertura-galpao-icamento-munck-443` | processo/canteiro | munck, canteiro limpo
- `steel-frame-trelicas-cobertura-galpao-interior-685` | interior grandioso | fechamento corrugado, simetria
- `steel-frame-trelicas-cobertura-interior-galpao-777` | interior grandioso | perspectiva simétrica, nitidez
- `steel-frame-trelicas-cobertura-montagem-munck-681` | processo/canteiro | munck, sombras xadrez
- `steel-frame-trelicas-cobertura-montagem-munck-canteiro-210` | processo/canteiro | munck em ação + operário
- `steel-frame-trelicas-cobertura-subcobertura-galpao-292` | detalhe técnico | membrana de subcobertura
- `steel-frame-trelicas-cobertura-subcobertura-montante-265` | detalhe técnico | boa iluminação pontual
- `steel-frame-trelicas-cobertura-vao-livre-ceu-84` 🏆-vice | perspectiva geométrica contra céu azul
- `steel-frame-trelicas-montagem-telha-metalica-rural-329` | paisagem + segurança | operário com cinto, telha estocada
- `steel-frame-trelicas-pilar-fechamento-metalico-684` | detalhe técnico | conexão de canto, corrugado
- `steel-frame-trelicas-vigas-cobertura-galpao-telha-metalica-163` | detalhe técnico | boa estrutura, luz neutra
- `steel-frame-trelicas-vigas-galpao-595` | ação/segurança | operário com cinto sobre treliça
- `steel-frame-telhado-alvenaria-1301` 🏆-vice | treliças sobre base de alvenaria, montanha dramática
- `steel-frame-telhado-trelicas-aereo-1311` | aérea de cobertura | treliças organizadas, luz de fim de tarde
- `steel-frame-telhado-vista-aerea-estrutura-1519` | aérea urbana | cobertura em contexto residencial
- `steel-frame-telhado-predio-historico-1287` 🏆 | retrofit patrimônio | telhado SF sobre prédio neoclássico (drone)
- `steel-frame-tesouras-telhado-vista-mar-1438` 🏆-vice | vista de mar emoldurada por treliças
- `steel-frame-cobertura-trelica-entrepiso-montante-obra-litoral-167` 🏆 | vista do mar emoldurada pela cobertura, operários
- `cobertura-entrepiso-interior-405` (`steel-frame-cobertura-entrepiso-interior-obra-405`) (ver acima)
- `steel-frame-trelica-cobertura-galpao-interior-1103` | detalhe cobertura | vista interna de treliça + telha
- `steel-frame-galpao-cobertura-manta-fechamento-2-1941` | interior industrial | manta reflexiva
- `steel-frame-galpao-cobertura-manta-interior-1901` | detalhe diagonal | composição limpa
- `steel-frame-galpao-cobertura-trelica-manta-849` | interior de cobertura | treliça + manta
- `steel-frame-isolamento-termico-telhado-1437` | detalhe de produto | manta no beiral, tropical
- `steel-frame-no-estrutural-detalhe-1675` | detalhe/geometria | conexão de treliça contra céu
- `steel-frame-residencia-rural-trelicas-cobertura-592` | estrutura aberta | treliças, montanhas, simetria
- `residencia-rural-trelicas-592` (mesma foto acima) | casa em campo | fechamento = Placa Performa
- `steel-frame-residencia-trelica-contraventamento-rural-823` | estrutura aberta | treliças + montanha com nuvens
- `steel-frame-varanda-vigas-trelicadas-1338` | técnico de cobertura | treliças + fechamento Performa

---

### 9. Montagem / içamento — munck, guindaste, operários em altura, montagem de painéis

🏆 **steel-frame-montagem-cobertura-contraluz-1661** — silhueta de guindaste içando treliça contra o sol, operário em andaime: apelo institucional raro.
🏆 **steel-frame-montagem-telhado-trabalhador-montanha-1522** — operário no topo da treliça, silhueta contra céu azul + nuvens, montanhas: ângulo dramático.
🏆 **steel-frame-montagem-viga-trelica-operario-guindaste-obra-07** — operário caminhando sobre viga a grande altura, braço de guindaste, céu azul: cinematográfica.
🏆 **steel-frame-operario-altura-trelicas-cobertura-1044** — operário em silhueta sobre treliça, céu azul: padrão de ouro do acervo.
🏆 **revisar-concorrente-nova-metalica-montagem-1679** (resgatada) — içamento de treliça a céu aberto, guindaste em ação: processo em movimento.

- `steel-frame-andaime-munck-montagem-1682` | capa/hook de processo | operário em plataforma sob treliça, céu azul
- `steel-frame-canteiro-estrutura-munck-1669` | apoio de canteiro | mesma cena em plano aberto (caminhão + andaime)
- `steel-frame-montagem-cobertura-galpao-munck-andaime-761` 🏆 | escala industrial | treliça vista de baixo, simetria
- `steel-frame-montagem-andaimes-1315` | mezanino em construção | andaimes amarelos, múltiplos níveis
- `steel-frame-montagem-arco-empilhadeira-1282` | ação de montagem | arco estrutural com empilhadeira
- `steel-frame-montagem-cobertura-equipe-litoral-682` | ação tropical | operários entre palmeiras
- `steel-frame-montagem-entrepiso-laje-seca-marcacao-equipe-162` | ação/detalhe | marcação de painel, tropical
- `steel-frame-montagem-equipe-litoral-1144` | ação de montagem | equipe erguendo parede, palmeiras
- `steel-frame-montador-tesoura-cobertura-1981` | ação/storytelling | montador instalando tesoura, EPI
- `steel-frame-montagem-equipe-litoral-trelica-1047` | capa litoral | dois operários emoldurando vista de praia
- `steel-frame-montagem-estrutura-telhado-1403` | detalhe de cobertura | dois operários nas treliças
- `steel-frame-montagem-estrutura-vista-mar-equipe-1524` | lifestyle litorâneo | operários com vista de mar
- `steel-frame-montagem-guindaste-painel-icamento-obra-37` | bastidores/escala | painel içado por guindaste
- `steel-frame-montagem-operario-estrutura-escada-750` | ação/dinamismo | aérea de operário subindo treliças
- `steel-frame-montagem-paineis-equipe-litoral-861` | lifestyle tropical | equipe erguendo painel, palmeiras
- `steel-frame-montagem-painel-equipe-obra-900` | montagem tropical | painel posicionado, luz quente
- `steel-frame-montagem-painel-equipe-residencial-1113` | montagem residencial | piso limpo (cimentícia), boa luz
- `steel-frame-montagem-painel-estrutura-canteiro-rural-1006` | escala/rural | estruturas na serra, operário
- `steel-frame-montagem-painel-laje-operario-litoral-300` | ação técnica | operário parafusando, tropical
- `steel-frame-montagem-painel-parede-equipe-litoral-839` | ação de equipe | painel erguido por grupo
- `steel-frame-montagem-paredes-canteiro-litoral-235` | escala/paisagem | vista panorâmica ampla na serra
- `montagem-paredes-235` (mesma foto) | montagem
- `steel-frame-montagem-reforco-performa-equipe-1540` | detalhe de reforço | dois operários no topo, rural
- `steel-frame-montagem-residencia-litoral-baldrame-324` | lifestyle tropical | baldrame + estrutura, palmeiras
- `steel-frame-montagem-telhado-reforco-performa-1533` | detalhe técnico | reforço de telhado, serra
- `steel-frame-montagem-trabalhadores-1302` | escala de obra | estrutura quase completa, operários no andaime
- `steel-frame-montagem-trelica-cobertura-operario-andaime-152` | industrial | operário montando treliça (Nova Metálica, grupo)
- `steel-frame-montagem-trelica-munck-1640` | escala industrial | munck erguendo treliça
- `steel-frame-montagem-trelica-munck-caminhao-fabrica-323` | bastidores | operário no topo, munck em ação
- `steel-frame-montagem-trelica-operario-canteiro-829` 🏆-vice | operário ajustando treliça, casas na serra
- `steel-frame-montagem-trelica-trabalhador-altura-1671` | ação a céu aberto | operário caminhando sobre treliça
- `trabalhador-altura-1671` (mesma) | abertura "obra em andamento"
- `steel-frame-montagem-vale-1297` 🏆-vice | estrutura extensa emoldurada por vale verde
- `steel-frame-montante-hidraulica-tubulacao-placa-gesso-572` 🏆-vice | aérea de toda a cobertura treliçada sobre colinas
- `steel-frame-montantes-painel-contraventamento-trelica-interior-126` | interior técnico | canto simétrico, vista de mar
- `icamento-trelica-munck-990` (`steel-frame-icamento-trelica-munck-montagem-990`) | ação/montagem | operário guiando treliça no içamento
- `steel-frame-icamento-trelica-cobertura-munck-guindaste-galpao-158` | montagem | guindaste erguendo treliça
- `trelica-cobertura-icamento-munck-560` (`steel-frame-trelica-cobertura-icamento-munck-560`) (ver telhados)
- `steel-frame-icamento-munck-modulo-painel-la-rural-280` 🏆-vice | painel com lã içado por munck, rural
- `steel-frame-galpao-trelica-cobertura-guindaste-canteiro-129` | ação de montagem | contraluz dramático, munck erguendo treliça
- `steel-frame-galpao-trelica-cobertura-pilar-operario-altura-147` | ângulo dramático | operário na treliça em altura
- `steel-frame-galpao-trelica-guindaste-vermelho-1827` | montagem/simetria | grade de treliça, caminhão vermelho
- `steel-frame-galpao-trelica-munck-operario-600` | ação/altura | operário subindo treliça, banner (Nova Metálica)
- `steel-frame-galpao-trelica-munck-vermelho-1831` | interior geométrico | grade de treliças + caminhão vermelho
- `steel-frame-galpao-trelica-pilar-montagem-fachada-188` | fachada industrial | branding Nova Metálica (grupo)
- `steel-frame-galpao-trelica-trabalhador-altura-1837` | ação em altura | operário caminhando sobre treliça
- `steel-frame-galpao-trelicas-cobertura-fachada-nova-metalica-675` | fachada + ação | contraluz com sol, branding (grupo)
- `steel-frame-galpao-trelicas-contraventamento-rural-422` | detalhe + paisagem | contraventamento X + morros verdes
- `steel-frame-galpao-trelicas-descarga-munck-653` | logística de obra | descarga de treliça com guindaste
- `steel-frame-galpao-trelicas-pilar-cobertura-679` | ângulo técnico | vista de baixo, manta de isolamento
- `steel-frame-galpao-trelicas-vigas-operario-326` | ação em altura | operário na treliça
- `steel-frame-galpao-trelica-cobertura-montantes-laje-450` | estrutura em construção | montantes + treliça
- `steel-frame-galpao-icamento-trelica-cobertura-munck-139` | içamento | munck erguendo treliça, céu limpo
- `steel-frame-galpao-icamento-trelica-munck-canteiro-856` | içamento | banner Nova Metálica (grupo), operário no topo
- `steel-frame-galpao-montagem-trelica-munck-comercial-828` | içamento comercial | simetria, munck ao fundo
- `steel-frame-galpao-montante-trelica-subcobertura-574` | detalhe técnico | conexão de montante + mão de operário
- `steel-frame-galpao-trelica-cobertura-equipe-casas-modulares-263` | bastidores | equipe montando cobertura (grupo)
- `steel-frame-portico-trabalhador-altura-1844` | ação/altura | operário em treliça vista de baixo, corda de segurança
- `steel-frame-plataforma-munck-fixacao-1674` | ação em altura | operário em plataforma elevatória, céu azul
- `steel-frame-trabalhador-cabo-icamento-1678` 🏆-vice | operário em treliça com cabo de içamento
- `steel-frame-trabalhador-corda-cobertura-1683` | ação/altura | operário com corda de segurança
- `steel-frame-trabalhador-parafusadeira-altura-1680` | ação/altura | diagonal forte, operário com parafusadeira
- `steel-frame-trelica-cobertura-galpao-guindaste-caminhao-montagem-48` | processo | guindaste içando treliça + caminhão
- `steel-frame-trelica-montagem-operario-andaime-ceu-azul-59` | ação/processo | operário na plataforma, munck ao fundo
- `steel-frame-trelica-trabalhador-closeup-1838` | ação/segurança | operário com cinto sobre a treliça
- `steel-frame-trelica-trabalhador-galpao-alto-1874` | ação/segurança | ângulo dramático, céu azul
- `steel-frame-trelica-trabalhador-guindaste-amarelo-1851` | ação/processo | operário em andaime + munck
- `steel-frame-trelica-trabalhador-obra-externa-1863` | ação/segurança | operário caminhando sobre treliça
- `steel-frame-trelica-trabalhador-vertical-1841` | ação/segurança | operário apoiado na estrutura
- `steel-frame-trelica-trabalhador-vale-montanhas-1937` 🏆 | operário com cinto sobre treliça, vale e terraços verdes
- `steel-frame-trelica-trabalhador-guindaste-amarelo-1851` (ver acima)
- `steel-frame-trelica-canteiro-1266` | entrepiso estruturado | vale verde, operários pequenos
- `steel-frame-portico-galpao-cobertura-trelica-fachada-canteiro-57` (ver galpões)
- `steel-frame-panoramica-estrutura-trelicas-paredes-rural-213` 🏆 | drone: treliças + paredes emolduradas por montanhas
- `steel-frame-panoramica-casas-cobertura-montagem-1100` 🏆-vice | aérea com skyline urbano, operário no telhado
- `steel-frame-operario-montagem-viga-trelica-altura-192` 🏆-vice | operário + treliça + céu (padrão de ouro)
- `steel-frame-operario-entrepiso-vigas-montagem-canteiro-88` | lifestyle tropical | operário com vigas, palmeiras
- `steel-frame-paineis-entrepiso-montagem-galpao-equipe-264` | bastidores de fábrica | equipe montando painel
- `steel-frame-paineis-montagem-canteiro-475` | montagem de parede | frame bem definido
- `steel-frame-painel-laje-montagem-galpao-equipe-fabricacao-39` | bastidores de fábrica | equipe conferindo painel
- `steel-frame-painel-montagem-equipe-litoral-700` | detalhe de fábrica | perfis galvanizados na bancada
- `steel-frame-painel-parede-performa-rural-702` | ação/instalação | operário manuseando Placa Performa
- `steel-frame-painel-performa-manta-instalacao-1458` | ação/instalação | operário instalando manta isolante
- `steel-frame-parafusar-placa-cimenticia-piso-laje-seca-289` | detalhe de instalação | operário parafusando cimentícia
- `steel-frame-parede-montagem-equipe-canteiro-1456` | trabalho em equipe | montagem de parede, tropical
- `steel-frame-perfil-montagem-laje-canteiro-1450` | ação de montagem | operários montando perfis de laje
- `steel-frame-piso-montagem-perfil-vao-1454` | ação/instalação | operário montando perfis de piso, tropical
- `steel-frame-equipe-epi-membrana-vedacao-1283` | ação/instalação | equipe de EPI instalando membrana
- `steel-frame-equipe-fechamento-andaime-rural-1014` | ação em altura | equipe em andaime instalando fechamento
- `steel-frame-equipe-instalacao-piso-canteiro-1465` | lifestyle/equipe | camisetas da marca, tropical
- `steel-frame-equipe-montagem-painel-trena-litoral-189` 🏆 (histórico) | ação/medição | equipe medindo painel com trena, tropical
- `equipe-painel-trena-189` (mesma foto)
- `steel-frame-equipe-montagem-painel-viga-trelicada-canteiro-87` | ação de montagem | operários instalando painel
- `steel-frame-equipe-painel-trelica-litoral-1019` | ação/instalação | operário instalando painel, tropical
- `steel-frame-residencia-montagem-trelica-rural-869` 🏆 | panorâmica: residência quase fechada + estrutura, cordilheira
- `steel-frame-residencia-montagem-baldrame-litoral-487` | montagem tropical | palmeiras, baldrame, operários
- `residencia-baldrame-487` (mesma) | casa em steel frame | esqueleto LSF sobre baldrame
- `steel-frame-residencia-montagem-laje-litoral-serra-505` | montagem sobre laje | serra terraceada
- `steel-frame-residencia-montagem-litoral-serra-652` 🏆-vice | estrutura isolada contra montanha, céu impecável
- `steel-frame-residencia-montagem-painel-trelica-rural-812` | processo de montagem | operários em ação, serra
- `steel-frame-operario-entrepiso-88` (`operario-entrepiso-88`) 🏆 (histórico) | hero humano/ação | operário posicionando vigas de entrepiso
- `steel-frame-montagem-piso-inicio-obra-1431` | ⚠️ lifestyle de praia (camisa "Cama na Praia" — recortar texto)
- `galpao-trelica-cobertura-equipe-263` (`steel-frame-galpao-trelica-cobertura-equipe-casas-modulares-263`) 🏆 (histórico) | interior do galpão, treliças, equipe no andaime

---

### 10. Instalações — elétrica, hidráulica embutida, isolamento térmico/acústico

🏆 **drywall-interior-la-de-vidro-cobertura-metalica-trelica-715** — estrutura de aço + treliça + telha + lã de vidro entre montantes, céu azul: conta o sistema inteiro.
🏆 **steel-frame-interior-instalacoes-hidraulicas-1761** — tubulações PEX vermelha/azul com Tyvek ao fundo, boa composição de cores.

- `steel-frame-hidraulica-pvc-tyvek-montantes-616` | detalhe técnico | tubulação PVC/cobre em montantes, Tyvek
- `steel-frame-instalacao-eletrica-caixa-montante-eletroduto-954` | detalhe técnico | caixa elétrica com eletrodutos coloridos
- `steel-frame-instalacao-eletrica-caixa-perfil-aco-260` | detalhe técnico | caixa amarela em perfil de aço
- `steel-frame-instalacao-eletrica-eletroduto-montante-333` | visão geral técnica | eletrodutos amarelos pelo teto
- `steel-frame-instalacao-eletrica-isolamento-tyvek-1152` | detalhe técnico | corredor com Tyvek + eletroduto laranja
- `steel-frame-instalacao-hidraulica-embutida-1443` | detalhe minimalista | tubo PVC embutido, composição limpa
- `steel-frame-instalacao-hidraulica-embutida-montante-membrana-285` | detalhe técnico | cobre/PVC + membrana
- `steel-frame-instalacao-hidraulica-registro-isolamento-1509` | detalhe técnico | registro de cobre + isolamento
- `steel-frame-instalacao-isolamento-eletrica-1755` | detalhe técnico | manta no forro + eletrodutos amarelos
- `steel-frame-interior-instalacao-eletrica-quadro-eletrodutos-677` | detalhe técnico | quadro elétrico + eletrodutos
- `steel-frame-interior-montantes-contraventamento-hidraulica-234` | detalhe hidráulica | estrutura organizada, vegetação
- `steel-frame-interior-tubulacao-hidraulica-pvc-1765` | detalhe técnico | macro de tubulação PVC, educativo
- `instalacao-hidraulica-operario-tubo-840` (ver drywall) | prova do maior argumento do drywall
- `steel-frame-impermeabilizacao-area-molhada-1420` | processo técnico | dois operários aplicando impermeabilizante
- `steel-frame-area-molhada-impermeabilizacao-1441` | detalhe técnico | impermeabilização de área molhada
- `steel-frame-ligacao-tyvek-isolamento-detalhe-1156` | detalhe técnico | membrana + isolamento, tropical
- `steel-frame-interior-isolamento-la-vidro-porta-1539` | ⚠️ técnica (lã + Performa; cropar detritos)
- `steel-frame-montante-tyvek-eletroduto-instalacao-197` | ⚠️ detalhe elétrico (Tyvek; uso técnico)
- `steel-frame-montantes-furos-passagem-tubo-606` | ⚠️ técnico (montantes com passagem de tubo)
- `interior-la-de-vidro-cobertura-metalica-trelica-715` (ver herói)
- `drywall-isolamento-la-vidro-montante-obra-1167` (ver drywall) | conforto térmico/acústico
- `steel-frame-estrutura-tyvek-contraventamento-1440` | ⚠️ interior com cobertura exposta (faixa Tyvek — recortar)
- `steel-frame-residencia-painel-montante-contraventamento-310` | contraventamento + instalações | fiação embutida visível
- `steel-frame-fechamento-la-vidro-performa-gesso-trelica-318` | fechamento técnico | lã + Performa sendo instalados, operário

---

## ⚠️ Ressalvas de marca (conferir SEMPRE antes de publicar)

### Marcas do PRÓPRIO Ecossistema Fast — NÃO recortar (reforçam autoridade)
- **Nova Metálica** — siderúrgica interna do grupo. Banners "Nova Metálica", "Galpões em Steel Frame", "Casas Modulares", murais MISSÃO/VISÃO/VALORES **podem aparecer no quadro sem recorte**. Fotos com esses banners são usáveis normalmente.
- **Steel F Design** — braço de projetos do grupo. Selo em pranchas de projeto é do grupo (ainda que pranchas de projeto sejam, em geral, reprovadas por falta de valor de design, não pela marca).

### Marcas de MÁQUINA — aceitáveis / favoráveis (autoridade industrial)
- **FrameCAD**, **Metalso / Metalso Limeira / Metasol**, **Lanmax**, **Gyptech**, **TRIMAK/Genie** (plataformas), **SKYTRAK/HYSTER/PHD** (empilhadeiras/munck). Podem aparecer legíveis.

### Marcas de TERCEIRO — recortar/editar (nunca em peça institucional)
- **Placo / Saint-Gobain / British Gypsum / Rigips / Gyproc** (fabricantes de placa de gesso)
- **Glasroc / DensGlass / GP (Georgia-Pacific)** — quando aparece o **logo impresso** na placa. Obs.: o produto Glasroc X é adotado pela Fast para fachada, mas o **logotipo do fabricante** no quadro deve ser recortado.
- **Sto / StoTherm / StoPanel / Jerseypanel** (EIFS/argamassa)
- **Tyvek / DuPont / Typar / LP TechShield / LP Building Products / OSB** (membranas e OSB de terceiro)
- **USG Securock**, **Brasilit** (fita/impermeabilização), **Metalatex** (tinta), **ISOVER/Knauf/Sonex/OWA/INTACO-Drymix/FibaTape/ArgaMont/Fortlev** (insumos/caixa d'água)

> **Regra de recorte:** logo lateral/pequeno → recorte fecha o problema. Logo cobrindo a placa/parede inteira → não há recorte viável (foto reprovada). Antes de publicar qualquer foto de fachada/fechamento, ampliar e conferir se sobrou texto de fabricante legível.

### Confirmar propriedade antes de usar como "nossa fábrica/obra"
- Linhas industriais de **placa de gesso** com etiqueta "visita"/Gyptech (lotes 07, 13) parecem **planta de fornecedor**, não fábrica própria da Fast.
- Alguns canteiros de **estrutura metálica pesada (perfis I) / alvenaria** (lotes 18, 25) podem ser obra de GC terceiro, não steel frame leve da Fast.
- Conjunto de prédios com **StoPanel/Trico Lift** e sinalização em inglês (lote 16) parece **visita a obra nos EUA**.

---

## ⚠️ Regras de conteúdo (steel frame / fechamento)

- Painéis com miolo tipo OSB → referir **sempre** conforme o contexto: **uso interno** (parede/divisória) → **"Placa Performa"**; **uso externo/fachada** → **"Glasroc X"**. Nunca escrever "OSB".
- **Nunca atribuir função estrutural ao fechamento** (placa cimentícia, gesso, Performa, Glasroc): no Steel Frame a integridade é da **estrutura de aço** — o fechamento é **vedação**.

---

## ⛔ Pendências de download (12 arquivos — NÃO recuperáveis pelo MCP do Drive)

**Causa raiz confirmada (jul/2026):** o `download_file_content` do MCP do Drive tem **teto de payload de ~2,85 MB por arquivo**. As panorâmicas do acervo têm 6,5–10,9 MB → estouram esse teto e retornam "session expired" (não é problema de lote nem de sessão: `get_file_metadata` funciona nos 14, provando que a conexão está viva). **Baixar um por vez NÃO resolve** — foi testado. Para recuperar estas fotos é preciso uma rota fora do MCP: (a) baixar manualmente do Drive e colocar numa pasta local, ou (b) reduzir/comprimir a resolução na origem (≤2,5 MB) e então o MCP baixa. As 2 que "baixaram" na tentativa eram apenas miniaturas Picasa 120×160 (lixo, reprovadas por resolução).

**Panorâmicas / arquivos grandes (12) — várias são candidatas fortes a herói:**
- `obra-canteiro-steel-frame-edificio-fundacao-montanhas-32` (lote 18)
- `obra-canteiro-steel-frame-edificio-piscina-fundacao-panoramica-51` (lote 18)
- `obra-panoramica-canteiro-steel-frame-fundacao-armacao-283` (lote 20)
- `obra-panoramica-steel-frame-residencia-baldrame-rural-1004` (lote 20)
- `steel-frame-obra-painel-montanha-1081` (lote 31) — candidata a herói
- `steel-frame-panoramica-montagem-canteiro-litoral-242` (lote 31) — candidata a herói
- `steel-frame-panoramica-montagem-estrutura-canteiro-418` (lote 31) — candidata a herói
- `steel-frame-obra-panoramica-montanhas-2-1959` (lote 31)
- `steel-frame-paineis-contraventamento-baldrame-litoral-885` (lote 31)
- `steel-frame-panoramica-obra-dois-pavimentos-fundacao-montanha-1193` (lote 31)
- `revisar-arquivo-muito-grande-nao-baixado-1184` (lote 21 — acima do limite de 10 MB do Drive)
- `steel-frame-casa-estrutura-montanhas-1917` (lote 23 — session expired, 2 tentativas)

**Base64 corrompido na reconstrução (2):**
- `steel-frame-escada-estrutura-metalica-perfis-interior-obra-11` (lote 25)
- `steel-frame-tyvek-eletrica-conduite-interior-1121` (lote 33)

---

## Notas de uso

- Acervo cru: espere muita foto "aceitável" ou ruim — a curadoria é o filtro. Mesmo com ~71% de aproveitamento, muitas exigem recorte.
- **Baixa resolução** (~627–836px) serrilha em canvas 1080×1350 — só para thumbnail/story pequeno.
- HEIC não renderiza em HTML — converter para JPG/PNG antes de usar; aplicar orientação EXIF.
- Fotos com pessoas identificáveis: conferir autorização de imagem antes de publicar.
- Nomes com prefixo `revisar-` ou `revisar-concorrente-` = rótulo antigo (errado, no caso de Nova Metálica/Steel F Design). Ao usar no conteúdo, referir a foto pelo nome sem esse prefixo.
