const i18n = {
  en: {
    subtitle: 'Second brain for Brazilian and global MCPs in opencode — low token cost, high productivity',
    install_tab_npm: 'npm',
    install_tab_brew: 'Homebrew',
    install_tab_apt: 'APT',
    install_tab_direct: 'Direct',
    install_npm_cmd: 'npx easy-mcp-br init',
    install_npm_global: 'npm install -g easy-mcp-br',
    install_brew_cmd: 'brew install mateussiqueira/tap/easy-mcp-br',
    install_apt_cmd: 'sudo apt install easy-mcp-br',
    install_direct_cmd: 'curl -sL https://raw.githubusercontent.com/mateussiqueira/easy-mcp-br/main/scripts/install.sh | bash',
    philosophy_title: '🧠 Philosophy',
    philosophy_items: [
      'Token explosion is the biggest problem — second brain solves it',
      'Never load everything — on-demand activation like Context7',
      'Impeccable DX — dry-run, merge-only, group activation',
      'Security first — warnings, restricted key recommendations',
      'Group by domain — 20 groups with token cost'
    ],
    catalog_title: '📦 Catalog — 108 services, 115 MCPs, 20 groups',
    catalog_note: 'Activate EVERYTHING = ~57,200 tokens. Keep below 3,000t.',
    cost_title: '💰 Token Budget by Group',
    commands_title: '⚡ Commands',
    commands: [
      ['init', 'Interactive setup with token cost'],
      ['add &lt;id&gt;', 'Add a service (--dry-run for preview)'],
      ['add &lt;id&gt; -k &lt;key&gt;', 'Non-interactive mode'],
      ['use &lt;group&gt;', 'Activate entire group (e.g. use pagamento)'],
      ['remove &lt;id&gt;', 'Remove a service'],
      ['flow &lt;name&gt;', 'Activate a workflow'],
      ['list', 'List by group with token budget'],
      ['info &lt;id&gt;', 'Show full service details'],
      ['search &lt;term&gt;', 'Search services by name, description, tags'],
      ['brain', 'Generate second brain + skill + token budget'],
      ['budget', 'Full token report'],
      ['doctor', 'Check environment health'],
      ['update', 'Check for newer version'],
      ['--dry-run', 'Preview changes without writing']
    ],
    brain_title: '🧠 How the Second Brain Works',
    brain_items: [
      'Model reads brain/reference.md (1 line per MCP)',
      'Knows everything available with zero MCPs active',
      'When needed, asks: "I need to activate X. Allow?"',
      'You activate only what is needed: easy-mcp-br use &lt;group&gt;',
      'Zero tokens wasted on unused MCPs'
    ],
    science_title: '🔬 Scientific Foundations — Why This Works',
    science_items: [
      ['Extended Mind (Clark & Chalmers, 1998)', 'Cognition extends beyond the brain — brain/reference.md is your external memory'],
      ['Working Memory Limits (Cowan, 2001)', 'Humans & LLMs hold ~4 chunks — small context avoids saturation'],
      ['Lost in the Middle (Liu et al., 2024, TACL)', 'LLM performance degrades with long contexts — keep active MCPs < 3,000t'],
      ['Positional Bias (Hsieh et al., 2024, ACL)', 'Attention favors prompt edges — brain at start, MCPs at end'],
      ['Cognitive Load Theory (Sweller, 1988)', 'Groups act as schemas — one concept bundles many tools'],
      ['RAG Degeneration (Yen et al., 2024, ACL)', 'Long retrieved context hurts performance — activate on-demand'],
      ['Second Brain (Forte, 2022)', 'CODE method: Capture, Organize, Distill, Express — the project architecture']
    ],
    security_title: '🔒 Security',
    security_items: [
      'MCPs run LOCALLY with your API key',
      'RCE disclosure in Apr/2026 in all MCP SDKs',
      'Use restricted keys (read-only when possible)',
      'Only install from official sources'
    ],
    bot_title: '🤖 Bot Telegram & Discord',
    bot_items: [
      'Telegram bot: /mcps, /list, /search, /info, /budget, /stats, /flows',
      'Discord bot: same commands via REST API',
      'Run locally: npm run bot (needs .env with tokens)',
      'launchd service: scripts/com.easymcpbr.bot.plist'
    ],
    footer: 'MIT License — Made with 🧠 by Matthew Siqueira'
  },
  pt: {
    subtitle: 'Second brain para MCPs brasileiros e globais no opencode — baixo custo de tokens, alta produtividade',
    install_tab_npm: 'npm',
    install_tab_brew: 'Homebrew',
    install_tab_apt: 'APT',
    install_tab_direct: 'Direto',
    install_npm_cmd: 'npx easy-mcp-br init',
    install_npm_global: 'npm install -g easy-mcp-br',
    install_brew_cmd: 'brew install mateussiqueira/tap/easy-mcp-br',
    install_apt_cmd: 'sudo apt install easy-mcp-br',
    install_direct_cmd: 'curl -sL https://raw.githubusercontent.com/mateussiqueira/easy-mcp-br/main/scripts/install.sh | bash',
    philosophy_title: '🧠 Filosofia',
    philosophy_items: [
      'Token explosion é o maior problema — second brain resolve',
      'Nunca carregar tudo — ativação on-demand como Context7',
      'DX impecável — dry-run, merge-only, ativação por grupo',
      'Segurança primeiro — warnings, recomendar keys restritas',
      'Agrupar por domínio — 20 grupos com custo em tokens'
    ],
    catalog_title: '📦 Catálogo — 108 serviços, 115 MCPs, 20 grupos',
    catalog_note: 'Ativar TUDO = ~57.200 tokens. Mantenha abaixo de 3.000t.',
    cost_title: '💰 Custo de Tokens por Grupo',
    commands_title: '⚡ Comandos',
    commands: [
      ['init', 'Setup interativo com custo em tokens'],
      ['add &lt;id&gt;', 'Adicionar serviço (--dry-run para preview)'],
      ['add &lt;id&gt; -k &lt;key&gt;', 'Modo não-interativo'],
      ['use &lt;grupo&gt;', 'Ativar grupo inteiro (ex: use pagamento)'],
      ['remove &lt;id&gt;', 'Remover serviço'],
      ['flow &lt;nome&gt;', 'Ativar um workflow'],
      ['list', 'Listar por grupo com token budget'],
      ['info &lt;id&gt;', 'Mostrar detalhes completos do serviço'],
      ['search &lt;termo&gt;', 'Buscar serviços por nome, descrição, tags'],
      ['brain', 'Gerar second brain + skill + token budget'],
      ['budget', 'Relatório completo de tokens'],
      ['doctor', 'Diagnosticar ambiente'],
      ['update', 'Verificar nova versão'],
      ['--dry-run', 'Preview sem alterar config']
    ],
    brain_title: '🧠 Como o Second Brain Funciona',
    brain_items: [
      'Modelo lê brain/reference.md (1 linha por MCP)',
      'Sabe o que existe sem nenhum MCP ativo',
      'Quando precisa, pergunta: "Preciso ativar X. Permite?"',
      'Você ativa só o necessário: easy-mcp-br use &lt;grupo&gt;',
      'Zero tokens desperdiçados com MCPs ociosos'
    ],
    science_title: '🔬 Fundamentos Científicos — Por Que Funciona',
    science_items: [
      ['Mente Estendida (Clark & Chalmers, 1998)', 'Cognição se estende além do cérebro — brain/reference.md é memória externa'],
      ['Memória de Trabalho (Cowan, 2001)', 'Humanos & LLMs retêm ~4 chunks — contexto pequeno evita saturação'],
      ['Lost in the Middle (Liu et al., 2024, TACL)', 'LLM degrada com contexto longo — mantenha MCPs ativos < 3.000t'],
      ['Viés Posicional (Hsieh et al., 2024, ACL)', 'Atenção favorece bordas do prompt — brain no início, MCPs no fim'],
      ['Carga Cognitiva (Sweller, 1988)', 'Grupos agem como esquemas — um conceito agrupa muitas ferramentas'],
      ['Degeneração RAG (Yen et al., 2024, ACL)', 'Contexto recuperado longo prejudica — ative on-demand'],
      ['Second Brain (Forte, 2022)', 'Método CODE: Capturar, Organizar, Destilar, Expressar — arquitetura do projeto']
    ],
    security_title: '🔒 Segurança',
    security_items: [
      'MCPs rodam LOCALMENTE com sua chave de API',
      'RCE descoberta em Abr/2026 em todos SDKs MCP',
      'Use chaves restritas (somente leitura quando possível)',
      'Instale apenas de fontes oficiais'
    ],
    bot_title: '🤖 Bot Telegram & Discord',
    bot_items: [
      'Bot Telegram: /mcps, /list, /search, /info, /budget, /stats, /flows',
      'Bot Discord: mesmos comandos via REST API',
      'Execute local: npm run bot (precisa de .env com tokens)',
      'Serviço launchd: scripts/com.easymcpbr.bot.plist'
    ],
    footer: 'MIT License — Feito com 🧠 por Matthew Siqueira'
  }
};

const groupsEN = [
  ['💳', 'Payment', '~9,200t', 'alto'],
  ['📄', 'Tax/ERP', '~3,000t', 'medio'],
  ['📦', 'Logistics', '~1,200t', 'medio'],
  ['📱', 'Communication', '~2,400t', 'medio'],
  ['🤝', 'CRM & Support', '~3,000t', 'medio'],
  ['🇧🇷', 'BR Data', '~600t', 'baixo'],
  ['🏦', 'Banking', '~1,800t', 'medio'],
  ['🛒', 'E-commerce', '~3,600t', 'alto'],
  ['☁️', 'Infrastructure', '~12,600t', 'alto'],
  ['🛠️', 'Development', '~2,000t', 'medio'],
  ['🔎', 'Search', '~1,800t', 'baixo'],
  ['🗄️', 'Databases', '~4,200t', 'medio'],
  ['📋', 'Productivity', '~2,400t', 'medio'],
  ['📊', 'Monitoring', '~1,800t', 'medio'],
  ['🌐', 'Browser', '~2,400t', 'medio'],
  ['🤖', 'AI/ML', '~3,600t', 'medio'],
  ['🔒', 'Security', '~600t', 'baixo'],
  ['🪙', 'Web3/Crypto', '~1,200t', 'baixo'],
  ['🧰', 'Utilities', '~400t', 'baixo']
];

const groupsPT = [
  ['💳', 'Pagamento', '~9.200t', 'alto'],
  ['📄', 'Fiscal/ERP', '~3.000t', 'medio'],
  ['📦', 'Logística', '~1.200t', 'medio'],
  ['📱', 'Comunicação', '~2.400t', 'medio'],
  ['🤝', 'CRM & Suporte', '~3.000t', 'medio'],
  ['🇧🇷', 'Dados BR', '~600t', 'baixo'],
  ['🏦', 'Banking', '~1.800t', 'medio'],
  ['🛒', 'E-commerce', '~3.600t', 'alto'],
  ['☁️', 'Infraestrutura', '~12.600t', 'alto'],
  ['🛠️', 'Desenvolvimento', '~2.000t', 'medio'],
  ['🔎', 'Busca', '~1.800t', 'baixo'],
  ['🗄️', 'Bancos de Dados', '~4.200t', 'medio'],
  ['📋', 'Produtividade', '~2.400t', 'medio'],
  ['📊', 'Monitoramento', '~1.800t', 'medio'],
  ['🌐', 'Navegador', '~2.400t', 'medio'],
  ['🤖', 'IA & ML', '~3.600t', 'medio'],
  ['🔒', 'Segurança', '~600t', 'baixo'],
  ['🪙', 'Web3/Cripto', '~1.200t', 'baixo'],
  ['🧰', 'Utilitários', '~400t', 'baixo']
];

const commandsAll = [
  ['init', 'Interactive setup', 'Setup interativo'],
  ['add &lt;id&gt;', 'Add service (--dry-run)', 'Adicionar serviço'],
  ['use &lt;group&gt;', 'Activate group', 'Ativar grupo'],
  ['remove &lt;id&gt;', 'Remove service', 'Remover serviço'],
  ['flow &lt;name&gt;', 'Activate workflow', 'Ativar workflow'],
  ['list', 'List catalog', 'Listar catálogo'],
  ['info &lt;id&gt;', 'Service details', 'Detalhes serviço'],
  ['search &lt;term&gt;', 'Search services', 'Buscar serviços'],
  ['brain', 'Generate brain', 'Gerar brain'],
  ['budget', 'Token report', 'Relatório tokens'],
  ['doctor', 'Health check', 'Diagnóstico'],
  ['update', 'Check version', 'Nova versão']
];

let currentLang = 'en';

function t(key) { return i18n[currentLang][key]; }

function switchLang(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  render();
  localStorage.setItem('easy-mcp-br-lang', lang);
}

function render() {
  document.getElementById('hero-subtitle').textContent = t('subtitle');

  document.querySelectorAll('.install-tab').forEach(tab => {
    const key = tab.dataset.tab;
    tab.textContent = t(`install_tab_${key}`);
  });
  updateInstallCode();

  const philEl = document.getElementById('philosophy-items');
  philEl.innerHTML = t('philosophy_items').map(item => `<li>${item}</li>`).join('');

  document.getElementById('catalog-note').textContent = t('catalog_note');

  const groups = currentLang === 'en' ? groupsEN : groupsPT;
  const title = currentLang === 'en' ? 'Cost' : 'Custo';
  document.getElementById('groups-grid').innerHTML = groups.map(([emoji, name, cost]) =>
    `<div class="group-item">
      <span class="emoji">${emoji}</span>
      <div class="name">${name}</div>
      <div class="cost">${title}: ${cost}</div>
    </div>`
  ).join('');

  document.getElementById('commands-table').innerHTML =
    `<tr><th>Command</th><th>${currentLang === 'en' ? 'Description' : 'Descrição'}</th></tr>` +
    commandsAll.map(([cmd, en, pt]) =>
      `<tr><td>${cmd}</td><td>${currentLang === 'en' ? en : pt}</td></tr>`
    ).join('');

  document.getElementById('brain-items').innerHTML = t('brain_items').map(item => `<li>${item}</li>`).join('');

  const sciEl = document.getElementById('science-items');
  sciEl.innerHTML = t('science_items').map(([title, desc]) =>
    `<li><strong>${title}</strong><br><span style="color:var(--text-secondary);font-size:14px;">${desc}</span></li>`
  ).join('');

  document.getElementById('security-items').innerHTML = t('security_items').map(item => `<li>${item}</li>`).join('');

  document.getElementById('bot-items').innerHTML = t('bot_items').map(item => `<li>${item}</li>`).join('');

  document.getElementById('footer-text').textContent = t('footer');

  document.title = `easy-mcp-br — ${currentLang === 'en' ? 'Second Brain for MCPs' : 'Second Brain para MCPs'}`;
}

function updateInstallCode() {
  const active = document.querySelector('.install-tab.active');
  if (!active) return;
  const key = active.dataset.tab;
  const map = {
    npm: `# ${currentLang === 'en' ? 'Run directly' : 'Execute direto'}:\n${i18n[currentLang].install_npm_cmd}\n\n# ${currentLang === 'en' ? 'Install globally' : 'Instalar global'}:\n${i18n[currentLang].install_npm_global}`,
    brew: i18n[currentLang].install_brew_cmd,
    apt: i18n[currentLang].install_apt_cmd,
    direct: i18n[currentLang].install_direct_cmd
  };
  document.getElementById('install-code').textContent = map[key] || '';
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('easy-mcp-br-lang');
  if (saved) switchLang(saved);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => switchLang(btn.dataset.lang));
  });

  document.querySelectorAll('.install-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.install-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      updateInstallCode();
    });
  });

  document.querySelector('.install-tab')?.classList.add('active');
});
