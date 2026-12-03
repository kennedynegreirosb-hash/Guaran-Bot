# Requisitos do assistente

**Projeto:** GuaranáBot — Guia Turístico e Logístico de Maués  
**Autor:** Kennedy Brandão

## Problema e público-alvo

Informações sobre transporte fluvial, turismo e serviços de Maués (AM) estão espalhadas entre grupos de mensagens, panfletos e atendimentos presenciais. Isso dificulta encontrar dados confiáveis e pode causar desencontros de horários.

O assistente atende turistas, moradores que precisam consultar o transporte fluvial e comerciantes locais que desejam divulgar serviços básicos. Seu objetivo é centralizar respostas a dúvidas frequentes, ajudar a planejar roteiros preliminares e orientar a confirmação de informações variáveis.

## Requisitos funcionais

- **RF01 — Consultar transporte fluvial:** responder sobre as rotas Maués–Manaus e Manaus–Maués conforme o dia da semana, consultando a tabela validada em `horarios-fluviais.md`.
- **RF02 — Informar detalhes da partida:** apresentar embarcação, horário e telefone de informação disponíveis na tabela, sem inventar dados ausentes.
- **RF03 — Entender o contexto da consulta:** aceitar dia da semana ou data completa e manter rota e dia durante a conversa para responder perguntas de continuidade.
- **RF04 — Sugerir roteiro turístico:** perguntar duração da estadia e preferências quando necessário, e sugerir um roteiro preliminar com as atrações documentadas.
- **RF05 — Orientar sobre alimentação e hospedagem:** usar um cadastro local autorizado quando disponível; enquanto não houver cadastro, não inventar estabelecimentos e permitir comparar opções fornecidas pelo usuário.
- **RF06 — Responder sobre cultura local:** fornecer informações documentadas sobre o guaraná em Maués e encaminhar detalhes de eventos ou conhecimentos comunitários a fontes autorizadas.
- **RF07 — Orientar em emergências:** apresentar os números nacionais confirmados — Polícia Militar 190, SAMU 192 e Bombeiros 193 — sem alegar que há contatos locais cadastrados.
- **RF08 — Informar limites e atendimento humano:** explicar quando não encontrou uma resposta e indicar a confirmação local ou atendimento humano disponível; a transferência automática ainda não faz parte do protótipo.
- **RF09 — Receber perguntas por texto e voz:** aceitar texto e, em navegadores compatíveis, fala em português do Brasil após ação do usuário para ativar o microfone.
- **RF10 — Ler respostas em voz alta:** permitir que o usuário ative a leitura falada das respostas, conforme os recursos de voz do dispositivo.

## Requisitos não funcionais

- **RNF01 — Clareza:** responder em português do Brasil, com linguagem acolhedora, direta e compreensível para moradores e visitantes.
- **RNF02 — Confiabilidade:** usar informações documentadas e validadas; indicar fonte ou necessidade de confirmação quando aplicável.
- **RNF03 — Privacidade:** não solicitar dados pessoais desnecessários nem gravar ou salvar áudio no protótipo.
- **RNF04 — Compatibilidade:** funcionar como protótipo local em navegador atualizado; reconhecimento de voz depende da compatibilidade do navegador.
- **RNF05 — Segurança da informação:** não apresentar como atual informação variável sem fonte, responsável e data de validade verificados.
- **RNF06 — Transparência:** deixar claro quando uma sugestão é preliminar e quando um dado, serviço ou integração ainda não está disponível.

## Prioridades (MoSCoW)

| Prioridade | Requisitos |
| --- | --- |
| **Must have** | RF01, RF02, RF03, RF08; RNF01, RNF02 e RNF06. Consulta de horários deve respeitar a tabela validada e não preencher lacunas por suposição. |
| **Should have** | RF04, RF06, RF07; RNF03 e RNF05. Oferecer roteiros preliminares e informações culturais e de emergência documentadas. |
| **Could have** | RF09 e RF10; RF05 quando existir cadastro local autorizado. Melhorias de voz e consulta a diretórios dependem de recursos ou dados disponíveis. |
| **Won’t have agora** | Integração com horários ao vivo, RAG, transferência automática para atendente, reserva ou compra de serviços e catálogo local não validado. |

## Escopo: dentro e fora

**Dentro do escopo:** protótipo conversacional local; consultas às rotas e horários presentes na tabela validada; perguntas sobre turismo e cultura com respostas documentadas; orientação com números nacionais de emergência; respostas por texto e recursos opcionais de voz; indicação clara de limitações e necessidade de confirmação.

**Fora do escopo nesta etapa:** horários em tempo real ou atualização automática; integração com Dify, Botpress ou RAG; reservas, pagamentos e divulgação de disponibilidade; catálogo de hospedagem, alimentação e contatos locais ainda não verificados; atendimento humano transferido automaticamente.

## Limitações

- O protótipo atual é offline e baseado em regras e respostas predefinidas; não está conectado a RAG, serviços ao vivo ou diretórios locais.
- A tabela de barcos foi validada pelo autor do projeto e considerada estável; dúvidas adicionais podem ser direcionadas aos telefones listados nela.
- Ainda faltam cadastros verificados de atrações, estabelecimentos e contatos diretos de serviços locais. Funcionamento, preços e disponibilidade de atrações precisam ser confirmados.
- Reconhecimento de fala e leitura em voz alta dependem do navegador e do dispositivo. A transferência para uma pessoa ainda não está implementada.

## Critérios de sucesso

- Para uma rota e um dia existentes na tabela, o assistente retorna os dados correspondentes sem trocar o sentido da viagem nem inventar horário, embarcação ou telefone.
- Quando a tabela não contém a informação pedida, o assistente explica que não encontrou o dado e orienta a confirmação pelos canais disponíveis.
- O assistente identifica quando precisa perguntar a duração da estadia antes de sugerir um roteiro preliminar.
- O assistente não inventa estabelecimentos, preços, disponibilidade de atrações ou contatos locais ausentes da documentação.
- Em perguntas de emergência, apresenta corretamente 190, 192 e 193 e não sugere contatos locais não verificados.
- Em testes com perguntas de turistas, moradores e comerciantes, as respostas permanecem claras, respeitam os limites documentados e permitem que a pessoa corrija ou esclareça a solicitação.
