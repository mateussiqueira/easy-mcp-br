---
name: easy-mcp-br
description: Second brain para MCPs brasileiros e globais — baixo custo de tokens, alta produtividade
type: tool-access
---

# easy-mcp-br — Skill MCP para OpenCode

## Propósito

Você tem acesso ao **second brain do easy-mcp-br**. Isso te dá conhecimento de todos os serviços MCP disponíveis (brasileiros e globais) que podem ser ativados no opencode.

## Como usar

1. **Consulte o brain primeiro** — `brain/reference.md` lista todos os serviços de forma concisa
2. **Busque o que precisa** — Use a ferramenta `mcp_brain` ou `easy-mcp-br search <termo>`
3. **Ative só o necessário** — Use a ferramenta `activate_mcp` ou `easy-mcp-br add <id>`
4. **Trabalhe em grupos** — Para tarefas relacionadas, ative um workflow (`easy-mcp-br flow <nome>`)
5. **Desative quando terminar** — Use a ferramenta `deactivate_mcp` ou `easy-mcp-br remove <id>`

## Ferramentas disponíveis no chat

| Ferramenta | Descrição |
|------------|-----------|
| `list_mcps` | Listar todos os serviços do catálogo com grupos e custos |
| `activate_mcp` | Adicionar um serviço à config MCP ativa |
| `deactivate_mcp` | Remover um serviço da config MCP ativa |
| `mcp_brain` | Buscar no second brain por recomendações |

## Regras de ativação

- **Nunca ative todos os serviços** — custo de tokens ultrapassaria 30.000 tokens
- **Prefira ativar um workflow** (`ecommerce-br`, `payment-br`, etc.) para tarefas relacionadas
- **Sempre peça permissão** antes de ativar um serviço pago que exija chave de API
- **Serviços públicos** (BrasilAPI, IBGE, Filesystem) podem ser ativados livremente
- **Hostinger** requer permissão explícita — ativa 7 MCPs (~12.600 tokens)

## Referência de custo de tokens

| Custo | Por MCP | Exemplos |
|-------|---------|----------|
| 🟢 Baixo | ~200t | BrasilAPI, IBGE, AbacatePay, Filesystem |
| 🟡 Médio | ~600t | Asaas, GitHub, Correios, Nuvem Fiscal, Omie, Z-API, Stripe |
| 🔴 Alto | ~1800t | Hostinger (cada módulo), VTEX, Mercado Pago, PagSeguro |

## Second brain

O arquivo `brain/reference.md` é a lista canônica de todos os serviços. Leia ele primeiro.

## Notas de segurança

- MCPs rodam localmente com suas chaves de API
- Instale apenas de fontes oficiais (@codespar, @modelcontextprotocol, npm oficial)
- Use chaves de API restritas (somente leitura quando possível)
- O `.env` nas configs MCP fica armazenado em `opencode.jsonc` — mantenha esse arquivo seguro
