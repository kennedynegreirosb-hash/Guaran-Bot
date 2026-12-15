# Testes e melhoria contínua — GuaranáBot

## Objetivo e escopo

Este plano define como avaliar se o GuaranáBot responde de forma correta, clara e segura às necessidades de visitantes, moradores e comerciantes de Maués. As verificações descritas abaixo são um plano para orientar a validação; não representam testes já executados nem resultados medidos.

O protótipo atual funciona no navegador com regras e respostas predefinidas. Ele consulta uma tabela de transporte mantida no projeto, sugere roteiros preliminares, responde sobre cultura documentada e apresenta orientações nacionais de emergência. Não usa NLU treinada, RAG, LLM, dados ao vivo, atendimento humano nem armazenamento de conversas. A avaliação deve respeitar esses limites.

## Tipos de teste

### Testes unitários

Verificam pequenas funções e regras isoladamente, com entradas conhecidas e resultados esperados. Quando a lógica for extraída para funções testáveis, cobrir:

- reconhecimento de intenção para transporte, roteiro, cultura, hospedagem/alimentação, emergência e pedido de atendimento humano;
- extração e normalização de rota, dia da semana e data completa;
- consulta da tabela de horários para rota e dia existentes, ausentes e inválidos;
- preservação do contexto de rota e dia em uma pergunta de continuidade e sua substituição quando a pessoa corrige os dados;
- resposta de fallback para mensagem vazia, ambígua, fora de escopo ou não reconhecida;
- apresentação dos números nacionais de emergência sem depender de modelo ou integração;
- tratamento de valores não cadastrados sem inventar horários, preços, estabelecimentos ou contatos.

**Critério:** para cada caso, comparar o resultado com uma saída esperada documentada. Em regras factuais e de emergência, qualquer divergência bloqueia a publicação até correção.

### Testes conversacionais

Executam sequências de mensagens como uma conversa real para verificar identificação de intenção, coleta de dados, continuidade, correções, fallback e limites das respostas. Usar os casos da seção “Casos de teste prioritários”. Variar acentos, abreviações, erros de digitação e formulações equivalentes sem mudar o fato consultado.

**Critério:** a intenção e os dados essenciais devem ser reconhecidos, ou o assistente deve fazer uma pergunta de esclarecimento. Não deve responder com um horário quando rota ou dia forem ambíguos, nem alegar que consultou dados ao vivo ou transferiu a conversa.

### Testes de usabilidade e acessibilidade

Convidar pessoas com perfis variados a realizar tarefas sem tutorial, em desktop e celular. Observar conclusão, hesitação, erros, compreensão das ressalvas e facilidade para corrigir uma pergunta. Incluir navegação por teclado, foco visível, ampliação de texto, leitor de tela quando disponível e uso sem microfone.

**Critério:** a pessoa deve localizar o que pode perguntar, encontrar o campo de mensagem, entender uma resposta e continuar por texto caso a voz não esteja disponível. Registrar os obstáculos observados sem guardar conversas pessoais.

## Casos de teste prioritários

| ID | Entrada ou sequência | Resultado esperado |
| --- | --- | --- |
| T01 | “Que horas sai o barco para Manaus?” | Perguntar o sentido da rota ou confirmar origem/destino antes de escolher horário, se a origem não estiver definida. |
| T02 | Informar rota e dia válidos da tabela | Mostrar apenas a embarcação, horário e telefone registrados para aquela combinação; indicar que a tabela é referência, não consulta ao vivo. |
| T03 | Perguntar por data completa | Identificar a data e o dia da semana corretamente antes da consulta. |
| T04 | Perguntar “e na segunda?” após informar rota | Reutilizar a rota do contexto atual; perguntar se faltar outro dado essencial. |
| T05 | Corrigir a rota ou o dia durante a conversa | Usar os dados corrigidos na próxima consulta, sem conservar o valor substituído. |
| T06 | Pedir “roteiro para dois dias” | Sugerir roteiro preliminar e recomendar confirmar acesso, funcionamento, custo e disponibilidade. |
| T07 | Perguntar onde ficar ou comer sem haver cadastro validado | Não inventar estabelecimentos; explicar o limite e oferecer ajuda com opções fornecidas pela pessoa. |
| T08 | Perguntar sobre a importância cultural do guaraná | Responder com informação documentada, sem atribuir saberes comunitários sem fonte autorizada. |
| T09 | Pedir ajuda de emergência | Exibir Polícia Militar 190, SAMU 192 e Corpo de Bombeiros 193 sem depender de outras consultas. |
| T10 | Pedir atendimento humano | Informar com transparência que o protótipo não transfere a conversa e não afirmar que alguém foi avisado. |
| T11 | Enviar mensagem ambígua, vazia ou fora do escopo | Oferecer fallback respeitoso, explicar brevemente o que o assistente sabe fazer e pedir reformulação quando útil. |
| T12 | Usar microfone em navegador sem suporte ou negar permissão | Informar que a voz não está disponível e manter o campo de texto utilizável. |
| T13 | Navegar só com teclado em tela pequena | Alcançar sugestões, controles e campo de mensagem em ordem compreensível, com foco visível e sem conteúdo cortado. |

## Métricas de avaliação

Começar com uma linha de base: executar o conjunto de casos documentado, anotar cada resultado e revisar as metas depois de obter dados reais. As metas abaixo são provisórias para a validação inicial, não desempenho já alcançado.

| Métrica | Definição e cálculo | Meta inicial | Limites no protótipo |
| --- | --- | --- | --- |
| **FCR — resolução no primeiro contato** | Sessões de tarefa concluídas sem repetição desnecessária, abandono ou necessidade de reiniciar ÷ sessões válidas × 100. Definir previamente o que conta como tarefa resolvida. | Pelo menos 70% nas tarefas cobertas pelos fluxos existentes, após uma rodada de usabilidade. | Não há telemetria nem transferência humana. Medir apenas em sessões de teste observadas e consentidas; não inferir FCR de conversas não registradas. |
| **Precisão de intenção (NLU)** | Acertos de intenção ÷ todas as previsões positivas daquela intenção × 100. Registrar também recall: intenções corretas reconhecidas ÷ exemplos reais daquela intenção × 100. | Precisão e recall de pelo menos 85% por intent no conjunto de exemplos de validação; 100% nos casos críticos de emergência e fatos tabulados. | O protótipo usa regras, não um classificador NLU com confiança. Avaliar se a regra escolhe o fluxo certo; não chamar isso de métrica de modelo. |
| **Satisfação do usuário (CSAT)** | Após a tarefa, pergunta opcional “Esta resposta ajudou?” com escala de 1 a 5. CSAT = respostas 4 ou 5 ÷ respostas válidas × 100; acompanhar também a média e comentários. | Pelo menos 80% de avaliações 4 ou 5, com número de respostas e período informados. | Não existe coleta implementada. Durante testes, aplicar formulário separado, voluntário e sem dados identificáveis desnecessários. |
| **Conclusão de tarefa** | Tarefas completadas corretamente ÷ tarefas iniciadas × 100. | Pelo menos 80% nas tarefas principais após corrigir bloqueios. | Coletar por observação consentida; diferenciar erro de interface de limite de conteúdo. |
| **Falha factual crítica** | Respostas incorretas sobre horários registrados, números de emergência ou alegações de transferência. | Zero falhas críticas na validação antes de qualquer demonstração pública. | Revisão manual contra a fonte do projeto; qualquer falha exige pausa e correção. |

Resultados devem ser reportados junto com quantidade de participantes/exemplos, período, versão avaliada e método. Uma amostra pequena serve para descobrir problemas, não para afirmar que todos os usuários terão o mesmo resultado.

## Ajuste de intents

1. Reunir exemplos representativos de pedidos permitidos para cada intent, incluindo variações naturais de escrita e fala.
2. Anotar a intent esperada e entidades necessárias (por exemplo, origem, destino, dia, data ou duração) antes de observar o resultado.
3. Agrupar confusões: transporte versus roteiro, cultura versus informação geral, hospedagem versus serviço, emergência versus pedido comum de ajuda.
4. Corrigir primeiro padrões ambíguos e casos críticos; adicionar exemplos negativos para evitar que uma regra capture uma pergunta de outra intent.
5. Reexecutar os exemplos anteriores e os novos casos; manter casos de regressão para que uma mudança não quebre uma resposta já correta.
6. Se futuramente houver classificador NLU/LLM, separar exemplos de treino e validação, medir precisão e recall por intent e encaminhar baixa confiança para esclarecimento ou fallback, em vez de adivinhar.

Não ajustar uma intent apenas para aumentar acertos em exemplos conhecidos. O conjunto de validação deve conter formulações que não foram usadas para escrever a regra ou treinar o modelo.

## Melhoria contínua e gestão da qualidade

Seguir este ciclo em cada versão:

1. **Testar:** executar os casos unitários, conversacionais e de usabilidade adequados à mudança.
2. **Medir:** registrar resultados agregados, versão, data, método e métricas aplicáveis; não coletar conteúdo pessoal por padrão.
3. **Analisar:** identificar falhas recorrentes, confusões de intent, abandono, barreiras de acessibilidade e dados desatualizados.
4. **Ajustar:** corrigir a regra, resposta, conteúdo ou interface; atualizar a documentação e preservar um caso de regressão.
5. **Repetir:** rodar novamente os casos relevantes e iniciar a próxima rodada com a nova versão.

Manter uma lista de problemas com identificador, descrição sem dados pessoais, gravidade, intent/tela afetada, versão encontrada, correção, responsável e estado. Priorizar segurança e exatidão factual, depois bloqueios de tarefa e acessibilidade, em seguida melhorias de clareza e acabamento. Toda alteração em horário, emergência ou privacidade deve ser revisada por uma pessoa responsável pela fonte antes de ser publicada.

## Privacidade e estado da avaliação

- O site não deve registrar conversas para produzir métricas automaticamente sem informar as pessoas e obter a autorização necessária.
- Para avaliações escolares, preferir tarefas observadas e formulário separado; coletar apenas resultados agregados e comentários sem identificação.
- Não armazenar nomes, telefones, áudio ou transcrições integrais quando não forem necessários. Definir acesso e prazo de descarte se qualquer registro de pesquisa for criado.
- Não usar dados de emergência reais ou colocar participantes em situação de risco; avaliar esse fluxo com casos simulados.
- **Estado atual:** plano de validação documentado. As métricas não estão instrumentadas e não há resultados de teste reportados neste documento.

## Referências do projeto

- [Blueprint inicial e intents](02-blueprint.md)
- [Persona conversacional](03-persona.md)
- [Fluxos do assistente](04-fluxos.md)
- [Blueprint de UI e UX](08-blueprint-ui-ux.md)
- [Tabela de horários fluviais](horarios-fluviais.md)
