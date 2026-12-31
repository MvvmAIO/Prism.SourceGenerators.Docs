import { readFileSync } from 'node:fs'
import { deepStrictEqual, ok } from 'node:assert/strict'

function diagnostics(locale) {
  const url = new URL('../docs/' + locale + 'diagnostics/reference.md', import.meta.url)
  const rows = readFileSync(url, 'utf8').split(/\r?\n/).filter(line => /^\|\s*\**PSG\d{4}/.test(line))
  const entries = rows.map(line => {
    const [, id, severity] = line.replaceAll('*', '').split('|').map(cell => cell.trim())
    ok(/^PSG\d{4}$/.test(id) && /^(Error|Warning|Info|Hidden)$/.test(severity), line)
    return [id, severity]
  })
  ok(entries.length > 0 && new Map(entries).size === entries.length, 'Empty or duplicate diagnostics in ' + url)
  return entries.sort()
}

const reference = diagnostics('')
for (const locale of ['zh-cn/', 'ja/']) deepStrictEqual(diagnostics(locale), reference, locale)
console.log('Diagnostic IDs and severities agree in three languages (' + reference.length + ' rules).')
