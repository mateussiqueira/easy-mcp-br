import path from 'path'
import fs from 'fs'
import os from 'os'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

let _bootstrapCache = undefined

const extractAndStripFrontmatter = (content) => {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { frontmatter: {}, content }
  const frontmatterStr = match[1]
  const body = match[2]
  const frontmatter = {}
  for (const line of frontmatterStr.split('\n')) {
    const colonIdx = line.indexOf(':')
    if (colonIdx > 0) {
      const key = line.slice(0, colonIdx).trim()
      const value = line.slice(colonIdx + 1).trim().replace(/^["']|["']$/g, '')
      frontmatter[key] = value
    }
  }
  return { frontmatter, content: body }
}

export const EasyMcpBrPlugin = async ({ client, directory }) => {
  const homeDir = os.homedir()
  const easyMcpSkillsDir = path.resolve(__dirname, '../../skills')
  const brainDir = path.resolve(__dirname, '../../brain')

  const getBootstrapContent = () => {
    if (_bootstrapCache !== undefined) return _bootstrapCache

    const skillPath = path.join(easyMcpSkillsDir, 'easy-mcp-br', 'SKILL.md')
    const refPath = path.join(brainDir, 'reference.md')

    let parts = []

    if (fs.existsSync(refPath)) {
      parts.push(fs.readFileSync(refPath, 'utf8'))
    }

    if (fs.existsSync(skillPath)) {
      const fullContent = fs.readFileSync(skillPath, 'utf8')
      const { content } = extractAndStripFrontmatter(fullContent)
      parts.push(content)
    }

    if (!parts.length) {
      _bootstrapCache = null
      return null
    }

    _bootstrapCache = `<EXTREMELY_IMPORTANT>You have easy-mcp-br — Second Brain for Brazilian & Global MCPs.
The brain/reference.md and easy-mcp-br SKILL.md are included below. They are ALREADY LOADED.
Do NOT use the skill tool to load "easy-mcp-br" again.
${parts.join('\n\n')}</EXTREMELY_IMPORTANT>`
    return _bootstrapCache
  }

  return {
    config: async (config) => {
      config.skills = config.skills || {}
      config.skills.paths = config.skills.paths || []
      if (!config.skills.paths.includes(easyMcpSkillsDir)) {
        config.skills.paths.push(easyMcpSkillsDir)
      }
    },

    'experimental.chat.messages.transform': async (_input, output) => {
      const bootstrap = getBootstrapContent()
      if (!bootstrap || !output.messages.length) return
      const firstUser = output.messages.find(m => m.info.role === 'user')
      if (!firstUser || !firstUser.parts.length) return
      if (firstUser.parts.some(p => p.type === 'text' && p.text.includes('EXTREMELY_IMPORTANT'))) return
      const ref = firstUser.parts[0]
      firstUser.parts.unshift({ ...ref, type: 'text', text: bootstrap })
    },

    'tools.register': async (tools) => {
      const mcpStatePath = path.join(homeDir, '.config', 'opencode', 'easy-mcp-br-state.json')

      const readState = () => {
        try {
          if (fs.existsSync(mcpStatePath)) {
            return JSON.parse(fs.readFileSync(mcpStatePath, 'utf8'))
          }
        } catch {}
        return { active: [], catalog: {} }
      }

      const writeState = (state) => {
        const dir = path.dirname(mcpStatePath)
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(mcpStatePath, JSON.stringify(state, null, 2), 'utf8')
      }

      tools.push({
        name: 'list_mcps',
        description: 'List all available MCP services from the easy-mcp-br catalog with token costs',
        inputSchema: { type: 'object', properties: {}, required: [] },
        handler: async () => {
          try {
            const { listServices, getServicesByGroup, GROUPS } = await import('../../src/services/catalog.js')
            const available = listServices()
            const grouped = getServicesByGroup()
            const state = readState()
            let text = '# 📦 easy-mcp-br Catalog\n\n'
            for (const [groupId, services] of Object.entries(grouped)) {
              const g = GROUPS[groupId]
              if (!g) continue
              const mcpCount = services.reduce((a, s) => a + s.mcpEntries.length, 0)
              text += `## ${g.emoji} ${g.name} (${mcpCount} MCPs)\n`
              for (const svc of services) {
                const tokenCost = svc.mcpEntries.reduce((t, e) => t + ({ baixo: 200, medio: 600, alto: 1800 }[svc.tokenCost] || 600), 0)
                const active = state.active.some(a => a.startsWith(svc.id))
                const icon = active ? '✅' : ({ baixo: '🟢', medio: '🟡', alto: '🔴' }[svc.tokenCost] || '⚪')
                text += `- ${icon} \`${svc.id}\` ~${tokenCost}t ${active ? '**ATIVO**' : ''}\n`
                text += `  ${svc.description}\n`
              }
              text += '\n'
            }
            text += `📊 ${available.length} serviços disponíveis\nUse \`activate_mcp\` to activate one.`
            return { content: [{ type: 'text', text }] }
          } catch (err) {
            return { content: [{ type: 'text', text: `Error: ${err.message}` }], isError: true }
          }
        }
      })

      tools.push({
        name: 'activate_mcp',
        description: 'Activate an MCP service by adding it to opencode config',
        inputSchema: {
          type: 'object',
          properties: {
            serviceId: { type: 'string', description: 'Service ID (e.g., asaas, stripe, hostinger)' },
            apiKey: { type: 'string', description: 'API key (if required)' }
          },
          required: ['serviceId']
        },
        handler: async ({ serviceId, apiKey }) => {
          try {
            const { SERVICES } = await import('../../src/services/catalog.js')
            const svc = SERVICES[serviceId]
            if (!svc) return { content: [{ type: 'text', text: `Service "${serviceId}" not found in catalog.` }], isError: true }

            const { findConfig, readConfig, writeConfig, getMcpSection, setMcpSection } = await import('../../src/config.js')
            const configPath = findConfig()
            let config
            try { config = readConfig(configPath) } catch { config = { $schema: 'https://opencode.ai/config.json', model: 'opencode-go/kimi-k2.6' } }

            const mcpSection = getMcpSection(config) || {}
            let key = apiKey || ''
            if (svc.needsApiKey !== false && !key) {
              return { content: [{ type: 'text', text: `API key required for ${svc.name}. Please provide it.` }], isError: true }
            }

            for (const entry of svc.mcpEntries) {
              const env = entry.envVar && key ? { [entry.envVar]: key } : {}
              mcpSection[entry.id] = { type: 'local', command: entry.command, env }
            }

            setMcpSection(config, mcpSection)
            writeConfig(configPath, config)

            const state = readState()
            if (!state.active.includes(serviceId)) state.active.push(serviceId)
            writeState(state)

            const tokenCost = svc.mcpEntries.reduce((t, e) => t + ({ baixo: 200, medio: 600, alto: 1800 }[svc.tokenCost] || 600), 0)
            return { content: [{ type: 'text', text: `✅ ${svc.name} activated (${svc.mcpEntries.length} MCPs, ~${tokenCost}t). Restart opencode or reload config.` }] }
          } catch (err) {
            return { content: [{ type: 'text', text: `Error: ${err.message}` }], isError: true }
          }
        }
      })

      tools.push({
        name: 'deactivate_mcp',
        description: 'Deactivate an MCP service by removing it from opencode config',
        inputSchema: {
          type: 'object',
          properties: {
            serviceId: { type: 'string', description: 'Service ID (e.g., asaas, stripe)' }
          },
          required: ['serviceId']
        },
        handler: async ({ serviceId }) => {
          try {
            const { SERVICES } = await import('../../src/services/catalog.js')
            const svc = SERVICES[serviceId]
            if (!svc) return { content: [{ type: 'text', text: `Service "${serviceId}" not found.` }], isError: true }

            const { findConfig, readConfig, writeConfig, getMcpSection, setMcpSection } = await import('../../src/config.js')
            const configPath = findConfig()
            let config
            try { config = readConfig(configPath) } catch { return { content: [{ type: 'text', text: 'Config not found.' }], isError: true } }

            const mcpSection = getMcpSection(config)
            if (!mcpSection) return { content: [{ type: 'text', text: 'No active MCPs.' }] }

            let removed = 0
            for (const entry of svc.mcpEntries) {
              if (mcpSection[entry.id]) { delete mcpSection[entry.id]; removed++ }
            }

            setMcpSection(config, mcpSection)
            writeConfig(configPath, config)

            const state = readState()
            state.active = state.active.filter(a => a !== serviceId)
            writeState(state)

            return { content: [{ type: 'text', text: `✅ ${svc.name} deactivated (${removed} MCP(s) removed). Restart opencode or reload config.` }] }
          } catch (err) {
            return { content: [{ type: 'text', text: `Error: ${err.message}` }], isError: true }
          }
        }
      })

      tools.push({
        name: 'mcp_brain',
        description: 'Get token budget report or search the second brain for MCP recommendations',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'What you need (e.g., "pix payment", "nfe", "whatsapp")' }
          },
          required: ['query']
        },
        handler: async ({ query }) => {
          try {
            const { listServices, SERVICES, GROUPS } = await import('../../src/services/catalog.js')
            const lower = query.toLowerCase()
            const matched = listServices().filter(s => {
              const svc = SERVICES[s.id]
              return s.name.toLowerCase().includes(lower) ||
                s.description.toLowerCase().includes(lower) ||
                s.tags.some(t => t.toLowerCase().includes(lower)) ||
                s.groupName.toLowerCase().includes(lower) ||
                (svc.tags || []).some(t => t.toLowerCase().includes(lower))
            })

            let text = `# 🧠 MCP Brain — Search: "${query}"\n\n`
            if (!matched.length) {
              text += 'No results. Try: pix, pagamento, nfe, cep, github, etc.\n\n'
            } else {
              text += `Found ${matched.length} result(s):\n\n`
              for (const s of matched) {
                const svc = SERVICES[s.id]
                const grp = GROUPS[svc.group]
                const tokenCost = svc.mcpEntries.reduce((t, e) => t + ({ baixo: 200, medio: 600, alto: 1800 }[svc.tokenCost] || 600), 0)
                text += `- \`${s.id}\` (${grp?.emoji || ''} ${grp?.name || ''}) ~${tokenCost}t\n`
                text += `  ${s.description}\n`
                if (svc.tags?.length) text += `  Tags: ${svc.tags.join(', ')}\n`
                text += '\n'
              }
            }

            text += '---\nUse `activate_mcp` to add one to your config.\n'
            return { content: [{ type: 'text', text }] }
          } catch (err) {
            return { content: [{ type: 'text', text: `Error: ${err.message}` }], isError: true }
          }
        }
      })
    }
  }
}
