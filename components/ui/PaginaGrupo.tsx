import Image from 'next/image'
import CarrosselFotos from '@/components/ui/CarrosselFotos'
import type { Grupo, Membro, RotulosGrupo } from '@/components/ui/grupo'

// O contato vem do painel como a pessoa escreveu. Sem o começo certo,
// o navegador trata o texto como um caminho do próprio site (404).
//   "viplab@gmail.com"      -> "mailto:viplab@gmail.com" (abre o e-mail)
//   "instagram.com/viplab"  -> "https://instagram.com/viplab"
//   "https://..." ou "mailto:..." -> fica como está
function paraLink(contato: string) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(contato)) return contato // já tem https:, mailto:, tel:...
  if (/^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(contato)) return `mailto:${contato}`
  return `https://${contato}`
}

type PaginaGrupoProps = {
  grupo: Grupo
  rotulos?: RotulosGrupo
}

// Cada seção só aparece quando há dados cadastrados para o grupo.
export default function PaginaGrupo({ grupo, rotulos = {} }: PaginaGrupoProps) {
  const {
    nome, descricao, subtitulo, logo, larguraLogo, alturaLogo, cor, local, linkMapa,
    sobre, fotos, projetos, coordenacao, posGraduacao, graduacao, contato,
  } = grupo

  // Boolean() evita que um "0" (lista vazia) apareça escrito na tela.
  const temEquipe = Boolean(coordenacao?.length || posGraduacao?.length || graduacao?.length)
  const contatoGrupo = contato?.trim()

  return (
    <div className="space-y-12">
      {/* Topo: logo, nome, subtítulo e local */}
      <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
        <div className="flex size-40 shrink-0 items-center justify-center rounded-3xl bg-texto-claro p-6 md:size-48">
          <Image
            src={logo}
            alt={`Logo do ${nome}`}
            width={larguraLogo}
            height={alturaLogo}
            className="max-h-full w-auto object-contain"
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold md:text-5xl">
            {nome}
          </h1>
          {/* Sem subtítulo próprio, usa a descrição curta do card. */}
          <p className="mt-3 text-lg font-semibold">{subtitulo ?? descricao}</p>
          {local && (
            <a
              href={linkMapa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-texto-claro px-4 py-1.5 text-sm font-semibold hover:text-verde-claro"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
              </svg>
              {local} · ver no mapa
            </a>
          )}
        </div>
      </header>

      {sobre && <p className="leading-relaxed">{sobre}</p>}

      {fotos && fotos.length > 0 && <CarrosselFotos fotos={fotos} cor={cor} />}

      {projetos && projetos.length > 0 && (
        <section>
          <div className="flex items-baseline gap-3">
            <h2 className="text-2xl font-bold md:text-3xl">{rotulos.projetos ?? 'Projetos em andamento'}</h2>
            <span className="text-sm text-texto-escuro/60">
              {projetos.length} {projetos.length === 1 ? (rotulos.projetoSingular ?? 'projeto') : (rotulos.projetoPlural ?? 'projetos')}
            </span>
          </div>

          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {projetos.map((projeto, indice) => (
              <li
                key={`${projeto.nome}-${indice}`}
                className="flex flex-col rounded-2xl border-2 border-divisoria bg-texto-claro/40 p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold">{projeto.nome}</h3>
                  <span className="shrink-0 text-xs text-texto-escuro/60">Desde {projeto.desde}</span>
                </div>
                <p className="mt-2 text-sm text-texto-escuro/80">{projeto.descricao}</p>
                <span className="mt-4 self-start rounded-md border border-texto-escuro/30 px-3 py-0.5 text-xs">
                  {projeto.responsavel}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {temEquipe && (
        <section className="space-y-8">
          <h2 className="text-2xl font-bold md:text-3xl">Equipe atual</h2>

          {coordenacao && coordenacao.length > 0 && (
            <div>
              <Rotulo>{rotulos.coordenacao ?? 'Coordenação'}</Rotulo>
              <ul className="grid gap-5 md:grid-cols-2">
                {coordenacao.map((pessoa) => (
                  <li key={pessoa.nome} className="flex items-center gap-5 rounded-2xl bg-texto-claro p-4">
                    <Avatar nome={pessoa.nome} foto={pessoa.foto} tamanho="grande" />
                    <div>
                      <p className="font-bold">{pessoa.nome}</p>
                      <p className="text-sm text-texto-escuro/60">{rotulos.cargoCoordenacao ?? 'Coordenador'}</p>
                      {(pessoa.email || pessoa.lattes) && (
                        <div className="mt-2 flex gap-4 text-sm font-semibold text-verde-claro underline">
                          {pessoa.email && <a href={`mailto:${pessoa.email}`}>E-mail</a>}
                          {pessoa.lattes && (
                            <a href={pessoa.lattes} target="_blank" rel="noopener noreferrer">
                              Lattes
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {posGraduacao && posGraduacao.length > 0 && (
            <div>
              <Rotulo>{rotulos.posGraduacao ?? 'Pós-graduação'}</Rotulo>
              <ListaMembros membros={posGraduacao} />
            </div>
          )}

          {graduacao && graduacao.length > 0 && (
            <div>
              <Rotulo>{rotulos.graduacao ?? 'Graduação'}</Rotulo>
              <ListaMembros membros={graduacao} />
            </div>
          )}
        </section>
      )}

      {contatoGrupo && (
        <div className="flex flex-col gap-4 rounded-2xl bg-azul-escuro px-8 py-6 text-texto-claro sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xl font-bold">{rotulos.convite ?? `Quer fazer parte da equipe ${nome}?`}</p>
          <a
            href={paraLink(contatoGrupo)}
            className="self-start rounded-lg bg-verde-claro px-6 py-2 font-semibold hover:opacity-90 sm:self-auto"
          >
            Entrar em contato
          </a>
        </div>
      )}
    </div>
  )
}

function Rotulo({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-sm font-semibold tracking-wide text-texto-escuro/60 uppercase">
      {children}
    </p>
  )
}

function ListaMembros({ membros }: { membros: Membro[] }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {membros.map((membro, indice) => (
        <li key={`${membro.nome}-${indice}`} className="flex items-center gap-3">
          <Avatar nome={membro.nome} foto={membro.foto} tamanho="pequeno" />
          <div>
            <p className="font-bold">{membro.nome}</p>
            <p className="text-xs text-texto-escuro/60">{membro.vinculo}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

// Foto redonda da pessoa. Sem foto, mostra um círculo cinza, como no Figma.
function Avatar({ nome, foto, tamanho }: { nome: string; foto?: string; tamanho: 'grande' | 'pequeno' }) {
  const classes = tamanho === 'grande' ? 'size-20' : 'size-12'

  if (!foto) {
    return <div className={`${classes} shrink-0 rounded-full bg-divisoria`} aria-hidden="true" />
  }

  return (
    <Image
      src={foto}
      alt={`Foto de ${nome}`}
      width={80}
      height={80}
      className={`${classes} shrink-0 rounded-full object-cover`}
    />
  )
}
