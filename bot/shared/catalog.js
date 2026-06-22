import { GROUPS, SERVICES, listServices, getServicesByGroup } from '../../src/services/catalog.js'

export function getAllGroups() {
  return Object.entries(GROUPS).map(([id, g]) => ({
    id, name: g.name, emoji: g.emoji, description: g.description,
  }))
}

export function getGroup(groupId) {
  return GROUPS[groupId]
}

export function getServicesInGroup(groupId) {
  const all = listServices()
  return all.filter(s => s.group === groupId)
}

export function findService(query) {
  const lower = query.toLowerCase()
  const all = listServices()
  return all.filter(s =>
    s.id.includes(lower) ||
    s.name.toLowerCase().includes(lower) ||
    s.tags.some(t => t.includes(lower))
  )
}

export function getServiceDetail(id) {
  const svc = SERVICES[id]
  if (!svc) return null
  return {
    id,
    name: svc.name,
    group: svc.group,
    groupName: GROUPS[svc.group]?.name,
    description: svc.description,
    tokenCost: svc.tokenCost,
    needsApiKey: svc.needsApiKey !== false,
    envVar: svc.mcpEntries[0]?.envVar || 'Nenhuma',
    mcpCount: svc.mcpEntries.length,
    tags: svc.tags || [],
    setupGuide: svc.setupGuide,
    setupSteps: svc.setupSteps || [],
  }
}

export function getTokenCosts() {
  const groups = {}
  for (const svc of listServices()) {
    const g = svc.groupName
    if (!groups[g]) groups[g] = { name: g, services: [], totalTokens: 0 }
    const cost = svc.tokenCost === 'baixo' ? 200 : svc.tokenCost === 'alto' ? 1800 : 600
    groups[g].services.push(svc.name)
    groups[g].totalTokens += cost
  }
  return Object.values(groups).sort((a, b) => a.totalTokens - b.totalTokens)
}

export function getStats() {
  const all = listServices()
  const mcpCount = all.reduce((a, s) => a + s.mcpCount, 0)
  const totalTokens = all.reduce((a, s) => {
    const cost = s.tokenCost === 'baixo' ? 200 : s.tokenCost === 'alto' ? 1800 : 600
    return a + cost
  }, 0)
  return {
    services: all.length,
    mcps: mcpCount,
    groups: Object.keys(GROUPS).length,
    totalTokens,
    withKey: all.filter(s => s.needsApiKey).length,
    publicOnly: all.filter(s => !s.needsApiKey).length,
  }
}

export const WORKFLOWS = [
  { id: 'ecommerce-br', name: 'E-commerce BR', services: ['VTEX + Correios + AbacatePay + Z-API'], cost: '~3.200t' },
  { id: 'payment-br', name: 'Pagamento BR', services: ['Mercado Pago + Asaas + AbacatePay'], cost: '~2.600t' },
  { id: 'dev-full', name: 'Dev Full', services: ['GitHub + PostgreSQL + Redis + Filesystem'], cost: '~2.000t' },
  { id: 'infra-br', name: 'Infra BR', services: ['Hostinger (7 MCPs)'], cost: '~12.600t' },
  { id: 'fiscal-br', name: 'Fiscal BR', services: ['Nuvem Fiscal + Omie + Bling'], cost: '~1.800t' },
]
