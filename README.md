# GuaranáBot — Guia Turístico e Logístico de Maués

Protótipo de assistente conversacional para visitantes, moradores e comerciantes de Maués (AM), elaborado a partir da Aula 01 de Planejamento de Assistentes em IA.

## Abrir

Abra `index.html` em um navegador atualizado. O protótipo roda localmente e não precisa de conta ou chave de API.

## O que o protótipo faz

- Reconhece intents iniciais de transporte fluvial, roteiro turístico, hospedagem/alimentação, emergência e atendimento humano.
- Consulta a tabela transcrita da imagem enviada para os trechos Maués–Manaus e Manaus–Maués, por dia da semana.
- Sugere roteiros preliminares com os lugares citados na proposta e pergunta a duração da estadia.
- Evita inventar horários de embarcação, nomes de estabelecimentos, preços ou contatos locais que ainda não foram verificados.
- Apresenta números nacionais de emergência: Polícia Militar 190, SAMU 192 e Corpo de Bombeiros 193.
- Gera e baixa `docs/01-problema.md` preenchido; a dupla precisa completar apenas os nomes.

## Limites atuais

Este é um protótipo offline baseado em regras e respostas predefinidas. **Ainda não usa RAG nem está conectado a dados ao vivo.** A tabela de barcos foi transcrita da imagem fornecida; ela não mostra data de vigência, portanto confirme partidas e telefones com as embarcações antes de viajar. Disponibilidade de atrações, preços, estabelecimentos e contatos de unidades locais também precisam ser verificados. Os números nacionais de emergência têm fonte oficial listada em `docs/02-blueprint.md`.

O formulário só mantém os campos na página aberta. Ele não envia nem salva os dados automaticamente; use o botão de download para guardar a proposta.

## Entregáveis

- `docs/01-problema.md` — proposta da Etapa 1, na estrutura solicitada.
- `docs/02-blueprint.md` — persona, intents, fluxo, fontes necessárias, plataforma e cuidados para o Desafio 01.
- `docs/horarios-fluviais.md` — tabela transcrita e observação sobre a validade não informada.

## Próximas etapas

1. Preencher os nomes da dupla em `docs/01-problema.md` para a entrega do Desafio 01 em 07/12/2026.
2. Obter e validar documentos locais de transporte, atrações, hospedagem, alimentação e serviços.
3. Escolher Dify ou Botpress com a turma e montar a base RAG somente com fontes atuais.
4. Testar o fallback e a passagem para atendimento humano.
5. Criar o repositório da dupla (por exemplo, `assistente-ia-maues`), adicionar o professor como colaborador e publicar a documentação conforme a orientação da disciplina.
