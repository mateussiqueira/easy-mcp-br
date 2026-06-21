# easy-mcp-br Skill — Second Brain for MCPs

## Golden rule

NEVER load all MCPs at once. Consult the second brain
(`brain/reference.md`) to know what exists, and activate ONLY what you need.

## Token cost per MCP

- 🟢 low (~200 tokens): public or small tools (BrasilAPI, IBGE, AbacatePay)
- 🟡 medium (~600 tokens): services with 10-20 tools (Asaas, GitHub, Correios)
- 🔴 high (~1800 tokens): 20+ tools or multi-MCP (Hostinger, Mercado Pago, PagSeguro)

## Ideal flow

1. User asks for something → consult `brain/reference.md`
2. Identify which MCP solves the problem
3. If already active → use it
4. If not active → ask permission: "I need to activate MCP X. May I?"
5. Activate with `easy-mcp-br add <id>` or `easy-mcp-br use <group>`

## Groups by total cost (ascending)

| Group | Cost | When to use |
|-------|------|-------------|
| 🇧🇷 BR Data | 🟢 ~400t | CEP, CNPJ, IBGE — always allowed |
| 🛠️ Dev (FS) | 🟢 ~200t | Local files |
| 📱 Communication | 🟡 ~600t | WhatsApp |
| 🛠️ GitHub/DB | 🟡 ~1800t | During coding |
| 📦 Logistics | 🟡 ~1200t | Shipping, tracking |
| 📄 Fiscal/ERP | 🟡 ~1200t | NF-e invoicing |
| 🏦 Banking | 🟡 ~600t | Boleto, Pix banking |
| 💳 Payment | 🔴 ~8000t+ | Only when processing payments |
| 🛒 E-commerce | 🔴 ~3600t | Only when managing a store |
| ☁️ Infra | 🔴 ~12600t | Only when managing servers |

## Security

- MCPs have access to your API keys
- Each MCP runs as a local process on your machine
- In April 2026 an RCE was discovered in all MCP SDKs
- Only add MCPs from trusted sources (official npm, @codespar, @modelcontextprotocol)
- Use restricted keys (read-only when possible)

## Public data (zero token, zero key)

Always available with no cost:
- `brasilapi`: CEP, CNPJ, banks, holidays, area codes
- `ibge`: census, GDP, population, indicators
- `filesystem`: read/write files
