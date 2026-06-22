## Goal
- Criar e publicar um projeto open source que conecta serviços brasileiros e globais como MCPs no opencode com foco em economia de tokens e second brain.

## Constraints & Preferences
- Consumir poucos tokens (second brain em vez de carregar todos MCPs)
- Suporte a serviços brasileiros E globais
- Documentação em português e inglês
- Inspirado nos melhores projetos do mercado: getmcp, MCPHub, mcp-hub, Context7, Playwright MCP, mcp-manager, obra/superpowers (234k★)
- Publicar no GitHub como open source
- Instalação multi-plataforma: npm, Homebrew, APT, script direto
- Bot Telegram + Discord para devs (igual Albert do CV Aprovado)
- GitHub Pages com seletor de idioma EN/PT

## Progress
### Done
- Projeto easy-mcp-br criado em `/Users/Apple/projects/easy-mcp-br` com CLI funcional (14+ comandos)
- Catálogo expandido: **108 serviços, 115 MCPs, 20 grupos**
- Grupos: Pagamento, Fiscal/ERP, Logística, Comunicação, CRM & Suporte, Dados BR, Banking, E-commerce, Infra, Desenvolvimento, Busca, Bancos de Dados, Produtividade, Cloud, Monitoramento, Automação Browser, IA & ML, Segurança, Web3 & Cripto, Utilitários
- CLI: `init`, `add`, `remove`, `use`, `list`, `info`, `search`, `brain`, `budget`, `doctor`, `update`, `flow`, `setup`, `--dry-run`
- Second brain: `brain/reference.md`, `brain/SKILL.md`, `brain/token-budget.md` — PT e EN
- Segurança: warning sobre RCE em SDKs MCP, recomenda keys restritas
- OpenCode plugin: `.opencode/plugins/easy-mcp-br.js`
- MCP server: `mcp-server/`
- Workflows: `ecommerce-br`, `payment-br`, `dev-full`, `infra-br`, `fiscal-br`
- Documentação: `README.md` (EN padrão), `README.pt.md` (PT)
- Repositório GitHub criado e publicado: `mateussiqueira/easy-mcp-br`
- Homebrew tap: `mateussiqueira/homebrew-tap` com formula `easy-mcp-br`
- Release v1.0.0 no GitHub com assets (tarball, .rb formula, install.sh)
- GitHub Actions workflow: `.github/workflows/release.yml`
- Makefile: `install`, `uninstall`, `build-brew`, `build-deb`, `release`
- Scripts: `scripts/install.sh`, `scripts/build-brew.js`, `scripts/build-deb.sh`
- GitHub Pages docs: `docs/index.html` com seletor EN/PT, dark theme, instalável em 5 métodos
- `docs/css/style.css`, `docs/js/main.js`, `docs/404.html`, `docs/_config.yml`
- npm: `.npmignore` configurado (publicação pendente — sem conta npm)
- Serviços globais novos: Brave Search, Exa, Perplexity, Tavily, Serper, DuckDuckGo, Jina AI, Algolia, Supabase, Neon, MySQL, MongoDB, ClickHouse, DuckDB, SQLite, Airtable, Qdrant, Weaviate, Pinecone, Notion, Linear, Asana, Trello, Todoist, Obsidian, Google Workspace, Slack, Atlassian, Cloudflare, AWS, Vercel, Firebase, Docker, Kubernetes, Sentry, Datadog, Grafana, Playwright, Puppeteer, Firecrawl, Browserbase, OpenAI, DeepSeek, Context7, Shodan, Have I Been Pwned, VirusTotal, CoinGecko, CCXT, Etherscan, Time, Wikipedia, arXiv, Open-Meteo
- Bot Telegram + Discord para devs (bots criados e funcionais):
  - `bot/shared/catalog.js`: Lógica compartilhada com os mesmos dados do CLI
  - `bot/telegram/index.js`: Bot Telegram com polling, sendMessage, 12 comandos
  - `bot/discord/index.js`: Bot Discord via REST API, HTTP commands
  - `bot/index.js`: Entry point unificado com dotenv
  - `scripts/sync-telegram-commands.js`: Sincroniza comandos via setMyCommands
  - `scripts/sync-discord-commands.js`: Sincroniza slash commands via PUT /commands
  - `scripts/com.easymcpbr.bot.plist`: launchd template para serviço no macOS

### Done (recent)
- Fundamentos científicos adicionados: 7 papers referenciados (Clark & Chalmers 1998, Cowan 2001, Liu et al. 2024 TACL, Hsieh et al. 2024 ACL, Sweller 1988, Yen et al. 2024 ACL, Forte 2022)
- GitHub Pages atualizado com seção de ciência com toggle EN/PT + referências completas
- README.md e README.pt.md com seção científica + catálogo atualizado (108 serviços, 20 grupos)
- Bot Telegram configurado com token do Albert e rodando como launchd service
- Sync de comandos Telegram realizado (10 comandos)
- Discord sem token disponível — apenas estrutura pronta
- Release v1.1.0 criada no GitHub + Homebrew tap atualizado
- Bot testado e funcionando (polling ativo, sem erros)

### In Progress
- Nada no momento

### Blocked
- npm publish: sem conta npm (usuário precisa criar em https://www.npmjs.com/signup)

## Key Decisions
- Second brain em vez de carregar todos MCPs: referência compacta de ~45 linhas que o modelo consulta antes de ativar
- Plugin opencode + CLI + MCP server + Skill: quatro formas de interagir
- Workflows combinam MCPs de múltiplos grupos para tarefas comuns
- Custo de tokens por serviço estimado (200/600/1800t) baseado no número de ferramentas
- README.md em inglês como padrão, README.pt.md para português
- GitHub Pages com uma única página HTML com i18n via JS, sem framework
- Homebrew via tap separado (mateussiqueira/homebrew-tap)
- Bot duplo (Telegram + Discord) inspirado no Albert do CV Aprovado
- Bot usa HTTP polling (Telegram) e REST API (Discord) sem dependências extras (só dotenv + fetch nativo)

## Next Steps
1. Fazer commit e push de bot/, scripts/sync-*, scripts/com.easymcpbr.bot.plist, .env.example, package.json e Makefile atualizados
2. Adicionar fundamentos científicos comprovados na documentação
3. Criar conta npm e publicar pacote
4. Se quiser: ativar bot no Telegram/Discord com .env

## Critical Context
- GitHub Pages ativo: https://mateussiqueira.github.io/easy-mcp-br/
- Release v1.0.0: https://github.com/mateussiqueira/easy-mcp-br/releases/tag/v1.0.0
- Homebrew tap: https://github.com/mateussiqueira/homebrew-tap
- Albert bot reference: `/Users/Apple/projects/resume-doctor-ga4-release/Char/Albert/` (telegram bot com launchd, health check, relatórios)
- `easy-mcp-br doctor` confirma ambiente funcional
- GitHub autenticado como `mateussiqueira` (gh auth ok)
- Bot não tem dependências pesadas — só dotenv e fetch nativo (Node 18+)

## Relevant Files
- `/Users/Apple/projects/easy-mcp-br/src/services/catalog.js`: Catálogo com 108 serviços, 115 MCPs, 20 grupos
- `/Users/Apple/projects/easy-mcp-br/bot/shared/catalog.js`: Lógica compartilhada para o bot
- `/Users/Apple/projects/easy-mcp-br/bot/telegram/index.js`: Bot Telegram
- `/Users/Apple/projects/easy-mcp-br/bot/discord/index.js`: Bot Discord
- `/Users/Apple/projects/easy-mcp-br/bot/index.js`: Entry point unificado
- `/Users/Apple/projects/easy-mcp-br/docs/index.html`: GitHub Pages com toggle EN/PT
- `/Users/Apple/projects/easy-mcp-br/brew/easy-mcp-br.rb`: Homebrew formula template
