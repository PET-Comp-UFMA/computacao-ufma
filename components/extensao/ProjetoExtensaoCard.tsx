import Link from 'next/link'
import Coordenacao from '../home/Coordenacao'

type ProjetoExtensaoCardProps = {
    titulo: string
    descricao: string
    coordenacao: string
    href: string
}

export default function ProjetoExtensaoCard ({

    titulo,
    descricao,
    coordenacao,
    href,
}: ProjetoExtensaoCardProps) {
    return (

        <article className='flex flex-col gap-4 rounded-lg bg-white p-6 text-texto-escuro md:flex-row md:items-center md:justify-between'>
            <div className='flex flex-col gap-2'>
                <h3 className='text-xl font-semibold'>
                    {titulo}
                </h3>

                <p className='text-sm'>
                    {descricao}
                </p>

                <p className='text-sm text-texto-escuro'>
                    Coordenação: {coordenacao}
                </p>
            </div>

            <Link
                href={href}
                className="inline-block shrink-0 text-sm font-medium text-verde-escuro underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
                Saiba mais
            </Link>

        </article>
    )
}
