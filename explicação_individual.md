## Carlos Gabriel

Integrante: Carlos Gabriel
Minha contribuição: Estruturação semântica do HTML do site Sons do Brasil, criação das seções, botões, campos de interação e inclusão dos arquivos CSS e JavaScript.
Arquivo e trecho/seletor: index.html — estrutura principal (<header>, <main>, <section>), controles com IDs [ex: #btnTema, #selectCor, #inputNome] e a tag <script src="script.js"></script>.
Decisão de HTML ou CSS e seu efeito: Coloquei a tag <script src="script.js"></script> no final do <body> (ou com defer no <head>) para garantir que todo o HTML seja carregado antes da execução do JavaScript, evitando erros de elemento não encontrado (null).
Interação que consigo explicar: [#btnTema] → evento click → função anônima no addEventListener → elemento document.body → propriedade classList.toggle("escuro") (alternando as cores do tema).
Teste ou problema investigado: Publicação e carregamento do site no GitHub Pages e funcionamento dos links de arquivos.
O que foi observado e o que foi corrigido: Esperava que a página carregasse normalmente; conferimos se o arquivo principal estava nomeado exatamente como index.html (em minúsculo) e com os caminhos relativos corretos para evitar erro 404.