# easy-mcp-br 🧠🇧🇷

**Second brain para MCPs brasileiros e globais. Consome poucos tokens porque você só ativa o que precisa.**

## ⚡ Instalação

```bash
# via npm (recomendado)
npx easy-mcp-br init

# via npm global
npm install -g easy-mcp-br

# via Homebrew (macOS)
brew install mateussiqueira/tap/easy-mcp-br

# via APT (Debian/Ubuntu)
sudo apt install easy-mcp-br

# via script direto (sem npm)
curl -sL https://raw.githubusercontent.com/mateussiqueira/easy-mcp-br/main/scripts/install.sh | bash
```

## 🧠 Filosofia (aprendida dos melhores)

Analisamos **getmcp** (19 apps), **MCPHub** (2,1k★), **mcp-manager** (Homebrew-like), **Context7** (54k★),
**mcp-hub** (494★), **Playwright MCP** (30k★), e outros.

| Lição | Como aplicamos |
|-------|---------------|
| **Token explosion** é o maior problema (10-32× mais caro que CLI) | Second brain de 1 linha por MCP + lazy loading |
| **Nunca carregar tudo** (Context7: on-demand) | `brain/reference.md` tem 29 linhas de MCP — o modelo consulta antes de ativar |
| **DX impecável** (getmcp: auto-detect, merge-only, dry-run) | `--dry-run`, `use <grupo>`, merge-only |
| **Segurança importa** (RCE em todos SDKs MCP em Abr/2026) | Warnings, recomendar keys restritas |
| **Agrupar por domínio** (MCPHub: grupos de servidores) | 9 grupos com custo em tokens |

## 📦 Catálogo com custo em tokens

| Grupo | Custo total | 🟢🟡🔴 |
|-------|-------------|--------|
| 🇧🇷 Dados BR | ~400t | `brasilapi` `ibge` |
| 🛠️ Dev | ~2.000t | `github` `postgres` `redis` `filesystem` |
| 📱 Comunicação | ~600t | `zapi` |
| 📦 Logística | ~1.200t | `correios` `melhoreenvio` |
| 📄 Fiscal/ERP | ~1.200t | `nuvemfiscal` `omie` |
| 🏦 Banking | ~600t | `starkbank` |
| 💳 Pagamento | ~9.200t | `stripe` `mercadopago` `pagseguro` `asaas` `abacatepay` `iugu` `zoop` |
| 🛒 E-commerce | ~2.400t | `vtex` `shopee` |
| ☁️ Infra | ~12.600t | `hostinger` (7 MCPs) |

> ⚠️ **Ativar TUDO** = ~30.200 tokens. Recomendado: mantenha abaixo de 3.000t.

## Comandos

| Comando | Descrição |
|---------|-----------|
| `init` | Setup interativo com custo em tokens |
| `add <id>` | Adicionar serviço (`--dry-run` para preview) |
| `add <id> -k <key>` | Modo não-interativo |
| `use <grupo>` | Ativar grupo inteiro (ex: `use dados_br`) |
| `remove <id>` | Remover serviço |
| `list` | Listar por grupo com token budget |
| `brain` | Gerar second brain + skill + token budget |
| `budget` | Relatório completo de tokens |

## Como o second brain economiza tokens

1. O modelo lê `brain/reference.md` (1 linha por MCP, ~29 linhas)
2. Sabe o que existe sem nenhum MCP ativo
3. Quando precisa de algo, pede: "Preciso ativar o Stripe. Permite?"
4. Você ativa só aquele grupo: `easy-mcp-br use pagamento`
5. Zero tokens desperdiçados com MCPs que não estão sendo usados

## Segurança

- MCPs rodam LOCALMENTE com sua API key
- RCE disclosure em Abr/2026 em todos SDKs MCP
- Use keys restritas (só leitura quando possível)
- Só instale de fontes oficiais (@codespar, npm oficial)
