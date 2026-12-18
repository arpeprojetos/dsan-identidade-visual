# Identidade Visual & Design System — DSAN · ARPE

Repositório oficial de **Identidade Visual, Arquitetura de Marca e Design Tokens** da **Diretoria de Saneamento (DSAN)** da **Agência de Regulação de Pernambuco (ARPE)**.

---

## 1. Arquitetura Institucional e de Produtos

### Hierarquia Organizacional (DSAN · ARPE)
A identidade institucional adota **marca única para a DSAN** endossada pela **ARPE**, com **assinaturas tipográficas modulares** para a Coordenadoria e as Gerências (sem sub-logos ou cores fragmentadas por unidade):

- **DSAN · ARPE** — Diretoria de Saneamento
  - **DSAN · CSAN** — Coordenadoria de Saneamento *(coordena as gerências da diretoria)*
    - **DSAN · GEDI** — Gerência de Desenvolvimento e Informações Estratégicas
    - **DSAN · GERU** — Gerência de Água e Esgoto Rural
    - **DSAN · GFIS** — Gerência de Fiscalização
    - **DSAN · GEOP** — Gerência de Operações

### Família de Soluções Digitais (*Branded House*)
Cada solução possui um **ícone geométrico próprio** construído sobre o mesmo grid de `48×48` do símbolo da DSAN, acompanhado de wordmark em `Geist`, chancela `DSAN · ARPE` na barra superior institucional e crédito técnico `Desenvolvido por GEDI · DSAN` no rodapé:

| Solução | Papel no Ecossistema | Status |
| :--- | :--- | :--- |
| **GeoSAN** | Plataforma de consulta e visualização geográfica de sistemas de saneamento *(antigo buscARPE)* | Em produção |
| **InspeSAN** | Aplicação de vistoria técnica em campo e inventário dos bens reversíveis *(rebranding do Inventory)* | Em evolução |
| **Indicadores** | Painéis executivos e operacionais de monitoramento regulatório | Em consolidação |
| **Hub DSAN** | Portal centralizador futuro de aplicações, automações e dashboards da diretoria | Planejado |

---

## 2. Estrutura deste Repositório

```text
dsan-identidade-visual/
├── index.html                        # Brandbook Web Interativo + Vitrine UI + Provas Reais
├── styles/
│   └── brandbook.css                 # Estilos do portal, componentes e provas (tela + print A4)
├── scripts/
│   └── brandbook.js                  # Interatividade: abas, cópia de tokens, comparador e print PDF
├── tokens/
│   ├── tokens.css                    # Variáveis CSS oficiais (institucional, UI, semântico e print)
│   └── tailwind.preset.js            # Preset Tailwind CSS compartilhável entre os repositórios
└── assets/
    └── svg/
        ├── dsan-symbol-color.svg     # Símbolo DSAN oficial (dupla de azuis)
        ├── dsan-symbol-mono-dark.svg # Símbolo DSAN P&B positivo (validação monocromática)
        ├── dsan-symbol-mono-light.svg# Símbolo DSAN P&B negativo (para fundos escuros)
        ├── dsan-logo-horizontal.svg  # Assinatura principal horizontal (DSAN · ARPE)
        ├── dsan-logo-negative.svg    # Assinatura horizontal negativa (sobre Azul Marinho)
        ├── dsan-logo-vertical.svg    # Assinatura vertical centrada
        ├── units/                    # Assinaturas padronizadas das 5 unidades
        │   ├── dsan-csan.svg
        │   ├── dsan-gedi.svg
        │   ├── dsan-geru.svg
        │   ├── dsan-gfis.svg
        │   └── dsan-geop.svg
        └── products/                 # Ícones irmãos (48x48) + assinaturas dos produtos
            ├── icon-geosan.svg
            ├── icon-inspesan.svg
            ├── icon-indicadores.svg
            ├── icon-hub-dsan.svg
            ├── lockup-geosan.svg
            ├── lockup-inspesan.svg
            ├── lockup-indicadores.svg
            └── lockup-hub-dsan.svg
```

---

## 3. Como Visualizar e Utilizar

1. **Brandbook Interativo:** Abra o arquivo `index.html` diretamente no navegador (ou sirva a pasta localmente) para explorar o manual completo, copiar códigos de cor/tokens com um clique, alternar fundos dos logotipos e inspecionar as **3 Provas Reais** (*Redesign do InspeSAN*, *App Shell GeoSAN/Indicadores/Hub* e *Relatório Técnico PDF A4*).
2. **Integração nos Projetos (Next.js / React / Tailwind):**
   - Copie `tokens/tokens.css` para o `globals.css` (ou importe-o antes das camadas de componentes). Os tokens atuais do **GeoSAN** (`--brand`, `--brand-deep`, `--saa`, `--ses`) já possuem aliases retrocompatíveis.
   - Adicione `tokens/tailwind.preset.js` em `presets: [require('./tailwind.preset.js')]` no `tailwind.config` de cada aplicação.
   - Utilize os arquivos `.svg` de `assets/svg/products/` no App Shell (`56px`, fundo `--dsan-navy-950`) e favicon/PWA.
