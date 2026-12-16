import DocumentItem from "../documentos/DocumentItem";
import { documentos } from "./Documents";

export function EstagioTCCSubPagina() {

    const regulamentos = documentos.find(
        (categoria) => categoria.id === "regulamentos"
    );

    if (!regulamentos) return null;

    return (
        <div>
            <section>
                <h2 className="text-2xl font-semibold py-5 text-left text-azul-escuro">Estágio e TCC</h2>

                <p className=" mb-10 ">O Estágio Curricular Supervisionado (ECS) e o Trabalho de Conclusão de Curso (TCC) são componentes obrigatórios da graduação. O estágio proporciona experiência profissional e aplicação prática dos conhecimentos adquiridos, enquanto o TCC é desenvolvido individualmente, sob orientação docente, podendo ser apresentado como monografia ou artigo científico.</p>
            </section>

            <section className="mx-auto my-10 w-full max-w-xl rounded-2xl bg-texto-claro p-6 shadow-md">
                <h2 className="text-xl font-bold text-texto-escuro">
                    Horas Obrigatórias
                </h2>

                <div className="my-6 flex flex-col gap-4 md:flex-row">
                    <div className="flex flex-1 flex-col rounded-lg border-2 bg-fundo p-5">
                        <span className="text-sm text-texto-escuro">
                            Estárigio
                        </span>
                        <strong className="text-2xl font-bold">
                            [330h]
                        </strong>
                    </div>
                    <div className="flex flex-1 flex-col rounded-lg border-2 bg-fundo p-5">
                        <span className="text-sm text-texto-escuro">
                            TCC
                        </span>
                        <strong className="text-2xl font-bold">
                            [60h]
                        </strong>
                    </div>
                </div>

                <a
                    href=""
                    target=""
                    rel="noopener noreferrer"
                    className="inline-block rounded-lg bg-azul-escuro px-4 py-2 font-bold text-texto-claro"
                >
                    Acessar Resolução
                </a>
            </section>

            <section className="mx-auto w-full max-w-3xl rounded-2xl overflow-hidden bg-white">
                <header className="bg-azul-escuro">
                    <h2 className="text-xl font-semibold px-6 py-5 text-left text-verde-claro">
                        {regulamentos.titulo}
                    </h2>
                </header>
                <ul className="px-4 py-2">
                    {regulamentos.documentos.map((doc) => (
                        <li key={doc.id}>
                            <DocumentItem document={doc} />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}