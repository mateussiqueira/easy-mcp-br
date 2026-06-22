#!/usr/bin/env node
import 'dotenv/config'
import runTelegramBot from './telegram/index.js'
import runDiscordBot from './discord/index.js'

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_OPS_BOT_TOKEN
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || process.env.TELEGRAM_OPS_DEFAULT_CHAT_ID
const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN
const DISCORD_CHANNEL_ID = process.env.DISCORD_CHANNEL_ID

console.log('🧠 easy-mcp-br Bot')
console.log('────────────────')

if (TELEGRAM_BOT_TOKEN) {
  console.log('🤖 Telegram: ativo')
  runTelegramBot(TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID)
} else {
  console.log('🤖 Telegram: sem token (defina TELEGRAM_BOT_TOKEN)')
}

if (DISCORD_BOT_TOKEN) {
  console.log('🤖 Discord: ativo')
  runDiscordBot(DISCORD_BOT_TOKEN, DISCORD_CHANNEL_ID)
} else {
  console.log('🤖 Discord: sem token (defina DISCORD_BOT_TOKEN)')
}

if (!TELEGRAM_BOT_TOKEN && !DISCORD_BOT_TOKEN) {
  console.log('\n⚠️  Nenhum bot configurado.')
  console.log('   Crie um arquivo .env com:')
  console.log('   TELEGRAM_BOT_TOKEN=seu_token')
  console.log('   TELEGRAM_CHAT_ID=seu_chat_id')
  console.log('   DISCORD_BOT_TOKEN=seu_token')
  console.log('   DISCORD_CHANNEL_ID=seu_channel_id')
  process.exit(1)
}
