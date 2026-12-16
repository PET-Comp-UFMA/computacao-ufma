# Guia do CMS: colocar um conteúdo no Payload

Este guia mostra como fazer uma página deixar de usar dados fixos no código
(o objeto no topo da página) e passar a ler do CMS, editável pelo painel em `/admin`.

**O exemplo completo é a página de laboratórios.** Sempre que tiver dúvida, abra os arquivos dela:

| Parte | Arquivo de exemplo |
|---|---|
| Coleção (campos, permissões, hooks) | [`collections/Grupos.ts`](../collections/Grupos.ts) |
| Regras de permissão reaproveitáveis | [`collections/acesso.ts`](../collections/acesso.ts) |
| Renovação do cache | [`collections/revalidar.ts`](../collections/revalidar.ts) |
| Busca no banco + "tradução" para o componente | [`components/pesquisa/laboratorios/buscar.ts`](../components/pesquisa/laboratorios/buscar.ts) |
| Página de lista | [`app/(frontend)/pesquisa/laboratorios/page.tsx`](../app/(frontend)/pesquisa/laboratorios/page.tsx) |
| Página de detalhe (`[slug]`) | [`app/(frontend)/pesquisa/laboratorios/[slug]/page.tsx`](../app/(frontend)/pesquisa/laboratorios/[slug]/page.tsx) |

## Como funciona, em uma frase

O painel grava no **banco** → a página lê do banco com `buscar.ts` e guarda o resultado em **cache**
→ quando alguém salva no painel, um **hook** avisa o Next, que gera a página de novo.

## A receita

### 1. Crie a coleção

Crie `collections/NomeDaColecao.ts`. Use os campos do objeto que hoje está no topo da página
como ponto de partida: os nomes e tipos que já existem dizem o que o painel precisa ter.

```ts
import type { CollectionConfig } from 'payload'
import { soAdmin } from './acesso'
import { renovarAoApagar, renovarAoSalvar } from './revalidar'

export const Noticias: CollectionConfig = {
  slug: 'noticias',
  admin: { useAsTitle: 'titulo' },
  access: {
    read: () => true, // o site é público
    create: soAdmin,
    update: soAdmin,
    delete: soAdmin,
  },
  hooks: {
    // mesma etiqueta que a busca vai usar no cacheTag
    afterChange: [renovarAoSalvar('noticias')],
    afterDelete: [renovarAoApagar('noticias')],
  },
  fields: [
    { name: 'titulo', type: 'text', required: true, label: 'Título' },
    // ...
  ],
}
```

Dicas de campos:
- Listas (fotos, membros, projetos...) → `type: 'array'` (ver `fotos` e `projetos` em `Grupos.ts`).
- Valores fixos (curso, categoria) → `type: 'select'`; o texto fica padronizado.
- Imagens → `type: 'upload', relationTo: 'midia'`. O texto alternativo (alt) é preenchido no upload.
- Endereço da página → um campo `slug` com `unique: true` (ver a validação em `Grupos.ts`).
- `label` em português em todos os campos: é o que aparece no painel.

### 2. Registre a coleção

Em [`payload.config.ts`](../payload.config.ts), importe e acrescente na lista `collections: [...]`.
Depois:

```bash
npm run generate:types
```

Com o `npm run dev` rodando, o Payload cria as tabelas no seu banco sozinho, e a coleção
aparece no painel. Cadastre alguns itens para testar.

### 3. Escreva a busca

Crie `components/<assunto>/buscar.ts`, seguindo o dos laboratórios:

```ts
export async function buscarNoticias(): Promise<NoticiaCard[]> {
  'use cache'
  cacheTag('noticias', 'midia') // 'midia' se a página mostra imagens

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'noticias',
    depth: 1, // traz as imagens inteiras, não só o id
    // where, sort, limit...
  })

  return docs.map((noticia) => ({ /* formato que o componente já usa */ }))
}
```

A função devolve **o formato que o componente já espera**. Assim o componente quase não muda.
Imagens podem chegar como objeto ou só como id: use um `comoMidia()`, como no `buscar.ts` dos laboratórios.

### 4. Troque os dados fixos pela busca

Na página:
- a função da página vira `async`, e o objeto do topo vira `const itens = await buscarNoticias()`;
- apague o objeto fixo (e os arquivos que só ele usava).

**Rotas com `[slug]`:** o `generateStaticParams` também lê do banco, e precisa devolver
**pelo menos um item**, mesmo com o banco vazio (exigência do Next com `cacheComponents`).
Copie o trecho `__nenhum__` da página de detalhe dos laboratórios.

### 5. Teste

- A página mostra o que está no painel.
- Edite algo no painel, salve, e recarregue a página (às vezes duas vezes): a mudança aparece.
- `npx tsc --noEmit`, `npm run lint` e `npm run build` passam.

### 6. Gere a migration (no fim, antes do PR)

A migration é o arquivo que leva as mudanças do banco para o servidor. Gere **só quando a
coleção estiver pronta**, e **depois de atualizar a sua branch com a `main`**:

```bash
git merge origin/main
npm run migrate:create noticias
```

Isso cria 2 arquivos em `migrations/` (`.ts` e `.json`) e atualiza o `migrations/index.ts`.
**Abra o `.ts` e leia o SQL**: confira se ele só cria o que você fez. Commite os três.

## Regras para não conflitar com a equipe

| Arquivo | Regra |
|---|---|
| `payload.config.ts` | Só acrescente a sua coleção na lista. |
| `payload-types.ts` | Gerado automaticamente. **Em conflito, não edite à mão**: aceite qualquer lado e rode `npm run generate:types`. |
| `package-lock.json` | Mesma coisa: aceite um lado e rode `npm install`. |
| `migrations/` | Gere no fim (passo 6). Se a `main` ganhou outra migration depois que você gerou a sua, **apague a sua** (os 2 arquivos e a linha no `index.ts`), atualize a branch e gere de novo. |
| `collections/Midia.ts` | Não precisa mexer: ela renova a etiqueta `'midia'`, e a sua busca se inscreve com `cacheTag('sua-etiqueta', 'midia')`. |
| `collections/revalidar.ts`, `acesso.ts` | Compartilhados. Mudanças neles vão em PR separado. |

Nunca commite o `.env` nem a pasta `midia/` (já estão no `.gitignore`).

## Cuidados

- **Remover ou renomear um campo apaga dados.** No dev, o terminal pergunta
  `Accept warnings and push schema to database? (y/N)`; leia antes de responder.
  Em produção, a migration vai fazer o mesmo: pense duas vezes antes de mudar uma coleção que já tem conteúdo.
- **A coleção `midia` aceita só imagens** (PNG, JPEG, WebP; SVG só para admin).
  Para PDFs (ex.: documentos), crie uma coleção de upload própria, com `mimeTypes: ['application/pdf']`.
- **Não rode `npm run migrate` no seu banco de desenvolvimento.** Ele foi montado pelo modo dev;
  as migrations são para bancos novos (o servidor).
- **Permissões:** comece com `soAdmin` para criar, editar e apagar. Se editores (ex.: alguém de um
  laboratório) precisarem editar só os próprios itens, veja `adminOuSeusGrupos` em `Grupos.ts`.
