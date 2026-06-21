#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import {
  ListToolsRequestSchema,
  CallToolRequestSchema,
} from '@modelcontextprotocol/sdk/types.js'
import { SERVICES, GROUPS, listServices, getServicesByGroup } from '../src/services/catalog.js'

const TOKEN_ESTIMATE = { baixo: 200, medio: 600, alto: 1800 }

const server = new Server(
  { name: 'easy-mcp-br-mcp', version: '1.0.0' },
  { capabilities: { tools: {} } }
)

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'list_services',
      description: 'List all catalog services organized by group with token costs and MCP counts',
      inputSchema: { type: 'object', properties: {}, required: [] },
    },
    {
      name: 'search_services',
      description: 'Search services by name, description, tags, or group name',
      inputSchema: {
        type: 'object',
        properties: {
          term: { type: 'string', description: 'Search term' },
        },
        required: ['term'],
      },
    },
    {
      name: 'service_info',
      description: 'Get full details of a specific service including MCP entries, setup guide, and tags',
      inputSchema: {
        type: 'object',
        properties: {
          serviceId: { type: 'string', description: 'Service ID (e.g., asaas, stripe, hostinger)' },
        },
        required: ['serviceId'],
      },
    },
    {
      name: 'generate_config',
      description: 'Generate an opencode.jsonc config snippet for one or more services',
      inputSchema: {
        type: 'object',
        properties: {
          services: { type: 'array', items: { type: 'string' }, description: 'Service IDs to include' },
          apiKeys: { type: 'object', description: 'Optional API keys per service ID', additionalProperties: { type: 'string' } },
        },
        required: ['services'],
      },
    },
    {
      name: 'token_budget',
      description: 'Show token cost estimates for all service groups',
      inputSchema: { type: 'object', properties: {}, required: [] },
    },
  ],
}))

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params

  switch (name) {
    case 'list_services': {
      const grouped = getServicesByGroup()
      let text = '# 📦 easy-mcp-br — Service Catalog\n\n'

      for (const [groupId, services] of Object.entries(grouped)) {
        const g = GROUPS[groupId]
        if (!g) continue
        const groupTokens = services.reduce((a, svc) =>
          a + svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0), 0)
        text += `## ${g.emoji} ${g.name} (~${groupTokens}t)\n`
        text += `${g.description}\n\n`

        for (const svc of services) {
          const svcTokens = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
          const icon = ({ baixo: '🟢', medio: '🟡', alto: '🔴' })[svc.tokenCost] || '⚪'
          const keyInfo = svc.needsApiKey !== false ? '🔑' : '🔓'
          text += `- ${icon} ${keyInfo} \`${svc.id}\` — ${svc.name}\n`
          text += `  ${svc.description}\n`
          text += `  ~${svcTokens}t | ${svc.mcpEntries.length} MCP(s) | tools: ${svc.mcpEntries.reduce((a, e) => a + extractToolCount(e.description), 0)}\n`
          if (svc.tags?.length) text += `  tags: ${svc.tags.join(', ')}\n`
          text += '\n'
        }
      }

      const all = listServices()
      const totalTokens = all.reduce((a, s) => a + s.totalTools * 50, 0)
      text += `---\n📊 ${Object.keys(SERVICES).length} services, ${all.reduce((a, s) => a + s.mcpCount, 0)} MCPs, ~${totalTokens.toLocaleString()}t total\n`

      return { content: [{ type: 'text', text }] }
    }

    case 'search_services': {
      const { term } = args
      const lowerTerm = term.toLowerCase()
      const all = listServices()

      const matched = all.filter(s => {
        const svc = SERVICES[s.id]
        return (
          s.name.toLowerCase().includes(lowerTerm) ||
          s.description.toLowerCase().includes(lowerTerm) ||
          s.tags.some(t => t.toLowerCase().includes(lowerTerm)) ||
          s.groupName.toLowerCase().includes(lowerTerm) ||
          (svc.tags || []).some(t => t.toLowerCase().includes(lowerTerm)) ||
          s.id.toLowerCase().includes(lowerTerm)
        )
      })

      if (!matched.length) {
        return { content: [{ type: 'text', text: `No results for "${term}". Try: pix, pagamento, nfe, cep, github, etc.` }] }
      }

      let text = `# 🔍 ${matched.length} result(s) for "${term}"\n\n`
      for (const s of matched) {
        const svc = SERVICES[s.id]
        const grp = GROUPS[svc.group]
        const svcTokens = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
        text += `- \`${s.id}\` — ${s.name} (${grp?.emoji || ''} ${grp?.name || ''}) ~${svcTokens}t\n`
        text += `  ${s.description}\n`
        if (svc.tags?.length) text += `  tags: ${svc.tags.join(', ')}\n`
        text += '\n'
      }

      return { content: [{ type: 'text', text }] }
    }

    case 'service_info': {
      const { serviceId } = args
      const svc = SERVICES[serviceId]
      if (!svc) {
        return {
          content: [{ type: 'text', text: `Service "${serviceId}" not found. Use list_services to see all.` }],
          isError: true,
        }
      }

      const group = GROUPS[svc.group]
      const tokenCost = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)

      let text = `# ${svc.name}\n\n`
      text += `${svc.description}\n\n`
      text += `- **Group:** ${group?.emoji || ''} ${group?.name || svc.group}\n`
      text += `- **ID:** \`${serviceId}\`\n`
      text += `- **Token cost:** ~${tokenCost}t (${svc.tokenCost})\n`
      text += `- **API Key:** ${svc.needsApiKey === false ? 'Not required 🔓' : 'Required 🔑'}\n`

      if (svc.tags?.length) {
        text += `- **Tags:** ${svc.tags.join(', ')}\n`
      }

      if (svc.setupSteps?.length) {
        text += `\n**Setup:**\n`
        svc.setupSteps.forEach(s => { text += `- ${s}\n` })
      }

      if (svc.setupGuide) {
        text += `\n**Guide:** ${svc.setupGuide}\n`
      }

      text += `\n**MCP Entries (${svc.mcpEntries.length}):**\n\n`
      for (const entry of svc.mcpEntries) {
        text += `- \`${entry.id}\`\n`
        text += `  - Command: \`${entry.command.join(' ')}\`\n`
        text += `  - Description: ${entry.description}\n`
        text += `  - Env var: ${entry.envVar || 'N/A (public)'}\n`
        text += '\n'
      }

      return { content: [{ type: 'text', text }] }
    }

    case 'generate_config': {
      const { services, apiKeys } = args
      const mcpServers = {}

      for (const id of services) {
        const svc = SERVICES[id]
        if (!svc) continue
        for (const entry of svc.mcpEntries) {
          const key = (apiKeys && apiKeys[id]) || ''
          const env = entry.envVar && key ? { [entry.envVar]: key } : {}
          mcpServers[entry.id] = { type: 'local', command: entry.command, env }
        }
      }

      if (!Object.keys(mcpServers).length) {
        return { content: [{ type: 'text', text: 'No valid services found.' }], isError: true }
      }

      const config = {
        $schema: 'https://opencode.ai/config.json',
        model: 'opencode-go/kimi-k2.6',
        mcp: mcpServers,
      }

      return { content: [{ type: 'text', text: `\`\`\`jsonc\n${JSON.stringify(config, null, 2)}\n\`\`\`` }] }
    }

    case 'token_budget': {
      const grouped = getServicesByGroup()
      let text = '# 📊 Token Budget — easy-mcp-br\n\n'
      let total = 0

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

        text += `## ${g.emoji} ${g.name}: ~${groupTokens.toLocaleString()}t\n`
        for (const svc of services) {
          const svcTokens = svc.mcpEntries.reduce((a, e) => a + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
          const icon = ({ baixo: '🟢', medio: '🟡', alto: '🔴' })[svc.tokenCost] || '⚪'
          const key = svc.needsApiKey === false ? '🔓' : '🔑'
          text += `- ${icon} ${key} \`${svc.id}\`: ~${svcTokens}t | ${svc.description}\n`
        }
        text += '\n'
      }

      text += `---\n**Total if all active: ~${total.toLocaleString()}t**\n`
      text += 'Recommendation: keep under 3000t (only groups you need).\n'

      return { content: [{ type: 'text', text }] }
    }

    default:
      return { content: [{ type: 'text', text: `Unknown tool: ${name}` }], isError: true }
  }
})

function extractToolCount(desc) {
  const m = desc.match(/(\d+)\s*ferramentas?/)
  return m ? parseInt(m[1]) : 0
}

const transport = new StdioServerTransport()
await server.connect(transport)
