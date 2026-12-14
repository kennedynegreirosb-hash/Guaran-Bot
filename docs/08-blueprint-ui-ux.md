# Blueprint de UI e UX — GuaranáBot

## Objetivo da experiência

Permitir que visitantes, moradores e comerciantes encontrem informações úteis de Maués com poucos passos. A interface deve transmitir acolhimento e identidade local, deixar claros os limites do protótipo e manter simples o acesso por celular, teclado, leitor de tela e voz.

## Público e necessidades

- **Visitante de primeira viagem:** precisa entender rapidamente o que o assistente pode fazer e como consultar a rota e o dia de uma embarcação.
- **Morador:** pode querer uma confirmação objetiva ou continuar uma pergunta já iniciada sem repetir todo o contexto.
- **Comerciante:** pode procurar informações gerais sobre divulgação de serviços; o protótipo não deve sugerir que há um diretório local validado quando não há.
- **Pessoa com baixa familiaridade digital ou necessidade de acessibilidade:** precisa de instruções claras, controles identificados e alternativa textual à voz.

## Jornada principal

1. A pessoa abre o GuaranáBot e encontra uma saudação, o escopo em linguagem simples e exemplos de perguntas.
2. Escolhe uma sugestão ou escreve/fala uma pergunta.
3. O assistente pergunta somente pelos dados necessários. Para barco, confirma rota e dia; para roteiro, duração da estadia.
4. A pessoa recebe a resposta em uma mensagem legível, com ressalvas ou contato para confirmação quando necessário.
5. Pode continuar a conversa, corrigir o pedido ou iniciar uma nova conversa.

**Emergências:** os números nacionais documentados devem aparecer sem etapas de esclarecimento que atrasem a orientação. O protótipo não substitui serviços de emergência.

## Estrutura da interface

### Tela de conversa

- **Identidade:** marca GuaranáBot, indicação de Maués e estado textual de disponibilidade do protótipo.
- **Boas-vindas:** explica em uma frase a utilidade do guia e oferece atalhos para transporte, roteiro, cultura e emergência.
- **Histórico:** diferencia visualmente mensagens da pessoa e do assistente; preserva a sequência durante a sessão aberta.
- **Compositor:** campo de texto, enviar, microfone opcional e controle de leitura em voz alta. O texto permanece disponível quando voz não funciona.
- **Nova conversa:** reinicia o estado local e oferece um início limpo.
- **Contexto e privacidade:** informa que a tabela é uma referência validada, não uma consulta ao vivo, e que o protótipo não grava nem salva conversas.

### Área “Montar projeto”

O protótipo também apresenta uma área de formulário para gerar a proposta da Etapa 1. Ela é uma ferramenta de apoio ao estudante e não faz parte do fluxo do visitante que consulta o guia. O formulário informa os dados pedidos, apresenta uma prévia e oferece baixar o Markdown; o preenchimento permanece local na página.

## Tom e mensagens de interface

- Usar português brasileiro simples, frases curtas e tom acolhedor, sem imitar sotaques.
- Explicar erros com o próximo passo possível: “Não entendi bem. Posso ajudar com horários de barcos, roteiros e informações documentadas sobre Maués. O que você gostaria de saber?”
- Diferenciar dado disponível de sugestão preliminar e de informação que precisa de confirmação.
- Evitar falsos estados de processamento, disponibilidade ou transferência. O assistente só deve dizer que uma ação ocorreu quando ela realmente ocorreu.
- Informar indisponibilidade de voz e permitir continuar digitando.

## Direção visual e componentes

- **Paleta:** verde profundo para identidade e ações principais; tons de folha para apoio; vermelho do fruto para destaques pontuais; creme para superfícies; tons de rio em ilustrações e detalhes.
- **Elementos gráficos:** ilustração botânica de guaraná e água. Não usar grafismos, objetos cerimoniais ou imagens comunitárias sem autorização.
- **Hierarquia:** título de boas-vindas, exemplos de pergunta, histórico e campo de mensagem em ordem clara; texto de apoio deve ter contraste suficiente e tamanho confortável.
- **Componentes:** cabeçalho do assistente, abas de contexto, cartões de sugestão, balões de mensagem, compositor, controles de voz, avisos e formulário de proposta.
- **Estados:** primeira visita, conversa com mensagens, resposta em elaboração, erro/fallback, microfone ouvindo, voz indisponível, resposta lida em voz alta e formulário com prévia gerada.

## Responsividade e acessibilidade

- Em telas pequenas, priorizar o histórico e o campo de mensagem, permitir rolagem sem cortes e empilhar os atalhos.
- Manter navegação por teclado, foco visível e nomes acessíveis nos botões de ícone.
- Anunciar novas mensagens e estado da voz para tecnologias assistivas sem mover o foco indevidamente.
- Não depender apenas de cor ou ícone para indicar estado; complementar com texto e rótulos.
- Respeitar a preferência do sistema por movimento reduzido e evitar animações que atrapalhem a leitura.
- Dar alvos de toque confortáveis e texto legível em celular, sem diminuir a interface para caber no cabeçalho.
- Manter alternativa textual para comandos de voz e não exigir microfone para usar o assistente.

## Protótipo e validação

A interface navegável atual está implementada em `index.html`, `styles.css` e `app.js`. Ela serve como protótipo visual e funcional em código, com comportamentos locais por regras. O protótipo visual também está disponível como [arquivo editável no Figma](https://www.figma.com/design/uqFsRHxOeVVu34kUcPyzUq), na página “01 — Telas”.

O arquivo contém telas de boas-vindas e resposta de transporte em desktop e celular. O atalho “Barco Manaus → Maués” navega à tela de resposta correspondente nos dois formatos. Os elementos foram montados em camadas editáveis. A família tipográfica usada no Figma é Inter, por ser a opção disponível no arquivo; a interface em código continua usando a pilha de fontes do sistema definida em `styles.css`.

Antes de avançar, revisar o protótipo com tarefas curtas:

1. Encontrar a embarcação para uma rota e um dia específicos.
2. Pedir um roteiro para dois dias e entender que ele é preliminar.
3. Perguntar por hospedagem sem receber estabelecimentos inventados.
4. Acionar uma consulta de emergência e encontrar rapidamente os números documentados.
5. Continuar somente por texto quando a voz não estiver disponível.
6. Usar as telas por teclado e em uma largura de celular.

Anotar onde as pessoas hesitam, se reconhecem o que é clicável, se entendem as ressalvas e se conseguem corrigir o pedido sem reiniciar a conversa. Corrigir problemas de leitura, foco, toque e compreensão antes de transformar o protótipo em site público.

