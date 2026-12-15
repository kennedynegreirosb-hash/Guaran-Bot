# GuaranáBot — Guia Turístico e Logístico de Maués

Protótipo de assistente conversacional para visitantes, moradores e comerciantes de Maués (AM), elaborado a partir da Aula 01 de Planejamento de Assistentes em IA.

## Abrir

Abra `index.html` em um navegador atualizado. O protótipo roda localmente e não precisa de conta ou chave de API.

## O que o protótipo faz

- Reconhece intents iniciais de transporte fluvial, roteiro turístico, hospedagem/alimentação, emergência e atendimento humano.
- Responde sobre a importância cultural do guaraná em Maués com referência à legislação estadual.
- Recebe perguntas por voz em português do Brasil nos navegadores compatíveis e pode ler as respostas em voz alta.
- Consulta a tabela validada pelo estudante para os trechos Maués–Manaus e Manaus–Maués, por dia da semana.
- Reconhece perguntas escritas como “segunda vou viajar de Manaus para Maués” e mantém rota e dia durante a conversa para entender perguntas seguintes.
- Aceita uma data completa (dia, mês e ano) e identifica o dia da semana da partida.
- Sugere roteiros preliminares com os lugares citados na proposta e pergunta a duração da estadia.
- Evita inventar horários de embarcação, nomes de estabelecimentos, preços ou contatos locais que ainda não foram verificados.
- Apresenta números nacionais de emergência: Polícia Militar 190, SAMU 192 e Corpo de Bombeiros 193.
- Gera e baixa `docs/01-problema.md` preenchido com o nome do estudante.

## Limites atuais

Este é um protótipo offline baseado em regras e respostas predefinidas. **Ainda não usa RAG nem está conectado a dados ao vivo.** O estudante confirmou que a tabela de barcos é válida e não muda; os telefones nela servem para informações adicionais. Disponibilidade de atrações, preços, estabelecimentos e contatos de unidades locais ainda precisam ser verificados. Os números nacionais de emergência têm fonte oficial listada em `docs/02-blueprint.md`.

O formulário só mantém os campos na página aberta. Ele não envia nem salva os dados automaticamente; use o botão de download para guardar a proposta.

## Voz

Toque no microfone para falar a pergunta; o navegador solicitará permissão de microfone nesse momento. Ative o botão de alto-falante para ouvir as respostas em português. A leitura prefere uma voz feminina em português do Brasil e prioriza vozes marcadas como naturais pelo navegador, com ritmo levemente mais calmo. A voz disponível depende das opções do navegador e do dispositivo. O reconhecimento depende dos recursos do navegador e pode usar o serviço de voz dele; o protótipo não grava nem salva áudio. Se o navegador não oferecer reconhecimento de fala, digite a pergunta normalmente.

## Entregáveis

- `docs/01-problema.md` — proposta da Etapa 1, na estrutura solicitada.
- `docs/02-blueprint.md` — persona, intents, fluxo, fontes necessárias, plataforma e cuidados para o Desafio 01.
- `docs/08-blueprint-ui-ux.md` — jornada, estrutura da interface, mensagens, acessibilidade e validação do protótipo.
- `docs/09-testes-e-qualidade.md` — plano de testes, métricas de avaliação, ajuste de intents e melhoria contínua.
- [Protótipo visual editável no Figma](https://www.figma.com/design/uqFsRHxOeVVu34kUcPyzUq) — telas desktop e celular com navegação para a resposta de transporte.
- `docs/horarios-fluviais.md` — tabela de embarcações validada pelo estudante.
- `docs/referencias-culturais.md` — referência oficial e princípios visuais respeitosos.

## Identidade visual

A interface combina tons de folha, fruto, polpa, semente e rio em uma ilustração botânica própria. Ela evita usar grafismos ou imagens cerimoniais sem autorização.

## Próximas etapas

1. Revisar a proposta individual em `docs/01-problema.md` para a entrega do Desafio 01 em 07/12/2026.
2. Obter e validar documentos locais de transporte, atrações, hospedagem, alimentação e serviços.
3. Escolher Dify ou Botpress com a turma e montar a base RAG somente com fontes atuais.
4. Testar o fallback e a passagem para atendimento humano.
5. Manter a documentação do projeto no repositório GitHub e compartilhar com o professor conforme a orientação da disciplina.
