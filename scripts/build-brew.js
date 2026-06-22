#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'fs'
import { execSync } from 'child_process'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf-8'))
const version = pkg.version
const formulaPath = join(root, 'brew', 'easy-mcp-br.rb')

const tarball = `https://github.com/mateussiqueira/easy-mcp-br/archive/refs/tags/v${version}.tar.gz`
const sha256 = execSync(`curl -sL "${tarball}" | shasum -a 256 | cut -d' ' -f1`, { encoding: 'utf-8' }).trim()

let formula = readFileSync(formulaPath, 'utf-8')
formula = formula.replace(/VERSION/g, version)
formula = formula.replace(/SHA256/g, sha256)
formula = formula.replace(/version ".*"/, `version "${version}"`)

const outPath = join(root, 'dist', `easy-mcp-br@${version}.rb`)
writeFileSync(outPath, formula)
console.log(`Brew formula written to ${outPath}`)
console.log(`SHA256: ${sha256}`)
