#!/usr/bin/env node
import 'dotenv/config'

const token = process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_OPS_BOT_TOKEN
if (!token) {
  console.error('TELEGRAM_BOT_TOKEN não definido')
  process.exit(1)
}

const commands = [
  { command: 'mcps', description: 'Listar grupos de MCPs disponíveis' },
  { command: 'list', description: 'Listar MCPs de um grupo: /list <grupo>' },
  { command: 'search', description: 'Buscar serviços: /search <termo>' },
  { command: 'info', description: 'Detalhes de um serviço: /info <id>' },
  { command: 'budget', description: 'Custo de tokens por grupo' },
  { command: 'stats', description: 'Estatísticas do catálogo' },
  { command: 'flows', description: 'Listar workflows disponíveis' },
  { command: 'flow', description: 'Detalhes de um workflow: /flow <nome>' },
  { command: 'install', description: 'Como instalar o easy-mcp-br' },
  { command: 'help', description: 'Lista de comandos' },
]

const res = await fetch(`https://api.telegram.org/bot${token}/setMyCommands`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ commands }),
})

const data = await res.json()
if (data.ok) {
  console.log('✅ Comandos Telegram sincronizados:', commands.length)
} else {
  console.error('❌ Erro:', data.description)
}
