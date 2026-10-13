# CTA's — modelos prontos de slide final de carrossel

Pasta referenciada em [CLAUDE.md](../CLAUDE.md) — todo carrossel usa, como último slide, um dos 5 modelos abaixo **copiado como está, sem editar** (1080×1350). Ainda faltam ser adicionados aqui:

- `cta-branding.png` — institucional/autoridade/ecossistema
- `cta-educativo.png` — educacional sobre Steel Frame/Drywall (fale com especialista)
- `cta-educativo (2).png` — educacional de especificação técnica
- `cta-franquia.png` — abastecimento/cobertura nacional (comente sua cidade)
- `cta-franquia (2).png` — franquia/investimento

A escolha do modelo em cada carrossel é feita pelo `/carrossel-unity` conforme o tema do conteúdo (ver regra "CTA sempre definido pelo conteúdo" no CLAUDE.md).

**Atenção ao `.gitignore`:** o repositório ignora `*.png` por padrão (arquivos gerados pesados). Como estes 5 PNGs são templates-fonte reutilizados em todo carrossel (não output gerado), quando forem adicionados aqui será preciso uma exceção no `.gitignore` (mesmo padrão já usado para `marca/logos/*.png`) para que fiquem versionados.
