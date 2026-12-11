(function () {
    'use strict';

    const CHAVE_FONTE = 'acessibilidade:fonte';
    const CHAVE_CONTRASTE = 'acessibilidade:contraste';
    const ESCALA_PADRAO = 100;
    const ESCALA_MIN = 80;
    const ESCALA_MAX = 150;
    const PASSO = 10;

    function ler(chave) {
        try {
            return localStorage.getItem(chave);
        } catch (erro) {
            return null;
        }
    }

    function gravar(chave, valor) {
        try {
            localStorage.setItem(chave, valor);
        } catch (erro) {
            // Armazenamento indisponível (modo privado): a preferência vale só nesta página.
        }
    }

    function aplicarFonte(escala) {
        document.body.style.fontSize = escala + '%';
    }

    function aplicarContraste(ativo) {
        document.documentElement.classList.toggle('alto-contraste', ativo);
        botaoContraste.setAttribute('aria-pressed', String(ativo));
    }

    function criarBotao(texto, rotulo, aoClicar) {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.textContent = texto;
        botao.setAttribute('aria-label', rotulo);
        botao.title = rotulo;
        botao.addEventListener('click', aoClicar);
        return botao;
    }

    let escalaAtual = parseInt(ler(CHAVE_FONTE), 10);
    if (Number.isNaN(escalaAtual)) {
        escalaAtual = ESCALA_PADRAO;
    }
    escalaAtual = Math.min(ESCALA_MAX, Math.max(ESCALA_MIN, escalaAtual));

    const painel = document.createElement('div');
    painel.className = 'acessibilidade';
    painel.setAttribute('role', 'group');
    painel.setAttribute('aria-label', 'Controles de acessibilidade');

    const botaoMenos = criarBotao('A-', 'Diminuir tamanho da fonte', function () {
        escalaAtual = Math.max(ESCALA_MIN, escalaAtual - PASSO);
        aplicarFonte(escalaAtual);
        gravar(CHAVE_FONTE, escalaAtual);
        anunciar('Fonte em ' + escalaAtual + '%');
    });

    const botaoMais = criarBotao('A+', 'Aumentar tamanho da fonte', function () {
        escalaAtual = Math.min(ESCALA_MAX, escalaAtual + PASSO);
        aplicarFonte(escalaAtual);
        gravar(CHAVE_FONTE, escalaAtual);
        anunciar('Fonte em ' + escalaAtual + '%');
    });

    const botaoContraste = criarBotao('Alto contraste', 'Alternar alto contraste', function () {
        const ativo = !document.documentElement.classList.contains('alto-contraste');
        aplicarContraste(ativo);
        gravar(CHAVE_CONTRASTE, ativo ? '1' : '0');
        anunciar(ativo ? 'Alto contraste ativado' : 'Alto contraste desativado');
    });

    const regiaoStatus = document.createElement('p');
    regiaoStatus.className = 'sr-only';
    regiaoStatus.setAttribute('role', 'status');

    painel.append(botaoMenos, botaoMais, botaoContraste, regiaoStatus);

    function anunciar(mensagem) {
        regiaoStatus.textContent = '';
        regiaoStatus.textContent = mensagem;
    }

    const cabecalho = document.querySelector('header');
    if (cabecalho) {
        cabecalho.prepend(painel);
    } else {
        document.body.prepend(painel);
    }

    aplicarFonte(escalaAtual);
    aplicarContraste(ler(CHAVE_CONTRASTE) === '1');

    document.querySelectorAll('[data-ano]').forEach(function (elemento) {
        elemento.textContent = new Date().getFullYear();
    });
})();
