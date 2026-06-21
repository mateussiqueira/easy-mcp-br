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

📄 Fiscal/ERP: █░░░░░░░░░░░░░░░░░░░ ~1,200 tokens
  🟡 🔑 nuvemfiscal: ~600t | NF-e, NFSe, CT-e, MDF-e issuance
  🟡 🔑 omie: ~600t | Brazilian ERP (sales, inventory, finance, NF-e)

📦 Logistics: █░░░░░░░░░░░░░░░░░░░ ~1,200 tokens
  🟡 🔑 correios: ~600t | Tracking, shipping, SEDEX, PAC, reverse logistics
  🟡 🔑 melhoreenvio: ~600t | Multi-carrier shipping (Correios, JadLog, Buslog, Azul)

📱 Communication: █░░░░░░░░░░░░░░░░░░░ ~600 tokens
  🟡 🔑 zapi: ~600t | Brazilian WhatsApp API (send, receive, automation)

🇧🇷 Public BR Data: █░░░░░░░░░░░░░░░░░░░ ~400 tokens
  🟢 🔓 brasilapi: ~200t | Public API: CEP, CNPJ, banks, holidays, area codes
  🟢 🔓 ibge: ~200t | Official data: census, GDP, population, indicators

🏦 Banking: █░░░░░░░░░░░░░░░░░░░ ~600 tokens
  🟡 🔑 starkbank: ~600t | Digital bank for businesses (boletos, Pix, payments)

🛒 E-commerce: ██░░░░░░░░░░░░░░░░░░ ~2,400 tokens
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
Total if you activate EVERYTHING: ████████████████████ ~30,200 tokens
Recommended: keep below 3000t (only the groups you need)
