## Jonathan

Integrante: Jonathan
Minha contribuição: Desenvolvimento da folha de estilos CSS (layout, cores, transições e classes de estado) e implementação da interatividade em JavaScript (eventos click e change).
Arquivo e trecho/seletor: style.css (seletores [ex: .painel, .cartao, body.escuro]) e script.js (document.getElementById e blocos addEventListener).
Decisão de HTML ou CSS e seu efeito: Utilizei classes no CSS com classList para mudanças visuais completas (como o tema escuro), mantendo o código mais limpo e permitindo transições suaves, e reservei .style para valores dinâmicos escolhidos pelo usuário (como cor de fundo).
Interação que consigo explicar: [#selectCor] → evento change → função anônima no addEventListener → elemento [#cartao] → propriedade style.backgroundColor (aplicando o value da opção escolhida).
Teste ou problema investigado: Comportamento do evento change em campos/seletores e adaptação do layout em duas larguras de janela (desktop e mobile).
O que foi observado e o que foi corrigido: Esperava atualização imediata e boa visualização em telas menores; verificamos que no input de texto o evento change dispara ao sair do campo (ou apertar Enter) e ajustamos espaçamentos/larguras no CSS para manter o layout alinhado. 