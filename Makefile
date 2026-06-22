VERSION := $(shell node -p "require('./package.json').version")
NAME := easy-mcp-br
PREFIX ?= /usr/local

.PHONY: install uninstall release build-deb build-brew clean bot bot-telegram bot-discord

install:
	npm install -g .

uninstall:
	npm uninstall -g $(NAME)

# === Bot ===
bot:
	node bot/index.js

bot-telegram:
	node scripts/sync-telegram-commands.js

bot-discord:
	node scripts/sync-discord-commands.js

bot-install:
	@echo "Para instalar o bot como serviço launchd no macOS:"
	@echo "  cp scripts/com.easymcpbr.bot.plist ~/Library/LaunchAgents/"
	@echo "  launchctl load ~/Library/LaunchAgents/com.easymcpbr.bot.plist"
	@echo ""
	@echo "Crie um arquivo .env com as credenciais dos bots"

# === Homebrew ===
build-brew:
	@echo "Building Homebrew formula..."
	@mkdir -p dist
	@node scripts/build-brew.js

# === DEB ===
build-deb:
	@echo "Building .deb package..."
	@bash scripts/build-deb.sh

# === Release (full) ===
release: clean build-brew build-deb
	@echo "Release $(VERSION) ready in dist/"
	@ls -la dist/

clean:
	rm -rf dist/

.DEFAULT_GOAL := help
help:
	@echo "Targets:"
	@echo "  install     - npm install -g ."
	@echo "  uninstall   - npm uninstall -g $(NAME)"
	@echo "  build-brew  - generate Homebrew formula"
	@echo "  build-deb   - build .deb package"
	@echo "  release     - build all packages"
	@echo "  clean       - remove dist/"
