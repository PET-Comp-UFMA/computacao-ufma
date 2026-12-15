import { type Document } from "@/components/documentos/Document";
import Image from 'next/image'

export default function DocumentItem({ document }: { document: Document }) {
    return (
        <div className="border-b border-b-2 border-divisoria
                        mx-4
                        p-0.5">
            <a href={document.url} download={document.fileName} className="flex justify-between items-center
                       hover:bg-verde-claro/16 hover:duration-200 active:bg-verde-claro active:duration-100 rounded-sm transition-colors">
                <span>{document.title}</span>
                <Image src="/icons/botao-download.svg"
                    alt="Imagem do ícone de download"
                    width={55}
                    height={55}
                />
            </a>
        </div>
    );
}