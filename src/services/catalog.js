export const GROUPS = {
  pagamento: {
    name: 'Pagamento',
    emoji: '💳',
    description: 'Gateways de pagamento, Pix, boletos, assinaturas',
  },
  fiscal: {
    name: 'Fiscal/ERP',
    emoji: '📄',
    description: 'NF-e, NFSe, contabilidade, ERP',
  },
  logistica: {
    name: 'Logística',
    emoji: '📦',
    description: 'Fretes, rastreio, correios, transportadoras',
  },
  comunicacao: {
    name: 'Comunicação',
    emoji: '📱',
    description: 'WhatsApp, e-mail, SMS, notificações',
  },
  crm: {
    name: 'CRM & Suporte',
    emoji: '🤝',
    description: 'CRM, helpdesk, automação de marketing, vendas',
  },
  infra: {
    name: 'Infraestrutura',
    emoji: '☁️',
    description: 'Hospedagem, VPS, DNS, domínios, cloud',
  },
  dados_br: {
    name: 'Dados Públicos BR',
    emoji: '🇧🇷',
    description: 'CEP, CNPJ, IBGE, dados governamentais',
  },
  dev: {
    name: 'Desenvolvimento',
    emoji: '🛠️',
    description: 'Git, banco de dados, CI/CD, ferramentas dev',
  },
  ecommerce: {
    name: 'E-commerce',
    emoji: '🛒',
    description: 'Plataformas de loja virtual, marketplaces',
  },
  banking: {
    name: 'Banking',
    emoji: '🏦',
    description: 'Open banking, contas digitais, conciliação',
  },
}

export const SERVICES = {
  // ===== BRASIL: PAGAMENTO =====
  stripe: {
    name: 'Stripe',
    group: 'pagamento',
    description: 'Pagamentos globais (cartão, Pix, assinaturas)',
    setupGuide: 'https://dashboard.stripe.com/apikeys',
    setupSteps: ['1. Acesse https://dashboard.stripe.com/apikeys', '2. Crie uma secret key'],
    setupGuidePt: 'https://stripe.com/docs/mcp',
    tags: ['global', 'cartao', 'assinatura', 'invoice'],
    tokenCost: 'media',
    mcpEntries: [
      {
        id: 'stripe',
        command: ['npx', '-y', '@stripe/mcp', '--api-key=STRIPE_SECRET_KEY'],
        envVar: 'STRIPE_SECRET_KEY',
        description: '22 ferramentas: pagamentos, assinaturas, invoice, disputas',
      },
    ],
  },
  mercadopago: {
    name: 'Mercado Pago',
    group: 'pagamento',
    description: 'Gateway líder na LATAM (Pix, cartão, boleto, checkout)',
    setupGuide: 'https://www.mercadopago.com.br/developers/panel/credentials',
    setupSteps: [
      '1. Acesse https://www.mercadopago.com.br/developers/panel',
      '2. Crie um app e copie o access token',
    ],
    tags: ['pix', 'boleto', 'cartao', 'checkout'],
    tokenCost: 'alto',
    mcpEntries: [
      {
        id: 'mercadopago',
        command: ['npx', '-y', '@codespar/mcp-mercado-pago'],
        envVar: 'MERCADO_PAGO_ACCESS_TOKEN',
        description: '30 ferramentas: pagamentos, Pix, clientes, estorno',
      },
    ],
  },
  pagseguro: {
    name: 'PagSeguro/PagBank',
    group: 'pagamento',
    description: 'Pagamentos brasileiros (Pix, boleto, cartão, split)',
    setupGuide: 'https://dev.pagbank.com.br/',
    setupSteps: ['1. Acesse o PagBank Developer', '2. Gere um token Bearer'],
    tags: ['pix', 'boleto', 'split', 'subscription'],
    tokenCost: 'alto',
    mcpEntries: [
      {
        id: 'pagseguro',
        command: ['npx', '-y', '@codespar/mcp-pagseguro'],
        envVar: 'PAGSEGURO_TOKEN',
        description: '24 ferramentas: orders, Pix, boleto, split, payout',
      },
    ],
  },
  asaas: {
    name: 'Asaas',
    group: 'pagamento',
    description: 'Plataforma brasileira de pagamentos e Pix',
    setupGuide: 'https://docs.asaas.com/',
    setupSteps: [
      '1. Acesse https://www.asaas.com/',
      '2. Vá em Integrações > Chaves de API',
    ],
    tags: ['pix', 'boleto', 'assinatura'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'asaas-codespar',
        command: ['npx', '-y', '@codespar/mcp-asaas'],
        envVar: 'ASAAS_API_KEY',
        description: '24 ferramentas: pagamentos, Pix QR code, subscriptions',
      },
      {
        id: 'asaas',
        command: ['npx', '-y', '@theyahia/asaas-mcp'],
        envVar: 'ASAAS_API_KEY',
        description: '9 ferramentas (alternativa mais leve)',
      },
    ],
  },
  abacatepay: {
    name: 'AbacatePay',
    group: 'pagamento',
    description: 'Gateway brasileiro simples (Pix, cartão)',
    setupGuide: 'https://docs.abacatepay.com/pages/authentication',
    setupSteps: ['1. Acesse https://app.abacatepay.com/', '2. Vá em API Keys'],
    tags: ['pix', 'simples'],
    tokenCost: 'baixo',
    mcpEntries: [
      {
        id: 'abacatepay',
        command: ['npx', '-y', '@mcpbr/abacatepay'],
        envVar: 'ABACATEPAY_API_KEY',
        description: '5 ferramentas: criar cobrança, clientes, cupons, Pix',
      },
    ],
  },
  iugu: {
    name: 'Iugu',
    group: 'pagamento',
    description: 'Gateway brasileiro (assinaturas, boleto, cartão)',
    setupGuide: 'https://dev.iugu.com/',
    setupSteps: ['1. Acesse o painel Iugu', '2. Gere sua API key'],
    tags: ['assinatura', 'boleto'],
    tokenCost: 'alto',
    mcpEntries: [
      {
        id: 'iugu',
        command: ['npx', '-y', '@codespar/mcp-iugu'],
        envVar: 'IUGU_API_KEY',
        description: '23 ferramentas: pagamentos, assinaturas, clientes',
      },
    ],
  },
  zoop: {
    name: 'Zoop',
    group: 'pagamento',
    description: 'Pagamentos e marketplace (split, cartão, Pix)',
    setupGuide: 'https://docs.zoop.com/',
    setupSteps: ['1. Acesse o dashboard Zoop', '2. Gere sua API key'],
    tags: ['marketplace', 'split'],
    tokenCost: 'alto',
    mcpEntries: [
      {
        id: 'zoop',
        command: ['npx', '-y', '@codespar/mcp-zoop'],
        envVar: 'ZOOP_API_KEY',
        description: '28 ferramentas: pagamentos, split, sellers, Pix',
      },
    ],
  },

  // ===== BRASIL: FISCAL / ERP =====
  contaazul: {
    name: 'Conta Azul',
    group: 'fiscal',
    description: 'ERP brasileiro (NF-e, vendas, financeiro)',
    setupGuide: 'https://contaazul.com/developers/',
    setupSteps: ['1. Acesse o painel Conta Azul', '2. Gere API key em Configurações'],
    tags: ['erp', 'nfe', 'vendas', 'financeiro'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'conta-azul',
        command: ['npx', '-y', '@codespar/mcp-conta-azul'],
        envVar: 'CONTA_AZUL_API_KEY',
        description: '20 ferramentas: NF-e, vendas, financeiro, produtos',
      },
    ],
  },
  bling: {
    name: 'Bling',
    group: 'fiscal',
    description: 'ERP brasileiro (vendas, NF-e, estoque, financeiro)',
    setupGuide: 'https://developer.bling.com.br/',
    setupSteps: ['1. Acesse https://developer.bling.com.br', '2. Gere chave de API'],
    tags: ['erp', 'nfe', 'estoque', 'vendas'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'bling',
        command: ['npx', '-y', '@codespar/mcp-bling'],
        envVar: 'BLING_API_KEY',
        description: '28 ferramentas: vendas, NF-e, estoque, financeiro, contatos',
      },
    ],
  },
  tinyerp: {
    name: 'Tiny ERP',
    group: 'fiscal',
    description: 'ERP brasileiro (notas, vendas, estoque)',
    setupGuide: 'https://tiny.com.br/ajuda/api/',
    setupSteps: ['1. Acesse o painel Tiny', '2. Gere seu token em Integrações'],
    tags: ['erp', 'nfe', 'estoque'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'tiny-erp',
        command: ['npx', '-y', '@codespar/mcp-tiny'],
        envVar: 'TINY_ERP_API_KEY',
        description: '21 ferramentas: notas, vendas, estoque, contas',
      },
    ],
  },
  nuvemfiscal: {
    name: 'Nuvem Fiscal',
    group: 'fiscal',
    description: 'Emissão de NF-e, NFSe, CT-e, MDF-e',
    setupGuide: 'https://www.nuvemfiscal.com.br/docs',
    setupSteps: ['1. Acesse https://www.nuvemfiscal.com.br', '2. Gere sua API key'],
    tags: ['nfe', 'nfse', 'cte'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'nuvem-fiscal',
        command: ['npx', '-y', '@codespar/mcp-nuvem-fiscal'],
        envVar: 'NUVEM_FISCAL_API_KEY',
        description: 'Ferramentas: emissão NFe/NFSe, CT-e, MDF-e',
      },
    ],
  },
  omie: {
    name: 'Omie',
    group: 'fiscal',
    description: 'ERP brasileiro (vendas, estoque, financeiro, NF-e)',
    setupGuide: 'https://developer.omie.com.br/',
    setupSteps: ['1. Acesse o painel Omie', '2. Gere chave de API'],
    tags: ['erp', 'nfe', 'estoque'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'omie',
        command: ['npx', '-y', '@codespar/mcp-omie'],
        envVar: 'OMIE_API_KEY',
        description: 'Ferramentas: vendas, estoque, financeiro, NF-e',
      },
    ],
  },

  // ===== BRASIL: LOGÍSTICA =====
  correios: {
    name: 'Correios',
    group: 'logistica',
    description: 'Rastreio, frete, SEDEX, PAC, logística reversa',
    setupGuide: 'https://www.correios.com.br/',
    setupSteps: ['1. Contrato comercial com Correios', '2. Obter credenciais API'],
    tags: ['rastreio', 'frete', 'sedex'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'correios',
        command: ['npx', '-y', '@codespar/mcp-correios'],
        envVar: 'CORREIOS_API_KEY',
        description: '21 ferramentas: rastreio, frete, SEDEX, PAC, log reversa',
      },
    ],
  },
  melhoreenvio: {
    name: 'Melhor Envio',
    group: 'logistica',
    description: 'Frete multicarrier (Correios, JadLog, Buslog, Azul)',
    setupGuide: 'https://melhorenvio.com.br/',
    setupSteps: ['1. Acesse https://melhorenvio.com.br', '2. Gere seu token'],
    tags: ['frete', 'multicarrier', 'etiqueta'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'melhor-envio',
        command: ['npx', '-y', '@codespar/mcp-melhor-envio'],
        envVar: 'MELHOR_ENVIO_API_TOKEN',
        description: '18 ferramentas: cotação, etiqueta, rastreio',
      },
    ],
  },

  // ===== BRASIL: COMUNICAÇÃO =====
  twilio: {
    name: 'Twilio',
    group: 'comunicacao',
    description: 'API de comunicações (SMS, voz, WhatsApp, e-mail)',
    setupGuide: 'https://www.twilio.com/docs/ai/mcp',
    setupSteps: ['1. Acesse https://console.twilio.com', '2. Copie Account SID e Auth Token'],
    tags: ['sms', 'whatsapp', 'voz', 'email'],
    tokenCost: 'alto',
    mcpEntries: [
      {
        id: 'twilio',
        command: ['npx', '-y', '@twilio-alpha/mcp'],
        envVar: 'TWILIO_ACCOUNT_SID',
        description: 'Ferramentas: SMS, voz, WhatsApp, e-mail, verificação',
      },
    ],
  },
  zapi: {
    name: 'Z-API',
    group: 'comunicacao',
    description: 'WhatsApp API brasileira (envio, recebimento, automação)',
    setupGuide: 'https://docs.z-api.io/',
    setupSteps: ['1. Acesse https://z-api.io', '2. Gere sua API key'],
    tags: ['whatsapp', 'zap'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'z-api',
        command: ['npx', '-y', '@codespar/mcp-z-api'],
        envVar: 'Z_API_KEY',
        description: 'Ferramentas: enviar mensagem, mídia, grupo, webhook',
      },
    ],
  },

  // ===== BRASIL: CRM & SUPORTE =====
  rdstation: {
    name: 'RD Station',
    group: 'crm',
    description: 'Automação de marketing e CRM brasileiro',
    setupGuide: 'https://developers.rdstation.com/',
    setupSteps: ['1. Acesse https://developers.rdstation.com', '2. Crie um app e obtenha credenciais OAuth'],
    tags: ['crm', 'marketing', 'automacao'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'rd-station',
        command: ['npx', '-y', '@codespar/mcp-rd-station'],
        envVar: 'RD_STATION_API_KEY',
        description: '18 ferramentas: leads, campanhas, conversões, funis',
      },
    ],
  },
  piperun: {
    name: 'PipeRun',
    group: 'crm',
    description: 'CRM brasileiro (negócios, pessoas, empresas)',
    setupGuide: 'https://docs.pipe.run/',
    setupSteps: ['1. Acesse o painel PipeRun', '2. Vá em Configurações > API'],
    tags: ['crm', 'negocios', 'vendas'],
    tokenCost: 'alto',
    mcpEntries: [
      {
        id: 'piperun',
        command: ['npx', '-y', 'github:dinhogehm/mcp-piperun'],
        envVar: 'PIPERUN_API_KEY',
        description: '32 ferramentas: negócios, pessoas, empresas, tarefas',
      },
    ],
  },
  zendesk: {
    name: 'Zendesk',
    group: 'crm',
    description: 'Helpdesk e suporte ao cliente',
    setupGuide: 'https://developer.zendesk.com/',
    setupSteps: ['1. Acesse https://developer.zendesk.com', '2. Crie um app e obtenha credenciais'],
    tags: ['helpdesk', 'suporte', 'tickets'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'zendesk',
        command: ['npx', '-y', '@fruggr/zendesk-mcp-server'],
        envVar: 'ZENDESK_API_KEY',
        description: 'Ferramentas: tickets, help center, usuários, busca',
      },
    ],
  },

  // ===== BRASIL: DADOS PÚBLICOS =====
  brasilapi: {
    name: 'BrasilAPI',
    group: 'dados_br',
    description: 'API pública: CEP, CNPJ, bancos, feriados, DDD',
    setupGuide: 'https://brasilapi.com.br/',
    setupSteps: ['Sem necessidade de chave — API pública'],
    tags: ['cep', 'cnpj', 'publico', 'gratuito'],
    tokenCost: 'baixo',
    needsApiKey: false,
    mcpEntries: [
      {
        id: 'brasil-api',
        command: ['npx', '-y', '@codespar/mcp-brasil-api'],
        envVar: null,
        description: 'CEP, CNPJ, bancos, feriados, DDD — sem API key',
      },
    ],
  },
  viacep: {
    name: 'ViaCEP',
    group: 'dados_br',
    description: 'Consulta de CEP gratuita (alternativa ao BrasilAPI)',
    setupGuide: 'https://viacep.com.br/',
    setupSteps: ['Sem necessidade de chave — API pública'],
    tags: ['cep', 'publico', 'gratuito'],
    tokenCost: 'baixo',
    needsApiKey: false,
    mcpEntries: [
      {
        id: 'viacep',
        command: ['npx', '-y', 'guilhermelirio/brazilian-cep-mcp'],
        envVar: null,
        description: '1 ferramenta: consultar CEP com dados completos',
      },
    ],
  },
  ibge: {
    name: 'IBGE',
    group: 'dados_br',
    description: 'Dados oficiais: censo, PIB, população, indicadores',
    setupGuide: 'https://servicodados.ibge.gov.br/api/docs/',
    setupSteps: ['Sem necessidade de chave — API pública'],
    tags: ['censo', 'pib', 'populacao', 'gratuito'],
    tokenCost: 'baixo',
    needsApiKey: false,
    mcpEntries: [
      {
        id: 'ibge',
        command: ['npx', '-y', 'ibge-br-mcp'],
        envVar: null,
        description: '22 ferramentas: SIDRA, censo, malhas, indicadores',
      },
    ],
  },

  // ===== BRASIL: BANKING =====
  bancointer: {
    name: 'Banco Inter',
    group: 'banking',
    description: 'Banco digital PJ (boletos, Pix, saldo, extrato)',
    setupGuide: 'https://developers.bancointer.com.br/',
    setupSteps: ['1. Acesse o portal do desenvolvedor Inter', '2. Gere certificado mTLS e credenciais'],
    tags: ['boleto', 'pix', 'saldo', 'extrato'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'banco-inter',
        command: ['npx', '-y', '@samuelmoraesf/mcp-banco-inter'],
        envVar: 'INTER_CLIENT_ID',
        description: '6 ferramentas: saldo, extrato, boleto, Pix, webhook',
      },
    ],
  },
  contasimples: {
    name: 'Conta Simples',
    group: 'banking',
    description: 'Cartão corporativo e gestão financeira',
    setupGuide: 'https://developers.contasimples.com/',
    setupSteps: ['1. Acesse https://developers.contasimples.com', '2. Configure OAuth'],
    tags: ['cartao', 'corporativo', 'gestao'],
    tokenCost: 'medio',
    needsApiKey: false,
    mcpEntries: [
      {
        id: 'conta-simples',
        command: [],
        envVar: null,
        description: 'MCP nativo hospedado (OAuth): transações, cartões, saldo',
      },
    ],
  },
  starkbank: {
    name: 'Stark Bank',
    group: 'banking',
    description: 'Banco digital para empresas (boletos, Pix, pagamentos)',
    setupGuide: 'https://starkbank.com/',
    setupSteps: ['1. Acesse https://starkbank.com', '2. Gere suas chaves'],
    tags: ['boleto', 'pix', 'pagamento'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'stark-bank',
        command: ['npx', '-y', '@codespar/mcp-stark-bank'],
        envVar: 'STARK_BANK_API_KEY',
        description: 'Ferramentas: boleto, Pix, pagamentos, conciliação',
      },
    ],
  },

  // ===== BRASIL: E-COMMERCE =====
  mercadolivre: {
    name: 'Mercado Livre',
    group: 'ecommerce',
    description: 'Maior marketplace da América Latina',
    setupGuide: 'https://developers.mercadolivre.com.br/',
    setupSteps: ['1. Acesse https://developers.mercadolivre.com.br', '2. Crie um app e obtenha credenciais'],
    tags: ['marketplace', 'mercadolivre', 'ml'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'mercadolivre',
        command: ['npx', '-y', '@dan1d/mercadolibre-mcp'],
        envVar: 'MERCADO_LIVRE_ACCESS_TOKEN',
        description: '8 ferramentas: produtos, ordens, busca, categorias',
      },
    ],
  },
  nuvemshop: {
    name: 'Nuvemshop',
    group: 'ecommerce',
    description: 'Plataforma de e-commerce brasileira',
    setupGuide: 'https://www.nuvemshop.com.br/developers',
    setupSteps: ['1. Acesse o painel Nuvemshop', '2. Vá em Configurações > API'],
    tags: ['ecommerce', 'loja', 'tiendanube'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'nuvemshop',
        command: ['npx', '-y', '@traid/tiendanube-mcp'],
        envVar: 'NUVEMSHOP_ACCESS_TOKEN',
        description: '13 ferramentas: produtos, pedidos, clientes, carrinho',
      },
    ],
  },
  vtex: {
    name: 'VTEX',
    group: 'ecommerce',
    description: 'Plataforma de e-commerce enterprise',
    setupGuide: 'https://developers.vtex.com/',
    setupSteps: ['1. Acesse VTEX IO', '2. Configure API key e appKey'],
    tags: ['ecommerce', 'loja', 'catalogo'],
    tokenCost: 'alto',
    mcpEntries: [
      {
        id: 'vtex',
        command: ['npx', '-y', '@codespar/mcp-vtex'],
        envVar: 'VTEX_API_KEY',
        description: '33 ferramentas: catálogo, pedidos, logística, pricing',
      },
    ],
  },
  shopee: {
    name: 'Shopee',
    group: 'ecommerce',
    description: 'Marketplace Shopee Brasil',
    setupGuide: 'https://open.shopee.com/',
    setupSteps: ['1. Acesse Shopee Open Platform', '2. Obtenha credenciais'],
    tags: ['marketplace', 'shopee'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'shopee',
        command: ['npx', '-y', '@codespar/mcp-shopee'],
        envVar: 'SHOPEE_API_KEY',
        description: '22 ferramentas: produtos, pedidos, logística',
      },
    ],
  },

  // ===== INFRAESTRUTURA =====
  hostinger: {
    name: 'Hostinger',
    group: 'infra',
    description: 'Hospedagem, VPS, domínios, DNS, billing, e-mail marketing, e-commerce',
    setupGuide: 'https://www.hostinger.com/support/11079316-hostinger-api-mcp-server/',
    setupSteps: [
      '1. Acesse https://hpanel.hostinger.com/',
      '2. Vá em API no menu lateral',
      '3. Gere um token',
    ],
    tags: ['hospedagem', 'vps', 'dominio', 'dns'],
    tokenCost: 'alto',
    mcpEntries: [
      {
        id: 'hostinger-hosting',
        command: ['npx', '--package=hostinger-api-mcp@latest', 'hostinger-hosting-mcp'],
        envVar: 'HOSTINGER_API_TOKEN',
        description: '30 ferramentas: sites, DB, WordPress, SSL',
      },
      {
        id: 'hostinger-domains',
        command: ['npx', '--package=hostinger-api-mcp@latest', 'hostinger-domains-mcp'],
        envVar: 'HOSTINGER_API_TOKEN',
        description: '18 ferramentas: domínios, WHOIS, forwarding',
      },
      {
        id: 'hostinger-dns',
        command: ['npx', '--package=hostinger-api-mcp@latest', 'hostinger-dns-mcp'],
        envVar: 'HOSTINGER_API_TOKEN',
        description: '8 ferramentas: zona DNS, snapshots',
      },
      {
        id: 'hostinger-billing',
        command: ['npx', '--package=hostinger-api-mcp@latest', 'hostinger-billing-mcp'],
        envVar: 'HOSTINGER_API_TOKEN',
        description: '7 ferramentas: assinaturas, pagamentos',
      },
      {
        id: 'hostinger-reach',
        command: ['npx', '--package=hostinger-api-mcp@latest', 'hostinger-reach-mcp'],
        envVar: 'HOSTINGER_API_TOKEN',
        description: '11 ferramentas: e-mail marketing',
      },
      {
        id: 'hostinger-vps',
        command: ['npx', '--package=hostinger-api-mcp@latest', 'hostinger-vps-mcp'],
        envVar: 'HOSTINGER_API_TOKEN',
        description: '62 ferramentas: VPS completo',
      },
      {
        id: 'hostinger-ecommerce',
        command: ['npx', '--package=hostinger-api-mcp@latest', 'hostinger-ecommerce-mcp'],
        envVar: 'HOSTINGER_API_TOKEN',
        description: '2 ferramentas: e-commerce',
      },
    ],
  },

  // ===== GLOBAL: DESENVOLVIMENTO =====
  github: {
    name: 'GitHub',
    group: 'dev',
    description: 'Repositórios, issues, PRs, ações',
    setupGuide: 'https://github.com/settings/tokens',
    setupSteps: ['1. Acesse GitHub Settings > Tokens', '2. Gere um token clássico'],
    tags: ['git', 'codigo', 'ci'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'github',
        command: ['npx', '-y', '@modelcontextprotocol/server-github'],
        envVar: 'GITHUB_PERSONAL_ACCESS_TOKEN',
        description: 'Issues, PRs, repositórios, arquivos, buscas',
      },
    ],
  },
  postgres: {
    name: 'PostgreSQL',
    group: 'dev',
    description: 'Banco de dados relacional',
    setupGuide: 'https://www.postgresql.org/docs/',
    setupSteps: ['1. Tenha uma string de conexão PostgreSQL'],
    tags: ['banco', 'sql', 'relacional'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'postgres',
        command: ['npx', '-y', '@modelcontextprotocol/server-postgres'],
        envVar: 'DATABASE_URL',
        description: 'Schema, queries, migrations, análise',
      },
    ],
  },
  redis: {
    name: 'Redis',
    group: 'dev',
    description: 'Cache, filas, pub/sub, busca vetorial',
    setupGuide: 'https://redis.io/docs/latest/integrate/redis-mcp/',
    setupSteps: ['1. Tenha credenciais Redis'],
    tags: ['cache', 'fila', 'pubsub'],
    tokenCost: 'medio',
    mcpEntries: [
      {
        id: 'redis',
        command: ['npx', '-y', '@modelcontextprotocol/server-redis'],
        envVar: 'REDIS_URL',
        description: 'Cache, filas, pub/sub, dados estruturados',
      },
    ],
  },
  filesystem: {
    name: 'Filesystem',
    group: 'dev',
    description: 'Operações com arquivos e diretórios',
    setupGuide: 'https://github.com/modelcontextprotocol/servers',
    setupSteps: ['Configuração automática'],
    tags: ['arquivos', 'fs'],
    tokenCost: 'baixo',
    needsApiKey: false,
    mcpEntries: [
      {
        id: 'filesystem',
        command: ['npx', '-y', '@modelcontextprotocol/server-filesystem'],
        envVar: null,
        description: 'Ler, escrever, mover, buscar arquivos',
      },
    ],
  },
}

export function listServices() {
  return Object.entries(SERVICES).map(([id, svc]) => ({
    id,
    name: svc.name,
    group: svc.group,
    groupName: GROUPS[svc.group]?.name || svc.group,
    description: svc.description,
    mcpCount: svc.mcpEntries.length,
    totalTools: svc.mcpEntries.reduce((a, e) => a + extractToolCount(e.description), 0),
    needsApiKey: svc.needsApiKey !== false,
    tokenCost: svc.tokenCost || 'medio',
    tags: svc.tags || [],
  }))
}

function extractToolCount(desc) {
  const m = desc.match(/(\d+)\s*ferramentas?/)
  return m ? parseInt(m[1]) : 0
}

export function getServicesByGroup() {
  const grouped = {}
  for (const [id, svc] of Object.entries(SERVICES)) {
    const g = svc.group || 'outros'
    if (!grouped[g]) grouped[g] = []
    grouped[g].push({ id, ...svc })
  }
  return grouped
}
