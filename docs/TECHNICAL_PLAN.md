# Technical Plan — KITADI BUSINESS v2

## Stack
HTML5 + CSS3 + JavaScript vanilla. Sem framework obrigatório. Ficheiros estáticos fáceis de abrir num navegador moderno.

## Ficheiros
- index.html
- styles.css
- app.js
- assets/

## Responsividade
Meta viewport, mobile-first, CSS Grid/Flexbox, media queries, larguras fluidas, sem scroll horizontal, alvos de toque confortáveis. Testar mobile, tablet, desktop e orientação horizontal/vertical.

## WhatsApp
Configurar o número oficial em app.js, formato internacional apenas dígitos. O cartaz apresenta 940 979 348 e 923 690 461; confirmar qual é o principal e o indicativo correcto antes de produção.

## Dados
Não requer base de dados na primeira versão. Não afirmar que o pedido foi guardado. O formulário prepara a mensagem e encaminha para WhatsApp.

## Critérios de aceitação
1. O visitante percebe que a KITADI compra ouro.
2. Existe apenas o fluxo “vender o meu ouro”.
3. Categorias conforme cartaz + Outro.
4. Estado novo/usado/danificado.
5. Não existe pergunta de quilates.
6. Nome, telefone, Particular/Empresa e termos presentes.
7. Peso opcional e “Não sei”.
8. Resumo reflecte as respostas.
9. WhatsApp abre apenas após clique.
10. Responsivo sem scroll horizontal.
11. Sem preço final ou promessa de aceitação automática.
