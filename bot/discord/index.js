import { getAllGroups, getServicesInGroup, findService, getServiceDetail, getTokenCosts, getStats, WORKFLOWS } from '../shared/catalog.js'

export default function runDiscordBot(token, channelId) {
  if (!token) {
    console.log('Discord: sem DISCORD_BOT_TOKEN, pulando...')
    return
  }

  const API = 'https://discord.com/api/v10'

  async function sendMessage(content) {
    if (!channelId) return
    const chunks = splitText(content, 1900)
    for (const chunk of chunks) {
      try {
        await fetch(`${API}/channels/${channelId}/messages`, {
          method: 'POST',
          headers: {
            'Authorization': `Bot ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ content: chunk }),
        })
      } catch (e) {
        console.error('Discord send error:', e.message)
      }
    }
  }

  function splitText(text, maxLen) {
    if (text.length <= maxLen) return [text]
    const chunks = []
    let current = ''
    for (const line of text.split('\n')) {
      if ((current + line).length > maxLen) {
        chunks.push(current)
        current = line + '\n'
      } else {
        current += line + '\n'
      }
    }
    if (current) chunks.push(current)
    return chunks
  }

  async function handleCommand(cmd, args) {
    switch (cmd) {
      case 'help':
      case 'start': {
        let msg = '**🧠 easy-mcp-br Bot**\n\nComandos:\n'
        msg += '`/mcps` — Listar grupos\n'
        msg += '`/list <grupo>` — MCPs de um grupo\n'
        msg += '`/search <termo>` — Buscar\n'
        msg += '`/info <id>` — Detalhes\n'
        msg += '`/budget` — Custo tokens\n'
        msg += '`/stats` — Estatísticas\n'
        msg += '`/flows` — Workflows\n'
        msg += '`/flow <nome>` — Workflow detalhe\n'
        msg += '`/install` — Instalação\n'
        msg += '\n**108 serviços, 115 MCPs, 20 grupos**'
        await sendMessage(msg)
        break
      }

      case 'mcps': {
        const groups = getAllGroups()
        let msg = '**📦 Grupos Disponíveis**\n\n'
        for (const g of groups) {
          const count = getServicesInGroup(g.id).length
          msg += `${g.emoji} **${g.name}** — ${count} serviços\n  ${g.description}\n`
        }
        msg += `\nTotal: **${getStats().services} serviços**`
        await sendMessage(msg)
        break
      }

      case 'list': {
        const groupName = args.trim().toLowerCase()
        const groups = getAllGroups()
        const match = groups.find(g => g.id.includes(groupName) || g.name.toLowerCase().includes(groupName))
        if (!match) {
          await sendMessage(`❌ Grupo "${args}" não encontrado.`)
          return
        }
        const services = getServicesInGroup(match.id)
        let msg = `${match.emoji} **${match.name}**\n\n`
        for (const s of services) {
          const dot = s.tokenCost === 'baixo' ? '🟢' : s.tokenCost === 'alto' ? '🔴' : '🟡'
          msg += `${dot} \`${s.id}\` — ${s.name}\n  ${s.mcpCount} MCPs | ${s.needsApiKey ? '🔑' : '🔓'}\n`
        }
        msg += `\nTotal: ${services.length} serviços`
        await sendMessage(msg)
        break
      }

      case 'search': {
        const term = args.trim().toLowerCase()
        if (!term) { await sendMessage('🔍 Use: `/search <termo>`'); return }
        const results = findService(term)
        if (results.length === 0) { await sendMessage(`❌ Nada para "${term}"`); return }
        let msg = `🔍 **Resultados para "${term}"**\n\n`
        for (const r of results.slice(0, 15)) {
          const dot = r.tokenCost === 'baixo' ? '🟢' : r.tokenCost === 'alto' ? '🔴' : '🟡'
          msg += `${dot} \`${r.id}\` — ${r.name} (${r.groupName})\n`
        }
        if (results.length > 15) msg += `\n...e +${results.length - 15}`
        await sendMessage(msg)
        break
      }

      case 'info': {
        const id = args.trim().toLowerCase()
        if (!id) { await sendMessage('ℹ️ Use: `/info <id>`'); return }
        const d = getServiceDetail(id)
        if (!d) { await sendMessage(`❌ "${id}" não encontrado`); return }
        const dot = d.tokenCost === 'baixo' ? '🟢' : d.tokenCost === 'alto' ? '🔴' : '🟡'
        let msg = `${dot} **${d.name}** (\`${d.id}\`)\n`
        msg += `📦 Grupo: ${d.groupName}\n📝 ${d.description}\n`
        msg += `🔐 ${d.needsApiKey ? 'Requer: ' + d.envVar : '🔓 Público'}\n`
        msg += `💰 Custo: ${d.tokenCost}\n`
        msg += `📖 Docs: ${d.setupGuide}`
        await sendMessage(msg)
        break
      }

      case 'budget': {
        const costs = getTokenCosts()
        const stats = getStats()
        let msg = '**💰 Token Budget**\n\n'
        for (const c of costs) {
          const bar = '█'.repeat(Math.min(Math.round(c.totalTokens / 500), 20))
          msg += `${bar.padEnd(20)} **${c.totalTokens.toLocaleString()}t** — ${c.name}\n`
        }
        msg += `\n**Total: ${stats.totalTokens.toLocaleString()}t** se ativar tudo`
        await sendMessage(msg)
        break
      }

      case 'stats': {
        const s = getStats()
        let msg = '**📊 Estatísticas**\n\n'
        msg += `📦 ${s.services} serviços\n🔌 ${s.mcps} MCPs\n📂 ${s.groups} grupos\n`
        msg += `💰 ${s.totalTokens.toLocaleString()}t total\n`
        msg += `🔑 ${s.withKey} com key\n🔓 ${s.publicOnly} públicos`
        await sendMessage(msg)
        break
      }

      case 'flows': {
        let msg = '**⚡ Workflows**\n\n'
        for (const f of WORKFLOWS) {
          msg += `\`${f.id}\` — ${f.name} | ${f.cost}\n  ${f.services}\n`
        }
        await sendMessage(msg)
        break
      }

      case 'flow': {
        const name = args.trim().toLowerCase()
        const f = WORKFLOWS.find(w => w.id === name)
        if (!f) { await sendMessage(`❌ Workflow "${args}" não encontrado`); return }
        let msg = `⚡ **${f.name}**\n📋 ${f.services}\n💰 ${f.cost}\n`
        msg += `\nAtivar: \`easy-mcp-br flow ${f.id}\``
        await sendMessage(msg)
        break
      }

      case 'install': {
        let msg = '**📥 Instalação**\n\n```\n# npm\nnpx easy-mcp-br init\n\n# brew\nbrew install mateussiqueira/tap/easy-mcp-br\n```\n'
        msg += 'Docs: https://mateussiqueira.github.io/easy-mcp-br/'
        await sendMessage(msg)
        break
      }

      default:
        await sendMessage(`❓ Use /help`)
    }
  }

  // Get bot gateway. Discord uses WebSocket, but we'll use polling via messages endpoint
  // For simplicity, we respond to commands sent via the API
  // In production, use discord.js with gateway intents
  console.log('🤖 Discord bot ready (API mode). Send commands to the channel.')

  return { sendMessage, handleCommand }
}
