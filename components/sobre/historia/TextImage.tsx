import Image from "next/image";
import Link from "next/link";
import TextoSimples from "./SimpleText";

type Texto = {
  titulo: string;
  conteudo: string;
};

type Imagem = {
  fonte: string;
  alt: string;
  tamanho: number;
  largura: number;
};

type TextoImagem = {
  texto: Texto;
  imagem: Imagem;
  inverter?: boolean;
};

export default function TextImage({
  texto: { titulo, conteudo },
  imagem: { fonte, alt, tamanho, largura },
  inverter,
}: TextoImagem) {
  return (
    <section className="py-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-2 md:gap-12">
        <div className={inverter ? "md:order-2" : ""}>
          <TextoSimples titulo={titulo} conteudo={conteudo} />
          <Link
             href="/cursos/abi"
            className="mt-6 inline-flex items-center justify-center rounded-[20px] bg-verde-claro px-5 py-2.5 text-sm font-semibold text-texto-escuro transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azul-escuro"
>
            Conheça nossos cursos
          </Link>
        </div>

        <Image
          src={fonte}
          width={largura}
          height={tamanho}
          alt={alt}
          className="h-64 w-full rounded-2xl object-cover shadow-md md:h-80"
        />
      </div>
    </section>
  );
}