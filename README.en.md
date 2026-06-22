# easy-mcp-br 🧠🇧🇷

**Second brain for Brazilian and global MCPs in opencode. Low token cost because you only activate what you need.**

## ⚡ Installation

```bash
# via npm (recommended)
npx easy-mcp-br init

# via npm global
npm install -g easy-mcp-br

# via Homebrew (macOS)
brew install mateussiqueira/tap/easy-mcp-br

# via APT (Debian/Ubuntu)
sudo apt install easy-mcp-br

# via direct script (no npm needed)
curl -sL https://raw.githubusercontent.com/mateussiqueira/easy-mcp-br/main/scripts/install.sh | bash
```

## 🧠 Philosophy (learned from the best)

We analyzed **getmcp** (19 apps), **MCPHub** (2.1k★), **mcp-manager** (Homebrew-like), **Context7** (54k★),
**mcp-hub** (494★), **Playwright MCP** (30k★), and others.

| Lesson | How we apply it |
|--------|-----------------|
| **Token explosion** is the biggest problem (10-32× more expensive than CLI) | Second brain with 1 line per MCP + lazy loading |
| **Never load everything** (Context7: on-demand) | `brain/reference.md` has 29 MCP lines — the model checks before activating |
| **Impeccable DX** (getmcp: auto-detect, merge-only, dry-run) | `--dry-run`, `use <group>`, merge-only |
| **Security matters** (RCE in all MCP SDKs, Apr/2026) | Warnings, recommend restricted keys |
| **Group by domain** (MCPHub: server groups) | 9 groups with token cost |

## 📦 Catalog with token cost

| Group | Total cost | 🟢🟡🔴 |
|-------|-----------|--------|
| 🇧🇷 BR Data | ~400t | `brasilapi` `ibge` |
| 🛠️ Dev | ~2,000t | `github` `postgres` `redis` `filesystem` |
| 📱 Communication | ~600t | `zapi` |
| 📦 Logistics | ~1,200t | `correios` `melhoreenvio` |
| 📄 Tax/ERP | ~1,200t | `nuvemfiscal` `omie` |
| 🏦 Banking | ~600t | `starkbank` |
| 💳 Payments | ~9,200t | `stripe` `mercadopago` `pagseguro` `asaas` `abacatepay` `iugu` `zoop` |
| 🛒 E-commerce | ~2,400t | `vtex` `shopee` |
| ☁️ Infrastructure | ~12,600t | `hostinger` (7 MCPs) |

> ⚠️ **Activate EVERYTHING** = ~30,200 tokens. Recommended: keep below 3,000t.

## Commands

| Command | Description |
|---------|-------------|
| `init` | Interactive setup with token cost |
| `add <id>` | Add a service (`--dry-run` for preview) |
| `add <id> -k <key>` | Non-interactive mode |
| `use <group>` | Activate entire group (e.g. `use pagamento`) |
| `remove <id>` | Remove a service |
| `list` | List by group with token budget |
| `info <id>` | Show full service details |
| `search <term>` | Search services by name, description, tags, or group |
| `brain` | Generate second brain + skill + token budget |
| `budget` | Full token report |
| `doctor` | Check environment health and configuration |
| `update` | Check for newer version |
| `update --apply` | Update to the latest version |

## How the second brain saves tokens

1. The model reads `brain/reference.md` (1 line per MCP, ~29 lines)
2. Knows what exists without any MCP active
3. When it needs something, it asks: "I need to activate Stripe. Allow?"
4. You activate only that group: `easy-mcp-br use pagamento`
5. Zero tokens wasted on MCPs not being used

## Doctor command

Run `easy-mcp-br doctor` to check:

- opencode config file exists and is valid
- Which MCPs are currently active
- Total estimated token cost of active MCPs
- npm and Node.js availability
- Brain files integrity
- Security recommendations

## Search command

Run `easy-mcp-br search <term>` to find services matching by name, description, tags, or group name.

Examples:
```bash
easy-mcp-br search pix
easy-mcp-br search pagamento
easy-mcp-br search nfe
```

## Security

- MCPs run LOCALLY with your API key
- RCE disclosure in Apr/2026 in all MCP SDKs
- Use restricted keys (read-only when possible)
- Only install from official sources (@codespar, official npm)
