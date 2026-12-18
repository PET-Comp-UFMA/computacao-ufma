"use client";
import { useState } from "react";
import { ModalPerfil } from "./ModalPerfil";
import Image from 'next/image';
interface CardProps{
  nome: string;
  imagem: string;
  coordenacao: string;
  atividade : string;
  linkedin: string;
  lattes: string;
  email: string;
  descricao: string;
  formacao:string;
  areasInteresse : string [];
  tema?: "escuro" | "claro";
}

export function Card ({nome, imagem, coordenacao, atividade, linkedin, lattes, email, descricao, formacao, areasInteresse, tema = "escuro"} : CardProps){

  const corFundo = tema == "escuro" ? "bg-transparente/25" : "bg-verde-fraco";
  const corTexto = tema == "escuro" ? "text-texto-claro" : "text-verde-escuro";
  const corBorda = tema == "escuro" ? "border-0" :"border-1 border-verde-escuro"
  const [aberto, setAberto] = useState(false);
  
  return(
  <div className="px-6 py-5">
    <div className={corFundo + " " + corBorda + " rounded-[25px] w-95 h-50 overflow-hidden"}>
      <div className = "flex flex-row gap-0.5">
        <div className = "h-28 w-26 px-4 py-4 flex overflow-hidden">
          <Image
           className="w-full h-auto object-fill rounded-tl-[19px]" 
           src ={imagem} 
           alt= {"Foto de perfil de " + nome}
           width={300}
           height={300}
           />
        </div>
        <div className=" flex flex-1 items-center ">
          <span className={"font-sans text-xl font-medium " + corTexto}>{nome}</span>
        </div>
      </div>
      <div className="flex flex-row gap-0.5 px-4 font-medium">
        <p className = "font-sans text-verde-claro justify-center">{coordenacao}</p>
        <span className="text-verde-claro">•</span>
        <p className = "font-sans text-verde-claro justify-center">{atividade}</p>
      </div>

      <div className="flex flex-row gap-3 px-3.5 py-2">
        <div className="flex flex-row gap-2.5 w-28 p-1">
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform duration-200 hover:scale-110 focus-visible:scale-110"
            >
              <Image
                src="/icons/linkedin.svg"
                alt="LinkedIn"
                width={30}
                height={32}
              />
            </a>
          )}
          {lattes && (
            <a
              href={lattes}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform duration-200 hover:scale-110 focus-visible:scale-110"
            >
              <Image
                src="/icons/lattes.svg"
                alt="Lattes"
                width={30}
                height={30}
              />
            </a>
          )}
          {email && (
            <a
              href={`mailto:${email}`}
              className="inline-block transition-transform duration-200 hover:scale-110 focus-visible:scale-110"
            >
              <Image
                src="/icons/gmail.svg"
                alt="E-mail"
                width={35}
                height={35}
              />
            </a>
          )}
        </div>
      
        <div className="flex flex-1 px-3">

          <button onClick={() => setAberto(true)}  className = "bg-verde-claro rounded-[25px]  w-full h-8 max-auto flex flex-row px-3  items-center justify-between transition-transform duration-200 hover:brightness-93 focus-visible:scale-105 ">
            <p className="text-texto-claro font-sans text-xs font-medium">Ver Mais</p>
            <Image className="flex flex-0 w-6"
            src="/icons/setaCirculo.svg"
            alt="Seta"
            width={29}
            height={29}
            />
          </button>
        </div>
        {aberto && (
          <ModalPerfil
            docente={{nome, imagem, coordenacao, atividade, linkedin, lattes, email, 
              descricao, formacao, areasInteresse,
            }}
            onFechar ={() => setAberto(false)}
          />
        )}
      </div>
  </div>
</div>

);
}
