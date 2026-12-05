# Technical Plan — KITADI BUSINESS v2

## Stack
HTML5 + CSS3 + JavaScript vanilla. Sem framework obrigatório e sem dependências externas necessárias.

## Ficheiros
- index.html: estrutura e conteúdo.
- styles.css: layout responsivo.
- app.js: questionário, validação, resumo e encaminhamento WhatsApp.
- assets/: recursos locais.

## Responsividade
Meta viewport, mobile-first, CSS Grid/Flexbox, media queries, larguras fluidas, sem scroll horizontal. Testar smartphone, tablet, desktop e orientação horizontal.

## WhatsApp
Configurar número oficial em app.js. Usar formato internacional apenas dígitos. O cartaz mostra 940 979 348 e 923 690 461; confirmar qual é o contacto principal e indicativo antes de publicar.

## Critérios de aceitação
1. Visitante entende que KITADI compra artigos de ouro.
2. Só existe percurso de venda do artigo à KITADI.
3. Categorias: barras, anéis, correntes, moedas, brincos e outro.
4. Estado: novo, usado, danificado.
5. Não existe pergunta de quilates.
6. Nome, telefone, particular/empresa e aceitação de termos incluídos.
7. Peso opcional com “Não sei”.
8. Resumo corresponde às respostas.
9. WhatsApp abre após clique explícito.
10. Layout responsivo sem scroll horizontal.
11. Sem preços ou promessas não confirmadas.
