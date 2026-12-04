import { Avisos } from "./Avisos";
import ContatoCard from "./ContatoCard";
import DuvidasFrequentes from "./DuvidasFrequentes";
import EstruturaCurricular, { CorCurso } from "./EstruturaCurricular";
import { ReconhecimentoCurso } from "./ReconhecimentoCurso";
import SobreCurso from "./SobreCurso";

export type DadosVisaoGeral = {
    cor: CorCurso;
    obrigatorias: number;
    optativas: number;
    complementares: number;
    urlSigaa: string;
    sobre: string[];
};

interface VisaoGeralProps {
    dados: DadosVisaoGeral;
    emailContato?: string;
}

export default function VisaoGeral({ dados, emailContato }: VisaoGeralProps) {

    return (
        <>
            <SobreCurso paragrafos={dados.sobre} />

            <EstruturaCurricular
                obrigatorias={dados.obrigatorias}
                optativas={dados.optativas}
                complementares={dados.complementares}
                urlSigaa={dados.urlSigaa}
                cor={dados.cor}
            />

            <ReconhecimentoCurso
                cor={dados.cor}
            />

            <Avisos
                cor={dados.cor}
            />

            <div className='flex justify-between'>
                <DuvidasFrequentes cor={dados.cor} />
                <ContatoCard cor={dados.cor} email={emailContato} />
            </div>
        </>
    );
}