import assert from 'node:assert/strict'
import { test } from 'node:test'

// Execute com o servidor iniciado: node --test tests/laboratorios.test.mjs
// LABS_BASE_URL permite testar também a versão de produção local.
const base = process.env.LABS_BASE_URL ?? 'http://127.0.0.1:3000'

async function carregar(caminho) {
  const resposta = await fetch(new URL(caminho, base))
  return { status: resposta.status, html: await resposta.text() }
}

test('os cards levam às páginas dos laboratórios sem montar diálogos', async () => {
  const { status, html } = await carregar('/pesquisa/laboratorios')
  assert.equal(status, 200)
  for (const slug of ['dxt', 'viplab', 'modal', 'lint', 'nca', 'lsdi', 'laws', 'inovtec', 'lacmor', 'telemidia', 'lidi']) {
    assert.ok(html.includes(`href="/pesquisa/laboratorios/${slug}"`), `Link ausente: ${slug}`)
  }
  assert.doesNotMatch(html, /<dialog\b/)
})

for (const [slug, nome, descricao] of [
  ['viplab', 'VIPLab', 'Laboratório de Visão e Processamento de Imagens'],
  ['lsdi', 'LSDi', 'Laboratório de Sistemas Distribuídos Inteligentes'],
]) {
  test(`${nome} abre diretamente com metadados, título único e navegação`, async () => {
    const { status, html } = await carregar(`/pesquisa/laboratorios/${slug}`)
    assert.equal(status, 200)
    assert.ok(html.includes(`<title>${nome} | Computação UFMA</title>`))
    assert.ok(html.includes(`<meta name="description" content="${descricao}"`))
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1)
    assert.match(html, new RegExp(`<h1[^>]*>${nome}</h1>`))
    assert.match(html, new RegExp(`aria-current="page">${nome}</span>`))
    assert.ok(html.includes('href="/pesquisa/laboratorios"'))
    assert.ok(html.includes('Voltar para Laboratórios'))
    assert.doesNotMatch(html, /<dialog\b/)
    assert.ok(!html.includes('Quer fazer parte do'), 'Não deve oferecer contato sem endereço cadastrado')
    assert.ok(!html.includes('Entrar em contato'), 'Não deve redirecionar ao contato geral')
  })
}

test('um laboratório inexistente retorna 404 e não deve ser indexado', async () => {
  const { status, html } = await carregar('/pesquisa/laboratorios/xyz')
  assert.equal(status, 404)
  assert.match(html, /name="robots" content="noindex"/)
})
