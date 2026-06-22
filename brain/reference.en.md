# 🧠 Second Brain — easy-mcp-br

One line per service. Read this to know what exists.
To activate: `easy-mcp-br add <id>`. Only activate what you'll use.

## 💳 Payment
- ⚪ `stripe`: 22 tools: payments, subscriptions, invoice, disputes | env:STRIPE_SECRET_KEY | ~600 tokens
- 🔴 `mercadopago`: 30 tools: payments, Pix, customers, refunds | env:MERCADO_PAGO_ACCESS_TOKEN | ~1800 tokens
- 🔴 `pagseguro`: 24 tools: orders, Pix, boleto, split, payout | env:PAGSEGURO_TOKEN | ~1800 tokens
- 🟡 `asaas-codespar`: 24 tools: payments, Pix QR code, subscriptions | env:ASAAS_API_KEY | ~600 tokens
- 🟡 `asaas`: 9 tools (lighter alternative) | env:ASAAS_API_KEY | ~600 tokens
- 🟢 `abacatepay`: 5 tools: create charge, customers, coupons, Pix | env:ABACATEPAY_API_KEY | ~200 tokens
- 🔴 `iugu`: 23 tools: payments, subscriptions, customers | env:IUGU_API_KEY | ~1800 tokens
- 🔴 `zoop`: 28 tools: payments, split, sellers, Pix | env:ZOOP_API_KEY | ~1800 tokens

## 📄 Fiscal/ERP
- 🟡 `conta-azul`: 20 tools: NF-e, sales, finance, products | env:CONTA_AZUL_API_KEY | ~600 tokens
- 🟡 `bling`: 28 tools: sales, NF-e, inventory, finance | env:BLING_API_KEY | ~600 tokens
- 🟡 `tiny-erp`: 21 tools: invoices, sales, inventory, accounts | env:TINY_ERP_API_KEY | ~600 tokens
- 🟡 `nuvem-fiscal`: Tools: NFe/NFSe issuance, CT-e, MDF-e | env:NUVEM_FISCAL_API_KEY | ~600 tokens
- 🟡 `omie`: Tools: sales, inventory, finance, NF-e | env:OMIE_API_KEY | ~600 tokens

## 📦 Logistics
- 🟡 `correios`: 21 tools: tracking, shipping, SEDEX, PAC, reverse logistics | env:CORREIOS_API_KEY | ~600 tokens
- 🟡 `melhor-envio`: 18 tools: quote, label, tracking | env:MELHOR_ENVIO_API_TOKEN | ~600 tokens

## 📱 Communication
- 🔴 `twilio`: SMS, voice, WhatsApp, email, verification | env:TWILIO_ACCOUNT_SID | ~1800 tokens
- 🟡 `z-api`: Tools: send message, media, group, webhook | env:Z_API_KEY | ~600 tokens

## 🤝 CRM & Support
- 🟡 `rd-station`: 18 tools: leads, campaigns, conversions, funnels | env:RD_STATION_API_KEY | ~600 tokens
- 🔴 `piperun`: 32 tools: deals, people, companies, tasks | env:PIPERUN_API_KEY | ~1800 tokens
- 🟡 `zendesk`: Tickets, help center, users, search | env:ZENDESK_API_KEY | ~600 tokens

## 🇧🇷 Public BR Data
- 🟢 `brasil-api`: CEP, CNPJ, banks, holidays, area codes — no API key | 🔓 public | ~200 tokens
- 🟢 `viacep`: Free CEP lookup — no API key | 🔓 public | ~200 tokens
- 🟢 `ibge`: 22 tools: SIDRA, census, geolocation, indicators | 🔓 public | ~200 tokens

## 🏦 Banking
- 🟡 `banco-inter`: balance, statement, boleto, Pix, webhook | env:INTER_CLIENT_ID | ~600 tokens
- 🟡 `conta-simples`: Native MCP (OAuth): transactions, cards, balance | 🔓 hosted | ~600 tokens
- 🟡 `stark-bank`: Tools: boleto, Pix, payments, reconciliation | env:STARK_BANK_API_KEY | ~600 tokens

## 🛒 E-commerce
- 🟡 `mercadolivre`: 8 tools: products, orders, search, categories | env:MERCADO_LIVRE_ACCESS_TOKEN | ~600 tokens
- 🟡 `nuvemshop`: 13 tools: products, orders, customers, cart | env:NUVEMSHOP_ACCESS_TOKEN | ~600 tokens
- 🔴 `vtex`: 33 tools: catalog, orders, logistics, pricing | env:VTEX_API_KEY | ~1800 tokens
- 🟡 `shopee`: 22 tools: products, orders, logistics | env:SHOPEE_API_KEY | ~600 tokens

## ☁️ Infrastructure
- 🔴 `hostinger-hosting`: 30 tools: websites, DB, WordPress, SSL | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-domains`: 18 tools: domains, WHOIS, forwarding | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-dns`: 8 tools: DNS zone, snapshots | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-billing`: 7 tools: subscriptions, payments | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-reach`: 11 tools: email marketing | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-vps`: 62 tools: full VPS management | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-ecommerce`: 2 tools: e-commerce | env:HOSTINGER_API_TOKEN | ~1800 tokens

## 🛠️ Development
- 🟡 `github`: Issues, PRs, repositories, files, search | env:GITHUB_PERSONAL_ACCESS_TOKEN | ~600 tokens
- 🟡 `postgres`: Schema, queries, migrations, analysis | env:DATABASE_URL | ~600 tokens
- 🟡 `redis`: Cache, queues, pub/sub, structured data | env:REDIS_URL | ~600 tokens
- 🟢 `filesystem`: Read, write, move, search files | 🔓 public | ~200 tokens

---
📊 34 services, 41 MCPs, ~40,000 tokens if you activate EVERYTHING
⚠️  Do NOT activate everything. Only activate the group you need.
🟢 low ~200 | 🟡 medium ~600 | 🔴 high ~1800 tokens per MCP
