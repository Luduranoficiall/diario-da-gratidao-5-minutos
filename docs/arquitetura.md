# Arquitetura: Diário da Gratidão em 5 Minutos

## Decisão central

Eu construí HTML, CSS e JavaScript puros, sem framework, sem fonte externa e sem chamada de rede. O produto abre rápido, funciona como arquivo estático e continua fácil de auditar.

## Camadas

1. `assets/core.js` guarda regras puras e funciona no navegador e no Node, para eu testar a mesma lógica que a tela usa.
2. `assets/app.js` guarda estado, eventos, renderização e persistência.
3. `index.html` guarda estrutura semântica, rótulos, avisos e preço.
4. `assets/styles.css` guarda responsividade, foco visível e impressão.

## Modelo e regras próprias

Cada dia guarda oito campos curtos de até 140 caracteres e a regra de um ritual por data, com edição do mesmo registro à noite. A situação conta campos de manhã e de noite. O temporizador vive só na tela, em segundos, e não é salvo nem bloqueia o formulário. Não há texto livre, área, etiquetas ou retrospectiva.

## Segurança

A página declara Content Security Policy restritiva em meta. Todo texto da pessoa passa por escape de HTML antes da renderização. O CSV usa aspas, dobra aspas internas e neutraliza campo iniciado por sinal de fórmula. Não há `eval`, script externo ou envio de dados. A CSP em meta não substitui cabeçalhos do servidor em uma publicação futura.

## Acessibilidade e responsividade

Eu usei rótulo em cada campo, link para pular ao conteúdo, foco visível, mensagens com `aria-live`, contraste forte e uma coluna no celular. Os cartões quebram texto longo para evitar sobreposição.

## Persistência

A chave `luduran.diario-gratidao-5-minutos.v1` guarda o estado no localStorage. Leitura inválida volta para estado vazio sem quebrar a página. Não há sincronização entre aparelhos, e eu digo isso na própria tela.

## Testes e limites

`tests/test.js` prova as regras puras deste produto. A conferência visual e de teclado continua necessária antes de qualquer publicação. Este ritual é um registro pessoal curto. Eu não prometo felicidade, cura, prosperidade nem mudança de saúde, e ele não substitui profissional nenhum. Perder um dia não apaga nada e a sequência é só uma contagem, não uma cobrança.
