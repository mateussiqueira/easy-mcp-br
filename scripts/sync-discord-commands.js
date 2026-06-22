#!/usr/bin/env node
import 'dotenv/config'

const token = process.env.DISCORD_BOT_TOKEN
if (!token) {
  console.error('DISCORD_BOT_TOKEN não definido')
  process.exit(1)
}

// Register global slash commands
const commands = [
  { name: 'mcps', description: 'Listar grupos de MCPs disponíveis' },
  { name: 'list', description: 'Listar MCPs de um grupo' },
  { name: 'search', description: 'Buscar serviços no catálogo' },
  { name: 'info', description: 'Detalhes de um serviço' },
  { name: 'budget', description: 'Custo de tokens por grupo' },
  { name: 'stats', description: 'Estatísticas do catálogo' },
  { name: 'flows', description: 'Listar workflows' },
  { name: 'flow', description: 'Detalhes de um workflow' },
  { name: 'install', description: 'Como instalar o easy-mcp-br' },
  { name: 'help', description: 'Lista de comandos' },
]

// Get bot application ID
const appRes = await fetch('https://discord.com/api/v10/users/@me', {
  headers: { 'Authorization': `Bot ${token}` },
})
const app = await appRes.json()
const appId = app.id

// Register commands
const res = await fetch(`https://discord.com/api/v10/applications/${appId}/commands`, {
  method: 'PUT',
  headers: {
    'Authorization': `Bot ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(commands),
})

const data = await res.json()
if (Array.isArray(data)) {
  console.log('✅ Comandos Discord sincronizados:', data.length)
} else {
  console.error('❌ Erro:', data)
}
