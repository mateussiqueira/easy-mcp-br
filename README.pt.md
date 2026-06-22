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
│  34 serviços · 41 MCPs · 10 grps│
│  Pagamento │ Fiscal │ Logística  │
│  Comunicação │ CRM │ Dados BR    │
│  Banking │ E-commerce │ Infra    │
│  Desenvolvimento                  │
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

## 📦 Catálogo — 34 serviços, 41 MCPs, 10 grupos

| Grupo | Custo | `easy-mcp-br use <grupo>` |
|-------|-------|--------------------------|
| 🇧🇷 Dados BR | 🟢 ~600t | `viacep`, `brasilapi`, `ibge` |
| 🛠️ Dev | 🟡 ~2.000t | `github`, `postgres`, `redis`, `filesystem` |
| 📱 Comunicação | 🟡 ~2.400t | `twilio`, `zapi` |
| 🤝 CRM & Suporte | 🟡 ~3.000t | `rdstation`, `piperun`, `zendesk` |
| 📦 Logística | 🟡 ~1.200t | `correios`, `melhoreenvio` |
| 📄 Fiscal/ERP | 🟡 ~3.000t | `nuvemfiscal`, `omie`, `contaazul`, `bling`, `tinyerp` |
| 🏦 Banking | 🟡 ~1.800t | `starkbank`, `bancointer`, `contasimples` |
| 💳 Pagamento | 🔴 ~9.200t | `stripe`, `mercadopago`, `pagseguro`, `asaas`, `abacatepay`, `iugu`, `zoop` |
| 🛒 E-commerce | 🔴 ~3.600t | `vtex`, `shopee`, `mercadolivre`, `nuvemshop` |
| ☁️ Infraestrutura | 🔴 ~12.600t | `hostinger` (7 MCPs) |

> ⚠️ **Ativar TUDO** = ~39.400 tokens. **Recomendado**: mantenha abaixo de 3.000t.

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
