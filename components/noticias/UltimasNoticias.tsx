import CardNoticia, { NoticiaProps } from "./CardNoticia";

interface UltimasNoticiasProps {
    noticias: NoticiaProps[];
}

// Função para renderizar a seção de últimas notícias com 
// cada notícia sendo representada pelo componente CardNoticia
export default function UltimasNoticias({ noticias }: UltimasNoticiasProps) {
    return (
<<<<<<< Updated upstream
        <section className="mx-auto max-w-7xl px-4 py-12 text-texto-escuro">
=======
        <section className="mx-auto max-w-6xl px-4 py-12">
>>>>>>> Stashed changes
            <div className="mb-10">
                <div className="h-1 w-25 bg-verde-claro mb-2"></div>
                <h2 className="mt-6 text-5xl font-bold">
                    Últimas Notícias
                </h2>
                <p className="mt-2 text-lg opacity-85">
                    Acompanhe as novidades da área de computação da UFMA
                </p>
            </div>

            <div className="flex flex-col divide-y divide-color-divisoria">
                 {noticias.map((noticia) => (
                    <CardNoticia key={noticia.slug} noticia={noticia} />
                ))}
            </div>
        </section>
    )
}