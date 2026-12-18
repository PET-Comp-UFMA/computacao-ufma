import CardNoticia, { NoticiaProps } from "./CardNoticia";

interface UltimasNoticiasProps {
    noticias: NoticiaProps[];
    compacto: boolean;
}

// Função para renderizar a seção de últimas notícias com 
// cada notícia sendo representada pelo componente CardNoticia
export default function UltimasNoticias({ noticias, compacto }: UltimasNoticiasProps) {

    return (
        <section className={`mx-auto w-full px-6 py-12 max-w-[95%] max-[1400px]:max-w-[90%] `}>
            <div className="mb-10">
                <div className="h-1 w-25 bg-verde-claro mb-2"></div>
                <h2 className={`mt-6 font-bold text-5xl max-[1400px]:text-4xl`}>
                    Últimas Notícias
                </h2>
                <p className="mt-2 text-lg opacity-85">
                    Acompanhe as novidades da área de computação da UFMA
                </p>
            </div>

            <div className="flex flex-col divide-y divide-divisoria">
                 {noticias.map((noticia) => (
                    <CardNoticia key={noticia.slug} noticia={noticia} compacto={compacto}/>
                ))}
            </div>
        </section>
    )
}