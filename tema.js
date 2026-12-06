// Modo escuro / claro: botão de lua (ativa o escuro) e sol (volta ao claro) no topo da página.
// A escolha fica salva no navegador. Para usar em uma página, basta ter esta linha dentro do <head>:
// <script src="tema.js"></script>
(function () {
    var CHAVE = 'sv_tema_v1';

    function lerTema() {
    try {
        var tema = localStorage.getItem(CHAVE);
        return tema === null ? 'escuro' : tema;
    } catch (e) {
        return 'escuro';
    }
}
    function salvarTema(tema) {
        try { localStorage.setItem(CHAVE, tema); } catch (e) {}
    }

    // Aplica o tema salvo já no <head>, antes de a página aparecer (evita um "flash" claro)
    document.documentElement.setAttribute('data-tema', lerTema());

    var E = 'html[data-tema="escuro"] ';
    // Elementos de texto (letras claras) e blocos que podem ter fundo claro próprio (ficam sem fundo).
    // Para um elemento que NÃO deve ser mexido, dê a ele a classe "sv-manter".
    var TEXTOS = ['h1', 'h2', 'h3', 'h4', 'p', 'li', 'div', 'span', 'label', 'b', 'strong', 'i', 'em', 'u', 'small', 'td', 'th'];
    var BLOCOS = ['p', 'li', 'ul', 'ol', 'div', 'section', 'article', 'main', 'header', 'footer', 'table', 'tr', 'td', 'th', 'form', 'span', 'label'];
    function seletores(lista) {
        return lista.map(function (tag) { return E + tag + ':not(.sv-manter)'; }).join(', ');
    }

    var css = [
        // página (html) e coluna central (body, com bordas laterais)
        E + '{ color-scheme: dark; background-color: #0f1115; }',
        E + 'body { background-color: #15171c !important; border-color: #23262d !important; color: #e8e8ea !important; }',
        // letras claras
        seletores(TEXTOS) + ' { color: #e8e8ea !important; }',
        // blocos de texto com fundo claro próprio ficam sem fundo, para as letras claras continuarem legíveis
        seletores(BLOCOS) + ' { background-color: transparent !important; background-image: none !important; border-color: #3a3d45 !important; box-shadow: none !important; }',
        // a caixa da pergunta (p.question) continua sendo uma caixa, só que escura
        E + 'p.question { background-color: #23262d !important; }',
        E + 'a { color: #8ab4f8 !important; }',
        E + 'a:hover { color: #7fe0e0 !important; }',
        E + '.svgHeader { fill: #e8e8ea !important; }',
        E + 'hr { border-color: #3a3d45 !important; background-color: #3a3d45 !important; }',
        E + '#banner { border-color: #6b6f7a !important; filter: brightness(0.9); }',
        // botão "Voltar" e botões desativados
        E + '.small_button { background-color: #3a3d45 !important; }',
        E + '.small_button_off, ' + E + '.button:disabled { background-color: #23262d !important; color: #777b86 !important; border-color: #4a4e59 !important; }',

        // botão de lua/sol
        '#sv-tema-botao { position: fixed; top: 10px; right: 10px; z-index: 9999; width: 38px; height: 38px; min-width: 0; margin: 0; padding: 0;',
        '  display: flex; align-items: center; justify-content: center; border-radius: 50%; cursor: pointer;',
        '  border: 1px solid rgba(0,0,0,0.25); background: rgba(255,255,255,0.9); color: #444; box-shadow: 0 1px 4px rgba(0,0,0,0.2); }',
        '#sv-tema-botao svg { width: 20px; height: 20px; display: block; }',
        E + '#sv-tema-botao { background: rgba(40,43,50,0.95); border-color: rgba(255,255,255,0.3); color: #f5d76e; }'
    ].join('\n');

    var estilo = document.createElement('style');
    estilo.textContent = css;
    (document.head || document.documentElement).appendChild(estilo);

    var LUA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    var SOL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
              '<circle cx="12" cy="12" r="4.5" fill="currentColor"/>' +
              '<path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';

    function criarBotao() {
        if (document.getElementById('sv-tema-botao')) return;
        var botao = document.createElement('button');
        botao.id = 'sv-tema-botao';
        botao.type = 'button';

        function atualizar() {
            var escuro = document.documentElement.getAttribute('data-tema') === 'escuro';
            botao.innerHTML = escuro ? SOL : LUA; // no escuro mostra o sol (volta ao claro); no claro mostra a lua
            var texto = escuro ? 'Voltar ao modo claro' : 'Ativar o modo escuro';
            botao.setAttribute('aria-label', texto);
            botao.title = texto;
        }

        botao.onclick = function () {
            var novo = document.documentElement.getAttribute('data-tema') === 'escuro' ? 'claro' : 'escuro';
            document.documentElement.setAttribute('data-tema', novo);
            salvarTema(novo);
            atualizar();
        };

        atualizar();
        document.body.appendChild(botao);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', criarBotao);
    } else {
        criarBotao();
    }
})();