import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Usuarios } from './collections/Usuarios'
import { Midia } from './collections/Midia'
import { Grupos } from './collections/Grupos'
import { Noticias } from './collections/Noticias'
import { Documentos } from './collections/Documentos'
import { Cursos } from './collections/Cursos'
import { Pessoas } from './collections/Pessoas'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Usuarios.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Usuarios, Midia, Grupos, Noticias, Documentos, Cursos, Pessoas],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
})
