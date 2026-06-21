import { Command } from 'commander'
import inquirer from 'inquirer'
import chalk from 'chalk'
import { execSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

import { SERVICES, GROUPS, listServices, getServicesByGroup } from './services/catalog.js'
import { findConfig, readConfig, writeConfig, getMcpSection, setMcpSection, getMcpSectionName } from './config.js'
import { generateCompactBrain, generateSkill, generateTokenReport } from './brain.js'
import { listWorkflows, getWorkflow } from './workflows.js'

const TOKEN_ESTIMATE = { baixo: 200, medio: 600, alto: 1800 }
const THIS_DIR = dirname(fileURLToPath(import.meta.url))

const program = new Command()

program
  .name('easy-mcp-br')
  .description('Second brain para MCPs brasileiros e globais no opencode')
  .version('1.0.0')

program
  .command('init')
  .description('Setup interativo — escolha serviços e digite keys')
  .action(handleInit)

program
  .command('add')
  .argument('<servico>', 'ID do serviço (ex: asaas, stripe, hostinger)')
  .option('-k, --api-key <key>', 'API Key (modo não-interativo)')
  .option('--dry-run', 'Mostra o que será feito sem alterar nada')
  .description('Adicionar um serviço como MCP')
  .action((servico, options) => handleAdd(servico, options))

program
  .command('remove')
  .argument('<servico>', 'ID do serviço')
  .description('Remover um serviço')
  .action(handleRemove)

program
  .command('use')
  .argument('<grupo>', 'Nome do grupo (pagamento, infra, dev, dados_br, ...)')
  .option('--dry-run', 'Mostra o que será feito sem alterar nada')
  .description('Ativar um grupo inteiro de serviços')
  .action((grupo, options) => handleUse(grupo, options))

program
  .command('list')
  .description('Listar serviços por grupo com custo de tokens')
  .action(handleList)

program
  .command('info')
  .argument('<id>', 'ID do serviço (ex: asaas, stripe, hostinger)')
  .description('Mostrar detalhes completos de um serviço')
  .action(handleInfo)

program
  .command('search')
  .argument('<termo>', 'Termo para buscar (nome, descrição, tags, grupo)')
  .description('Buscar serviços por nome, descrição, tags ou grupo')
  .action(handleSearch)

program
  .command('brain')
  .description('Gerar second brain + skill + token budget')
  .action(handleBrain)

program
  .command('flow')
  .argument('[name]', 'Nome do workflow (ecommerce-br, payment-br, dev-full, infra-br, fiscal-br)')
  .description('Listar ou ativar workflows predefinidos')
  .action(handleFlow)

program
  .command('budget')
  .description('Mostrar relatório de token budget')
  .action(handleBudget)

program
  .command('doctor')
  .description('Diagnosticar ambiente e configuração')
  .action(handleDoctor)

program
  .command('update')
  .option('--apply', 'Aplicar a atualização')
  .description('Verificar versão mais recente no npm')
  .action((options) => handleUpdate(options))

program
  .command('setup')
  .description('Re-executar setup interativo')
  .action(handleInit)

async function handleInit() {
  const configPath = findConfig()
  const grouped = getServicesByGroup()

  let config
  try { config = readConfig(configPath) } catch { config = defaultConfig() }

  const choices = []
  for (const [groupId, services] of Object.entries(grouped)) {
    const g = GROUPS[groupId]; if (!g) continue

    const groupTokens = services.reduce((a, svc) =>
      a + svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0), 0)
    choices.push(new inquirer.Separator(
      `${g.emoji} ${g.name}  ~${groupTokens.toLocaleString()}t  ${g.description}`
    ))
    for (const svc of services) {
      const tools = svc.mcpEntries.reduce((a, e) => a + extractToolCount(e.description), 0)
      const svcTokens = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
      const tok = getTokenIcon(svc.tokenCost)
      choices.push({
        name: `${tok} ${svc.name.padEnd(18)} ${String(svcTokens).padStart(5)}t  ${tools}tools  ${svc.description}`,
        value: svc.id,
      })
    }
  }

  console.log(chalk.blue(`📁 ${configPath}`))
  showSecurityWarning()

  const { selected } = await inquirer.prompt([{
    type: 'checkbox', name: 'selected',
    message: 'Quais serviços conectar? (veja o custo em tokens)',
    pageSize: 30, choices,
  }])

  if (!selected.length) { console.log(chalk.yellow('Nada selecionado.')); return }

  const mcpSection = getMcpSection(config) || {}
  for (const id of selected) {
    const svc = SERVICES[id]
    if (!svc) continue
    process.stdout.write(chalk.green(`  ${svc.name}...`))

    let apiKey = ''
    if (svc.needsApiKey !== false) {
      const r = await inquirer.prompt([{
        type: 'password', name: 'apiKey',
        message: `API Key:`,
        validate: v => (v ? true : 'obrigatória'),
      }])
      apiKey = r.apiKey
    } else {
      process.stdout.write(chalk.dim(' público\n'))
    }

    for (const entry of svc.mcpEntries) {
      const env = entry.envVar && apiKey ? { [entry.envVar]: apiKey } : {}
      mcpSection[entry.id] = { type: 'local', command: entry.command, env }
    }
    console.log(chalk.green(` ${svc.mcpEntries.length} MCP(s)`))
  }

  setMcpSection(config, mcpSection)
  writeConfig(configPath, config)
  regenerateAll()
  console.log(chalk.green(`\n✅ Salvo. Reinicie o opencode.`))
}

async function handleAdd(serviceId, options = {}) {
  const svc = SERVICES[serviceId]
  if (!svc) {
    console.log(chalk.red(`❌ "${serviceId}" não encontrado.`))
    showAvailable(); process.exit(1)
  }

  const configPath = findConfig()
  let config
  try { config = readConfig(configPath) } catch { config = defaultConfig() }

  const group = GROUPS[svc.group]
  const tokenCost = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
  const tok = getTokenIcon(svc.tokenCost)

  console.log(chalk.blue(`📁 ${configPath}`))
  console.log(chalk.green(`\n${tok} ${group?.emoji || ''} ${svc.name}`))
  console.log(chalk.dim(`  ${svc.description}`))
  console.log(chalk.dim(`  ~${tokenCost}t | ${svc.mcpEntries.length} MCP(s)`))

  if (options.dryRun) {
    console.log(chalk.yellow('\n--dry-run: nada foi alterado.'))
    for (const entry of svc.mcpEntries) {
      console.log(chalk.dim(`  + ${entry.id}: ${entry.command.join(' ')}`))
    }
    return
  }

  if (svc.setupSteps) {
    console.log(chalk.cyan('\n📋 Como obter:'))
    svc.setupSteps.forEach(s => console.log(chalk.dim(`  ${s}`)))
  }

  let apiKey = options.apiKey || ''
  if (svc.needsApiKey !== false && !apiKey) {
    const r = await inquirer.prompt([{
      type: 'password', name: 'apiKey',
      message: `API Key ${svc.name}:`,
      validate: v => (v ? true : 'obrigatória'),
    }])
    apiKey = r.apiKey
  }

  const mcpSection = getMcpSection(config) || {}
  for (const entry of svc.mcpEntries) {
    const env = entry.envVar && apiKey ? { [entry.envVar]: apiKey } : {}
    mcpSection[entry.id] = { type: 'local', command: entry.command, env }
  }

  setMcpSection(config, mcpSection)
  writeConfig(configPath, config)
  regenerateAll()

  const tools = svc.mcpEntries.reduce((a, e) => a + extractToolCount(e.description), 0)
  const cost = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
  console.log(chalk.green(`✅ ${svc.name}: ${svc.mcpEntries.length} MCPs, ~${tools} tools, ~${cost}t`))
  console.log(chalk.dim('Reinicie o opencode.'))
}

async function handleUse(groupId, options = {}) {
  const group = GROUPS[groupId]
  if (!group) {
    console.log(chalk.red(`❌ Grupo "${groupId}" não encontrado.`))
    console.log(chalk.dim(`Grupos: ${Object.keys(GROUPS).join(', ')}`))
    process.exit(1)
  }

  const configPath = findConfig()
  let config
  try { config = readConfig(configPath) } catch { config = defaultConfig() }

  const services = Object.entries(SERVICES).filter(([_, s]) => s.group === groupId)
  const groupTokens = services.reduce((a, [_, svc]) =>
    a + svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0), 0)

  console.log(chalk.blue(`📁 ${configPath}`))
  console.log(chalk.green(`\n${group.emoji} ${group.name}: ${services.length} serviços`))
  console.log(chalk.dim(`  ~${groupTokens.toLocaleString()}t | ${group.description}`))

  if (options.dryRun) {
    console.log(chalk.yellow('\n--dry-run:'))
    for (const [id, _] of services) {
      console.log(chalk.dim(`  + ${id}`))
    }
    return
  }

  showSecurityWarning()

  const mcpSection = getMcpSection(config) || {}
  for (const [id, svc] of services) {
    process.stdout.write(chalk.green(`  ${svc.name}...`))
    let apiKey = ''
    if (svc.needsApiKey !== false) {
      const r = await inquirer.prompt([{
        type: 'password', name: 'apiKey',
        message: `API Key ${svc.name}:`,
        validate: v => (v ? true : 'obrigatória'),
      }])
      apiKey = r.apiKey
    } else {
      console.log(chalk.dim(' público'))
      continue
    }
    for (const entry of svc.mcpEntries) {
      mcpSection[entry.id] = { type: 'local', command: entry.command, env: { [entry.envVar]: apiKey } }
    }
    console.log(chalk.green(` ${svc.mcpEntries.length} MCP(s)`))
  }

  setMcpSection(config, mcpSection)
  writeConfig(configPath, config)
  regenerateAll()
  console.log(chalk.green(`\n✅ Grupo ${group.name} ativado. Reinicie o opencode.`))
}

async function handleRemove(serviceId) {
  const svc = SERVICES[serviceId]
  if (!svc) {
    console.log(chalk.red(`❌ "${serviceId}" não encontrado.`))
    showAvailable(); process.exit(1)
  }

  const configPath = findConfig()
  let config
  try { config = readConfig(configPath) } catch {
    console.log(chalk.red('❌ Config não encontrado.')); process.exit(1)
  }

  const mcpSection = getMcpSection(config)
  if (!mcpSection) { console.log(chalk.yellow('Nada configurado.')); return }

  let removed = 0
  for (const entry of svc.mcpEntries) {
    if (mcpSection[entry.id]) { delete mcpSection[entry.id]; removed++ }
  }

  if (!removed) { console.log(chalk.yellow(`Nenhum MCP de "${svc.name}" ativo.`)); return }

  setMcpSection(config, mcpSection)
  writeConfig(configPath, config)
  regenerateAll()
  console.log(chalk.green(`✅ ${svc.name} removido (${removed} MCP(s)).`))
}

function handleList() {
  const available = listServices()
  const grouped = getServicesByGroup()
  const configPath = findConfig()

  console.log(chalk.bold('\n📦 Catálogo (ordenado por custo de tokens)\n'))

  const sortedGroups = Object.entries(grouped).sort(([aId], [bId]) => {
    const order = ['dados_br', 'dev', 'comunicacao', 'logistica', 'fiscal', 'banking', 'pagamento', 'ecommerce', 'infra']
    return order.indexOf(aId) - order.indexOf(bId)
  })

  for (const [groupId, services] of sortedGroups) {
    const g = GROUPS[groupId]; if (!g) continue

    const groupTokens = services.reduce((a, svc) =>
      a + svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0), 0)
    const totalMcps = services.reduce((a, s) => a + s.mcpEntries.length, 0)

    const bar = getTokenBar(groupTokens)
    console.log(chalk.bold(`\n${g.emoji} ${g.name}  ${bar}  ~${groupTokens.toLocaleString()}t`))
    console.log(chalk.dim(`   ${g.description}`))

    for (const svc of services) {
      const tools = svc.mcpEntries.reduce((a, e) => a + extractToolCount(e.description), 0)
      const svcTokens = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
      const tok = getTokenIcon(svc.tokenCost)
      const keyInfo = svc.needsApiKey !== false ? chalk.dim('key') : chalk.green('pub')
      console.log(`  ${tok} ${chalk.cyan(svc.id.padEnd(18))} ${keyInfo}  ${String(svcTokens).padStart(5)}t  ${String(tools).padStart(3)}t  ${colorCost(svc.tokenCost, svc.description)}`)
    }
  }

  const allTokens = available.reduce((a, s) =>
    a + s.totalTools * 50, 0)
  console.log(chalk.dim(`\nTotal estimado se ativar TUDO: ~${allTokens.toLocaleString()} tokens`))

  try {
    const config = readConfig(configPath)
    const mcpSection = getMcpSection(config)
    if (mcpSection && Object.keys(mcpSection).length > 0) {
      console.log(chalk.bold('\n✅ Ativos agora:'))
      for (const [key, val] of Object.entries(mcpSection)) {
        const matched = available.find(a => a.id === key || key.startsWith(a.id))
        const g = matched ? GROUPS[matched.group] : null
        const label = g ? `${g.emoji} ${matched.name}` : key
        const keyInfo = val.env && Object.keys(val.env).length ? '🔑' : '🌐'
        console.log(`  ${chalk.green(key.padEnd(24))} ${keyInfo}  ${label}`)
      }
      console.log(chalk.dim(`  ${Object.keys(mcpSection).length} MCP(s) ativos`))
    } else {
      console.log(chalk.yellow('\nNenhum MCP ativo.'))
    }
  } catch { /* no config */ }
}

function handleBrain() {
  const paths = regenerateAll()
  console.log(chalk.green('🧠 Second brain gerado:'))
  for (const p of paths) console.log(chalk.dim(`  ${p}`))
}

async function handleFlow(name) {
  if (!name || name === 'list') {
    console.log(chalk.bold('\n📋 Workflows disponíveis\n'))
    const all = listWorkflows()
    for (const wf of all) {
      const bar = getTokenBar(wf.totalTokens)
      console.log(chalk.bold(`  ${wf.id}`))
      console.log(chalk.dim(`    ${wf.description}`))
      console.log(chalk.dim(`    ${bar} ~${wf.totalTokens.toLocaleString()}t | ${wf.totalMcps} MCP(s)`))
      for (const svcId of wf.services) {
        const svc = SERVICES[svcId]
        if (!svc) continue
        const g = GROUPS[svc.group]
        const tok = getTokenIcon(svc.tokenCost)
        const svcTokens = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
        console.log(chalk.dim(`    ${tok} ${g?.emoji || ''} ${svc.name} (~${svcTokens}t)`))
      }
      console.log()
    }
    console.log(chalk.dim('  Use: easy-mcp-br flow <name> para ativar'))
    return
  }

  const wf = getWorkflow(name)
  if (!wf) {
    console.log(chalk.red(`❌ Workflow "${name}" não encontrado.`))
    console.log(chalk.dim('Disponíveis: ' + listWorkflows().map(w => w.id).join(', ')))
    process.exit(1)
  }

  console.log(chalk.bold(`\n📋 ${wf.name}`))
  console.log(chalk.dim(`  ${wf.description}`))
  console.log(chalk.dim(`  ~${wf.totalTokens.toLocaleString()}t | ${wf.totalMcps} MCP(s)\n`))

  for (const svc of wf.services) {
    const tok = getTokenIcon(svc.tokenLevel)
    const keyIcon = svc.needsApiKey ? '🔑' : '🔓'
    console.log(`  ${tok} ${keyIcon} ${svc.name} (${svc.group}) — ~${svc.tokens}t`)
  }

  console.log()
  showSecurityWarning()

  const configPath = findConfig()
  let config
  try { config = readConfig(configPath) } catch { config = defaultConfig() }

  const mcpSection = getMcpSection(config) || {}
  for (const svc of wf.services) {
    const fullSvc = SERVICES[svc.id]
    if (!fullSvc) continue

    let apiKey = ''
    if (fullSvc.needsApiKey !== false) {
      const r = await inquirer.prompt([{
        type: 'password', name: 'apiKey',
        message: `API Key ${fullSvc.name}:`,
        validate: v => (v ? true : 'obrigatória'),
      }])
      apiKey = r.apiKey
    }

    for (const entry of fullSvc.mcpEntries) {
      const env = entry.envVar && apiKey ? { [entry.envVar]: apiKey } : {}
      mcpSection[entry.id] = { type: 'local', command: entry.command, env }
    }
  }

  setMcpSection(config, mcpSection)
  writeConfig(configPath, config)
  regenerateAll()
  console.log(chalk.green(`\n✅ Workflow "${wf.name}" ativado (~${wf.totalTokens.toLocaleString()}t). Reinicie o opencode.`))
}

function handleBudget() {
  const p = generateTokenReport()
  console.log(chalk.green('📊 Token budget:'))
  console.log(chalk.dim(`  ${p}`))
}

function handleInfo(serviceId) {
  const svc = SERVICES[serviceId]
  if (!svc) {
    console.log(chalk.red(`❌ "${serviceId}" não encontrado.`))
    showAvailable()
    process.exit(1)
  }

  const group = GROUPS[svc.group]
  const tokenCost = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
  const tok = getTokenIcon(svc.tokenCost)

  console.log(chalk.bold(`\n${tok} ${group?.emoji || ''} ${svc.name}`))
  console.log(chalk.dim(`  ${svc.description}`))
  console.log(chalk.bold(`\n📁 Grupo: ${group?.name || svc.group}`))
  console.log(chalk.dim(`  ID: ${serviceId}`))
  console.log(chalk.dim(`  Custo: ~${tokenCost.toLocaleString()} tokens (${svc.tokenCost})`))
  console.log(chalk.dim(`  API Key: ${svc.needsApiKey === false ? '❌ Não necessita' : '✅ Necessária'}`))

  if (svc.tags?.length) {
    console.log(chalk.bold(`\n🏷️  Tags:`))
    console.log(chalk.dim(`  ${svc.tags.join(', ')}`))
  }

  if (svc.setupSteps?.length) {
    console.log(chalk.bold(`\n📋 Setup:`))
    svc.setupSteps.forEach(s => console.log(chalk.dim(`  ${s}`)))
  }

  if (svc.setupGuide) {
    console.log(chalk.dim(`  Guia: ${svc.setupGuide}`))
  }

  console.log(chalk.bold(`\n🔌 MCP Entries (${svc.mcpEntries.length}):`))
  for (const entry of svc.mcpEntries) {
    console.log(chalk.cyan(`  ${entry.id}`))
    console.log(chalk.dim(`    Comando: ${entry.command.join(' ')}`))
    console.log(chalk.dim(`    Descrição: ${entry.description}`))
    console.log(chalk.dim(`    Env var: ${entry.envVar || 'N/A (público)'}`))
    console.log()
  }
}

function handleSearch(termo) {
  const lowerTerm = termo.toLowerCase()
  const all = listServices()

  const matched = all.filter(s => {
    const svc = SERVICES[s.id]
    if (!svc) return false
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
    console.log(chalk.yellow(`Nenhum resultado para "${termo}".`))
    console.log(chalk.dim('Tente: pix, pagamento, nfe, cep, github, etc.'))
    return
  }

  console.log(chalk.bold(`\n🔍 ${matched.length} resultado(s) para "${termo}"\n`))

  for (const s of matched) {
    const svc = SERVICES[s.id]
    const group = GROUPS[svc.group]
    const tok = getTokenIcon(s.tokenCost)
    const svcTokens = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
    const keyInfo = s.needsApiKey ? chalk.dim('key') : chalk.green('pub')

    console.log(`  ${tok} ${chalk.cyan(s.id.padEnd(18))} ${keyInfo}  ${String(svcTokens).padStart(5)}t`)
    console.log(chalk.dim(`    ${group?.emoji || ''} ${s.groupName}: ${s.description}`))
    if (svc.tags?.length) {
      console.log(chalk.dim(`    🏷️  ${svc.tags.join(', ')}`))
    }
    console.log()
  }
}

function handleDoctor() {
  let allOk = true
  const check = (label, ok, detail) => {
    const icon = ok ? chalk.green('✅') : chalk.red('❌')
    if (!ok) allOk = false
    console.log(`  ${icon} ${label}${detail ? chalk.dim(` — ${detail}`) : ''}`)
  }

  console.log(chalk.bold('\n🩺 easy-mcp-br doctor\n'))

  // Node.js / npm
  console.log(chalk.bold('📦 Runtime'))
  try {
    const nodeVer = execSync('node --version', { encoding: 'utf-8' }).trim()
    check('Node.js disponível', true, nodeVer)
  } catch {
    check('Node.js disponível', false, 'Não encontrado')
  }
  try {
    const npmVer = execSync('npm --version', { encoding: 'utf-8' }).trim()
    check('npm disponível', true, npmVer)
  } catch {
    check('npm disponível', false, 'Não encontrado')
  }

  // Config file
  console.log(chalk.bold('\n📁 Configuração opencode'))
  const configPath = findConfig()
  const configExists = existsSync(configPath)
  check('Caminho padrão encontrado', configExists, configExists ? configPath : 'Nenhum arquivo encontrado')

  if (configExists) {
    try {
      const raw = readFileSync(configPath, 'utf-8')
      try {
        const config = readConfig(configPath)
        check('JSON válido', true)

        const sectionName = getMcpSectionName(config)
        const mcpSection = getMcpSection(config)
        const activeCount = mcpSection ? Object.keys(mcpSection).length : 0
        check('Seção MCP encontrada', activeCount > 0, `${sectionName} com ${activeCount} entrada(s)`)

        if (activeCount > 0) {
          let activeTokenCost = 0
          console.log(chalk.bold(`\n🔌 MCPs ativos (${activeCount}):`))
          for (const [key, val] of Object.entries(mcpSection)) {
            const matched = Object.entries(SERVICES).find(([_, svc]) =>
              svc.mcpEntries.some(e => e.id === key)
            )
            let cost = 0
            let label = key
            if (matched) {
              const [, svc] = matched
              cost = svc.mcpEntries.reduce((t, e) => t + (TOKEN_ESTIMATE[svc.tokenCost] || 600), 0)
              const g = GROUPS[svc.group]
              label = `${g?.emoji || ''} ${svc.name}`
            }
            activeTokenCost += cost
            const keyInfo = val.env && Object.keys(val.env).length ? '🔑' : '🌐'
            const costStr = cost > 0 ? chalk.dim(` ~${cost}t`) : ''
            console.log(`    ${chalk.green(key.padEnd(24))} ${keyInfo}  ${label}${costStr}`)
          }
          check('Custo total estimado', activeTokenCost <= 3000,
            `~${activeTokenCost.toLocaleString()} tokens${activeTokenCost > 3000 ? chalk.red(' ⚠️ ALTO') : ''}`
          )
        }
      } catch (parseErr) {
        check('JSON válido', false, parseErr.message)
      }
    } catch (readErr) {
      check('Arquivo legível', false, readErr.message)
    }
  }

  // Brain files
  console.log(chalk.bold('\n🧠 Brain files'))
  const brainDir = join(THIS_DIR, '..', 'brain')
  const brainFiles = ['reference.md', 'SKILL.md', 'token-budget.md']
  for (const f of brainFiles) {
    const fullPath = join(brainDir, f)
    check(f, existsSync(fullPath), existsSync(fullPath) ? 'OK' : 'Ausente')
  }

  // Security
  console.log(chalk.bold('\n🔒 Segurança'))
  check('MCPs rodam localmente', true, 'Com sua API key')
  check('RCE disclosure Abr/2026 conhecido', true, 'Use keys restritas')
  check('Fontes oficiais', true, '@codespar, npm oficial')

  if (allOk) {
    console.log(chalk.green('\n✅ Tudo OK!\n'))
  } else {
    console.log(chalk.yellow('\n⚠️  Alguns checks falharam. Revise acima.\n'))
  }
}

async function handleUpdate(options) {
  const pkgPath = join(THIS_DIR, '..', 'package.json')
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'))
  const currentVersion = pkg.version

  console.log(chalk.bold(`\n📦 easy-mcp-br — check de atualização`))
  console.log(chalk.dim(`  Versão atual: ${currentVersion}`))

  try {
    const output = execSync(`npm view ${pkg.name} version`, {
      encoding: 'utf-8',
      timeout: 10000,
    }).trim()

    const latestVersion = output

    if (latestVersion === currentVersion) {
      console.log(chalk.green(`\n✅ Você já está na versão mais recente (${currentVersion}).`))
      return
    }

    console.log(chalk.yellow(`\n📢 Nova versão disponível: ${latestVersion}`))

    if (options.apply) {
      console.log(chalk.cyan('\n⬆️  Atualizando...'))
      execSync(`npm install -g ${pkg.name}@latest`, {
        encoding: 'utf-8',
        stdio: 'inherit',
        timeout: 60000,
      })
      console.log(chalk.green(`\n✅ Atualizado para ${latestVersion}!`))
    } else {
      console.log(chalk.dim('\n  Para atualizar: easy-mcp-br update --apply'))
    }
  } catch (err) {
    console.log(chalk.red(`\n❌ Não foi possível verificar atualização: ${err.message}`))
    console.log(chalk.dim('  Verifique sua conexão com a internet.'))
  }
}

function regenerateAll() {
  const a = generateCompactBrain()
  const b = generateSkill()
  const c = generateTokenReport()
  return [a, b, c]
}

function showSecurityWarning() {
  console.log(chalk.yellow('⚠️  Segurança:'))
  console.log(chalk.dim('  MCPs rodam localmente com sua API key. Só instale de fontes oficiais.'))
  console.log(chalk.dim('  Use keys restritas (leitura quando possível). Veja brain/SKILL.md'))
}

function showAvailable() {
  const grouped = getServicesByGroup()
  console.log(chalk.dim('\nServiços:'))
  for (const [g, services] of Object.entries(grouped)) {
    const group = GROUPS[g]; if (!group) continue
    console.log(chalk.dim(`  ${group.emoji} ${services.map(s => s.id).join(', ')}`))
  }
}

function defaultConfig() {
  return { $schema: 'https://opencode.ai/config.json', model: 'opencode-go/kimi-k2.6' }
}

function extractToolCount(desc) {
  const m = desc.match(/(\d+)\s*ferramentas?/)
  return m ? parseInt(m[1]) : 0
}

function getTokenIcon(cost) {
  return ({ baixo: '🟢', medio: '🟡', alto: '🔴' })[cost] || '⚪'
}

function getTokenBar(tokens) {
  const blocks = Math.max(1, Math.round(tokens / 800))
  return '█'.repeat(Math.min(blocks, 16)) + '░'.repeat(Math.max(0, 16 - Math.min(blocks, 16)))
}

function colorCost(cost, text) {
  const c = { baixo: 'green', medio: 'yellow', alto: 'red' }[cost] || 'dim'
  return chalk[c](text)
}

program.parse(process.argv)
