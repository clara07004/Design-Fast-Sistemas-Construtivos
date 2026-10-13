# Briefing — Post #01 do calendário de agosto/2026
**Data de publicação:** 04/08/2026 (terça-feira)
**Origem no calendário:** `conteudo/calendarios/2026-08/calendario-detalhado.md`, post principal #01

## Metadados
- **Empresa:** Fast Sistemas Construtivos
- **Plataforma:** Instagram
- **Formato:** Carrossel pequeno (6 slides) — ajustado a partir do formato original do calendário (Estático), a pedido do usuário, pra gerar mais curiosidade e engajamento
- **Pilar:** Placas/Drywall (não é Steel Frame)
- **Objetivo:** Venda (herdado do calendário) — executado com estrutura de curiosidade progressiva, fechando em CTA de especificação/loja
- **Skill de geração:** `/carrossel-unity`
- **Origem da imagem:** Foto real do Drive (3 fotos aprovadas, ver curadoria abaixo)

## Gancho
"Banheiro em drywall? Existe placa pra isso." — pergunta que abre um mistério de 6 slides, resolvido devagar.

## Lógica dos slides

| Slide | Função | Texto | Foto |
|---|---|---|---|
| 1 — Capa | Gancho + swipe | "Banheiro em drywall? Existe placa pra isso." + pill "Arrasta ▶" | `img-slide01.jpg` (plano aberto do banheiro em obra) |
| 2 — Mito | Nomeação do problema | "Muita gente pensa que toda placa de drywall é igual. Isso é o que mais gera erro de especificação." | `img-slide02.jpg` (crop com branco + verde lado a lado) |
| 3 — Revelação | Virada visual | "A cor já entrega: essa aqui é verde." | `img-slide03.jpg` (parede inteira em RU verde) |
| 4 — Explicação | Educação | "Placa RU 13 (Placo): feita pra ambientes de umidade média a forte, como banheiro, cozinha e lavanderia. A placa comum (ST) não entra nesses espaços." | `img-slide04.jpg` (mesmo banheiro, outro enquadramento) |
| 5 — Engajamento | Pergunta pra comentário | "Você já ouviu alguém dizer que drywall não pode em banheiro? Conta aqui embaixo." | `img-slide05.jpg` (mesmo banheiro, crop com operário ao fundo) |
| 6 — CTA | Fecho | Modelo pronto, sem texto próprio | `cta-educativo (2).png` (copiado como está) |

**CTA escolhido:** `cta-educativo (2).png` — dúvida de especificação técnica → fale com especialista. Justificativa: o post nasce de uma dúvida de especificação (qual placa usar em qual ambiente), não de campanha/franquia/institucional — esse é o modelo que encaixa.

## Copy de apoio (legenda, rascunho pra `/legenda-para-carrossel`)
> Drywall em banheiro existe. Só não é a placa comum.
> A Placa RU (verde) é feita pra ambientes de umidade média a forte: banheiro, cozinha, lavanderia.
> Especificação errada compromete a durabilidade do sistema.
> Você já ouviu alguém dizer que drywall não pode em banheiro? Conta aqui embaixo. 👇

*(Checklist aplicado: zero travessão, zero fórmula de contraste tipo IA — ver `.claude/memory/feedback_copy_natural_evitar_formula.md`.)*

## Dado técnico permitido
Placa RU 13 (Placo), verde, 1,20×1,80 m, indicada para ambientes de umidade média a forte (banheiro, cozinha, lavanderia) — classificação do fabricante em `produtos/sistema-drywall.md`. **Não existe valor numérico de absorção de água documentado para a RU** — não citar percentual (diferente do Glasroc X, que tem <5% documentado para fachada).

## Curadoria de imagem (Drive — Fotos de Obra)
Buscadas e baixadas 5 candidatas reais (`banheiro`, `placa-verde`, `ru-forro`, `838`). Vistas de verdade antes de decidir:

**Reprovadas:**
- `obra-banheiro-banheira-janela-vista-montanha-927` — banheiro finalizado bonito, mas não mostra nenhuma placa/sistema; fora do propósito educativo deste post específico (guardar pra post futuro de "resultado premium").
- `drywall-parede-placa-verde-ru-228` — a cor não lê como verde na iluminação da foto (fica bege/creme); enfraquece o argumento visual "a cor já entrega".

**Aprovadas (3 fotos, mesma obra real):**
- `drywall-banheiro-placa-verde-bancada-pedra-838` 🏆 — banheiro em obra com placa branca (comum) e placa verde (RU) lado a lado na mesma parede, bancada de mármore preto, vaso instalado. Prova visual mais forte do post.
- `drywall-banheiro-placa-verde-acabamento-1363` — mesmo banheiro, plano mais aberto, operário ao fundo.
- `drywall-interior-placa-verde-forro-cobertura-732` — ambiente diferente, parede inteira em RU verde, reforça a cor em escala maior. (Arquivo original HEIC, convertido para JPG com orientação EXIF corrigida.)

As fotos 838 e 1363 são reaproveitadas em dois slides cada, com enquadramento/crop diferente por slide (nunca a mesma composição repetida), conforme a regra de ritmo do carrossel.

## Hashtags (Instagram)
#drywall #placaRU #construcaoaseco #reforma #banheiro #steelframe #fastsistemasconstrutivos #obraseca #especificacaotecnica

## Próximo passo
Acionar `/carrossel-unity` para montar os HTMLs (usando as imagens já salvas em `instagram/img-slideXX.jpg`) e renderizar o PNG final.
