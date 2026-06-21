---
name: easy-mcp-br
description: Second brain for Brazilian and global MCPs — low token cost, high productivity
type: tool-access
---

# easy-mcp-br — MCP Skill for OpenCode

## Purpose

You have access to the **easy-mcp-br second brain**. This gives you knowledge of all available MCP services (Brazilian and global) that can be activated in opencode.

## How to use

1. **Consult the brain first** — `brain/reference.md` contains all services listed concisely
2. **Search for what you need** — Use `mcp_brain` tool or `easy-mcp-br search <term>`
3. **Activate only what's needed** — Use `activate_mcp` tool or `easy-mcp-br add <id>`
4. **Work in groups** — For related tasks, activate a workflow (`easy-mcp-br flow <name>`)
5. **Deactivate when done** — Use `deactivate_mcp` tool or `easy-mcp-br remove <id>`

## Available in-chat tools

| Tool | Description |
|------|-------------|
| `list_mcps` | List all catalog services with groups and costs |
| `activate_mcp` | Add a service to active MCP config |
| `deactivate_mcp` | Remove a service from active MCP config |
| `mcp_brain` | Search the second brain for recommendations |

## Activation rules

- **Never activate all services** — token cost would exceed 30,000 tokens
- **Prefer activating a workflow** (`ecommerce-br`, `payment-br`, etc.) for related tasks
- **Always ask permission** before activating a paid service that requires an API key
- **Public services** (BrasilAPI, IBGE, Filesystem) can be activated freely
- **Hostinger** requires explicit permission — it activates 7 MCPs (~12,600 tokens)

## Token cost reference

| Cost | Per MCP | Examples |
|------|---------|---------|
| 🟢 Baixo | ~200t | BrasilAPI, IBGE, AbacatePay, Filesystem |
| 🟡 Médio | ~600t | Asaas, GitHub, Correios, Nuvem Fiscal, Omie, Z-API, Stripe |
| 🔴 Alto | ~1800t | Hostinger (each module), VTEX, Mercado Pago, PagSeguro |

## Second brain

The `brain/reference.md` file is the canonical list of all services. Read it first.

## Security notes

- MCPs run locally with your API keys
- Only install from official sources (@codespar, @modelcontextprotocol, official npm)
- Use restricted (read-only) API keys when possible
- The `.env` in MCP configs is stored in `opencode.jsonc` — keep that file safe
