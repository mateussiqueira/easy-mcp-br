#!/usr/bin/env bash
set -euo pipefail

REPO="mateussiqueira/easy-mcp-br"
VERSION="${1:-latest}"
INSTALL_DIR="${2:-/usr/local/lib/easy-mcp-br}"
BIN_DIR="${3:-/usr/local/bin}"

echo "Installing easy-mcp-br..."

# Resolve latest version
if [ "$VERSION" = "latest" ]; then
  VERSION=$(curl -s "https://api.github.com/repos/$REPO/releases/latest" | grep '"tag_name"' | sed 's/.*"v\(.*\)".*/\1/')
  echo "  Latest version: v$VERSION"
fi

TARBALL="https://github.com/$REPO/archive/refs/tags/v${VERSION}.tar.gz"
TMP_DIR=$(mktemp -d)

echo "  Downloading from $TARBALL"
curl -sL "$TARBALL" | tar -xz -C "$TMP_DIR"

echo "  Installing to $INSTALL_DIR"
mkdir -p "$INSTALL_DIR"
cp -r "$TMP_DIR/easy-mcp-br-${VERSION}/"* "$INSTALL_DIR/"
rm -rf "$TMP_DIR"

# Install npm dependencies
cd "$INSTALL_DIR" && npm install --production

# Create symlink
ln -sf "$INSTALL_DIR/bin/easy-mcp-br.js" "$BIN_DIR/easy-mcp-br"
chmod +x "$BIN_DIR/easy-mcp-br"

echo ""
echo "✅ easy-mcp-br v$VERSION installed!"
echo "   Run: easy-mcp-br init"
