import { writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { SERVICES, GROUPS, getServicesByGroup } from './services/catalog.js'

const THIS_DIR = dirname(new URL(import.meta.url).pathname)
const BRAIN_PATH = join(THIS_DIR, '..', 'brain')

function ensureDir() {
  if (!existsSync(BRAIN_PATH)) mkdirSync(BRAIN_PATH, { recursive: true })
}

const TOKEN_ESTIMATE = { baixo: 200, medio: 600, alto: 1800 }

export function generateCompactBrain() {
  const grouped = getServicesByGroup()
  const lines = []
  let totalServicos = 0
  let totalMcps = 0
  let totalTokens = 0

  lines.push('# 🧠 Second Brain — easy-mcp-br')
  lines.push('')
  lines.push('Uma linha por serviço. Leia isso para saber o que existe.')
  lines.push('Para ativar: `easy-mcp-br add <id>`. Só ative o que for usar.')
  lines.push('')

  for (const [groupId, services] of Object.entries(grouped)) {
    const g = GROUPS[groupId]
    if (!g) continue

    lines.push(`## ${g.emoji} ${g.name}`)

    for (const svc of services) {
      totalServicos++
      const tools = svc.mcpEntries.reduce((a, e) => a + extractToolCount(e.description), 0)
      const tokenEst = svc.mcpEntries.length * (TOKEN_ESTIMATE[svc.tokenCost] || 600)
      totalTokens += tokenEst
      const mcpIds = svc.mcpEntries.map(e => `\`${e.id}\``).join(' ')
      const pub = svc.needsApiKey === false ? '🔓' : ''
      const tok = getTokenIcon(svc.tokenCost)

      for (const entry of svc.mcpEntries) {
        totalMcps++
        const extraToken = TOKEN_ESTIMATE[svc.tokenCost] || 600
        const toolsStr = entry.description
        const keyStr = entry.envVar ? `env:${entry.envVar}` : '🔓 publico'
        lines.push(`- ${tok} \`${entry.id}\`: ${toolsStr} | ${keyStr} | ~${extraToken} tokens`)
      }
    }
    lines.push('')
  }

  lines.push('---')
  lines.push(`📊 ${totalServicos} serviços, ${totalMcps} MCPs, ~${totalTokens.toLocaleString()} tokens se ativar TUDO`)
  lines.push('⚠️  NÃO ative tudo. Ative só o grupo necessário.')
  lines.push(`🟢 baixo ~200 | 🟡 medio ~600 | 🔴 alto ~1800 tokens por MCP`)
  lines.push('')

  const content = lines.join('\n')
  ensureDir()
  writeFileSync(join(BRAIN_PATH, 'reference.md'), content, 'utf-8')
  return BRAIN_PATH + '/reference.md'
}

export function generateSkill() {
  const skill = `# easy-mcp-br Skill — Second Brain para MCPs

## Regra de ouro

NUNCA carregue todos os MCPs ao mesmo tempo. Consulte o second brain
(\`brain/reference.md\`) para saber o que existe, e ative APENAS o necessário.

## Custo de tokens por MCP

- 🟢 baixo (~200 tokens): públicos ou com poucas tools (BrasilAPI, IBGE, AbacatePay)
- 🟡 medio (~600 tokens): serviços com 10-20 tools (Asaas, GitHub, Correios)
- 🔴 alto (~1800 tokens): 20+ tools ou multi-MCP (Hostinger, Mercado Pago, PagSeguro)

## Fluxo ideal

1. Usuário pede algo → consulte o \`brain/reference.md\` (63 linhas)
2. Identifique qual MCP resolve o problema
3. Se já estiver ativo → use
4. Se não estiver ativo → peça permissão: "Preciso ativar o MCP X. Permite?"
5. Ative com \`easy-mcp-br add <id>\` ou \`easy-mcp-br use <group>\`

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
- \`brasilapi\`: CEP, CNPJ, bancos, feriados, DDD
- \`ibge\`: censo, PIB, população, indicadores
- \`filesystem\`: ler/escrever arquivos
`

  ensureDir()
  writeFileSync(join(BRAIN_PATH, 'SKILL.md'), skill, 'utf-8')
  return BRAIN_PATH + '/SKILL.md'
}

export function generateTokenReport() {
  const grouped = getServicesByGroup()
  const lines = []
  let total = 0

  lines.push('# 📊 Token Budget — easy-mcp-br')
  lines.push('')
  lines.push('Custo estimado em tokens para carregar cada grupo no contexto do opencode.')
  lines.push('Baseado em ~200t (baixo), ~600t (medio), ~1800t (alto) por MCP.')
  lines.push('')

  for (const [groupId, services] of Object.entries(grouped)) {
    const g = GROUPS[groupId]
    if (!g) continue

    let groupTokens = 0
    for (const svc of services) {
      for (const entry of svc.mcpEntries) {
        groupTokens += TOKEN_ESTIMATE[svc.tokenCost] || 600
      }
    }
    total += groupTokens

    const bar = getTokenBar(groupTokens)
    lines.push(`${g.emoji} ${g.name}: ${bar} ~${groupTokens.toLocaleString()} tokens`)
    for (const svc of services) {
      const svcTokens = svc.mcpEntries.reduce((a, e) => {
        return a + (TOKEN_ESTIMATE[svc.tokenCost] || 600)
      }, 0)
      const tok = getTokenIcon(svc.tokenCost)
      const key = svc.needsApiKey === false ? '🔓' : '🔑'
      lines.push(`  ${tok} ${key} ${svc.id}: ~${svcTokens.toLocaleString()}t | ${svc.description}`)
    }
    lines.push('')
  }

  const bar = getTokenBar(total)
  lines.push(`---`)
  lines.push(`Total se ativar TUDO: ${bar} ~${total.toLocaleString()} tokens`)
  lines.push('Recomendado: mantenha abaixo de 3000t (só os grupos necessários)')

  const content = lines.join('\n')
  ensureDir()
  writeFileSync(join(BRAIN_PATH, 'token-budget.md'), content, 'utf-8')
  return BRAIN_PATH + '/token-budget.md'
}

function extractToolCount(desc) {
  const m = desc.match(/(\d+)\s*ferramentas?/)
  return m ? parseInt(m[1]) : 0
}

function getTokenIcon(cost) {
  return ({ baixo: '🟢', medio: '🟡', alto: '🔴' })[cost] || '⚪'
}

function getTokenBar(tokens) {
  const blocks = Math.max(1, Math.round(tokens / 1000))
  const filled = Math.min(blocks, 20)
  return '█'.repeat(filled) + '░'.repeat(Math.max(0, 20 - filled))
}
