# Computação UFMA

Site da coordenação dos cursos de Computação da UFMA (ABI, Ciência da Computação,
Inteligência Artificial e Licenciatura), feito pelo PETComp.

- **Site:** Next.js 16 (App Router), React 19, TypeScript e Tailwind CSS 4.
- **CMS:** [Payload](https://payloadcms.com) 3, com painel em `/admin` e banco PostgreSQL.

Quer colocar um conteúdo novo no CMS (notícias, equipe, documentos...)?
Leia o guia [docs/cms.md](docs/cms.md).

## Como rodar no seu computador

### 1. Instale

- **Node.js** 20.9 ou mais novo: [nodejs.org](https://nodejs.org).
- **Docker Desktop**: [docker.com](https://www.docker.com/products/docker-desktop/). Ele roda o banco de dados.
  Depois de instalar, **feche e abra o terminal**; senão o comando `docker` não é encontrado.

### 2. Prepare o projeto

```bash
npm install
cp .env.example .env
```

Abra o `.env` e preencha o `PAYLOAD_SECRET` com o resultado de:

```bash
openssl rand -hex 32
```

### 3. Suba o banco

Com o Docker Desktop aberto:

```bash
docker compose up -d
```

Confira com `docker compose ps`: o serviço `banco` deve aparecer como `healthy`.
Ele volta a subir sozinho sempre que o Docker Desktop abrir.

### 4. Rode o site

```bash
npm run dev
```

- Site: <http://localhost:3000>
- Painel: <http://localhost:3000/admin>. No primeiro acesso, crie o seu usuário;
  **o primeiro usuário do banco vira admin**.

O banco começa vazio: páginas que vêm do CMS (ex.: laboratórios) aparecem sem
conteúdo até você cadastrar algo no painel.

## Scripts

| Comando                       | O que faz                                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| `npm run dev`                 | Site em modo de desenvolvimento                                                                           |
| `npm run build`               | Gera o site de produção. **Precisa do banco rodando**, porque as páginas do CMS são geradas a partir dele |
| `npm run lint`                | Confere o código com o ESLint                                                                             |
| `npm run generate:types`      | Atualiza o `payload-types.ts` depois de mudar uma coleção                                                 |
| `npm run migrate:create nome` | Gera uma migration com as mudanças das coleções (ver [docs/cms.md](docs/cms.md))                          |
| `npm run migrate`             | Aplica as migrations que faltam. **Não rode no seu banco de desenvolvimento**                             |
| `npm run deploy`              | `migrate` e depois `build`: o que o servidor roda a cada atualização                                      |

## Estrutura

```
app/(frontend)/   páginas do site (cada pasta é uma URL)
app/(payload)/    painel e API do Payload (arquivos gerados; não editar)
collections/      coleções do CMS: os "formulários" do painel e as tabelas do banco
components/       componentes, um assunto por pasta; cada assunto tem seu buscar.ts
migrations/       mudanças do banco para produção (geradas pelo Payload)
midia/            imagens enviadas pelo painel (fora do Git)
```

## Problemas comuns

- **`docker: command not found`**: feche e abra o terminal (no VS Code, feche o terminal e abra outro).
- **O site trava e o terminal do `npm run dev` pergunta `Accept warnings and push schema to database? (y/N)`**:
  em desenvolvimento, o Payload muda o banco sozinho quando uma coleção muda. Se a mudança apaga
  algo, ele pergunta antes. Leia o aviso: se for só o campo que você removeu de propósito, responda `y`.
- **Avisos `Route "/admin/[[...segments]]" ... uncached data` no terminal**: são avisos do Next sobre o
  painel do Payload, só no modo dev. Podem ser ignorados.
- **Erros estranhos de tipo depois de trocar de branch**: apague a pasta `.next` (`rm -rf .next`).

## Deploy (servidor próprio)

A cada atualização, no servidor:

```bash
git pull
npm ci
npm run deploy   # aplica as migrations e gera o site
# reinicie o processo do site (ex.: pm2 restart, systemctl restart)
```

O `.env` do servidor tem a senha forte do banco e um `PAYLOAD_SECRET` próprio.

**Backup:** o que não está no Git é o banco e a pasta `midia/`. Faça cópias dos dois regularmente,
guardadas fora do servidor:

```bash
pg_dump "$DATABASE_URL" -f backup-$(date +%F).sql
tar czf midia-$(date +%F).tgz midia/
```
