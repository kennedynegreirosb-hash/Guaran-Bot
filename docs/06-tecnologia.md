# Tecnologia do assistente

## Abordagem escolhida

O GuaranáBot seguirá uma abordagem **híbrida e incremental**. Para informações que exigem exatidão — especialmente horários, rotas, números de emergência e contatos — o sistema deve usar regras e dados estruturados revisados. A compreensão de linguagem natural pode evoluir com uma LLM, mas a geração de texto não será fonte de fatos nem poderá preencher dados ausentes.

Na próxima etapa, a interface continuará como aplicação web leve, executada em navegador e servida por HTTP durante o desenvolvimento. O protótipo atual usa HTML, CSS e JavaScript, com intents e respostas predefinidas; ainda não integra uma plataforma conversacional nem uma LLM.

## Plataforma e modelo

- **Plataforma inicial:** aplicação web própria, em HTML, CSS e JavaScript, preservando o protótipo existente. Essa opção mantém a entrega simples e permite desenvolver a experiência de chat sem depender de uma conta de fornecedor.
- **Modelo na versão atual:** nenhum. As intenções e respostas são tratadas por regras locais, e os horários ficam codificados no protótipo. A tabela também está documentada em `horarios-fluviais.md`.
- **Opção para experimentar geração local:** Ollama executando no computador do projeto, acessado futuramente por um pequeno backend local. Gemma 3 4B ou Qwen3 4B são candidatos para comparação inicial; seus tamanhos publicados no catálogo são aproximadamente 3,4 GB e 2,5 GB, respectivamente. Tamanho de download não equivale à memória total de execução e o desempenho depende do equipamento. [Catálogo Gemma 3](https://ollama.com/library/gemma3), [catálogo Qwen3](https://ollama.com/library/qwen3).
- **Uso da LLM, se adotada:** interpretar paráfrases, ajudar a classificar pedidos e redigir respostas apoiadas por contexto fornecido pela aplicação. Consultas de transporte e emergência permanecem determinísticas; não se delega à LLM o cálculo ou a invenção de dados.

Ollama oferece uma API local em `http://localhost:11434/api`, incluindo o endpoint de chat. A documentação informa que solicitações locais não precisam de chave de API; por isso, o servidor deve permanecer acessível apenas no próprio computador e ser chamado pelo backend, não exposto diretamente à internet. [API do Ollama](https://docs.ollama.com/api/introduction), [endpoint de chat](https://docs.ollama.com/api/chat).

## Comparação das opções

| Opção | Vantagens para este projeto | Custos e limites | Adequação agora |
| --- | --- | --- | --- |
| **Regras próprias (atual)** | Simples, previsível e funciona offline; boa para consultar uma tabela pequena e responder emergências com mensagens fixas. | Reconhece apenas padrões previstos; cresce em complexidade quando surgem muitas formas de perguntar. | **Alta para a primeira versão**, mantendo o escopo que já está funcionando. |
| **Dialogflow CX** | Organiza intents, parâmetros, estados e respostas; pode chamar webhooks para dados dinâmicos. [Fulfillment](https://docs.cloud.google.com/dialogflow/cx/docs/concept/fulfillment), [webhooks](https://docs.cloud.google.com/dialogflow/cx/docs/concept/webhook). | Exige configurar agente, projeto e serviço de webhook para lógica dinâmica; adiciona dependência de serviço externo e avaliação de custos/conta. | Útil se a turma escolher uma plataforma gerenciada e precisar de canais ou ferramentas visuais; não é necessário para o protótipo atual. |
| **Rasa** | Oferece controle sobre fluxos, ferramentas e possibilidade de execução em infraestrutura própria, conforme a edição escolhida. | Requer mais configuração e manutenção técnica. O Rasa Open Source original é hoje um projeto comunitário sem manutenção ativa da empresa; a plataforma atual evoluiu para outra oferta. Conferir licença, edição e requisitos antes da escolha. [Documentação Rasa](https://rasa.com/docs/), [posição atual sobre Rasa Open Source](https://rasa.com/blog/blog-is-rasa-a-chatbot-framework). | Boa alternativa para estudar controle e hospedagem própria, mas excede a necessidade desta etapa. |
| **Ollama + LLM local** | Permite experimentar interpretação e geração no computador, sem enviar cada pergunta a uma API de modelo hospedada. Tem interface HTTP local. [Introdução à API](https://docs.ollama.com/api/introduction). | Precisa baixar modelos e ter memória e processamento suficientes. Respostas podem conter erros; a aplicação precisa impor limites e consultar fontes confiáveis. | **Candidato para experimento posterior**, atrás de um backend local e sem substituir regras críticas. |

## Justificativa

A prioridade do GuaranáBot é fornecer informação prática correta para visitantes e moradores, especialmente em consultas de transporte. A tabela validada é pequena, e os contatos locais de serviços, os preços e a disponibilidade de atrações ainda não têm um diretório verificado. Uma LLM poderia deixar a conversa mais flexível, mas não resolve a falta de fontes e pode inventar respostas plausíveis.

Por isso, a escolha técnica é manter a aplicação web leve e os caminhos críticos determinísticos na primeira entrega. Em uma etapa separada, será possível comparar Ollama com modelos pequenos usando exemplos reais do projeto. Dialogflow CX e Rasa permanecem opções de plataforma, sem implementação ou compromisso de adoção nesta documentação.

## Canais previstos

- **Inicial:** chat textual em site responsivo, aberto em navegador atualizado.
- **Acessibilidade opcional:** entrada por voz e leitura falada, quando os recursos de fala do navegador e do dispositivo estiverem disponíveis; também deve ser possível usar somente texto.
- **Futuro, sujeito a planejamento:** integração com canal de mensagens ou atendimento humano apenas depois de selecionar fornecedor, confirmar custos, autorização e disponibilidade de dados locais.

## Riscos e como reduzir

| Risco | Como reduzir |
| --- | --- |
| A LLM inventar horário, preço, estabelecimento ou contato | Usar regras e fontes estruturadas nos intents factuais; responder “não encontrei” quando não houver registro. |
| Tabela local ficar duplicada e divergir da documentação | Manter uma fonte única de dados e indicar responsável e data de revisão; a etapa inicial de integração está descrita em `07-integrações.md`. |
| Máquina não comportar o modelo ou gerar respostas lentamente | Conferir memória e processamento antes de baixar; começar com variante pequena e medir latência no computador-alvo. |
| Dependência de fornecedor, mudança de preço ou indisponibilidade | Manter o núcleo funcional com respostas por regras e prever fallback que não exija IA. |
| Dados culturais ou informações pessoais usados sem autorização | Usar fontes autorizadas; não solicitar nem guardar dados pessoais desnecessários. |
| Resposta urgente atrasada por consulta à IA ou rede | Mostrar instruções nacionais de emergência diretamente, sem depender de modelo, webhook ou serviço externo. |
| API local ficar exposta na rede | Acessar Ollama somente por backend local, não publicar sua porta e não colocar credenciais em JavaScript entregue ao navegador. |

