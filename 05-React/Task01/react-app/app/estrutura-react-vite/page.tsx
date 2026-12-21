import Callout from "@/components/molecules/callout";
import VerticalSection from "@/components/organisms/vertical-section";

export default function EstruturaPage() {
  return (
    <div>
      <VerticalSection
        label="Estrutura"
        title="Estrutura de um Projeto React Puro com Vite"
        subtitle="O Vite é uma ferramenta de build moderna que utiliza módulos ES nativos no navegador, tornando o início do servidor e o recarregamento de código (HMR) quase instantâneos. Quando você cria um projeto React com Vite (npm create vite@latest), a estrutura básica de arquivos é enxuta e focada na performance:"
        image={{
          src: "/page-estrutura-react-vite/estrutura.webp",
          alt: "Diagrama da arquitetura enxuta de entrada via módulos ES nativos, ligando index.html, main.jsx e App.jsx ao navegador",
          caption: "Arquitetura enxuta de entrada via módulos ES nativos",
          width: 1376,
          height: 768,
        }}
        columns={3}
        steps={[
          {
            label: "Entrada HTML",
            title: "index.html",
            description: (
              <p>
                Diferente de ferramentas mais antigas (como o Create React App), o
                arquivo HTML principal fica na raiz do projeto. Ele funciona como o
                ponto de entrada e contém uma tag{" "}
                <code>&lt;div id=&quot;root&quot;&gt;</code>, além de carregar o script
                principal via módulo ES{" "}
                <code>
                  &lt;script type=&quot;module&quot; src=&quot;/src/main.jsx&quot;&gt;
                </code>
                .
              </p>
            ),
          },
          {
            label: "Bootstrap JS",
            title: "src/main.jsx (ou .tsx)",
            description: (
              <p>
                É o arquivo JavaScript inicial. Ele conecta o código React à página HTML
                real.
              </p>
            ),
          },
          {
            label: "Componente Raiz",
            title: "src/App.jsx",
            description: (
              <p>
                O componente raiz da sua aplicação, onde a interface principal ou o
                sistema de rotas geralmente é montado.
              </p>
            ),
          },
          {
            label: "Configuração",
            title: "vite.config.js",
            description: (
              <p>
                Arquivo de configuração do Vite, onde plugins (como{" "}
                <code>@vitejs/plugin-react</code>) e regras de build são definidos.
              </p>
            ),
          },
          {
            label: "Manifesto",
            title: "package.json",
            description: (
              <p>
                Lista as dependências do projeto e os scripts de execução{" "}
                <code>dev</code>, <code>build</code> e <code>preview</code>.
              </p>
            ),
          },
        ]}
      />

      <VerticalSection
        label="Renderização"
        title="React DOM (react-dom)"
        subtitle="O React em si (react) é uma biblioteca agnóstica de plataforma: ele cuida apenas da lógica de componentes, estados e da criação da árvore virtual (Virtual DOM). Ele não sabe o que é um navegador, HTML ou CSS. É aí que entra o React DOM (react-dom). Ele atua como a ponte entre o React e o navegador (DOM real)."
        image={{
          src: "/page-estrutura-react-vite/dom.webp",
          alt: "Trecho de código de src/main.jsx que importa createRoot e renderiza o componente App dentro de StrictMode",
          caption: "JavaScript — src/main.jsx: ponto de montagem conectando o React ao DOM real",
          width: 1376,
          height: 768,
        }}
        steps={[
          {
            label: "Acoplamento",
            title: "Dependência direta",
            description: (
              <p>
                O <code>react-dom</code> depende obrigatoriamente do pacote{" "}
                <code>react</code> para funcionar.
              </p>
            ),
          },
          {
            label: "Inicialização",
            title: "Ponto de montagem (createRoot)",
            description: (
              <p>
                No arquivo <code>main.jsx</code>, você usa o método{" "}
                <code>createRoot</code> (importado de <code>react-dom/client</code>) para
                selecionar a <code>&lt;div id=&quot;root&quot;&gt;</code> do{" "}
                <code>index.html</code>{" "}
                e dizer ao React: &quot;a partir daqui, assuma o controle desta parte da
                tela e renderize os componentes&quot;.
              </p>
            ),
          },
        ]}
        className="bg-foreground"
      />

      <VerticalSection
        label="Roteamento"
        title="React Router"
        subtitle="Como o React gera por padrão uma SPA (Single Page Application - Aplicação de Página Única), a aplicação inteira roda dentro de um único arquivo index.html. Para permitir que o usuário navegue entre diferentes URLs (como /sobre, /contato ou /produtos/123) sem recarregar a página inteira no navegador, utiliza-se o React Router."
        image={{
          src: "/page-estrutura-react-vite/aplicacao.webp",
          alt: "Código de src/App.jsx com BrowserRouter, Link e Routes definindo as rotas / e /sobre",
          caption: "JavaScript — src/App.jsx: exemplo prático de aplicação (v7 em modo biblioteca)",
          width: 1376,
          height: 768,
        }}
        columns={2}
        steps={[
          {
            label: "Ecossistema",
            title: "Fabricante / Mantenedor",
            description: (
              <p>
                É desenvolvido e mantido pela equipe do Remix (que pertence à Shopify).
              </p>
            ),
          },
          {
            label: "Release",
            title: "Versão atual",
            description: (
              <p>
                A versão estável principal é a <code>v7</code> (que unificou o antigo
                React Router v6 com recursos do framework Remix).
              </p>
            ),
          },
          {
            label: "Instalação",
            title: "Pacote principal",
            description: (
              <p>
                A partir da v7, a instalação e importação foram simplificadas para o
                pacote único <code>react-router</code>. O pacote{" "}
                <code>react-router-dom</code> ainda funciona por compatibilidade em
                projetos v6.
              </p>
            ),
          },
          {
            label: "Contexto",
            title: "Dependência entre classes/componentes",
            description: (
              <p>
                Os componentes de navegação (<code>&lt;Link&gt;</code>,{" "}
                <code>&lt;NavLink&gt;</code>) e os hooks como{" "}
                <code>useNavigate</code> e <code>useParams</code> só funcionam se estiverem
                renderizados dentro de um provedor de contexto de rotas, como o{" "}
                <code>&lt;BrowserRouter&gt;</code> ou <code>&lt;RouterProvider&gt;</code>.
                Se tentar usá-los fora dessa árvore, o React lançará um erro em tempo de
                execução.
              </p>
            ),
          },
        ]}
        callout={
          <Callout>
            <strong>Exemplo prático de aplicação (v7 em modo biblioteca):</strong> No
            modo SPA puro com Vite, você pode envolver sua aplicação com{" "}
            <code>&lt;BrowserRouter&gt;</code> e definir o mapeamento entre URLs e
            componentes usando <code>&lt;Routes&gt;</code> e <code>&lt;Route&gt;</code>.
          </Callout>
        }
        className=""
      />
    </div>
  );
}