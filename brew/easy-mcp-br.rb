# typed: false
# frozen_string_literal: true

class EasyMcpBr < Formula
  desc "Second brain for Brazilian and global MCPs in opencode — low token cost, high productivity"
  homepage "https://github.com/mateussiqueira/easy-mcp-br"
  url "https://github.com/mateussiqueira/easy-mcp-br/archive/refs/tags/vVERSION.tar.gz"
  version "VERSION"
  sha256 "SHA256"
  license "MIT"

  depends_on "node"

  def install
    system "npm", "install", *std_npm_args
    bin.install_symlink libexec/"bin/easy-mcp-br.js" => "easy-mcp-br"
  end

  test do
    assert_match "easy-mcp-br", shell_output("#{bin}/easy-mcp-br --version")
  end
end
