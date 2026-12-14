export type Document = {
    id : string;
    title : string;
    url : string;
    fileName : string;
    curso : string[]
}

export type SecaoDocumentos = {
    id: string
    titulo: string
    documentos: Document[]
}
