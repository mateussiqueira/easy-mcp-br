# easy-mcp-br Skill — Second Brain para MCPs

## Regra de ouro

NUNCA carregue todos os MCPs ao mesmo tempo. Consulte o second brain
(`brain/reference.md`) para saber o que existe, e ative APENAS o necessário.

## Custo de tokens por MCP

- 🟢 baixo (~200 tokens): públicos ou com poucas tools (BrasilAPI, IBGE, AbacatePay)
- 🟡 medio (~600 tokens): serviços com 10-20 tools (Asaas, GitHub, Correios)
- 🔴 alto (~1800 tokens): 20+ tools ou multi-MCP (Hostinger, Mercado Pago, PagSeguro)

## Fluxo ideal

1. Usuário pede algo → consulte o `brain/reference.md` (63 linhas)
2. Identifique qual MCP resolve o problema
3. Se já estiver ativo → use
4. Se não estiver ativo → peça permissão: "Preciso ativar o MCP X. Permite?"
5. Ative com `easy-mcp-br add <id>` ou `easy-mcp-br use <group>`

## Grupos por custo total (ordem crescente)

| Grupo | Custo | Quando usar |
|-------|-------|-------------|
| 🇧🇷 Dados BR | 🟢 ~400t | CEP, CNPJ, IBGE — sempre liberado |
| 🛠️ Dev (FS) | 🟢 ~200t | Arquivos locais |
| 📱 Comunicação | 🟡 ~600t | WhatsApp |
| 🛠️ GitHub/DB | 🟡 ~1800t | Durante coding |
| 📦 Logística | 🟡 ~1200t | Frete, rastreio |
| 📄 Fiscal/ERP | 🟡 ~1200t | NF-e |
| 🏦 Banking | 🟡 ~600t | Boleto, Pix bancário |
| 💳 Pagamento | 🔴 ~8000t+ | Só quando for pagar |
| 🛒 E-commerce | 🔴 ~3600t | Só quando gerenciar loja |
| ☁️ Infra | 🔴 ~12600t | Só quando gerenciar servidores |

## Segurança

- MCPs têm acesso à sua chave de API do serviço
- Cada MCP roda como processo local no seu computador
- Em abril/2026 foi descoberta uma RCE em todos os SDKs MCP
- Só adicione MCPs de fontes confiáveis (npm oficial, @codespar, @modelcontextprotocol)
- Use keys restritas (só leitura quando possível)

## Dados públicos (zero token, zero key)

Sempre disponíveis sem custo:
- `brasilapi`: CEP, CNPJ, bancos, feriados, DDD
- `ibge`: censo, PIB, população, indicadores
- `filesystem`: ler/escrever arquivos
