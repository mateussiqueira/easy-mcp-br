# Contributing to easy-mcp-br

Thank you for considering contributing to easy-mcp-br! Here's how you can help.

## Adding a New Service

To add a new MCP service to the catalog:

1. Open `src/services/catalog.js`
2. Add an entry to the `SERVICES` object with:

   ```js
   myservice: {
     name: 'My Service',
     group: 'pagamento', // one of the existing groups
     description: 'Brief description of the service',
     setupGuide: 'https://docs.myservice.com/',
     setupSteps: ['1. Step one', '2. Step two'],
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

3. Check that your token cost matches the tool count:
   - `baixo` (~200t): 1-10 tools, small scope
   - `medio` (~600t): 10-20 tools, moderate scope
   - `alto` (~1800t): 20+ tools or multi-MCP

4. Run `node bin/easy-mcp-br.js list` to verify your entry appears correctly.

## Token Cost Guidelines

Keep token economy in mind:

- Each MCP entry adds tokens to the context when active
- Services with `needsApiKey: false` don't require keys (use for public APIs)
- Multi-MCP services (like Hostinger) should use `alto` cost
- The total catalog should stay under ~30K tokens

## Code Style

- Use ESM modules (`import`/`export`)
- Use `chalk` for colored output
- Use `inquirer` for interactive prompts
- Use `commander` for CLI argument parsing
- Keep lines reasonably short
- Prefer descriptive variable names in Portuguese or English

## Pull Request Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/my-feature`)
3. Make your changes
4. Run `node bin/easy-mcp-br.js --help` to verify CLI works
5. Run `node bin/easy-mcp-br.js list` to verify catalog
6. Commit with a descriptive message
7. Push and open a PR

## PR Checklist

- [ ] I've read the token cost guidelines
- [ ] My service entry includes all required fields
- [ ] I've verified the CLI commands still work
- [ ] I've added relevant tags
- [ ] I've tested with `--dry-run` mode
