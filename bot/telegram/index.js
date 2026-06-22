import { getAllGroups, getServicesInGroup, findService, getServiceDetail, getTokenCosts, getStats, WORKFLOWS } from '../shared/catalog.js'

export default function runTelegramBot(token, chatId) {
  if (!token) {
    console.log('Telegram: sem TELEGRAM_BOT_TOKEN, pulando...')
    return
  }

  const TELEGRAM_API = `https://api.telegram.org/bot${token}`

  async function sendMessage(text, parseMode = 'Markdown') {
    if (!chatId) return
    const chunks = splitText(text, 4000)
    for (const chunk of chunks) {
      try {
        const url = `${TELEGRAM_API}/sendMessage`
        const body = { chat_id: chatId, text: chunk, parse_mode: parseMode }
        await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      } catch (e) {
        console.error('Telegram send error:', e.message)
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
      case '/start':
      case '/help': {
        let msg = '*🧠 easy-mcp-br Bot*\n\n'
        msg += 'Comandos:\n'
        msg += '`/mcps` — Listar grupos\n'
        msg += '`/list <grupo>` — MCPs de um grupo\n'
        msg += '`/search <termo>` — Buscar serviços\n'
        msg += '`/info <id>` — Detalhes do serviço\n'
        msg += '`/budget` — Custo de tokens\n'
        msg += '`/stats` — Estatísticas\n'
        msg += '`/flows` — Workflows\n'
        msg += '`/flow <nome>` — Detalhes do workflow\n'
        msg += '`/install` — Como instalar\n'
        msg += '`/help` — Esta mensagem\n'
        msg += '\n*108 serviços, 115 MCPs, 20 grupos*'
        await sendMessage(msg)
        break
      }

      case '/mcps': {
        const groups = getAllGroups()
        let msg = '*📦 Grupos Disponíveis*\n\n'
        for (const g of groups) {
          const count = getServicesInGroup(g.id).length
          msg += `${g.emoji} *${g.name}* — ${count} serviços\n`
          msg += `  ${g.description}\n`
        }
        msg += `\nTotal: *${getStats().services} serviços*`
        await sendMessage(msg)
        break
      }

      case '/list': {
        const groupName = args.trim().toLowerCase()
        const groups = getAllGroups()
        const match = groups.find(g => g.id.includes(groupName) || g.name.toLowerCase().includes(groupName))
        if (!match) {
          await sendMessage(`❌ Grupo "${args}" não encontrado. Use /mcps para listar grupos.`)
          return
        }
        const services = getServicesInGroup(match.id)
        let msg = `${match.emoji} *${match.name}*\n\n`
        for (const s of services) {
          const costDot = s.tokenCost === 'baixo' ? '🟢' : s.tokenCost === 'alto' ? '🔴' : '🟡'
          msg += `${costDot} \`${s.id}\` — ${s.name}\n`
          msg += `  ${s.mcpCount} MCPs | ${s.needsApiKey ? '🔑' : '🔓'} ${s.description}\n`
        }
        msg += `\nTotal: ${services.length} serviços`
        await sendMessage(msg)
        break
      }

      case '/search': {
        const term = args.trim().toLowerCase()
        if (!term) { await sendMessage('🔍 Use: /search <termo>'); return }
        const results = findService(term)
        if (results.length === 0) { await sendMessage(`❌ Nada encontrado para "${term}"`); return }
        let msg = `🔍 *Resultados para "${term}"*\n\n`
        for (const r of results.slice(0, 15)) {
          const dot = r.tokenCost === 'baixo' ? '🟢' : r.tokenCost === 'alto' ? '🔴' : '🟡'
          msg += `${dot} \`${r.id}\` — ${r.name} (${r.groupName})\n`
        }
        if (results.length > 15) msg += `\n...e mais ${results.length - 15} resultados`
        await sendMessage(msg)
        break
      }

      case '/info': {
        const id = args.trim().toLowerCase()
        if (!id) { await sendMessage('ℹ️ Use: /info <id>'); return }
        const detail = getServiceDetail(id)
        if (!detail) { await sendMessage(`❌ Serviço "${id}" não encontrado`); return }
        const dot = detail.tokenCost === 'baixo' ? '🟢' : detail.tokenCost === 'alto' ? '🔴' : '🟡'
        let msg = `${dot} *${detail.name}* (\`${detail.id}\`)\n`
        msg += `📦 Grupo: ${detail.groupName}\n`
        msg += `📝 ${detail.description}\n`
        msg += `🔐 ${detail.needsApiKey ? 'Requer key: ' + detail.envVar : '🔓 Público (sem key)'}\n`
        msg += `💰 Custo: ${detail.tokenCost} (~${detail.tokenCost === 'baixo' ? '200' : detail.tokenCost === 'alto' ? '1800' : '600'}t)\n`
        msg += `🔧 ${detail.mcpCount} entrada(s) MCP\n`
        if (detail.setupGuide) msg += `📖 Docs: ${detail.setupGuide}\n`
        msg += `\n🏷️ Tags: ${detail.tags.join(', ')}`
        await sendMessage(msg)
        break
      }

      case '/budget': {
        const costs = getTokenCosts()
        const stats = getStats()
        let msg = '*💰 Token Budget*\n\n'
        for (const c of costs) {
          const barLen = Math.round(c.totalTokens / 500)
          const bar = '█'.repeat(Math.min(barLen, 20))
          msg += `${bar.padEnd(20)} *${c.totalTokens.toLocaleString()}t* — ${c.name}\n`
          msg += `  ${c.services.slice(0, 3).join(', ')}${c.services.length > 3 ? ` e +${c.services.length - 3}` : ''}\n`
        }
        msg += `\n📊 *Total: ${stats.totalTokens.toLocaleString()}t* se ativar TUDO`
        msg += `\n✅ Recomendado: abaixo de 3.000t`
        await sendMessage(msg)
        break
      }

      case '/stats': {
        const stats = getStats()
        let msg = '*📊 Estatísticas*\n\n'
        msg += `📦 ${stats.services} serviços\n`
        msg += `🔌 ${stats.mcps} entradas MCP\n`
        msg += `📂 ${stats.groups} grupos\n`
        msg += `💰 ${stats.totalTokens.toLocaleString()} tokens (se ativar tudo)\n`
        msg += `🔑 ${stats.withKey} requerem API key\n`
        msg += `🔓 ${stats.publicOnly} são públicos (sem key)\n`
        await sendMessage(msg)
        break
      }

      case '/flows': {
        let msg = '*⚡ Workflows Disponíveis*\n\n'
        for (const f of WORKFLOWS) {
          msg += `\`${f.id}\` — ${f.name}\n`
          msg += `  ${f.services} | ${f.cost}\n`
        }
        msg += '\nDetalhes: /flow <nome>'
        await sendMessage(msg)
        break
      }

      case '/flow': {
        const name = args.trim().toLowerCase()
        const flow = WORKFLOWS.find(f => f.id === name)
        if (!flow) { await sendMessage(`❌ Workflow "${args}" não encontrado. Use /flows`); return }
        let msg = `⚡ *${flow.name}*\n\n`
        msg += `📋 ${flow.services}\n`
        msg += `💰 ${flow.cost}\n`
        msg += `\nAtivar: \`easy-mcp-br flow ${flow.id}\``
        await sendMessage(msg)
        break
      }

      case '/install': {
        let msg = '*📥 Instalação*\n\n'
        msg += '```bash\n'
        msg += '# npm (recomendado)\n'
        msg += 'npx easy-mcp-br init\n\n'
        msg += '# npm global\n'
        msg += 'npm install -g easy-mcp-br\n\n'
        msg += '# Homebrew\n'
        msg += 'brew install mateussiqueira/tap/easy-mcp-br\n'
        msg += '```\n'
        msg += 'Docs: https://mateussiqueira.github.io/easy-mcp-br/'
        await sendMessage(msg)
        break
      }

      default:
        await sendMessage(`❓ Comando desconhecido: ${cmd}. Use /help`)
    }
  }

  // Polling loop (long polling)
  let offset = 0
  async function poll() {
    try {
      const url = `${TELEGRAM_API}/getUpdates?timeout=30&offset=${offset}`
      const res = await fetch(url)
      const data = await res.json()
      if (data.ok && data.result) {
        for (const update of data.result) {
          offset = update.update_id + 1
          const msg = update.message
          if (!msg?.text) continue

          // Only respond to commands in the configured chat
          if (chatId && String(msg.chat.id) !== String(chatId)) continue

          const text = msg.text.trim()
          if (!text.startsWith('/')) continue

          const parts = text.split(/\s+/)
          const cmd = parts[0].toLowerCase().split('@')[0]
          const args = parts.slice(1).join(' ')

          try {
            await handleCommand(cmd, args)
          } catch (e) {
            console.error('Command error:', e.message)
            await sendMessage('❌ Erro ao processar comando')
          }
        }
      }
    } catch (e) {
      console.error('Poll error:', e.message)
    }
    setTimeout(poll, 1000)
  }

  console.log('🤖 Telegram bot iniciado. Polling...')
  poll()

  return { sendMessage }
}
