import Breadcrumb from '@/components/layout/Breadcrumb'
import PageBanner from '@/components/layout/PageBanner'
import { Card } from "@/components/sobre/equipe/card";
import AbasDocentes from '@/components/sobre/equipe/AbasDocentes';
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:'Equipe | Computação UFMA',
  description: ' Conheça a coordenação e o corpo docente dos cursos de Computação da UFMA.',
}

export default function Equipe() {
  const docentesAtivos = {
    nome: "Prof. Dr. Matheus Chaves Menezes",
    imagem: "https://sigaa.ufma.br/sigaa/verFoto?idFoto=3620875&key=1a826f0017f6309c70367f01507f0b5f",coordenacao:"Coordenador",
    atividade: " Ciência da Computação", linkedin:"https://www.linkedin.com/in/menezes94/",
    lattes:"https://lattes.cnpq.br/5225992710518109",
    email:"matheus.menezes@ufma.br",
    descricao:'Doutor em Ciência da Computação pelo Programa de Pós-Graduação Doutorado em Ciência da Computação - Associação UFMA/UFPI (2019-2023). Mestre em Ciência da Computação pela UFMA (2017-2019). Bacharel em Ciência da Computação pela UFMA (2012-2017). Atualmente, é pesquisador e analista de tecnologia do Instituto de Ciência e Tecnologia Grupo Equatorial (2023). Suas linhas de pesquisa são Inteligência Artificial, Neurociência Computacional e Robótica. Participou do Programa de Educação Tutorial de Ciência da Computação (2012-2015) e foi pesquisador de Iniciação Científica no Laboratório de Aprendizado Computacional, Métodos de Otimização e Robótica (2015-2017).',formacao:'Doutor em Ciência da Computação pelo Programa de Pós-Graduação Doutorado em Ciência da Computação - Associação UFMA/UFPI (2019-2023). Mestre em Ciência da Computação pela UFMA (2017-2019). Bacharel em Ciência da Computação pela UFMA (2012-2017). ' ,
    areasInteresse:['Algoritmos Robóticos','Inteligência Artificial Aplicada a Navegação Espacial','Simulação Robótica','Robótica Cognitiva'], 
    }
    const docentesAposentados = {
    nome: "Prof. Dr. Italo Francyles Santos da Silva",
    imagem: "https://sigaa.ufma.br/sigaa/verFoto?idFoto=2041885&key=3f47cb1d9f14bce32c0fe0c7ca0db27f",
    coordenacao:"Tutor",
    atividade: "PETComp",
    linkedin:"https://www.linkedin.com/in/italo-francyles-phd/",
    lattes:"https://busca-cv-lattes.cnpq.br/curriculo/5461815672803673",
    email:"francyles06@gmail.com",
    descricao:'Graduação (2017) e Mestrado (2019) em Ciência da Computação, e Doutorado em Engenharia Elétrica (área de concentração: Ciência da Computação) ambos realizados na Universidade Federal do Maranhão (UFMA). Fez Estágio Pós-Doutoral pelo Programa de Pós-Graduação em Ciência da Computação (2023/24) e Doutorado em Ciência da Computação Associação UFMA-UFPI (DCCMAPI) (2024/25). Atualmente, é Professor Visitante vinculado à Diretoria de Inteligência Artificial da Agência de Tecnologia da Informação (AGETIC/UFMA). Possui experiência com os seguintes temas: processamento, análise e visualização de imagens, visão computacional, aprendizado de máquina, otimização e desenvolvimento de software.',
    formacao:'Graduação (2017) e Mestrado (2019) em Ciência da Computação, e Doutorado em Engenharia Elétrica (área de concentração: Ciência da Computação) ambos realizados na Universidade Federal do Maranhão (UFMA).' ,
    areasInteresse:['Inteligência Computacional','Processamento Gráfico (Graphics)','Engenharia de Software','Linguagens de Programação'], 
    }
  return( 
    <main>
      <PageBanner
        imagem="/images/foto_porta_ccet.png"
        titulo="Equipe"
        subtitulo="Confira os membros da coordenação e do corpo de docentes."
      >
        <Breadcrumb
          itens={[
            { nome: 'Início', href: '/' },
            { nome: 'Sobre' },
            { nome: 'Equipe' },
          ]}
        />
      </PageBanner>
      <section className="flex flex-col py-12 gap-y-5 bg-fundo">
        <span className="text-verde-claro px-6 font-sans font-semibold text-3xl">Coordenação</span>
        <div className="flex flex-row flex-wrap items-center justify-center">
          {Array(3).fill(docentesAtivos).map((docente, index) => (
          <Card
            key={index}{...docente} tema='claro'/>
        ))}
      </div>
    </section>

    <AbasDocentes
      docentesAtivos={docentesAtivos}
      docentesAposentados={docentesAposentados}
    />

    </main>
  
  );
}