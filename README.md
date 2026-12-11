# Diário da Gratidão em 5 Minutos

Eu sou Lucas Duran, fundador da Luduranoficiall, e criei este produto web original. Eu criei a versão curta: um temporizador de 5 minutos, quatro campos rápidos de manhã e quatro à noite, um ritual por dia.

## Preço

* Português: a partir de R$ 29,90.
* Inglês: from US$ 6.
* Espanhol: desde 5 €.

## O que eu entrego

* Temporizador de 5 minutos na tela, que guia sem travar nem apagar nada.
* Campos fixos e curtos: três gratidões e a intenção de manhã, três coisas boas e um ajuste à noite.
* Um ritual por dia, com situação de manhã, noite e dia completo.
* Sequência e semana. Diferença clara para o diário completo: aqui não há texto livre longo nem retrospectiva.
* CSV, impressão ou PDF pelo navegador, página responsiva e navegável por teclado, sem biblioteca externa.

## Limite importante

Este ritual é um registro pessoal curto. Eu não prometo felicidade, cura, prosperidade nem mudança de saúde, e ele não substitui profissional nenhum. Perder um dia não apaga nada e a sequência é só uma contagem, não uma cobrança.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado. Não há conta, servidor de dados, rastreador, sincronização ou envio para mim. Limpar os dados do navegador apaga os registros. O CSV serve como cópia manual.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há instalação nem dependência de rede.

## Testes

Com Node instalado, rode `node tests/test.js`. A suíte usa somente o módulo `assert` e cobre as regras próprias deste produto, datas, escape de HTML e CSV seguro contra fórmula de planilha.

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
