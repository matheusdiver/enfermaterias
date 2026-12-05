function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function iniciarCatalogo() {
    const buscaAcervo = document.querySelector("#busca-acervo");
    if (!buscaAcervo) {
        return;
    }

    const categoria = document.querySelector("#tipo");
    const cartoes = document.querySelectorAll(".acervo");
    const quantidade = document.querySelector("#quantidade");
    const semResultados = document.querySelector("#sem-resultados");
    const limpar = document.querySelector("#limpar");

    function filtrarAcervos() {
        const termo = normalizar(buscaAcervo.value.trim());
        let total = 0;

        cartoes.forEach(function (cartao) {
            const correspondeBusca = normalizar(cartao.textContent).includes(termo);
            const correspondeCategoria =
                categoria.value === "todos" || cartao.dataset.tipo === categoria.value;

            const visivel = correspondeBusca && correspondeCategoria;
            cartao.hidden = !visivel;

            if (visivel) {
                total++;
            }
        });

        quantidade.textContent = total === 1
            ? "1 fonte disponível"
            : total + " fontes disponíveis";

        semResultados.hidden = total !== 0;
    }

    // Os atalhos da página inicial já podem trazer uma categoria selecionada.
    const categoriaInicial = new URLSearchParams(window.location.search).get("tipo");
    if (["manuais", "cursos", "artigos", "videos"].includes(categoriaInicial)) {
        categoria.value = categoriaInicial;
    }

    buscaAcervo.addEventListener("input", filtrarAcervos);
    categoria.addEventListener("change", filtrarAcervos);

    limpar.addEventListener("click", function () {
        buscaAcervo.value = "";
        categoria.value = "todos";
        filtrarAcervos();
        buscaAcervo.focus();
    });

    filtrarAcervos();
}

function iniciarPesquisa() {
    const formulario = document.querySelector("#form-pesquisa");
    if (!formulario) {
        return;
    }

    const assunto = document.querySelector("#assunto");
    const plataforma = document.querySelector("#plataforma");
    const sugestoes = document.querySelectorAll("[data-assunto]");

    sugestoes.forEach(function (botao) {
        botao.addEventListener("click", function () {
            assunto.value = botao.dataset.assunto;
            assunto.focus();
        });
    });

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const termo = assunto.value.trim();
        if (!termo) {
            assunto.value = "";
            assunto.reportValidity();
            return;
        }

        let consulta = termo + " enfermagem";
        let endereco = "https://www.google.com/search?q=";

        if (plataforma.value === "academico") {
            endereco = "https://scholar.google.com/scholar?q=";
        } else if (plataforma.value === "youtube") {
            endereco = "https://www.youtube.com/results?search_query=";
            consulta += " videoaula";
        } else if (plataforma.value === "oficial") {
            consulta += " (site:gov.br OR site:fiocruz.br OR " +
                "site:cofen.gov.br OR site:unasus.gov.br)";
        }

        window.location.href = endereco + encodeURIComponent(consulta);
    });
}

function iniciarCarrossel() {
    const carrossel = document.querySelector("#cartoes-apresentacao");
    if (!carrossel) {
        return;
    }

    const cartoes = carrossel.querySelectorAll("[data-cartao-apresentacao]");
    const avisoCartaoAtual = document.querySelector("#cartao-atual");
    let indiceAtual = 0;

    function mostrarCartao(passo) {
        indiceAtual = (indiceAtual + passo + cartoes.length) % cartoes.length;

        cartoes.forEach(function (cartao, posicao) {
            cartao.setAttribute("aria-hidden", String(posicao !== indiceAtual));
        });

        if (passo !== 0) {
            const titulo = cartoes[indiceAtual].querySelector("h1, h2");
            avisoCartaoAtual.textContent = titulo.textContent;
        }
    }

    document.querySelector("#cartao-anterior").addEventListener("click", function () {
        mostrarCartao(-1);
    });

    document.querySelector("#proximo-cartao").addEventListener("click", function () {
        mostrarCartao(1);
    });

    mostrarCartao(0);
    carrossel.classList.add("carrossel-ativo");
    document.querySelector("#controles-apresentacao").hidden = false;
}

function iniciarPagina() {
    iniciarCatalogo();
    iniciarPesquisa();
    iniciarCarrossel();
}

function iniciarMusica() {
    const musica = document.querySelector("#musica");
    const controle = document.querySelector("#controle-musica");

    musica.volume = 0.25;

    function atualizarControle(evento) {
        controle.setAttribute("aria-pressed", String(!musica.paused));
        controle.title = musica.paused ? "Tocar música" : "Pausar música";
        controle.classList.toggle("reproduzindo", evento.type === "playing");
    }

    controle.addEventListener("click", async function () {
        if (!musica.paused) {
            musica.pause();
            return;
        }

        try {
            await musica.play();
        } catch (erro) {
            if (erro.name !== "AbortError") {
                controle.title = "Tentar tocar música";
            }
        }
    });

    ["play", "playing", "waiting", "pause"].forEach(function (evento) {
        musica.addEventListener(evento, atualizarControle);
    });

    controle.hidden = false;

    if (location.protocol === "http:" || location.protocol === "https:") {
        iniciarNavegacaoComMusica(musica);
    }
}

function iniciarNavegacaoComMusica(musica) {
    const linksMenu = document.querySelectorAll(".cabecalho nav a");
    const caminhosDoMenu = Array.from(linksMenu, function (link) {
        return new URL(link.href).pathname;
    });

    let caminhoAtual = location.pathname + location.search;
    let carregamento;

    async function abrirPagina(destino, adicionarAoHistorico) {
        carregamento?.abort();

        const caminho = destino.pathname + destino.search;
        if (caminho === caminhoAtual) {
            return;
        }

        const pedido = new AbortController();
        carregamento = pedido;

        let paginaRecebida;
        let conteudo;
        let linkDaPagina;

        try {
            const resposta = await fetch(destino, {
                signal: pedido.signal,
                redirect: "error"
            });

            if (!resposta.ok) {
                throw new Error("Página indisponível");
            }

            const html = await resposta.text();
            paginaRecebida = new DOMParser().parseFromString(html, "text/html");
            conteudo = paginaRecebida.querySelector("#conteudo");
            linkDaPagina = paginaRecebida.querySelector(".cabecalho nav [aria-current='page']");

            if (!conteudo || !linkDaPagina) {
                throw new Error("Página sem conteúdo de navegação");
            }
        } catch {
            if (pedido.signal.aborted) {
                return;
            }

            if (adicionarAoHistorico) {
                location.assign(destino.href);
            } else {
                location.reload();
            }

            return;
        }

        if (pedido.signal.aborted) {
            return;
        }

        if (adicionarAoHistorico) {
            history.pushState(null, "", destino.href);
        }

        // Troca só o conteúdo para a música continuar tocando.
        caminhoAtual = caminho;
        document.querySelector("#conteudo").replaceWith(conteudo);
        document.title = paginaRecebida.title;

        const enderecoAtivo = linkDaPagina.getAttribute("href");
        linksMenu.forEach(function (link) {
            if (link.getAttribute("href") === enderecoAtivo) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        iniciarPagina();
        conteudo.tabIndex = -1;
        conteudo.focus({ preventScroll: true });
        window.scrollTo(0, 0);
    }

    document.addEventListener("click", function (evento) {
        if (
            musica.paused ||
            evento.defaultPrevented ||
            evento.button !== 0 ||
            evento.ctrlKey ||
            evento.metaKey ||
            evento.shiftKey ||
            evento.altKey
        ) {
            return;
        }

        const link = evento.target.closest("a[href]");
        if (!link || link.target || link.hasAttribute("download")) {
            return;
        }

        const destino = new URL(link.href);
        if (
            destino.origin !== location.origin ||
            destino.hash ||
            !caminhosDoMenu.includes(destino.pathname)
        ) {
            return;
        }

        evento.preventDefault();
        abrirPagina(destino, true);
    });

    window.addEventListener("popstate", function () {
        abrirPagina(new URL(location.href), false);
    });
}

iniciarPagina();
iniciarMusica();
