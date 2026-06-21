# 🧠 Second Brain — easy-mcp-br

Uma linha por serviço. Leia isso para saber o que existe.
Para ativar: `easy-mcp-br add <id>`. Só ative o que for usar.

## 💳 Pagamento
- ⚪ `stripe`: 22 ferramentas: pagamentos, assinaturas, invoice, disputas | env:STRIPE_SECRET_KEY | ~600 tokens
- 🔴 `mercadopago`: 30 ferramentas: pagamentos, Pix, clientes, estorno | env:MERCADO_PAGO_ACCESS_TOKEN | ~1800 tokens
- 🔴 `pagseguro`: 24 ferramentas: orders, Pix, boleto, split, payout | env:PAGSEGURO_TOKEN | ~1800 tokens
- 🟡 `asaas-codespar`: 24 ferramentas: pagamentos, Pix QR code, subscriptions | env:ASAAS_API_KEY | ~600 tokens
- 🟡 `asaas`: 9 ferramentas (alternativa mais leve) | env:ASAAS_API_KEY | ~600 tokens
- 🟢 `abacatepay`: 5 ferramentas: criar cobrança, clientes, cupons, Pix | env:ABACATEPAY_API_KEY | ~200 tokens
- 🔴 `iugu`: 23 ferramentas: pagamentos, assinaturas, clientes | env:IUGU_API_KEY | ~1800 tokens
- 🔴 `zoop`: 28 ferramentas: pagamentos, split, sellers, Pix | env:ZOOP_API_KEY | ~1800 tokens

## 📄 Fiscal/ERP
- 🟡 `nuvem-fiscal`: Ferramentas: emissão NFe/NFSe, CT-e, MDF-e | env:NUVEM_FISCAL_API_KEY | ~600 tokens
- 🟡 `omie`: Ferramentas: vendas, estoque, financeiro, NF-e | env:OMIE_API_KEY | ~600 tokens

## 📦 Logística
- 🟡 `correios`: 21 ferramentas: rastreio, frete, SEDEX, PAC, log reversa | env:CORREIOS_API_KEY | ~600 tokens
- 🟡 `melhor-envio`: 18 ferramentas: cotação, etiqueta, rastreio | env:MELHOR_ENVIO_API_TOKEN | ~600 tokens

## 📱 Comunicação
- 🟡 `z-api`: Ferramentas: enviar mensagem, mídia, grupo, webhook | env:Z_API_KEY | ~600 tokens

## 🇧🇷 Dados Públicos BR
- 🟢 `brasil-api`: CEP, CNPJ, bancos, feriados, DDD — sem API key | 🔓 publico | ~200 tokens
- 🟢 `ibge`: 22 ferramentas: SIDRA, censo, malhas, indicadores | 🔓 publico | ~200 tokens

## 🏦 Banking
- 🟡 `stark-bank`: Ferramentas: boleto, Pix, pagamentos, conciliação | env:STARK_BANK_API_KEY | ~600 tokens

## 🛒 E-commerce
- 🔴 `vtex`: 33 ferramentas: catálogo, pedidos, logística, pricing | env:VTEX_API_KEY | ~1800 tokens
- 🟡 `shopee`: 22 ferramentas: produtos, pedidos, logística | env:SHOPEE_API_KEY | ~600 tokens

## ☁️ Infraestrutura
- 🔴 `hostinger-hosting`: 30 ferramentas: sites, DB, WordPress, SSL | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-domains`: 18 ferramentas: domínios, WHOIS, forwarding | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-dns`: 8 ferramentas: zona DNS, snapshots | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-billing`: 7 ferramentas: assinaturas, pagamentos | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-reach`: 11 ferramentas: e-mail marketing | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-vps`: 62 ferramentas: VPS completo | env:HOSTINGER_API_TOKEN | ~1800 tokens
- 🔴 `hostinger-ecommerce`: 2 ferramentas: e-commerce | env:HOSTINGER_API_TOKEN | ~1800 tokens

## 🛠️ Desenvolvimento
- 🟡 `github`: Issues, PRs, repositórios, arquivos, buscas | env:GITHUB_PERSONAL_ACCESS_TOKEN | ~600 tokens
- 🟡 `postgres`: Schema, queries, migrations, análise | env:DATABASE_URL | ~600 tokens
- 🟡 `redis`: Cache, filas, pub/sub, dados estruturados | env:REDIS_URL | ~600 tokens
- 🟢 `filesystem`: Ler, escrever, mover, buscar arquivos | 🔓 publico | ~200 tokens

---
📊 22 serviços, 29 MCPs, ~30.200 tokens se ativar TUDO
⚠️  NÃO ative tudo. Ative só o grupo necessário.
🟢 baixo ~200 | 🟡 medio ~600 | 🔴 alto ~1800 tokens por MCP
