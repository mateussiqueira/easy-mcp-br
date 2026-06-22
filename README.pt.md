# easy-mcp-br 🧠🇧🇷

**Second brain para MCPs brasileiros e globais no opencode. Baixo custo de tokens porque você só ativa o que precisa.**

## Arquitetura

```
┌─────────────────────────────────────────────────┐
│                    Usuário                        │
│  opencode (chat) │ terminal │ cliente MCP         │
└──────┬──────┬──────┬──────┬──────────────────────┘
       │      │      │      │
  ┌────┘  ┌───┘  ┌──┘   ┌──┘
  │       │      │      │
  ▼       ▼      ▼      ▼
┌────┐ ┌────┐ ┌────┐ ┌──────┐
│CLI │ │MCP │ │Plugin│ │Skill │
│12  │ │Serv│ │4     │ │system│
│cmd │ │5 t │ │tools │ │      │
└─┬──┘ └────┘ └──────┘ └──────┘
  │
  ▼
┌─────────────────────────────────┐
│         Second Brain             │
│  brain/reference.md  (1 lin/MCP)│
│  brain/SKILL.md      (regras)   │
│  brain/token-budget.md (custos) │
└─────────────────────────────────┘
  │
  ▼
┌─────────────────────────────────┐
│        Catálogo de Serviços      │
│ 108 serviços · 115 MCPs · 20 gps│
│  Pagamento │ Fiscal │ Logística  │
│  Comunicação │ CRM │ Dados BR    │
│  Banking │ E-commerce │ Infra    │
│  Desenv │ Busca │ DBs           │
│  Produtiv │ Cloud │ Monitor     │
│  Browser │ IA/ML │ Segurança    │
│  Web3 │ Utilidades               │
└─────────────────────────────────┘
```

## ⚡ Instalação

```bash
# npm direto (recomendado)
npx easy-mcp-br init

# npm global
npm install -g easy-mcp-br

# Homebrew (macOS)
brew install mateussiqueira/tap/easy-mcp-br

# APT (Debian/Ubuntu)
sudo apt install easy-mcp-br

# Script direto (sem npm)
curl -sL https://raw.githubusercontent.com/mateussiqueira/easy-mcp-br/main/scripts/install.sh | bash
```

## Por que isso existe

**O problema**: Cada MCP carregado adiciona tokens a cada turno de conversa. Carregar 10 MCPs pode custar **10–32× mais** que usar ferramentas CLI diretamente. A maioria dos gerenciadores ou carrega tudo (explosão de tokens) ou exige edição manual de config (DX ruim).

**A solução**: Uma abordagem de second brain inspirada por [Context7](https://github.com/context7/context7) (54k★), [getmcp](https://getmcp.com) (19 apps), [MCPHub](https://github.com/Jeamee/MCPHub) (2k★), [superpowers](https://github.com/obra/superpowers) (234k★) e [mcp-hub](https://github.com/tevops/mcp-hub) (494★):

### O que aprendemos com os líderes

| Projeto | Insight-chave | Aplicado como |
|---------|---------------|---------------|
| **Context7** (54k★) | Ativação on-demand — nunca carregue o que não usa | `brain/reference.md`: 1 linha por MCP, ative só quando precisar |
| **getmcp** (19 apps) | Auto-detect, merge-only, dry-run | `--dry-run`, merge-only, `doctor` |
| **MCPHub** (2k★) | Agrupar servidores por domínio | 10 grupos com custo estimado de tokens |
| **superpowers** (234k★) | Plugin + skills + tipos estritos | Plugin + MCP server + Skill em três camadas |
| **Playwright MCP** (30k★) | Conjuntos focados de ferramentas | Cada serviço tem `tokenCost` preciso |
| **mcp-manager** | Version management tipo Homebrew | `update --apply`, `doctor` |
| **mcp-hub** (494★) | Catálogo central, multi-plataforma | `list` + `search` + `info`, brew/apt/npm/curl |

### Três modos de interação

| Modo | O que faz | Melhor para |
|------|-----------|-------------|
| **CLI** (`easy-mcp-br <cmd>`) | 12 comandos: init, add, use, flow, list, search, brain, budget, doctor, update | Terminal, scripts |
| **Plugin** (`.opencode/plugins/easy-mcp-br.js`) | 4 ferramentas de gestão MCP dentro do chat opencode | Usuários de chat |
| **MCP Server** (`mcp-server/`) | 5 ferramentas: list, search, info, config, budget | Clientes MCP |
| **Skill** (`skill("easy-mcp-br")`) | Second brain completo carregado como skill | Máximo contexto |

## 📦 Catálogo — 108 serviços, 115 MCPs, 20 grupos

| Grupo | Custo | `easy-mcp-br use <grupo>` |
|-------|-------|--------------------------|
| 🇧🇷 Dados BR | 🟢 ~600t | `viacep`, `brasilapi`, `ibge`, `mcpbrasil` |
| 🔎 Search | 🟢 ~1.800t | `bravesearch`, `exa`, `perplexity`, `tavily`, `serper`, `duckduckgo`, `jina`, `algolia` |
| 🛠️ Dev | 🟡 ~2.000t | `github`, `postgres`, `redis`, `filesystem`, `apitracker` |
| 📱 Comunicação | 🟡 ~2.400t | `twilio`, `zapi`, `evolutionapi`, `slack` |
| 🤝 CRM & Suporte | 🟡 ~3.000t | `rdstation`, `piperun`, `zendesk` |
| 📦 Logística | 🟡 ~1.200t | `correios`, `melhoreenvio` |
| 📄 Fiscal/ERP | 🟡 ~3.000t | `nuvemfiscal`, `focusnfe`, `omie`, `contaazul`, `bling`, `tinyerp`, `nfeio`, `mcpfiscalbrasil` |
| 🏦 Banking | 🟡 ~1.800t | `starkbank`, `bancointer`, `contasimples`, `pixbcb`, `openfinance`, `nubank`, `itau`, `santander`, `bradesco`, `caixa`, `bb`, `btg`, `c6`, `sicoob` |
| 💳 Pagamento | 🔴 ~9.200t | `stripe`, `mercadopago`, `pagseguro`, `asaas`, `abacatepay`, `iugu`, `zoop`, `pagarme`, `stone`, `cielo`, `getnet`, `efi`, `celcoin` |
| 🛒 E-commerce | 🔴 ~3.600t | `vtex`, `shopee`, `mercadolivre`, `nuvemshop` |
| 🗄️ Databases | 🟡 ~4.200t | `supabase`, `neon`, `mysql`, `mongodb`, `clickhouse`, `duckdb`, `sqlite`, `airtable`, `qdrant`, `weaviate`, `pinecone` |
| 📋 Produtividade | 🟡 ~2.400t | `notion`, `linear`, `asana`, `trello`, `todoist`, `obsidian`, `googleworkspace` |
| ☁️ Infraestrutura | 🔴 ~12.600t | `hostinger` (7 MCPs), `cloudflare`, `aws`, `vercel`, `firebase` |
| 📊 Monitoramento | 🟡 ~1.800t | `sentry`, `datadog`, `grafana`, `betterstack`, `checkly` |
| 🌐 Navegador | 🟡 ~2.400t | `playwright`, `puppeteer`, `firecrawl`, `browserbase` |
| 🤖 IA/ML | 🟡 ~3.600t | `openai`, `deepseek`, `context7` |
| 🔒 Segurança | 🟢 ~600t | `shodan`, `hibp`, `virustotal` |
| 🪙 Web3/Crypto | 🟢 ~1.200t | `coingecko`, `ccxt`, `etherscan` |
| 🧰 Utilitários | 🟢 ~400t | `time`, `wikipedia`, `arxiv`, `openmeteo` |

> ⚠️ **Ativar TUDO** = ~57.200 tokens. **Recomendado**: mantenha abaixo de 3.000t.

## Filosofia de custo de tokens

Cada serviço tem um `tokenCost` baseado no número de ferramentas MCP que expõe:

| Custo | Por MCP | Tools | Exemplos |
|-------|---------|-------|----------|
| 🟢 **Baixo** | ~200t | 1–10 ferramentas | AbacatePay, BrasilAPI, IBGE, ViaCEP, Filesystem |
| 🟡 **Médio** | ~600t | 10–20 ferramentas | Stripe, Asaas, GitHub, Correios, Bling, Zendesk |
| 🔴 **Alto** | ~1800t | 20+ ferramentas ou multi-MCP | Mercado Pago, PagSeguro, VTEX, PipeRun, Hostinger |

Workflows combinam MCPs de diferentes grupos para tarefas específicas:

```bash
easy-mcp-br flow ecommerce-br   # VTEX + Correios + AbacatePay + Z-API
easy-mcp-br flow payment-br      # Mercado Pago + Asaas + AbacatePay
easy-mcp-br flow dev-full        # GitHub + PostgreSQL + Redis + Filesystem
easy-mcp-br flow infra-br        # Hostinger (todos 7 MCPs)
easy-mcp-br flow fiscal-br       # Nuvem Fiscal + Omie + Bling
```

## 🔬 Fundamentos Científicos — Por que Second Brain + Contexto Pequeno Funciona

easy-mcp-br não é só inspirado em ferramentas de dev — é fundamentado em pesquisas revisadas por pares nas áreas de ciência cognitiva, psicologia e PLN.

### 1. Tese da Mente Estendida (Clark & Chalmers, 1998)

> *"O ambiente desempenha um papel ativo na condução de processos cognitivos. Crenças podem ser constituídas parcialmente por características do ambiente."*

A teoria da mente estendida argumenta que a cognição não para no crânio. Um caderno, smartphone ou arquivo de referência pode fazer parte da sua mente. O `brain/reference.md` do easy-mcp-br é sua memória estendida — o modelo *sabe* sem *carregar*.

**Citação**: Clark, A. & Chalmers, D. (1998). *The Extended Mind*. Analysis, 58(1), 7–19.

### 2. Limites da Memória de Trabalho (Cowan, 2001)

> *"Um limite central de capacidade médio de cerca de quatro chunks é implicado."*

Humanos só conseguem reter ~4 chunks na memória de trabalho. LLMs têm restrições análogas — atenção é um recurso finito. Carregar 20+ MCPs satura a "memória de trabalho" do modelo. easy-mcp-br mantém o contexto ativo pequeno (<3.000 tokens), respeitando este gargalo cognitivo fundamental.

**Citação**: Cowan, N. (2001). *The magical number 4 in short-term memory*. Behavioral and Brain Sciences, 24(1), 87–114.

### 3. Lost in the Middle — LLMs Degradam com Contextos Longos (Liu et al., 2024, TACL)

> *"O desempenho de modelos de linguagem degrada significativamente ao mudar a posição da informação relevante. O desempenho é maior quando a informação está no início ou fim do contexto, e degrada no meio."*

Este é o **artigo-chave** por trás da arquitetura do easy-mcp-br. Carregar muitos MCPs cria um system prompt longo — e o modelo *perde* suas instruções mais importantes no meio. Mantendo o conjunto de MCPs ativos pequeno, evitamos a queda em forma de U.

**Citação**: Liu, N. F. et al. (2024). *Lost in the Middle: How Language Models Use Long Contexts*. Transactions of the ACL, 12, 157–173.

### 4. Viés de Atenção Posicional em LLMs (Hsieh et al., 2024, ACL)

> *"LLMs exibem um viés de atenção em forma de U onde tokens no início e fim recebem mais atenção, independentemente de relevância."*

Isso confirma que mesmo modelos de fronteira como GPT-4 e Claude 3 têm viés posicional. O second brain do easy-mcp-br coloca conhecimento crítico nas bordas do prompt (reference.md no início, MCPs ativos no fim), explorando este viés em vez de combatê-lo.

**Citação**: Hsieh, C.-Y. et al. (2024). *Found in the middle: Calibrating Positional Attention Bias*. Findings of ACL 2024.

### 5. Teoria da Carga Cognitiva (Sweller, 1988)

> *"Esquemas reduzem a carga na memória de trabalho porque, embora haja um número limitado de elementos que podem ser mantidos, um esquema constitui apenas um elemento."*

Cada grupo MCP (pagamento, fiscal, infra) é um *esquema* — um elemento conceitual que agrupa muitas ferramentas. O modelo carrega a "uma linha" do esquema no second brain, depois ativa o esquema completo (grupo) só quando necessário.

**Citação**: Sweller, J. (1988). *Cognitive load during problem solving: Effects on learning*. Cognitive Science, 12(2), 257–285.

### 6. Codificação Paralela de Contexto (Yen et al., 2024, ACL)

> *"Modelos de contexto longo degeneram com contextos recuperados. Um pequeno encoder processando entradas longas em chunks permite que o decoder congelado utilize contextos adicionais via atenção cruzada."*

Pesquisa moderna em RAG confirma que modelos de contexto longo *degeneram* com muito contexto recuperado. A solução: processar só o necessário. O second brain do easy-mcp-br age como um "pequeno encoder" — o modelo lê a referência (400t), depois recupera (ativa) só o grupo MCP relevante.

**Citação**: Yen, H., Gao, T., & Chen, D. (2024). *Long-Context Language Modeling with Parallel Context Encoding*. Proceedings of ACL 2024.

### 7. Construindo um Segundo Cérebro (Forte, 2022)

> *"Um Segundo Cérebro — um repositório digital externo e centralizado para o que você aprende — expande nossa memória e intelecto usando ferramentas modernas."*

O método CODE de Tiago Forte (Capturar, Organizar, Destilar, Expressar) inspirou diretamente a arquitetura deste projeto:
- **Capturar**: Catálogo de serviços com 108 serviços
- **Organizar**: 20 grupos por domínio com custos em tokens
- **Destilar**: `brain/reference.md` — 1 linha por MCP, ~400 tokens
- **Expressar**: Ativação on-demand via `easy-mcp-br use <grupo>`

**Citação**: Forte, T. (2022). *Building a Second Brain*. Atria Books.

### Resumo

| Problema | Paper | Solução easy-mcp-br |
|----------|-------|---------------------|
| Contexto longo degrada LLM | Lost in the Middle (Liu'24) | Manter MCPs ativos < 3.000t |
| Memória de trabalho é limitada | Cowan (2001) | Carregar esquemas (grupos), não ferramentas individuais |
| Atenção tem viés posicional | Hsieh et al. (2024) | Brain nas bordas do prompt |
| Muito contexto recuperado prejudica RAG | Yen et al. (2024) | Ativar grupos on-demand |
| Cognição se estende além do cérebro | Clark & Chalmers (1998) | brain/reference.md como memória externa |
| Esquemas reduzem carga cognitiva | Sweller (1988) | Agrupar MCPs por domínio |
| Sistemas externos expandem memória | Forte (2022) | Second brain = método CODE |

## Comandos

| Comando | Descrição | Econômico? |
|---------|-----------|------------|
| `init` | Setup interativo com tabela de custos | ✅ Mostra orçamento antes de escrever |
| `add <id>` | Adicionar serviço | ✅ Dry-run: `--dry-run` |
| `use <grupo>` | Ativar grupo inteiro | ✅ Ativação em lote |
| `flow <nome>` | Ativar workflow | ✅ Combinação otimizada |
| `remove <id>` | Remover serviço | ✅ |
| `list` | Catálogo por grupo com custo | ✅ Coluna de orçamento |
| `info <id>` | Detalhes completos | ✅ Custo em tokens visível |
| `search <termo>` | Buscar por nome, descrição, tags | ✅ Sem ativação |
| `brain` | Gerar brain + skill + budget | ✅ Gera reference.md |
| `budget` | Relatório de tokens | ✅ |
| `doctor` | Diagnóstico + segurança | ✅ Detecta vulnerabilidades |
| `update` | Verificar versão | ✅ |
| `--dry-run` | Preview de qualquer comando | ✅ Nunca altera config |

## Como o second brain economiza tokens

```
Tradicional:      [Carregar 41 MCPs] ────────→ ~39.400 tokens por turno
                    ↓
Second brain:     [Ler reference.md] ──────→ ~400 tokens
                    ↓
                  [Precisa de Stripe?] ─────→ Pergunta ao usuário
                    ↓
                  [Ativar pagamento] ───────→ ~9.200 tokens (só quando precisa)
                    ↓
                  [Desativar] ──────────────→ Volta pra ~400 tokens
```

1. Modelo lê `brain/reference.md` (1 linha por MCP, ~45 linhas) — **~400 tokens**
2. Sabe que cada serviço existe sem nenhum MCP ativo
3. Quando uma tarefa exige MCP, pergunta: *"Preciso do Stripe. Permite?"*
4. Você ativa só o grupo necessário: `easy-mcp-br use pagamento`
5. Terminou? Remova grupos não usados: `easy-mcp-br remove stripe`

## Hardening de segurança

Baseado no RCE disclosure de Abril/2026 em todos SDKs MCP e práticas do ecossistema:

| Risco | Mitigação |
|-------|-----------|
| RCE em SDKs MCP | Instale apenas de **fontes oficiais**: `@codespar`, `@modelcontextprotocol`, `@stripe/mcp`, `@twilio-alpha/mcp`, repositórios GitHub verificados |
| Exposição de chave API | Use **chaves restritas** (só leitura possível). Cada serviço mostra exatamente qual env var configurar |
| Execução local | MCPs rodam como **processos não privilegiados**. `doctor` avisa sobre caminhos suspeitos |
| Sequestro de dependências | `doctor` verifica `npm audit`. Fixe versões em produção |
| Vazamento de tokens | Second brain nunca envia chaves API para o modelo. Keys ficam no `opencode.jsonc` |

**Dica**: Use tokens específicos por ambiente. Sufixo `_TEST` ou `_SANDBOX` no nome da env var é boa prática.

## Doctor

```bash
easy-mcp-br doctor
```

Verifica:
- Config opencode existe e é JSONC válido
- Quais MCPs estão ativos
- Custo total estimado de tokens
- Fonte de cada MCP ativo (confiável?)
- npm e Node.js disponíveis
- Integridade dos brain files
- Auditoria de segurança

## Search

```bash
easy-mcp-br search pix         # Serviços de pagamento com Pix
easy-mcp-br search nfe         # Serviços fiscais com NF-e
easy-mcp-br search erp         # Serviços ERP
easy-mcp-br search whatsapp    # Comunicação
```

## 🧪 Contribuindo

Veja [CONTRIBUTING.pt.md](CONTRIBUTING.pt.md) para adicionar novos serviços, diretrizes de custo e checklist de PR.

## 📄 Licença

MIT — veja [LICENSE](LICENSE).

---

**🧠 easy-mcp-br** — *Second brain para MCPs. Não é um gerenciador. Uma camada de produtividade consciente de tokens.*
