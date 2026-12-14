import assert from 'node:assert/strict'
import { test } from 'node:test'

const base = process.env.EXTENSAO_BASE_URL ?? 'http://127.0.0.1:3000'
const grupos = [
  ['ladsis', 'LADSIS'], ['laseg', 'LASEG'], ['lajd', 'LAJD'], ['lacro', 'LACRO'],
  ['petcomp', 'PETComp'], ['lorde', 'LORDE'], ['dacomp', 'DAComp'],
]

test('a listagem leva aos sete grupos e identifica suas logos corretamente', async () => {
  const response = await fetch(`${base}/extensao`)
  assert.equal(response.status, 200)
  const html = await response.text()
  for (const [slug, nome] of grupos) {
    assert.ok(html.includes(`href="/extensao/${slug}"`), `Link ausente: ${nome}`)
    assert.ok(html.includes(`alt="Logo de ${nome}"`), `Logo não identificada: ${nome}`)
  }
  assert.ok(html.includes('Informática para a Terceira Idade'))
  assert.ok(html.includes('TecnoInova Extensão'))
})

for (const [slug, nome] of grupos) {
  test(`${nome} tem página própria sem inventar seções ou contato`, async () => {
    const response = await fetch(`${base}/extensao/${slug}`)
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.ok(html.includes(`<title>${nome} | Extensão | Computação UFMA</title>`))
    assert.match(html, /<meta name="description" content="[^"]+"/)
    assert.match(html, new RegExp(`<h1[^>]*>${nome}</h1>`))
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1)
    assert.match(html, new RegExp(`aria-current="page">${nome}</span>`))
    assert.ok(html.includes('Voltar para Extensão'))
    assert.ok(!html.includes('Equipe atual'))
    assert.ok(!html.includes('Entrar em contato'))
    assert.ok(!html.includes('Fulano'))
    assert.ok(!html.includes('Foto provisória'))
  })
}

test('grupo desconhecido retorna 404 e noindex', async () => {
  const response = await fetch(`${base}/extensao/grupo-inexistente`)
  assert.equal(response.status, 404)
  assert.match(await response.text(), /name="robots" content="noindex"/)
})
