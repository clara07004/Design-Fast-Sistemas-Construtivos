# Aprovação — 18/08/2026 · Piso vinílico autocolante (Arkhé Easy)

**Gancho aprovado:** "Piso novo. Sem cola, sem sujeira."
**Substitui:** post de "perfis e acessórios de fixação" que estava no calendário original pra 18/08.
**Origem da imagem:** páginas/recortes do catálogo digital Arkhé fornecido pelo usuário — não IA, não Drive.

## Descoberta de produto (2026-08-11)
O usuário pediu um post sobre "piso vinílico autocolante" que não existia em `produtos/pisos-vinilicos.md`. Investigação encontrou: as linhas Ruffino documentadas (Sofisticato/Nobile/Bravo) são todas coladas ou clicadas, nenhuma autocolante. O usuário esclareceu que a linha autocolante existe sob outro nome (Arkhé Decor) e forneceu o catálogo pra documentar. Produto e specs adicionados em `produtos/pisos-vinilicos.md` antes de qualquer conteúdo ser produzido.

## Bugs corrigidos durante a produção
1. **Slide 3 (comparação tradicional x Easy):** primeira tentativa usou a página inteira do catálogo (fundo preto + logo) como full-bleed, o que colidiu com o texto quando o conteúdo foi centralizado verticalmente. Corrigido recortando só o logo (sem o resto da página preta) e fixando como elemento pequeno na base, texto livre acima. Também corrigido um problema de "espaço morto" (conteúdo colado no topo, muito vazio embaixo) centralizando verticalmente.
2. **Slides 4 e 5 (cores):** os recortes do catálogo (painéis Teak/Ash) são widescreen (1191x842), bem mais largos que o canvas do Instagram (1080x1350, retrato). `object-fit:cover` com posição central cortou o nome da cor e o final da medida, que ficam do lado direito da imagem original. Corrigido trocando `object-position` de `50%` pra `100%` (prioriza manter o lado direito visível, perdendo um pouco do lado esquerdo em vez do direito). Perda aceitável: parte do texto "Residencial Moderado" fica cortada à esquerda, mas nome da cor, código e dimensão completa ficam legíveis.

**Para a próxima vez:** ao reaproveitar imagens de catálogo de fabricante (não geradas por nós), sempre checar a proporção da imagem-fonte antes de aplicar `object-fit:cover` — catálogos em PDF costumam ter painéis widescreen que não cabem bem no canvas 4:5 do Instagram sem recorte cuidadoso do lado que importa.

## Ajuste 2 (2026-08-11) — remover todo texto embutido das fotos de catálogo
Regra nova pro projeto: **sempre que usar foto de catálogo de fabricante, recortar fora qualquer texto/marca embutido na própria imagem** (nome de produto, código, specs, watermark de logo) e recriar essa informação com a tipografia da marca no HTML por cima. Reaplicado em 3 pontos:
- Slide 1: removida marca d'água "arkhé DECOR" do canto inferior direito da foto de capa.
- Slides 4 e 5: removidos os textos "Teak A30020"/"Ash A30021" + specs que vinham embutidos no painel do catálogo; specs recriadas em HTML (nome da cor, código, classe de uso, dimensão).
- **Bug repetido:** ao recriar o texto em HTML sobre a área de canvas escuro (fora da foto), usei cor de texto escura (#191A1A) por padrão de novo — mesmo erro do slide 3 do carrossel de 13/08 (texto escuro sobre fundo escuro, invisível). Corrigido pra branco/cinza claro. **Padrão a fixar:** toda vez que o texto for renderizado sobre a cor de fundo `#191A1A` do canvas (não sobre a foto), o texto tem que ser branco ou cinza claro, nunca a cor escura padrão de título.

## Ajuste 3 (2026-08-11) — slide 3 trocado por imagem fornecida pelo usuário
Substituída a comparação tradicional x Easy por uma ilustração fornecida pelo usuário (`autocolante.png`): régua de vinílico com o canto dobrado mostrando o verso autocolante (fita preta) e seta indicando o ponto. Mesma regra de texto embutido aplicada: removido o texto original da imagem ("Autocolante" + dimensões), recriado em HTML com tipografia da marca, fundo `#1F232B` (cor exata do fundo da imagem, pra emenda sem costura visível).

**Ajuste fino de enquadramento:** primeira tentativa cortou a imagem alto demais e perdeu a ponta dobrada (o próprio argumento visual do slide). Segunda tentativa manteve a ponta mas ela encostava no texto do título. Usuário pediu layout mais simples: texto no topo (área vazia da imagem), imagem completa (sem cortes) no fundo do slide inteiro — mantém inclusive o texto original "Autocolante"/"Dimensões" da própria imagem, que não colide com o texto nosso porque ocupam áreas opostas do canvas (nosso no topo, o da imagem embutido perto da dobra, no terço inferior).

## O que evitar (piso vinílico autocolante / linha Arkhé)
- Não chamar as linhas Ruffino tradicionais (Sofisticato/Nobile/Bravo) de autocolantes.
- Não estender garantia de 10 anos das linhas Ruffino pra linha Arkhé (não documentada no catálogo Arkhé).
- Não afirmar cores além de Teak (A30020) e Ash (A30021) sem conferir catálogo completo.
