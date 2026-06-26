# easy-mcp-br 🧠🇧🇷

**A token-conscious "Second Brain" and manager for Model Context Protocol (MCP) servers in AI agents (such as Claude Code/OpenCode). Only activate what you need, when you need it.**

<p align="left">
  <img src="https://img.shields.io/badge/build-Node.js-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node" />
  <img src="https://img.shields.io/badge/language-TypeScript%20%2F%20JS-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/distribution-Homebrew%20%7C%20npm%20%7C%20APT-FFDE59?style=flat-square" alt="distribution" />
  <img src="https://img.shields.io/badge/license-MIT-4EAA25?style=flat-square" alt="License" />
</p>

---

## 📐 Architecture / Arquitetura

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
│cmd │ │Svr │ │tools │ │      │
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

---

## ⚡ Quick Start & Installation

### Option 1: On-the-fly (Recommended)
Run without installing globally:
```bash
npx easy-mcp-br init
```

### Option 2: Global Installation
```bash
# npm global
npm install -g easy-mcp-br

# Homebrew (macOS)
brew install mateussiqueira/tap/easy-mcp-br

# APT (Debian/Ubuntu)
sudo apt install easy-mcp-br
```

### Option 3: Script Install (Standalone)
```bash
curl -sL https://raw.githubusercontent.com/mateussiqueira/easy-mcp-br/main/scripts/install.sh | bash
```

---

## 💡 Why this exists

*   **The Problem**: Every loaded MCP adds tools to the system prompt, consuming valuable tokens on every single turn. Activating 10+ MCPs can cost **10× to 30× more** in API fees. Most managers either load everything (causing token explosion) or require manual configuration edits (poor developer experience).
*   **The Solution**: A **Second Brain** approach. The AI agent reads a small `reference.md` file (1 line per MCP, ~400 tokens total) to know what tools are available, then dynamically prompts the user to activate them on demand (e.g. `easy-mcp-br use pagamento`).

---

## 📦 Catalog — 108 services, 115 MCP packages, 20 groups

| Group | Token Cost | Service Packages | Group Command |
|---|---|---|---|
| **🇧🇷 BR Data** | 🟢 Low (~600t) | `viacep`, `brasilapi`, `ibge`, `mcpbrasil` | `easy-mcp-br use br-data` |
| **🔎 Search** | 🟢 Low (~1,800t) | `bravesearch`, `exa`, `perplexity`, `tavily`, `serper`, `duckduckgo` | `easy-mcp-br use search` |
| **🛠️ Dev** | 🟡 Medium (~2,000t) | `github`, `postgres`, `redis`, `filesystem`, `apitracker` | `easy-mcp-br use dev` |
| **📱 Communication** | 🟡 Medium (~2,400t) | `twilio`, `zapi`, `evolutionapi`, `slack` | `easy-mcp-br use comms` |
| **🤝 CRM & Support** | 🟡 Medium (~3,000t) | `rdstation`, `piperun`, `zendesk` | `easy-mcp-br use crm` |
| **📦 Logistics** | 🟡 Medium (~1,200t) | `correios`, `melhoreenvio` | `easy-mcp-br use logistics` |
| **📄 Tax/ERP** | 🟡 Medium (~3,000t) | `nuvemfiscal`, `focusnfe`, `omie`, `contaazul`, `bling` | `easy-mcp-br use fiscal` |
| **🏦 Banking** | 🟡 Medium (~1,800t) | `starkbank`, `bancointer`, `pixbcb`, `openfinance`, `itau` | `easy-mcp-br use banking` |
| **💳 Payments** | 🔴 High (~9,200t) | `stripe`, `mercadopago`, `pagseguro`, `asaas`, `iugu` | `easy-mcp-br use payments` |
| **🛒 E-commerce** | 🔴 High (~3,600t) | `vtex`, `shopee`, `mercadolivre`, `nuvemshop` | `easy-mcp-br use ecommerce` |
| **🗄️ Databases** | 🟡 Medium (~4,200t) | `supabase`, `neon`, `mysql`, `mongodb`, `clickhouse`, `sqlite` | `easy-mcp-br use db` |
| **☁️ Infrastructure** | 🔴 High (~12,600t) | `cloudflare`, `aws`, `vercel`, `firebase` | `easy-mcp-br use infra` |
| **📊 Monitoring** | 🟡 Medium (~1,800t) | `sentry`, `datadog`, `grafana`, `betterstack` | `easy-mcp-br use monitor` |
| **🌐 Browser** | 🟡 Medium (~2,400t) | `playwright`, `puppeteer`, `firecrawl`, `browserbase` | `easy-mcp-br use browser` |

*Note: Activating all groups simultaneously costs **~57,200 tokens**. Keeping your active set under **3,000 tokens** is highly recommended.*

---

## 🔬 Scientific Foundations

`easy-mcp-br` is grounded in peer-reviewed cognitive science and natural language processing research:

### 1. Extended Mind Thesis (Clark & Chalmers, 1998)
*   **Concept**: Cognition is not bounded by the skull; external tools (notebooks, files) act as extensions of active memory.
*   **Application**: `brain/reference.md` serves as the agent's external mind. The agent "knows" what tools exist without keeping them active.
*   *Citation*: Clark, A. & Chalmers, D. (1998). *The Extended Mind*. Analysis, 58(1), 7–19.

### 2. Working Memory Capacity Limits (Cowan, 2001)
*   **Concept**: Working memory is constrained to roughly 4 conceptual chunks at a time.
*   **Application**: Instead of loading dozens of individual tools, easy-mcp-br packages them into logical domain *schemas* (groups), reducing cognitive load on the LLM's attention mechanism.
*   *Citation*: Cowan, N. (2001). *The magical number 4 in short-term memory*. Behavioral and Brain Sciences, 24(1), 87–114.

### 3. Lost in the Middle — Context Degradation (Liu et al., 2024)
*   **Concept**: LLM performance degrades significantly when target information is buried in the middle of long contexts.
*   **Application**: By keeping active MCP schemas separated and the core system prompt clean, we prevent the U-shaped degradation curves common in bloated agent environments.
*   *Citation*: Liu, N. F. et al. (2024). *Lost in the Middle: How Language Models Use Long Contexts*. Transactions of the ACL, 12, 157–173.

---

## 🛠️ CLI Reference & Commands

| Command | Description | Token Conscious? |
|---|---|---|
| `init` | Interactive setup with cost budget analysis | Yes (analyzes cost before writing) |
| `add <service>` | Activates/installs a single service package | Yes |
| `use <group>` | Activates all services inside a domain group | Yes (batch activation) |
| `flow <flow-name>` | Activates optimized workflows (e.g., `ecommerce-br`) | Yes (pre-calculated bundles) |
| `remove <service>` | Removes a service to free up token budget | Yes (releases token allocations) |
| `list` | Lists all catalog services with token weight | Yes |
| `search <term>` | Searches services by tag, description, or group | Yes (runs offline) |
| `budget` | Prints active token budget consumption | Yes |
| `doctor` | Checks environment, configuration format, and vulnerabilities | Yes |

---

## 🛡️ Security Hardening & Compliance

| Risk | easy-mcp-br Protection |
|---|---|
| **MCP SDK RCE Vulnerability** | Enforces installation only from verified, official, and pinned registries. |
| **Secret & API Key Leakage** | Key storage is strictly kept local within `opencode.jsonc`. Secrets are never sent to the model context. |
| **Local Process Hijacking** | Enforces unprivileged execution for all spawned MCP binaries. `doctor` monitors paths. |

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.
