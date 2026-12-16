"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
} from "react";

type SubmenuId = "cursos" | "pesquisas" | "sobre";

interface SubmenuItem {
  href: string;
  label: string;
}

interface SubmenuConfig {
  id: SubmenuId;
  containerId: string;
  submenuElementId: string;
  rotaAtiva: string;
  rotulo: string;
  alinharDireita?: boolean;
  itens: readonly SubmenuItem[];
}

const SUBMENUS: Record<SubmenuId, SubmenuConfig> = {
  cursos: {
    id: "cursos",
    containerId: "menuCursos",
    submenuElementId: "submenuCursos",
    rotaAtiva: "cursos",
    rotulo: "CURSOS",
    itens: [
      { href: "/cursos/abi/", label: "Área Básica de Ingresso(ABI)" },
      { href: "/cursos/cc", label: "Ciência da Computação" },
      { href: "/cursos/ia", label: "Inteligência Artificial" },
      { href: "/cursos/licenciatura", label: "Licenciatura" },
    ],
  },
  pesquisas: {
    id: "pesquisas",
    containerId: "menuPesquisas",
    submenuElementId: "submenuPesquisas",
    rotaAtiva: "pesquisa",
    rotulo: "PESQUISAS",
    itens: [
      { href: "/pesquisa/laboratorios", label: "Laboratórios" },
      { href: "/pesquisa/publicacoes", label: "Publicações" },
    ],
  },
  sobre: {
    id: "sobre",
    containerId: "menuSobre",
    submenuElementId: "submenuSobre",
    rotaAtiva: "sobre",
    rotulo: "SOBRE",
    alinharDireita: true,
    itens: [
      { href: "/sobre/contato/", label: "Contato" },
      { href: "/sobre/equipe/", label: "Equipe" },
      { href: "/sobre/historia/", label: "História" },
    ],
  },
};

interface SubmenuProps {
  config: SubmenuConfig;
  ativo: boolean;
  aberto: boolean;
  onAbrir: (id: SubmenuId) => void;
  onFechar: (id: SubmenuId) => void;
  onFocusContainer: (id: SubmenuId) => void;
  onBlurContainer: (id: SubmenuId, event: FocusEvent<HTMLDivElement>) => void;
  onSelecionarLink: () => void;
  registrarBotao: (id: SubmenuId, elemento: HTMLButtonElement | null) => void;
}

function Submenu({
  config,
  ativo,
  aberto,
  onAbrir,
  onFechar,
  onFocusContainer,
  onBlurContainer,
  onSelecionarLink,
  registrarBotao,
}: SubmenuProps) {
  return (
    <div
      id={config.containerId}
      className={`relative py-6 border-b-3 cursor-pointer transition-colors duration-200 ${
        ativo
          ? "text-verde-claro border-verde-claro"
          : "border-transparent hover:text-verde-claro/80"
      }`}
      onMouseEnter={() => onAbrir(config.id)}
      onMouseLeave={() => onFechar(config.id)}
      onFocus={() => onFocusContainer(config.id)}
      onBlur={(event) => onBlurContainer(config.id, event)}
    >
      <button
        ref={(elemento) => registrarBotao(config.id, elemento)}
        type="button"
        className="flex items-center gap-1.5 cursor-pointer"
        aria-expanded={aberto}
        aria-controls={config.submenuElementId}
        onClick={() => onAbrir(config.id)}
      >
        <span>{config.rotulo}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            aberto ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        id={config.submenuElementId}
        className={`absolute z-1 bg-azul-escuro text-texto-claro gap-3 flex-col p-3 rounded-2xl ${
          config.alinharDireita ? "right-0 " : ""
        }${aberto ? "flex" : "hidden"}`}
      >
        {config.itens.map((item, indice) => (
          <Fragment key={item.href}>
            {indice > 0 && <hr />}
            <Link href={item.href} onClick={onSelecionarLink}>
              {item.label}
            </Link>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

const classeDoLink = (ativo: boolean) =>
    `py-6 border-b-3 transition-colors duration-200 ${
      ativo
        ? "text-verde-claro border-verde-claro"
        : "border-transparent hover:text-verde-claro/80 focus-visible:text-verde-claro"
    }`;

export default function Header() {
  const paginaAtual = usePathname().split("/")[1];
  const [submenuAberto, setSubmenuAberto] = useState<SubmenuId | null>(null);

  const navRef = useRef<HTMLElement | null>(null);
  const ignorandoProximoFocoRef = useRef(false);
  const buttonRefs = useRef<Record<SubmenuId, HTMLButtonElement | null>>({
    cursos: null,
    pesquisas: null,
    sobre: null,
  });

  useEffect(() => {
    if (!submenuAberto) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      event.preventDefault();
      const botao = buttonRefs.current[submenuAberto];
      setSubmenuAberto(null);

      ignorandoProximoFocoRef.current = true;
      try {
        botao?.focus();
      } finally {
        ignorandoProximoFocoRef.current = false;
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navRef.current?.contains(event.target)
      ) {
        setSubmenuAberto(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [submenuAberto]);

  const abrirSubmenu = (id: SubmenuId) => {
    setSubmenuAberto(id);
  };

  const fecharSubmenu = (id: SubmenuId) => {
    setSubmenuAberto((atual) => (atual === id ? null : atual));
  };

  const handleFocusContainer = (id: SubmenuId) => {
    if (ignorandoProximoFocoRef.current) {
      return;
    }
    setSubmenuAberto(id);
  };

  const handleBlurContainer = (
    id: SubmenuId,
    event: FocusEvent<HTMLDivElement>,
  ) => {
    const proximoFoco = event.relatedTarget;
    if (
      proximoFoco instanceof Node &&
      event.currentTarget.contains(proximoFoco)
    ) {
      return;
    }
    fecharSubmenu(id);
  };

  const registrarBotao = (
    id: SubmenuId,
    elemento: HTMLButtonElement | null,
  ) => {
    buttonRefs.current[id] = elemento;
  };

  const fecharTodos = () => {
    setSubmenuAberto(null);
  };

  return (
    <header className="bg-azul-escuro text-texto-claro font-medium flex justify-between items-center px-5 py-1">
      <Link href="/">
        <Image src="/images/ufma_logo.png" alt="Logo" width={50} height={50} />
      </Link>

      {/* Nav com links */}
      <nav ref={navRef} className="text-[13.25px] flex gap-6.5 tracking-wider pr-3">
        <Link
          href="/"
          className={classeDoLink(paginaAtual === "")}
        >
          INÍCIO
        </Link>

        {/* Menu cursos */}
        <Submenu
          config={SUBMENUS.cursos}
          ativo={paginaAtual === SUBMENUS.cursos.rotaAtiva}
          aberto={submenuAberto === "cursos"}
          onAbrir={abrirSubmenu}
          onFechar={fecharSubmenu}
          onFocusContainer={handleFocusContainer}
          onBlurContainer={handleBlurContainer}
          onSelecionarLink={fecharTodos}
          registrarBotao={registrarBotao}
        />

        {/* Menu pesquisas */}
        <Submenu
          config={SUBMENUS.pesquisas}
          ativo={paginaAtual === SUBMENUS.pesquisas.rotaAtiva}
          aberto={submenuAberto === "pesquisas"}
          onAbrir={abrirSubmenu}
          onFechar={fecharSubmenu}
          onFocusContainer={handleFocusContainer}
          onBlurContainer={handleBlurContainer}
          onSelecionarLink={fecharTodos}
          registrarBotao={registrarBotao}
        />

        <Link
          href="/extensao/"
          className={classeDoLink(paginaAtual === "extensao")}
        >
          EXTENSÃO
        </Link>

        <Link
          href="/noticias/"
          className={classeDoLink(paginaAtual === "noticias")}
        >
          NOTÍCIAS
        </Link>
        <Link
          href="/documentos/"
          className={classeDoLink(paginaAtual === "documentos")}
        >
          DOCUMENTOS
        </Link>

        {/* Menu sobre */}
        <Submenu
          config={SUBMENUS.sobre}
          ativo={paginaAtual === SUBMENUS.sobre.rotaAtiva}
          aberto={submenuAberto === "sobre"}
          onAbrir={abrirSubmenu}
          onFechar={fecharSubmenu}
          onFocusContainer={handleFocusContainer}
          onBlurContainer={handleBlurContainer}
          onSelecionarLink={fecharTodos}
          registrarBotao={registrarBotao}
        />
      </nav>
    </header>
  );
}