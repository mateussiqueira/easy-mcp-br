# Contribuindo com easy-mcp-br

Obrigado por considerar contribuir com easy-mcp-br! Aqui está como você pode ajudar.

## Adicionando um Novo Serviço

Para adicionar um novo serviço MCP ao catálogo:

1. Abra `src/services/catalog.js`
2. Adicione uma entrada ao objeto `SERVICES` com:

   ```js
   myservice: {
     name: 'Meu Serviço',
     group: 'pagamento', // um dos grupos existentes
     description: 'Descrição breve do serviço',
     setupGuide: 'https://docs.meuservico.com/',
     setupSteps: ['1. Passo um', '2. Passo dois'],
     tags: ['pix', 'boleto'],
     tokenCost: 'baixo', // 'baixo' | 'medio' | 'alto'
     mcpEntries: [
       {
         id: 'myservice',
         command: ['npx', '-y', '@vendor/mcp-myservice'],
         envVar: 'MYSERVICE_API_KEY',
         description: 'N tools: feature1, feature2',
       },
     ],
   }
   ```

3. Verifique se o custo de tokens corresponde ao número de ferramentas:
   - `baixo` (~200t): 1-10 ferramentas, escopo pequeno
   - `medio` (~600t): 10-20 ferramentas, escopo moderado
   - `alto` (~1800t): 20+ ferramentas ou multi-MCP

4. Execute `node bin/easy-mcp-br.js list` para verificar se sua entrada aparece corretamente.

## Diretrizes de Custo de Tokens

Mantenha a economia de tokens em mente:

- Cada entrada MCP adiciona tokens ao contexto quando ativa
- Serviços com `needsApiKey: false` não exigem chaves (use para APIs públicas)
- Serviços multi-MCP (como Hostinger) devem usar custo `alto`
- O catálogo total deve ficar abaixo de ~30K tokens

## Estilo de Código

- Use módulos ESM (`import`/`export`)
- Use `chalk` para saída colorida
- Use `inquirer` para prompts interativos
- Use `commander` para parsing de argumentos CLI
- Mantenha linhas razoavelmente curtas
- Prefira nomes de variáveis descritivos em português ou inglês

## Diretrizes de Pull Request

1. Faça um fork do repositório
2. Crie uma branch de feature (`git checkout -b feat/minha-feature`)
3. Faça suas alterações
4. Execute `node bin/easy-mcp-br.js --help` para verificar se a CLI funciona
5. Execute `node bin/easy-mcp-br.js list` para verificar o catálogo
6. Faça commit com uma mensagem descritiva
7. Faça push e abra um PR

## Checklist do PR

- [ ] Li as diretrizes de custo de tokens
- [ ] Minha entrada de serviço inclui todos os campos obrigatórios
- [ ] Verifiquei se os comandos da CLI ainda funcionam
- [ ] Adicionei tags relevantes
- [ ] Testei com o modo `--dry-run`
