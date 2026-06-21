import chalk from 'chalk'
import { SERVICES, GROUPS } from './services/catalog.js'

const TOKEN_ESTIMATE = { baixo: 200, medio: 600, alto: 1800 }

export const WORKFLOWS = {
  'ecommerce-br': {
    name: 'E-commerce Brasileiro',
    description: 'VTEX + Correios + AbacatePay + Z-API — e-commerce completo com frete, pagamento e WhatsApp',
    services: ['vtex', 'correios', 'abacatepay', 'zapi'],
  },
  'payment-br': {
    name: 'Pagamentos Brasileiros',
    description: 'Asaas + AbacatePay + BrasilAPI — pagamentos, Pix e dados públicos',
    services: ['asaas', 'abacatepay', 'brasilapi'],
  },
  'dev-full': {
    name: 'Desenvolvimento Completo',
    description: 'GitHub + PostgreSQL + Redis + Filesystem — stack completa de desenvolvimento',
    services: ['github', 'postgres', 'redis', 'filesystem'],
  },
  'infra-br': {
    name: 'Infraestrutura Brasileira',
    description: 'Hostinger (todos os módulos) + BrasilAPI — hospedagem e dados públicos',
    services: ['hostinger', 'brasilapi'],
  },
  'fiscal-br': {
    name: 'Fiscal Brasileiro',
    description: 'Nuvem Fiscal + Omie — emissão de NF-e, NFSe e gestão ERP',
    services: ['nuvemfiscal', 'omie'],
  },
}

export function listWorkflows() {
  return Object.entries(WORKFLOWS).map(([id, wf]) => {
    let totalTokens = 0
    let totalMcps = 0
    for (const svcId of wf.services) {
      const svc = SERVICES[svcId]
      if (!svc) continue
      totalMcps += svc.mcpEntries.length
      totalTokens += svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
    }
    return { id, ...wf, totalTokens, totalMcps }
  })
}

export function getWorkflow(id) {
  const wf = WORKFLOWS[id]
  if (!wf) return null

  let totalTokens = 0
  let totalMcps = 0
  const serviceDetails = []

  for (const svcId of wf.services) {
    const svc = SERVICES[svcId]
    if (!svc) continue
    const svcTokens = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
    totalMcps += svc.mcpEntries.length
    totalTokens += svcTokens
    serviceDetails.push({
      id: svcId,
      name: svc.name,
      group: GROUPS[svc.group]?.name || svc.group,
      tokenLevel: svc.tokenCost || 'medio',
      mcpCount: svc.mcpEntries.length,
      tokens: svcTokens,
      needsApiKey: svc.needsApiKey !== false,
    })
  }

  return { id, ...wf, totalTokens, totalMcps, services: serviceDetails }
}
