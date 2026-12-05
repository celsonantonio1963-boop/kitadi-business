# CLAUDE.md — KITADI BUSINESS v2

Lê README.md e todos os documentos em docs/ antes de programar.

## Actividade
A KITADI BUSINESS **compra ouro aos clientes**. O site não vende ouro ao visitante. Existe apenas um percurso público: “Quero vender o meu ouro”.

## Tecnologia obrigatória
Preferir HTML5, CSS3 e JavaScript vanilla, sem frameworks ou dependências pesadas. Deve funcionar como site estático em smartphone, tablet, portátil e desktop.

## Conteúdo do cartaz
- KITADI BUSINESS.
- “O ouro é ouro mesmo quando está coberto de poeira.”
- “Compramos todo tipo de ouro”.
- Categorias: Barras, Anéis, Correntes, Moedas, Brincos.
- “A preço justo e acessível”.
- “Discrição • Confiança • Segurança”.
- Luanda / Angola.
- Contactos mostrados: 940 979 348 e 923 690 461.
- Instagram: @kitadi_business.

Os contactos devem ser confirmados antes de produção. Não inventar URL de Facebook nem outros dados.

## Fluxo
1. Homepage comunica que compramos ouro.
2. CTA: QUERO VENDER O MEU OURO.
3. Questionário progressivo, uma pergunta por etapa:
   - Tipo: Barras, Anéis, Correntes, Moedas, Brincos, Outro.
   - Estado: Novo, Usado, Danificado.
   - Peso aproximado em gramas, opcional, com “Não sei”.
   - Nome.
   - Telefone.
   - Tipo de cliente: Particular ou Empresa.
   - Aceitação dos Termos e Condições e consentimento para contacto.
4. Resumo editável.
5. Mensagem pré-preenchida e abertura de WhatsApp após clique explícito.

## Quilates
Não perguntar quilates nem pureza estimada. Não criar opções 9K/14K/18K/22K/24K.

## Visual
Preto #101010, dourado #C8A45D, marfim #F5F3EE, azul de apoio aproximado #79BDF0 inspirado no cartaz. Luxo minimalista, simples, legível.

## Responsividade
Mobile-first, viewport meta, CSS Grid/Flexbox, media queries, sem scroll horizontal, botões com áreas de toque confortáveis. Testar smartphone, tablet e desktop, orientação vertical/horizontal e teclado.

## WhatsApp
Configurar número oficial em app.js, formato internacional apenas dígitos. O cartaz apresenta dois números, mas confirmar qual recebe os pedidos. Se não estiver configurado, mostrar aviso e não criar link falso.

## Exactidão e segurança
Não prometer preço final, pagamento imediato, autenticidade garantida ou aceitação automática. O formulário é pré-qualificação, não substitui avaliação física. Não recolher documentos de identificação ou dados bancários. Não afirmar que o pedido foi guardado se não houver backend. Termos e privacidade finais devem ser validados antes do lançamento.

## Entrega
Implementa os ficheiros estáticos, testa os fluxos, documenta configuração e indica dados ainda por confirmar. Não criar painel administrativo nesta primeira fase.
