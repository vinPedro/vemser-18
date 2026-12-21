import Link from "next/link";
import Callout from "@/components/molecules/callout";
import NavButton from "@/components/molecules/nav-button";
import VerticalSection from "@/components/organisms/vertical-section";

const sections = [
  {
    label: "Página 1 · Fundamentos",
    navTitle: "Transpilação TS para JS",
    title: "Transpilação do TS para o JS",
    description:
      "Como o código TypeScript (.ts) é traduzido para JavaScript executável (.js), separando a remoção de tipos da validação estática.",
    href: "/transpilacao",
    background: "bg-background",
    columns: 2 as const,
    cards: [
      {
        label: "Conceito",
        title: "De Código para Código",
        description:
          "Tradução source-to-source entre linguagens de alto nível: o TypeScript é convertido em JavaScript executável.",
      },
      {
        label: "Processo",
        title: "AST, Type Erasure e Downleveling",
        description:
          "O compilador analisa o código, remove os tipos e pode adaptar a sintaxe para versões anteriores do JavaScript.",
      },
      {
        label: "Pipeline",
        title: "Transpilar vs. Type-Check",
        description:
          "Transpilar transforma o código; a verificação de tipos valida se ele respeita as regras de tipagem.",
      },
      {
        label: "Runtime",
        title: "Artefatos Gerados",
        description:
          "O processo pode gerar JavaScript, declarações de tipos e source maps para execução e depuração.",
      },
    ],
    note: "Confira as etapas completas com diagramas visuais de todo o processo de compilação.",
    button: "Abrir Página 1",
  },
  {
    label: "Página 2 · Ecossistema SPA",
    navTitle: "React Puro em Vite",
    title: "Estrutura do React Puro em Vite",
    description:
      "Explore a organização inicial de um projeto React com Vite, os módulos ES nativos, a ponte do React DOM e os detalhes do React Router.",
    href: "/estrutura-react-vite",
    background: "bg-foreground",
    columns: 3 as const,
    cards: [
      {
        label: "Estrutura Base",
        title: "Projeto React + Vite",
        description:
          "Conheça os arquivos de entrada e configuração que compõem a estrutura de um projeto React com Vite.",
      },
      {
        label: "Renderização",
        title: "React DOM",
        description:
          "O React DOM conecta os componentes React ao DOM do navegador, começando pelo ponto de montagem.",
      },
      {
        label: "Navegação SPA",
        title: "React Router",
        description:
          "A navegação entre rotas permite criar diferentes telas em uma aplicação de página única.",
      },
    ],
    note: "Veja diagramas e exemplos de código sobre Vite, React DOM e React Router.",
    button: "Abrir Página 2",
  },
  {
    label: "Página 3 · Framework Fullstack",
    navTitle: "Framework Next.js",
    title: "Estrutura do Framework Next.js",
    description:
      "Recursos de arquitetura baseados em React para aplicações web com roteamento integrado e renderização no servidor e no cliente.",
    href: "/next-js",
    background: "bg-background",
    columns: 3 as const,
    cards: [
      {
        label: "Arquitetura Moderna",
        title: "App Router",
        description:
          "Roteamento baseado na pasta app/, com páginas, layouts compartilhados e rotas dinâmicas.",
      },
      {
        label: "Arquitetura Tradicional",
        title: "Pages Router",
        description:
          "Modelo baseado na pasta pages/, onde cada arquivo representa uma rota da aplicação.",
      },
      {
        label: "Execução Híbrida",
        title: "Server e Client Components",
        description:
          "Combine componentes no servidor com componentes interativos no navegador usando a diretiva use client.",
      },
    ],
    note: "Veja diagramas dos sistemas de rotas e um exemplo de Client Component.",
    button: "Abrir Página 3",
  },
];

export default function Home() {
  return (
    <main className="bg-background text-slate-200">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:px-8 sm:pt-20">
        <h1
          className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
        >
          Guia de Arquitetura
          <br />
          Frontend Moderna
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed">
          Visão geral e índice resumido do conteúdo abordado nas páginas do guia:
          da transpilação de TypeScript para JavaScript até a estrutura de
          projetos React com Vite e a arquitetura do Next.js.
        </p>

        <nav aria-label="Páginas de estudo" className="mt-8 grid gap-4 md:grid-cols-3">
          {sections.map((section, index) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-xl border border-slate-700 bg-slate-900/80 p-5 transition-colors hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <span className="text-xs font-semibold text-amber-300">
                Página {index + 1}
              </span>
              <span className="mt-2 block font-semibold text-slate-100">
                {section.navTitle}
              </span>
            </Link>
          ))}
        </nav>
      </div>

      {sections.map((section) => (
        <VerticalSection
          key={section.href}
          label={section.label}
          title={section.title}
          subtitle={section.description}
          columns={section.columns}
          className={section.background}
          steps={section.cards.map((card) => ({
            ...card,
            description: <p>{card.description}</p>,
          }))}
          callout={
            <Callout className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <span>{section.note}</span>
              <NavButton
                href={section.href}
                label={section.button}
                className="shrink-0 bg-slate-700 font-semibold text-slate-100 hover:bg-slate-600"
              />
            </Callout>
          }
        />
      ))}
    </main>
  );
}
