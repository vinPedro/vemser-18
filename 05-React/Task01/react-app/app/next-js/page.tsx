import type { ReactNode } from "react";
import Callout from "@/components/molecules/callout";
import VerticalSection from "@/components/organisms/vertical-section";

function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-slate-800 px-1 py-0.5 font-mono text-xs text-amber-200">
      {children}
    </code>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-200">
      {children}
    </span>
  );
}

export default function NextJsPage() {
  return (
    <div>
      <VerticalSection
        label="Seção 1"
        title="App Router"
        subtitle="É o sistema moderno de roteamento do Next.js, baseado na pasta app/."
        image={{
          src: "/page-next-js/componentes.webp",
          alt: "Árvore de arquivos app/ com page.js, layout.js e usuarios/page.js, ligada às prévias das rotas / e /usuarios",
          caption: "Estrutura app/: convenção baseada em diretórios e arquivos especiais",
          width: 1376,
          height: 768,
        }}
        columns={3}
        steps={[
          {
            label: "Rota",
            title: "page.js",
            description: (
              <p>
                Define uma página acessível publicamente para o segmento de URL
                correspondente na árvore da pasta <InlineCode>app/</InlineCode>.
              </p>
            ),
          },
          {
            label: "Estrutura",
            title: "layout.js",
            description: (
              <p>
                Define estruturas compartilhadas entre páginas, preservando estado e
                evitando re-renderizações desnecessárias na navegação.
              </p>
            ),
          },
          {
            label: "Parâmetro",
            title: "[id]",
            description: (
              <p>
                Cria rotas dinâmicas com segmentos variáveis na URL, como perfis,
                produtos ou registros identificados por ID.
              </p>
            ),
          },
        ]}
      />

      <VerticalSection
        label="Seção 2"
        title="Pages Router (Page Router)"
        subtitle="É o sistema tradicional de roteamento, baseado na pasta pages/. Cada arquivo representa uma rota diretamente."
        image={{
          src: "/page-next-js/router.webp",
          alt: "Árvore de arquivos pages/ com index.js, sobre.js e usuarios.js, ligada às rotas /, /sobre e /usuarios",
          caption: "Estrutura pages/: mapeamento direto de cada arquivo para uma rota",
          width: 1376,
          height: 768,
        }}
        columns={3}
        steps={[
          {
            label: "Rota /",
            title: "pages/index.js",
            description: (
              <p>
                Arquivo principal da raiz, mapeado automaticamente para o caminho
                inicial <InlineCode>/</InlineCode>.
              </p>
            ),
          },
          {
            label: "Rota /sobre",
            title: "pages/sobre.js",
            description: (
              <p>
                Cada arquivo exportado dentro da pasta torna-se uma página estática
                ou dinâmica em <InlineCode>/sobre</InlineCode>.
              </p>
            ),
          },
          {
            label: "Rota /usuarios",
            title: "pages/usuarios.js",
            description: (
              <p>
                Disponibiliza a rota <InlineCode>/usuarios</InlineCode> sem necessidade
                de arquivo <InlineCode>page.js</InlineCode> separado.
              </p>
            ),
          },
        ]}
        callout={
          <Callout>
            <p>
              <strong className="font-semibold text-white">Diferença:</strong> App
              Router é a arquitetura moderna e recomendada para projetos novos. Pages
              Router continua sendo suportado em projetos existentes.
            </p>
          </Callout>
        }
        className="bg-foreground"
      />

      <VerticalSection
        label="Seção 3"
        title="Server Components e Client Components"
        subtitle={'No App Router, você combina componentes executados no servidor para dados e performance com componentes interativos no navegador usando "use client":'}
        image={{
          src: "/page-next-js/router_pages.webp",
          alt: "Código do componente Contador com a diretiva use client e useState",
          caption: 'Exemplo: Client Component Contador usando "use client" e useState',
          width: 1376,
          height: 768,
        }}
        columns={2}
        steps={[
          {
            label: "Padrão no App Router",
            title: "Server Components",
            description: (
              <div className="space-y-4">
                <ul className="space-y-2">
                  {[
                    "Executados no servidor.",
                    "Ideais para buscar dados e acessar serviços internos.",
                    <>
                      Não utilizam hooks como <InlineCode>useState</InlineCode> e{" "}
                      <InlineCode>useEffect</InlineCode>.
                    </>,
                    "São o padrão no App Router.",
                  ].map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <Tag>Server-side</Tag>
                  <span className="text-xs text-emerald-400">Padrão App Router</span>
                </div>
              </div>
            ),
          },
          {
            label: "Interatividade",
            title: "Client Components",
            description: (
              <div className="space-y-4">
                <ul className="space-y-2">
                  {[
                    "Permitem interatividade no navegador.",
                    <>
                      Utilizam hooks como <InlineCode>useState</InlineCode> e{" "}
                      <InlineCode>useEffect</InlineCode>.
                    </>,
                    <>
                      Permitem eventos como <InlineCode>onClick</InlineCode> e{" "}
                      <InlineCode>onChange</InlineCode>.
                    </>,
                    <>
                      Utilizam a diretiva <InlineCode>&quot;use client&quot;</InlineCode>.
                    </>,
                  ].map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  <Tag>&quot;use client&quot;</Tag>
                  <Tag>useState</Tag>
                  <Tag>onClick</Tag>
                </div>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}