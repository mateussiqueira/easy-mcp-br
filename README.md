# easy-mcp-br 🧠🇧🇷

**Second brain for Brazilian and global MCPs in opencode. Low token cost because you only activate what you need.**

## Architecture

```
┌─────────────────────────────────────────────────┐
│                   User                           │
│  opencode (chat) │ terminal │ MCP client         │
└──────┬──────┬──────┬──────┬──────────────────────┘
       │      │      │      │
  ┌────┘  ┌───┘  ┌──┘   ┌──┘
  │       │      │      │
  ▼       ▼      ▼      ▼
┌────┐ ┌────┐ ┌────┐ ┌──────┐
│CLI │ │MCP │ │Plugin│ │Skill │
│12  │ │Svr │ │4     │ │system│
│cmd │ │5 t │ │tools │ │      │
└─┬──┘ └────┘ └──────┘ └──────┘
  │
  ▼
┌─────────────────────────────────┐
│        Second Brain              │
│  brain/reference.md  (1 lin/MCP)│
│  brain/SKILL.md      (rules)    │
│  brain/token-budget.md (costs)  │
└─────────────────────────────────┘
  │
  ▼
┌─────────────────────────────────┐
│        Service Catalog           │
│ 108 services · 115 MCPs · 20 gps│
│  Pagamento │ Fiscal │ Logística  │
│  Comunicação │ CRM │ Dados BR    │
│  Banking │ E-commerce │ Infra    │
│  Desenv │ Busca │ DBs           │
│  Produtiv │ Cloud │ Monitor     │
│  Browser │ IA/ML │ Segurança    │
│  Web3 │ Utilidades               │
└─────────────────────────────────┘
```

## ⚡ Installation

```bash
# npm on-the-fly (recommended)
npx easy-mcp-br init

# npm global
npm install -g easy-mcp-br

# Homebrew (macOS)
brew install mateussiqueira/tap/easy-mcp-br

# APT (Debian/Ubuntu)
sudo apt install easy-mcp-br

# Direct (no npm needed)
curl -sL https://raw.githubusercontent.com/mateussiqueira/easy-mcp-br/main/scripts/install.sh | bash
```

## Why this exists

**The problem**: Each MCP you load adds tokens to every conversation turn. Loading 10 MCPs can cost **10–32× more** than using CLI tools directly. Most MCP managers either load everything (token explosion) or require manual config editing (bad DX).

**The solution**: A second brain approach inspired by [Context7](https://github.com/context7/context7) (54k★), [getmcp](https://getmcp.com) (19 apps), [MCPHub](https://github.com/Jeamee/MCPHub) (2k★), [superpowers](https://github.com/obra/superpowers) (234k★), and [mcp-hub](https://github.com/tevops/mcp-hub) (494★):

### What we learned from the leaders

| Project | Key insight | Applied as |
|---------|------------|------------|
| **Context7** (54k★) | On-demand activation — never load what you don't use | `brain/reference.md`: 1 line per MCP, activate only when needed |
| **getmcp** (19 apps) | Auto-detect, merge-only config, dry-run preview | `--dry-run`, merge-only writes, `doctor` command |
| **MCPHub** (2k★) | Group servers by domain, search by keywords | 10 groups with estimated token cost per group |
| **superpowers** (234k★) | Plugin system + composable skills + strict typing | Plugin + MCP server + Skill three-layer architecture |
| **Playwright MCP** (30k★) | Focused tool sets — don't bundle unrelated features | Each service has precise `tokenCost: 'baixo'/'medio'/'alto'` |
| **mcp-manager** | Version management like Homebrew | `update --apply`, version checks, `doctor` diagnostics |
| **mcp-hub** (494★) | Central catalog, multi-platform install | `list` + `search` + `info` commands, brew/apt/npm/curl install |

### Three interaction modes

| Mode | What | Best for |
|------|------|----------|
| **CLI** (`easy-mcp-br <cmd>`) | 12 commands: init, add, use, flow, list, search, brain, budget, doctor, update | Terminal users, scripting |
| **Plugin** (`.opencode/plugins/easy-mcp-br.js`) | 4 MCP management tools inside opencode chat | Chat-first users |
| **MCP Server** (`mcp-server/`) | 5 tools: list, search, info, config, budget | MCP clients, composability |
| **Skill** (`skill("easy-mcp-br")`) | Full second brain loaded as opencode skill | Max context for the model |

## 📦 Catalog — 108 services, 115 MCP packages, 20 groups

| Group | Cost | `easy-mcp-br use <group>` |
|-------|------|--------------------------|
| 🇧🇷 BR Data | 🟢 ~600t | `viacep`, `brasilapi`, `ibge`, `mcpbrasil` |
| 🔎 Search | 🟢 ~1,800t | `bravesearch`, `exa`, `perplexity`, `tavily`, `serper`, `duckduckgo`, `jina`, `algolia` |
| 🛠️ Dev | 🟡 ~2,000t | `github`, `postgres`, `redis`, `filesystem`, `apitracker` |
| 📱 Communication | 🟡 ~2,400t | `twilio`, `zapi`, `evolutionapi`, `slack` |
| 🤝 CRM & Support | 🟡 ~3,000t | `rdstation`, `piperun`, `zendesk` |
| 📦 Logistics | 🟡 ~1,200t | `correios`, `melhoreenvio` |
| 📄 Tax/ERP | 🟡 ~3,000t | `nuvemfiscal`, `focusnfe`, `omie`, `contaazul`, `bling`, `tinyerp`, `nfeio`, `mcpfiscalbrasil` |
| 🏦 Banking | 🟡 ~1,800t | `starkbank`, `bancointer`, `contasimples`, `pixbcb`, `openfinance`, `nubank`, `itau`, `santander`, `bradesco`, `caixa`, `bb`, `btg`, `c6`, `sicoob` |
| 💳 Payments | 🔴 ~9,200t | `stripe`, `mercadopago`, `pagseguro`, `asaas`, `abacatepay`, `iugu`, `zoop`, `pagarme`, `stone`, `cielo`, `getnet`, `efi`, `celcoin` |
| 🛒 E-commerce | 🔴 ~3,600t | `vtex`, `shopee`, `mercadolivre`, `nuvemshop` |
| 🗄️ Databases | 🟡 ~4,200t | `supabase`, `neon`, `mysql`, `mongodb`, `clickhouse`, `duckdb`, `sqlite`, `airtable`, `qdrant`, `weaviate`, `pinecone` |
| 📋 Productivity | 🟡 ~2,400t | `notion`, `linear`, `asana`, `trello`, `todoist`, `obsidian`, `googleworkspace` |
| ☁️ Infrastructure | 🔴 ~12,600t | `hostinger` (7 MCPs), `cloudflare`, `aws`, `vercel`, `firebase` |
| 📊 Monitoring | 🟡 ~1,800t | `sentry`, `datadog`, `grafana`, `betterstack`, `checkly` |
| 🌐 Browser | 🟡 ~2,400t | `playwright`, `puppeteer`, `firecrawl`, `browserbase` |
| 🤖 AI/ML | 🟡 ~3,600t | `openai`, `deepseek`, `context7` |
| 🔒 Security | 🟢 ~600t | `shodan`, `hibp`, `virustotal` |
| 🪙 Web3/Crypto | 🟢 ~1,200t | `coingecko`, `ccxt`, `etherscan` |
| 🧰 Utilities | 🟢 ~400t | `time`, `wikipedia`, `arxiv`, `openmeteo` |

> ⚠️ **Activate ALL** = ~57,200 tokens. **Recommended**: keep below 3,000t.

## Token cost philosophy

Each service has a `tokenCost` based on the number of MCP tools it exposes:

| Cost | Per MCP | Tool count | Examples |
|------|---------|------------|----------|
| 🟢 **Baixo** | ~200t | 1–10 tools | AbacatePay, BrasilAPI, IBGE, ViaCEP, Filesystem, BB, BTG, C6, Sicoob |
| 🟡 **Médio** | ~600t | 10–20 tools | Asaas, GitHub, Correios, Bling, Zendesk, Pix BCB, EFI, Celcoin, Open Finance |
| 🔴 **Alto** | ~1800t | 20+ tools or multi-MCP | Mercado Pago, PagSeguro, VTEX, PipeRun, Hostinger, Stone, Pagar.me, Cielo, MCP-Brasil |

A workflow combines MCPs from different groups for a specific task:

```bash
easy-mcp-br flow ecommerce-br   # VTEX + Correios + AbacatePay + Z-API
easy-mcp-br flow payment-br      # Mercado Pago + Asaas + AbacatePay
easy-mcp-br flow dev-full        # GitHub + PostgreSQL + Redis + Filesystem
easy-mcp-br flow infra-br        # Hostinger (all 7 MCPs)
easy-mcp-br flow fiscal-br       # Nuvem Fiscal + Omie + Bling
```

## 🔬 Scientific Foundations — Why Second Brain + Small Context Works

easy-mcp-br isn't just inspired by developer tools — it's grounded in peer-reviewed research across cognitive science, psychology, and NLP.

### 1. Extended Mind Thesis (Clark & Chalmers, 1998)

> *"The environment plays an active role in driving cognitive processes. Beliefs can be constituted partly by features of the environment, when those features play the right sort of role in driving cognitive processes."*

The extended mind theory argues that cognition doesn't stop at the skull. A notebook, a smartphone, or a reference file can be part of your mind. easy-mcp-br's `brain/reference.md` is your extended memory — the model *knows* without *loading*.

**Citation**: Clark, A. & Chalmers, D. (1998). *The Extended Mind*. Analysis, 58(1), 7–19.

### 2. Working Memory Capacity Limits (Cowan, 2001)

> *"A single, central capacity limit averaging about four chunks is implicated."*

Humans can only hold ~4 chunks in working memory. LLMs have analogous constraints — attention is a finite resource. Loading 20+ MCPs (each with 1-30+ tools) saturates the model's "working memory." easy-mcp-br keeps the active context small (<3,000 tokens), respecting this fundamental cognitive bottleneck.

**Citation**: Cowan, N. (2001). *The magical number 4 in short-term memory: A reconsideration of mental storage capacity*. Behavioral and Brain Sciences, 24(1), 87–114.

### 3. Lost in the Middle — LLMs Degrade with Long Contexts (Liu et al., 2024, TACL)

> *"Language model performance degrades significantly when changing the position of relevant information. Performance is often highest when relevant information occurs at the beginning or end of the input context, and significantly degrades when models must access relevant information in the middle of long contexts."*

This is the **key paper** behind easy-mcp-br's architecture. Loading many MCPs creates a long system prompt — and the model will *lose* your most important instructions in the middle. By keeping the active MCP set small and the prompt at the top/bottom, we avoid the U-shaped performance drop.

**Citation**: Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P. (2024). *Lost in the Middle: How Language Models Use Long Contexts*. Transactions of the ACL, 12, 157–173.

### 4. Positional Attention Bias in LLMs (Hsieh et al., 2024, ACL)

> *"LLMs exhibit an U-shaped attention bias where tokens at the beginning and end of input receive higher attention, regardless of their relevance."*

This confirms that even frontier models like GPT-4 and Claude 3 have positional bias. easy-mcp-br's second brain places critical knowledge at the prompt edges (reference.md at the start, active MCPs at the end), exploiting this bias rather than fighting it.

**Citation**: Hsieh, C.-Y., et al. (2024). *Found in the middle: Calibrating Positional Attention Bias Improves Long Context Utilization*. Findings of ACL 2024.

### 5. Cognitive Load Theory (Sweller, 1988)

> *"Schemas reduce working memory load because, although there are a limited number of elements that can be held in working memory, a schema constitutes only a single element."*

Each MCP group (pagamento, fiscal, infra) is a *schema* — one conceptual element that bundles many tools. The model loads the schema's "one line" in the second brain, then activates the full schema (group) only when needed. This is cognitive load theory applied to LLM context management.

**Citation**: Sweller, J. (1988). *Cognitive load during problem solving: Effects on learning*. Cognitive Science, 12(2), 257–285.

### 6. Parallel Context Encoding (Yen et al., 2024, ACL)

> *"Existing long-context models degenerate with retrieved contexts. A small encoder processing long inputs chunk by chunk enables the frozen decoder to utilize additional contexts via cross-attention."*

Modern RAG research confirms that long-context models *degenerate* with too much retrieved context. The solution: process only what's needed. easy-mcp-br's second brain acts as a "small encoder" — the model skims the reference (400t), then retrieves (activates) only the relevant MCP group.

**Citation**: Yen, H., Gao, T., & Chen, D. (2024). *Long-Context Language Modeling with Parallel Context Encoding*. Proceedings of ACL 2024.

### 7. Building a Second Brain (Forte, 2022)

> *"A Second Brain — an external, centralized, digital repository for the things you learn — expands our memory and our intellect using modern tools."*

Tiago Forte's CODE method (Capture, Organize, Distill, Express) directly inspired this project's architecture:
- **Capture**: Service catalog with 108 services
- **Organize**: 20 groups by domain with token costs
- **Distill**: `brain/reference.md` — 1 line per MCP, ~400 tokens
- **Express**: On-demand activation via `easy-mcp-br use <group>`

**Citation**: Forte, T. (2022). *Building a Second Brain: A Proven Method to Organize Your Digital Life and Unlock Your Creative Potential*. Atria Books.

### Takeaway

| Problem | Paper | easy-mcp-br solution |
|---------|-------|---------------------|
| Long context degrades LLM performance | Lost in the Middle (Liu'24) | Keep active MCPs < 3,000t |
| Working memory is limited | Cowan (2001) | Load schemas (groups), not individual tools |
| Attention has positional bias | Hsieh et al. (2024) | Place brain at prompt edges |
| Too much retrieved context hurts RAG | Yen et al. (2024) | Activate groups on-demand |
| Cognition extends beyond the brain | Clark & Chalmers (1998) | brain/reference.md as external memory |
| Schemas reduce cognitive load | Sweller (1988) | Group MCPs by domain |
| External systems expand memory | Forte (2022) | Second brain = CODE method |

## Commands

| Command | Description | Token conscious |
|---------|-------------|----------------|
| `init` | Interactive setup with cost table | ✅ Shows budget before writing |
| `add <id>` | Add a single service | ✅ Dry-run: `--dry-run` |
| `add <id> -k <key>` | Non-interactive mode | ✅ Key prompt bypass |
| `use <group>` | Activate entire group | ✅ Batch activation saves steps |
| `flow <name>` | Activate a workflow | ✅ Optimized group combo |
| `remove <id>` | Remove a service | ✅ |
| `list` | Catalog by group with cost | ✅ Budget column |
| `info <id>` | Full service details + steps | ✅ Token cost shown |
| `search <term>` | Search name, description, tags, group | ✅ No activation needed |
| `brain` | Generate brain + skill + budget | ✅ Generates reference.md |
| `budget` | Token report | ✅ |
| `doctor` | Health + security check | ✅ Detects vulnerabilities |
| `update` | Version check | ✅ |
| `--dry-run` | Preview any command | ✅ No config mutation |

## How the second brain saves tokens

```
Traditional:     [Load 41 MCPs] ────────→ ~39,400 tokens per turn
                   ↓
Second brain:    [Read reference.md] ──→ ~400 tokens
                   ↓
                 [Need Stripe?] ────────→ Ask user
                   ↓
                 [Activate pagamento] ──→ ~9,200 tokens (only when needed)
                   ↓
                 [Deactivate] ──────────→ Back to ~400 tokens
```

1. Model reads `brain/reference.md` (1 line per MCP, ~45 lines) — **~400 tokens**
2. Knows every service exists with zero MCPs active
3. When a task requires an MCP, asks: *"I need Stripe. Allow?"*
4. You activate only the needed group: `easy-mcp-br use pagamento`
5. Done? Remove unused groups: `easy-mcp-br remove stripe`

## Security hardening

Based on the April 2026 RCE disclosure in all MCP SDKs and practices from the ecosystem:

| Risk | Mitigation |
|------|-----------|
| MCP SDK RCE (all vendors) | Only install from **official sources**: `@codespar`, `@modelcontextprotocol`, `@stripe/mcp`, `@twilio-alpha/mcp`, verified GitHub repos |
| API key exposure | Use **restricted keys** (read-only when possible). Each service docs shows exactly which env var to set |
| Local process execution | MCPs run as **unprivileged processes**. `doctor` warns about any suspicious command paths |
| Dependency hijacking | `doctor` checks `npm audit` status. Pin versions in production |
| Token leakage | Second brain never sends API keys to the model. Keys stay in `opencode.jsonc` |
| Supply chain | All 56 services verified. `update --apply` uses npm + GitHub releases |

**Pro tip**: Use environment-specific tokens. A `_TEST` or `_SANDBOX` suffix in the env var name is a good practice.

## Doctor command

```bash
easy-mcp-br doctor
```

Checks:
- opencode config file exists and is valid JSONC
- Which MCPs are currently active
- Total estimated token cost of active MCPs
- Each active MCP's source is from a trusted registry
- npm and Node.js availability
- Brain files integrity
- Security audit: warns about untrusted sources

## Search

```bash
easy-mcp-br search pix         # Payment services with Pix
easy-mcp-br search nfe         # Tax services with NF-e
easy-mcp-br search erp         # ERP services
easy-mcp-br search whatsapp    # Communication
```

## 🧪 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for adding new services, token cost guidelines, and PR checklist.

## 📄 License

MIT — see [LICENSE](LICENSE).

---

**🧠 easy-mcp-br** — *Second brain for MCPs. Not a MCP manager. A token-conscious productivity layer.*
