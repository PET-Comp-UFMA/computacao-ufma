import Image from 'next/image'
import Link from 'next/link'
import type { LaboratorioCard } from '@/components/pesquisa/laboratorios/buscar'

type LabCardProps = {
  laboratorio: LaboratorioCard
}

export default function LabCard({ laboratorio }: LabCardProps) {
  return (
    <article aria-labelledby={`lab-${laboratorio.slug}`} className="flex h-full min-h-[320px] flex-col overflow-hidden rounded-[12px] bg-texto-claro shadow-lg">
      <div className="relative flex h-[150px] shrink-0 items-center justify-center overflow-hidden bg-texto-claro">
        {/* Faixa decorativa do Figma. O formato é o mesmo para todos os
            laboratórios; só a cor muda, e ela vem do cadastro no painel. */}
        <svg
          viewBox="0 0 410 211"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[105px] w-full"
          aria-hidden="true"
        >
          <path d="M0 211H410V0L257 69.5L153 83L0 157.5V211Z" fill={laboratorio.cor} />
        </svg>
        {laboratorio.logo && (
          <Image
            src={laboratorio.logo.url}
            alt={laboratorio.logo.alt}
            width={laboratorio.logo.largura}
            height={laboratorio.logo.altura}
            className="relative h-20 w-[140px] max-w-[70%] object-contain"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col items-center px-5 py-[25px] text-center text-texto-escuro">
        <h2 id={`lab-${laboratorio.slug}`} className="text-base leading-6 font-bold">
          {laboratorio.nome}
        </h2>
        <p className="mt-1 mb-[25px] text-sm leading-[18px]">{laboratorio.nomeCompleto}</p>
        <Link
          href={`/pesquisa/laboratorios/${laboratorio.slug}`}
          aria-label={`Saiba mais sobre ${laboratorio.nome}`}
          className="mt-auto min-h-[38px] rounded-[20px] bg-verde-claro px-[30px] py-2.5 text-sm leading-[18px] font-semibold text-texto-claro transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azul-escuro"
        >
          Saiba mais
        </Link>
      </div>
    </article>
  )
}
