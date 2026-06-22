# 📊 Token Budget — easy-mcp-br

Estimated token cost to load each group in opencode's context.
Based on ~200t (low), ~600t (medium), ~1800t (high) per MCP.

💳 Payment: █████████░░░░░░░░░░░ ~9,200 tokens
  ⚪ 🔑 stripe: ~600t | Global payments (credit card, Pix, subscriptions)
  🔴 🔑 mercadopago: ~1,800t | LATAM leading gateway (Pix, credit, boleto, checkout)
  🔴 🔑 pagseguro: ~1,800t | Brazilian payments (Pix, boleto, credit, split)
  🟡 🔑 asaas: ~1,200t | Brazilian payment platform and Pix
  🟢 🔑 abacatepay: ~200t | Simple Brazilian gateway (Pix, credit)
  🔴 🔑 iugu: ~1,800t | Brazilian gateway (subscriptions, boleto, credit)
  🔴 🔑 zoop: ~1,800t | Payments and marketplace (split, credit, Pix)

📄 Fiscal/ERP: ███░░░░░░░░░░░░░░░░░ ~3,000 tokens
  🟡 🔑 contaazul: ~600t | Brazilian ERP (NF-e, sales, finance)
  🟡 🔑 bling: ~600t | Brazilian ERP (sales, NF-e, inventory)
  🟡 🔑 tinyerp: ~600t | Brazilian ERP (invoices, sales, inventory)
  🟡 🔑 nuvemfiscal: ~600t | NF-e, NFSe, CT-e, MDF-e issuance
  🟡 🔑 omie: ~600t | Brazilian ERP (sales, inventory, finance, NF-e)

📦 Logistics: █░░░░░░░░░░░░░░░░░░░ ~1,200 tokens
  🟡 🔑 correios: ~600t | Tracking, shipping, SEDEX, PAC, reverse logistics
  🟡 🔑 melhoreenvio: ~600t | Multi-carrier shipping (Correios, JadLog, Buslog, Azul)

📱 Communication: ██░░░░░░░░░░░░░░░░░░ ~2,400 tokens
  🔴 🔑 twilio: ~1,800t | SMS, voice, WhatsApp, email, verification
  🟡 🔑 zapi: ~600t | Brazilian WhatsApp API (send, receive, automation)

🤝 CRM & Support: ███░░░░░░░░░░░░░░░░░ ~3,000 tokens
  🟡 🔑 rdstation: ~600t | Marketing automation and CRM
  🔴 🔑 piperun: ~1,800t | Brazilian CRM (deals, people, companies)
  🟡 🔑 zendesk: ~600t | Helpdesk and customer support

🇧🇷 Public BR Data: █░░░░░░░░░░░░░░░░░░░ ~600 tokens
  🟢 🔓 brasilapi: ~200t | Public API: CEP, CNPJ, banks, holidays, area codes
  🟢 🔓 viacep: ~200t | Free CEP lookup
  🟢 🔓 ibge: ~200t | Official data: census, GDP, population, indicators

🏦 Banking: ██░░░░░░░░░░░░░░░░░░ ~1,800 tokens
  🟡 🔑 bancointer: ~600t | Digital bank for businesses (boletos, Pix, balance)
  🟡 🔓 contasimples: ~600t | Corporate card (native MCP OAuth)
  🟡 🔑 starkbank: ~600t | Digital bank for businesses (boletos, Pix, payments)

🛒 E-commerce: ████░░░░░░░░░░░░░░░░ ~3,600 tokens
  🟡 🔑 mercadolivre: ~600t | Latin America marketplace
  🟡 🔑 nuvemshop: ~600t | Brazilian e-commerce platform
  🔴 🔑 vtex: ~1,800t | Enterprise e-commerce platform
  🟡 🔑 shopee: ~600t | Shopee Brazil marketplace

☁️ Infrastructure: █████████████░░░░░░░ ~12,600 tokens
  🔴 🔑 hostinger: ~12,600t | Hosting, VPS, domains, DNS, billing, email marketing, e-commerce

🛠️ Development: ██░░░░░░░░░░░░░░░░░░ ~2,000 tokens
  🟡 🔑 github: ~600t | Repositories, issues, PRs, actions
  🟡 🔑 postgres: ~600t | Relational database
  🟡 🔑 redis: ~600t | Cache, queues, pub/sub, vector search
  🟢 🔓 filesystem: ~200t | File and directory operations

---
Total if you activate EVERYTHING: ████████████████████ ~39,400 tokens
Recommended: keep below 3000t (only the groups you need)
