#!/usr/bin/env bash
set -euo pipefail

VERSION=$(node -p "require('./package.json').version")
NAME="easy-mcp-br"
ROOT=$(pwd)
DIST="$ROOT/dist"
DEB_DIR="$DIST/deb-build"
DEB_PKG="$DIST/${NAME}_${VERSION}_all.deb"

rm -rf "$DEB_DIR"
mkdir -p "$DEB_DIR/DEBIAN"
mkdir -p "$DEB_DIR/usr/share/${NAME}"
mkdir -p "$DEB_DIR/usr/bin"

# Control file
cat > "$DEB_DIR/DEBIAN/control" <<EOF
Package: ${NAME}
Version: ${VERSION}
Section: utils
Priority: optional
Architecture: all
Depends: nodejs (>= 18)
Maintainer: Matthew Siqueira <matthew@cvaprovado.com.br>
Description: Second brain for Brazilian and global MCPs in opencode
 Low token cost, high productivity. Supports 22+ services.
 Installs CLI + MCP server + second brain reference.
Homepage: https://github.com/mateussiqueira/easy-mcp-br
License: MIT
EOF

# Copy source (minus node_modules, .git, etc)
rsync -av --exclude='node_modules' --exclude='.git' --exclude='dist' \
  "$ROOT/" "$DEB_DIR/usr/share/${NAME}/"

# Create wrapper script
cat > "$DEB_DIR/usr/bin/${NAME}" <<WRAPPER
#!/usr/bin/env bash
exec /usr/bin/node "/usr/share/${NAME}/bin/easy-mcp-br.js" "\$@"
WRAPPER
chmod +x "$DEB_DIR/usr/bin/${NAME}"

# Build .deb
dpkg-deb --build "$DEB_DIR" "$DEB_PKG"
echo "DEB package built: $DEB_PKG"
