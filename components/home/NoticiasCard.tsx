import UltimasNoticias from "../noticias/UltimasNoticias";
import { buscarNoticias } from "@/components/noticias/buscar";
import Image from "next/image"
import Link from "next/link"

interface EventoAgenda {
  dia: string;
  mes: string;
  evento: string;
  periodo: string;
  curso: string;
}

const AGENDA: EventoAgenda[] = [
  {
    dia: '04',
    mes: 'OUT',
    evento: 'Início das Matrículas',
    periodo: '2026.2',
    curso: 'Todos os cursos',
  },
  {
    dia: '10',
    mes: 'OUT',
    evento: 'Início das aulas',
    periodo: '2026.2',
    curso: 'Todos os cursos',
  },
  {
    dia: '14',
    mes: 'OUT',
    evento: 'Fim do prazo de trancamento',
    periodo: '2026.2',
    curso: 'Todos os cursos',
  },
  {
    dia: '20',
    mes: 'OUT',
    evento: 'Início das Matrículas',
    periodo: '2026.2',
    curso: 'Todos os cursos',
  },
  
];

export default async function NoticiasCard(){
  // As 3 notícias publicadas mais recentes
  const noticias = await buscarNoticias(3)

  return (
    <section className="flex items-center mx-auto bg-azul-escuro text-texto-claro">

      <UltimasNoticias noticias={noticias}/>
      <section className="border w-[21%] mx-auto p-10 max-[1400px]:w-[40%] max-[1400px]:p-3 max-[1400px]:mx-3">
        <div className="flex text-center items-center mb-3">
          <Image className='bg-verde-claro w-11 p-1 rounded-md mr-3 max-[1400px]:w-8'
          src="/icons/calendario.svg"
          alt="Caledário" width={35} height={35}></Image>
          <h2 className="text-2xl font-bold tracking-tight max-[1400px]:text-[19px]">Agenda do Semestre</h2>
        </div>

        {AGENDA.map((item, index) => (
          <article key={index} className="grid grid-cols-[15%_10%_65%] items-center my-5">
            <div className="bg-verde-claro w-min rounded-md h-min justify-center items-center text-texto-claro px-2 m-auto max-[1400px]:px-1 max-[1400px]:text-[14px]">
              <p className="text-center">{item.dia}</p>
              <p>{item.mes}</p>
            </div>

            <span id="bolinha"className="z-10 h-3 w-3 rounded-full border-2 bg-verde-claro border-white m-auto"></span>

            <div className="max-[1400px]:text-[15px]">
              <p>{item.evento}</p>
              <p className="opacity-70">{item.periodo}</p>
            </div>
          </article>
        ))}
        <button className="mt-4 mx-auto text-center ">
        <Link 
        href = "#"
        className="flex gap-3 text-xl font-semibold hover:text-verde-claro transition-colors max-[1400px]:text-[18px]">
        Ver calendário completo 
        </Link>
        </button>
        
      </section>
    </section>
  );
}