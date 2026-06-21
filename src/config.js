import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import stripJsonComments from 'strip-json-comments'

const CONFIG_PATHS = [
  join(homedir(), '.config', 'opencode', 'opencode.jsonc'),
  join(homedir(), '.opencode.jsonc'),
  resolve('opencode.jsonc'),
  resolve('.opencode.jsonc'),
]

export function findConfig() {
  for (const p of CONFIG_PATHS) {
    if (existsSync(p)) return p
  }

  const defaultPath = join(homedir(), '.config', 'opencode', 'opencode.jsonc')
  return defaultPath
}

export function readConfig(path) {
  const raw = readFileSync(path, 'utf-8')
  const stripped = stripJsonComments(raw)
  return JSON.parse(stripped)
}

export function writeConfig(path, data) {
  const json = JSON.stringify(data, null, 2) + '\n'
  writeFileSync(path, json, 'utf-8')
}

export function getMcpSection(config) {
  return config.mcp || config.mcpServers || {}
}

export function setMcpSection(config, mcpEntries) {
  if (config.mcp !== undefined) {
    config.mcp = mcpEntries
  } else {
    config.mcpServers = mcpEntries
  }
}

export function getMcpSectionName(config) {
  if (config.mcp !== undefined) return 'mcp'
  return 'mcpServers'
}
