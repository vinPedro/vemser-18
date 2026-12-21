(function () {
    'use strict';

    const api = 'https://rovers.nebulum.one/api/v1/rovers/';
    const intervaloAtualizacao = 5 * 60 * 1000;
    const fotosPorVez = 3;
    const galeria = document.querySelector('#galeria');
    const status = document.querySelector('#galeria-status');
    const seletor = document.querySelector('#rover');
    const tentarNovamente = document.querySelector('#tentar-novamente');
    const maisFotos = document.querySelector('#mais-fotos');
    const botaoContraste = document.querySelector('#contraste');
    const diminuirFonte = document.querySelector('#diminuir-fonte');
    const aumentarFonte = document.querySelector('#aumentar-fonte');
    const statusFonte = document.querySelector('#status-fonte');
    const fonteMinima = 80;
    const fonteMaxima = 150;
    let tamanhoFonte = 100;
    let requisicaoAtual = 0;
    let temporizador;
    let carregando = false;
    let roverExibido = null;
    let fotosDisponiveis = [];
    let quantidadeVisivel = fotosPorVez;

    function aplicarContraste(ativo) {
        document.documentElement.classList.toggle('alto-contraste', ativo);
        botaoContraste.setAttribute('aria-pressed', String(ativo));
    }

    try {
        aplicarContraste(localStorage.getItem('alem:alto-contraste') === '1');
    } catch (erro) {
        console.warn('Não foi possível carregar a preferência de contraste.', erro);
    }

    botaoContraste.addEventListener('click', function () {
        const ativo = !document.documentElement.classList.contains('alto-contraste');
        aplicarContraste(ativo);
        try {
            localStorage.setItem('alem:alto-contraste', ativo ? '1' : '0');
        } catch (erro) {
            console.warn('A preferência de contraste não pôde ser salva.', erro);
        }
    });

    function aplicarFonte() {
        document.documentElement.style.fontSize = tamanhoFonte + '%';
        document.documentElement.style.setProperty('--escala-fonte', tamanhoFonte / 100);
        diminuirFonte.disabled = tamanhoFonte <= fonteMinima;
        aumentarFonte.disabled = tamanhoFonte >= fonteMaxima;
    }

    try {
        const tamanhoSalvo = Number(localStorage.getItem('alem:tamanho-fonte'));
        if (Number.isInteger(tamanhoSalvo) && tamanhoSalvo >= fonteMinima && tamanhoSalvo <= fonteMaxima && tamanhoSalvo % 10 === 0) {
            tamanhoFonte = tamanhoSalvo;
        }
    } catch (erro) {
        console.warn('Não foi possível carregar a preferência de tamanho do texto.', erro);
    }
    aplicarFonte();

    function alterarFonte(passo) {
        tamanhoFonte = Math.min(fonteMaxima, Math.max(fonteMinima, tamanhoFonte + passo));
        aplicarFonte();
        statusFonte.textContent = 'Tamanho do texto: ' + tamanhoFonte + '%';
        try {
            localStorage.setItem('alem:tamanho-fonte', String(tamanhoFonte));
        } catch (erro) {
            console.warn('A preferência de tamanho do texto não pôde ser salva.', erro);
        }
    }

    diminuirFonte.addEventListener('click', function () { alterarFonte(-10); });
    aumentarFonte.addEventListener('click', function () { alterarFonte(10); });

    function criarFoto(foto, rover) {
        const figura = document.createElement('figure');
        figura.className = 'foto-card';
        const imagem = document.createElement('img');
        imagem.src = foto.img_src;
        imagem.alt = 'Imagem da superfície de Marte capturada pelo rover ' + rover;
        imagem.loading = 'lazy';
        const legenda = document.createElement('figcaption');
        const nome = document.createElement('strong');
        nome.textContent = rover + ' · Sol ' + foto.sol;
        const data = document.createElement('span');
        const partes = foto.earth_date.split('-');
        data.textContent = partes.length === 3 ? partes.reverse().join('/') : foto.earth_date;
        legenda.append(nome, data);
        figura.append(imagem, legenda);
        return figura;
    }

    function atualizarBotaoMaisFotos() {
        maisFotos.hidden = fotosDisponiveis.length <= fotosPorVez;
        maisFotos.disabled = quantidadeVisivel >= fotosDisponiveis.length;
        maisFotos.textContent = maisFotos.disabled ? 'Todas as fotos foram carregadas' : 'Carregar mais fotos ↓';
    }

    maisFotos.addEventListener('click', function () {
        const proximaQuantidade = Math.min(quantidadeVisivel + fotosPorVez, fotosDisponiveis.length);
        const fotosNovas = fotosDisponiveis.slice(quantidadeVisivel, proximaQuantidade);
        galeria.append(...fotosNovas.map(function (foto) { return criarFoto(foto, roverExibido); }));
        quantidadeVisivel = proximaQuantidade;
        atualizarBotaoMaisFotos();
        status.textContent = fotosNovas.length + (fotosNovas.length === 1 ? ' foto adicionada.' : ' fotos adicionadas.');
    });

    async function carregarFotos() {
        clearTimeout(temporizador);
        const requisicao = ++requisicaoAtual;
        const rover = seletor.value;
        const preservarFotos = roverExibido === rover && galeria.children.length > 0;
        carregando = true;
        if (!preservarFotos) {
            galeria.replaceChildren();
            roverExibido = null;
            fotosDisponiveis = [];
            quantidadeVisivel = fotosPorVez;
            atualizarBotaoMaisFotos();
        }
        galeria.setAttribute('aria-busy', 'true');
        status.textContent = preservarFotos ? 'Atualizando imagens do rover ' + rover + '...' : 'Carregando imagens do rover ' + rover + '...';
        tentarNovamente.hidden = true;

        try {
            const resposta = await fetch(api + encodeURIComponent(rover) + '/latest_photos', { cache: 'no-store' });
            if (!resposta.ok) {
                throw new Error('API respondeu com status ' + resposta.status);
            }
            const dados = await resposta.json();
            if (!Array.isArray(dados.latest_photos)) {
                throw new Error('Resposta da API não contém a lista de fotos esperada.');
            }
            if (requisicao !== requisicaoAtual) return;
            const fotos = dados.latest_photos.filter(function (foto) {
                return foto && typeof foto.img_src === 'string' && typeof foto.earth_date === 'string' && Number.isFinite(foto.sol);
            });
            if (fotos.length === 0) {
                status.textContent = preservarFotos
                    ? 'Nenhuma imagem nova disponível. Exibindo as últimas imagens carregadas.'
                    : 'Nenhuma imagem disponível para este rover no momento.';
                tentarNovamente.hidden = false;
                return;
            }
            fotosDisponiveis = fotos;
            quantidadeVisivel = Math.min(quantidadeVisivel, fotos.length);
            galeria.replaceChildren(...fotos.slice(0, quantidadeVisivel).map(function (foto) { return criarFoto(foto, rover); }));
            roverExibido = rover;
            atualizarBotaoMaisFotos();
            status.textContent = '';
        } catch (erro) {
            if (requisicao !== requisicaoAtual) return;
            console.error('Não foi possível carregar as fotos de Marte:', erro);
            status.textContent = preservarFotos
                ? 'Não foi possível atualizar as imagens. Exibindo as últimas imagens carregadas.'
                : 'Não foi possível carregar as imagens de Marte. Verifique sua conexão e tente novamente.';
            tentarNovamente.hidden = false;
        } finally {
            if (requisicao === requisicaoAtual) {
                carregando = false;
                galeria.setAttribute('aria-busy', 'false');
                if (!document.hidden) temporizador = setTimeout(carregarFotos, intervaloAtualizacao);
            }
        }
    }

    seletor.addEventListener('change', carregarFotos);
    tentarNovamente.addEventListener('click', carregarFotos);
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
            clearTimeout(temporizador);
        } else if (!carregando) {
            carregarFotos();
        }
    });
    document.querySelector('#ano').textContent = new Date().getFullYear();
    if (!document.hidden) carregarFotos();
})();
