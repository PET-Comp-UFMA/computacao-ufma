export type Document = {
    id : string;
    title : string;
    url : string;
    fileName : string;
    curso : string[]
}

export default function DocumentItem({ document } : {document : Document}) {
    return (
        <div className="border-b border-b-2 border-[#7E7C7E]
                        mx-4
                        p-0.5">
            <a href={document.url} download={document.fileName} className="flex justify-between items-center
                       hover:bg-verde-claro hover:duration-200 active:bg-verde-claro active:duration-100 rounded-sm transition-colors">
                <span>{document.title}</span>
                <img src="/icons/botao-download.svg" alt="Imagem do ícone de download" />
            </a>
        </div>
    );
}