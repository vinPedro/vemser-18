import HorizontalSection from "@/components/organisms/horizontal-section";
import Callout from "@/components/molecules/callout";
import VerticalSection from "@/components/organisms/vertical-section";

export default function TranspilacaoPage() {
  return (
    <div>

      <HorizontalSection
        label="O que é"
        title="Transpilação (De Código para Código)"
        image={{
          src: "/page_transpilacao/transpilacao.webp",
          alt: "Diagrama do transpiler convertendo código TypeScript em JavaScript, com remoção de tipagem",
          caption: "Tradução direta: remoção de tipagem estática gerando JavaScript executável",
          width: 672,
          height: 275,
        }}
      >
        <p>
          A transpilação (<code>source-to-source compilation</code>) é o ato de
          traduzir código escrito em uma linguagem de alto nível (
          <code>TypeScript</code>) para outra linguagem também de alto nível (
          <code>JavaScript</code>).
        </p>
        <p>
          Diferente de um compilador de baixo nível que gera código binário ou de
          máquina, o transpilador processa o arquivo <code>.ts</code>, lê as
          anotações estáticas que auxiliam o desenvolvedor durante o
          desenvolvimento, como: <code>interface</code>, <code>type</code>,{" "}
          <code>enums</code> e anotações de tipo explícitas, e as elimina por
          completo. O resultado final é um arquivo <code>.js</code> limpo, composto
          apenas de estruturas e lógicas válidas que os motores de JavaScript (V8,
          JavaScriptCore, etc.) são capazes de interpretar nativamente.
        </p>
      </HorizontalSection>

      <VerticalSection
        label="Etapas do processo"
        title="As Etapas do Processo - Parsing, Remoção de Tipos e Downleveling"
        subtitle="O processo interno de conversão ocorre em etapas bem definidas:"
        image={{
          src: "/page_transpilacao/processo.webp",
          alt: "Fluxo em quatro etapas: código TypeScript, parsing em AST, remoção de tipos e downleveling até o JavaScript pronto",
          caption: "Fluxo interno do transpilador até o JavaScript compatível com o target",
          width: 1200,
          height: 686,
        }}
        steps={[
          {
            label: "Etapa 1",
            title: "Parsing & AST",
            description: (
              <p>
                O transpilador lê o arquivo <code>.ts</code> e reconstrói o código em
                uma Árvore de Sintaxe Abstrata (Abstract Syntax Tree - AST), uma
                estrutura de dados na memória que representa a hierarquia lógica de
                cada variável, função e tipo.
              </p>
            ),
          },
          {
            label: "Etapa 2",
            title: "Remoção de Tipos (Type Erasure)",
            description: (
              <p>
                O transpilador percorre a AST e remove toda e qualquer informação
                puramente tipográfica. Interfaces, tipos customizados, cláusulas{" "}
                <code>implements</code> e anotações <code>: string</code> ou{" "}
                <code>: number</code> são descartados, pois não têm significado em
                tempo de execução no JavaScript.
              </p>
            ),
          },
          {
            label: "Etapa 3",
            title: "Downleveling (Conversão de Sintaxe)",
            description: (
              <p>
                Caso o código utilize recursos muito modernos (como{" "}
                <code>optional chaining</code>, <code>async/await</code> ou sintaxe
                moderna de classes) e o alvo de compilação (<code>target</code>, como{" "}
                <code>ES5</code> ou <code>ES6</code>) seja mais antigo, o transpilador
                traduz essas estruturas em código compatível com versões anteriores do
                ecossistema ECMAScript.
              </p>
            ),
          },
        ]}
        className="bg-foreground"
      />

      <VerticalSection
        label="Conceito-chave"
        title="A Grande Divisão - Transpilar vs. Validar Tipos (Type-Check)"
        subtitle="Uma das distinções mais importantes no desenvolvimento moderno é que transpilar não é o mesmo que checar tipos:"
        image={{
          src: "/page_transpilacao/divisao.webp",
          alt: "Diagrama separando a transpilação rápida (SWC, esbuild, Babel), que apenas converte TS em JS, da checagem de tipos (tsc --noEmit), que valida o projeto inteiro",
          caption: "Separação de responsabilidades: emissão veloz de JS vs. validação estática do projeto",
          width: 1200,
          height: 680,
        }}
        steps={[
          {
            label: "Build / Emit",
            title: "Ferramentas de Transpilação Rápida (SWC, esbuild, Babel)",
            description: (
              <p>
                Ferramentas focadas exclusivamente em performance apenas arrancam os
                tipos e convertem a sintaxe em milissegundos. Elas não verificam se
                você passou uma string onde deveria ser um número ou se houver erro de
                tipo, o código JS é gerado mesmo assim.
              </p>
            ),
          },
          {
            label: "Type-Check",
            title: "Checagem de Tipos (tsc)",
            description: (
              <p>
                O compilador oficial TypeScript (<code>tsc</code>) é o encarregado de
                validar o projeto inteiro, garantindo que as regras de tipagem sejam
                respeitadas.
              </p>
            ),
          },
        ]}
        callout={
          <Callout>
            Por isso, em pipelines modernas, é comum separar as tarefas: ferramentas
            ultra velozes (como <code>SWC</code> e <code>esbuild</code>) geram o build
            de produção rapidamente, enquanto o comando <code>tsc --noEmit</code> roda
            em paralelo (ou no CI) exclusivamente para validar os tipos e bloquear o
            deploy se houver erros.
          </Callout>
        }
      />

      <VerticalSection
        label="Resultado do build"
        title="O Resultado no Runtime - Arquivos Gerados e Execução"
        subtitle="Após a transpilação, o processo gera três tipos principais de arquivos para atender o fluxo completo de desenvolvimento e produção:"
        image={{
          src: "/page_transpilacao/runtime.webp",
          alt: "Diagrama dos arquivos gerados pelo build (app.js, declarações .d.ts e source maps) e do ambiente de execução (Node.js, navegadores e cloud)",
          caption: "Artefatos gerados pelo build vs. código executado no runtime",
          width: 1200,
          height: 1000,
        }}
        steps={[
          {
            label: "app.js",
            title: "Código Executável (.js)",
            description: (
              <p>
                O JavaScript limpo que será executado no ambiente final, como Node.js,
                navegadores ou ambientes cloud (AWS Lambda, Vercel, Cloudflare Workers).
              </p>
            ),
          },
          {
            label: "app.d.ts",
            title: "Declarações de Tipos (.d.ts)",
            description: (
              <p>
                Arquivos que descrevem apenas os tipos exportados pelo seu código (sem
                lógica), permitindo que outras bibliotecas ou partes do projeto saibam
                como interagir com as funções e objetos no editor (Autocomplete /
                IntelliSense).
              </p>
            ),
          },
          {
            label: "app.js.map",
            title: "Source Maps (.js.map)",
            description: (
              <p>
                Arquivos de mapeamento que conectam o JavaScript transpilado de volta ao
                TypeScript original. Graças a eles, quando ocorre um erro ou quando você
                depura no navegador ou no Node.js, as ferramentas mostram a linha exata
                no código <code>.ts</code> original em vez do JS gerado.
              </p>
            ),
          },
        ]} 
        className="bg-foreground"
        callout={
          <Callout>
            O ambiente de execução real (<code>runtime</code>) só recebe e processa o
            JavaScript puro, enquanto toda a infraestrutura de tipos serviu para
            garantir a robustez durante a escrita do código.
          </Callout>
        }
      />
    </div>
  );
}