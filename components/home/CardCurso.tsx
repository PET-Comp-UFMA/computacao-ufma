import Link from 'next/link'

type CardCursoProps ={
    nome: string
    descricao: string
    href: string
}

export default function CardCurso({nome, descricao, href}: CardCursoProps)
{
    return(
        <div className="grid gap-4 rounded-2xl border-2 border-verde-claro p-6 text-texto-escuro md:grid-cols-2">
            <div>
                <p className="text-xs uppercase">Bacharelado - a partir do 4º semestre</p>
                <h3 className="mt-1 text-3xl leading-tight font-semibold">{nome}</h3>
            </div>

            <p className="self-center">{descricao}</p>

            <Link href={href} className="justify-self-end text-sm font-semibold underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 md:col-start-2"
            >Ver curso</Link>
        </div>
    )
}
