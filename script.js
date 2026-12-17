// Comportamentos do portfólio. O abrir e fechar do menu no celular é do Bootstrap.
(() => {
    "use strict";

    // Ano do rodapé sempre atualizado
    document.getElementById("ano").textContent = new Date().getFullYear();

    const menu = document.getElementById("menu");
    const links = [...menu.querySelectorAll(".nav-link")];
    const secoes = links.map((link) => document.querySelector(link.hash));

    // No celular, fecha o menu depois que uma seção é escolhida
    menu.addEventListener("click", (evento) => {
        if (evento.target.closest(".nav-link") && menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });

    // Tecla Esc fecha o menu e devolve o foco ao botão que o abriu
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
            document.querySelector(".navbar-toggler").focus();
        }
    });

    // Destaca no menu a seção que está sendo lida
    function destacarSecaoAtual() {
        const limite = window.innerHeight * 0.35;
        const fimDaPagina = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        let atual = 0;

        secoes.forEach((secao, indice) => {
            if (secao.getBoundingClientRect().top <= limite) atual = indice;
        });
        if (fimDaPagina) atual = secoes.length - 1;

        links.forEach((link, indice) => {
            link.classList.toggle("active", indice === atual);
            if (indice === atual) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    }

    // requestAnimationFrame limita o cálculo a uma vez por quadro durante a rolagem
    let agendado = false;
    function agendarDestaque() {
        if (agendado) return;
        agendado = true;
        requestAnimationFrame(() => {
            destacarSecaoAtual();
            agendado = false;
        });
    }

    window.addEventListener("scroll", agendarDestaque, { passive: true });
    window.addEventListener("resize", agendarDestaque);
    destacarSecaoAtual();
})();
