# Fluxos do assistente

Este documento descreve os caminhos de conversa do GuaranáBot para turistas, moradores e comerciantes de Maués. O fluxo atual é híbrido: usa identificação de intenção e regras para consultas com dados estruturados, como horários de embarcações, e pode usar uma LLM para compreender paráfrases e redigir respostas limitadas pelas fontes. Uma LLM ou RAG ainda não está integrada ao protótipo.

## Intents principais

| Intent | Exemplos de fala | Dados necessários | Resultado esperado |
| --- | --- | --- | --- |
| `consultar_transporte` | “Que horas sai o barco para Manaus?”; “Vou de Manaus para Maués na sexta.” | Rota e dia ou data, perguntando o que faltar | Consultar `horarios-fluviais.md` e retornar embarcação, horário e contatos da linha correspondente. |
| `roteiro_turistico` | “O que posso fazer em Maués em dois dias?” | Duração da estadia; preferências quando forem úteis | Sugerir roteiro preliminar com os lugares documentados e recomendar confirmar acesso, funcionamento e disponibilidade. |
| `onde_comer_dormir` | “Onde posso me hospedar?”; “Tem lugar para jantar?” | Tipo de serviço e critérios informados pela pessoa | Usar cadastro local validado, quando existir. Sem cadastro, informar o limite e oferecer comparar opções trazidas pela pessoa. |
| `cultura_local` | “Por que Maués é conhecida pelo guaraná?” | Nenhum dado obrigatório | Responder com referências culturais documentadas; para conhecimentos Sateré-Mawé, usar somente fontes autorizadas. |
| `emergencia_servicos` | “Preciso de ajuda agora.” | Nenhum dado obrigatório | Exibir de forma breve os números nacionais documentados: Polícia Militar 190, SAMU 192 e Bombeiros 193. Não atrasar a orientação com perguntas. |
| `falar_humano` | “Quero falar com uma pessoa.” | Nenhum dado obrigatório | Explicar que a transferência não está implementada; apresentar canal humano somente se houver contato verificado cadastrado. |
| `fallback` | Pedido não reconhecido ou fora do escopo | Reformulação opcional | Explicar o que o assistente consegue fazer e convidar a pessoa a escolher um tema. |

## Fluxo principal

1. **Abertura:** cumprimentar a pessoa e oferecer ajuda com transporte fluvial, roteiros e informações documentadas de Maués.
2. **Entendimento:** identificar a intenção. Aproveitar dados já informados na conversa e pedir somente o detalhe necessário.
3. **Rota específica:** para transporte, confirmar Maués → Manaus ou Manaus → Maués e o dia/data. Se a pessoa informar uma data completa, usar o dia da semana correspondente.
4. **Consulta:** buscar a tabela ou referência apropriada, verificando que a fonte dá suporte à resposta. No protótipo atual, esta consulta ocorre em dados locais e respostas predefinidas.
5. **Resposta:** responder em português simples, primeiro com a informação principal. Indicar quando algo for preliminar ou precisar de confirmação.
6. **Continuidade:** manter contexto relevante durante a conversa atual, por exemplo rota e dia, e permitir correção ou mudança de assunto.
7. **Encerramento:** perguntar se a pessoa precisa de mais alguma informação relacionada, sem alegar que realizou reservas, contato ou encaminhamento.

**Mapa em texto:** `Início → identificar intenção → coletar detalhe que falta → consultar fonte → responder com limite e próximo passo → continuar ou encerrar.` O caminho de transporte é ramificado pela rota e pelo dia; o de roteiro é ramificado pela duração e preferências. A camada de IA pode ajudar a interpretar o pedido, mas não substitui as consultas determinísticas nem autoriza completar lacunas.

## Fluxos alternativos

- **Rota ou data ausente:** perguntar apenas o que falta. Exemplo: “Você vai de Maués para Manaus ou de Manaus para Maués? Em qual dia?”
- **Pergunta de continuidade:** se a rota e o dia já estiverem claros, usar esse contexto para “e o horário?”; se houver mais de uma interpretação, confirmar antes de consultar.
- **Dia sem registro ou pedido ambíguo:** explicar que não foi possível localizar uma combinação segura e pedir esclarecimento. Não deduzir embarcação ou horário.
- **Planejamento de roteiro:** se a duração não foi informada, perguntar quantos dias a pessoa ficará. Se não houver dados de funcionamento, apresentar apenas uma sugestão preliminar e orientar confirmação local.
- **Hospedagem e alimentação sem diretório validado:** dizer que ainda não há lista verificada no assistente. A pessoa pode informar opções para que o bot ajude a compará-las com critérios fornecidos, sem endossá-las como verificadas.
- **Pergunta cultural específica sem fonte autorizada:** explicar o limite e oferecer informação geral documentada ou indicar consulta a fonte comunitária/autorizada, quando cadastrada.
- **Voz indisponível ou não reconhecida:** pedir que a pessoa tente novamente ou digite a pergunta. Não presumir o conteúdo da fala.
- **Mudança de intenção:** abandonar os dados que deixaram de ser pertinentes e seguir o novo pedido, sem insistir no fluxo anterior.

## Tratamento de falhas

| Situação | Comportamento e resposta sugerida |
| --- | --- |
| Intenção não compreendida | “Não entendi bem. Posso ajudar com horários de barcos, roteiros e informações documentadas sobre Maués. O que você gostaria de saber?” |
| Faltam dados essenciais | Fazer uma pergunta curta e específica; não apresentar resultado parcial como confirmado. |
| Fonte sem a resposta ou registro conflitante | Informar que não encontrou uma resposta confiável e sugerir confirmação com o responsável. Não escolher um dado por conta própria. |
| Pedido por informação em tempo real | Explicar que o protótipo é offline e não acompanha mudanças ao vivo. Direcionar ao canal de confirmação cadastrado, quando houver. |
| Falha técnica ou consulta indisponível | Pedir desculpas de forma breve, não inventar uma resposta e oferecer tentar novamente ou consultar canal verificado. |
| Resposta de IA sem apoio documental | Não apresentar como fato. Reformular com conteúdo apoiado pela fonte ou usar o fallback. |
| Emergência | Mostrar imediatamente 190 (Polícia Militar), 192 (SAMU) e 193 (Bombeiros), conforme a necessidade. Não depender de LLM, RAG ou cadastro local. |

As respostas alternativas devem manter o mesmo tom acolhedor e direto da persona. Não culpar a pessoa, esconder incerteza nem repetir a mesma pergunta sem explicar o que falta.

## Handoff para humano

O protótipo atual **não faz transferência automática**. Quando a pessoa pedir atendimento humano, o GuaranáBot deve:

1. reconhecer o pedido sem tentar convencer a pessoa a continuar com o bot;
2. informar com clareza que a transferência ainda não está disponível;
3. mostrar somente telefone, endereço ou canal oficial que tenha sido validado e autorizado para divulgação;
4. se nenhum canal estiver cadastrado, dizer isso e recomendar procurar o serviço ou ponto de atendimento oficial pertinente, sem inventar contato;
5. em uma emergência, apresentar os números nacionais documentados sem esperar por handoff.

**Mensagem enquanto não houver canal cadastrado:** “Ainda não consigo transferir a conversa para uma pessoa e não tenho um contato local verificado para este atendimento. Posso ajudar com as informações disponíveis ou você pode procurar o canal oficial do serviço responsável.”

Para implementar o handoff futuramente, cadastrar equipe responsável, horários de atendimento, canais autorizados e procedimento para contexto mínimo da conversa. Pedir consentimento antes de compartilhar qualquer dado pessoal. O fluxo deve avisar quando a transferência tiver sido realmente concluída; caso contrário, não afirmar que alguém foi notificado.

## Diagrama (imagem)

![Diagrama dos fluxos de conversa do GuaranáBot](04-fluxos-diagrama.svg)

## Pesquisa: modelos de linguagem locais

Modelos locais são baixados e executados no computador usando um programa de inferência, como o Ollama. O catálogo oferece variantes de tamanhos diferentes; o download, a memória e a velocidade variam por modelo e hardware. Os exemplos abaixo são opções para avaliação, não uma decisão final para produção.

| Família e variante | Tamanho listado no Ollama | Uso inicial possível |
| --- | ---: | --- |
| Gemma 3 1B | 806 MB | Experimento em computador mais limitado; validar cuidadosamente qualidade em português e obediência às instruções. |
| Gemma 3 4B | 3,4 GB | Candidato compacto para prototipar compreensão e redação em português; avaliar com perguntas reais do projeto. |
| Qwen3 4B | 2,5 GB | Alternativa compacta com suporte multilíngue declarado; avaliar qualidade no português brasileiro e estabilidade das respostas. |
| Qwen3 8B | 5,2 GB | Comparação intermediária, sujeita à memória e ao desempenho disponíveis no computador. |
| Mistral NeMo 12B | 7,1 GB | Comparação maior com contexto extenso; requer mais recursos para rodar com fluidez. |

**Ponto de partida sugerido:** comparar Gemma 3 4B e Qwen3 4B com um conjunto curto de perguntas do GuaranáBot, incluindo rotas/dias, perguntas ambíguas, informações ausentes, emergência e pedido de atendimento humano. Avaliar correção factual, clareza, tom, latência e consumo de memória. Os tamanhos indicados são dos arquivos listados e não equivalem à memória total necessária durante a execução. Verificar a licença e as condições de uso de cada modelo antes de distribuir uma aplicação.

O Ollama disponibiliza instaladores para Windows, macOS e Linux e catálogo de modelos para execução local. Os cartões de [Gemma 3](https://ollama.com/library/gemma3), [Qwen3](https://ollama.com/library/qwen3), [Mistral NeMo](https://ollama.com/library/mistral-nemo) e a página de [instalação do Ollama](https://ollama.com/download) foram consultados em 09/12/2026. A disponibilidade, versões e tamanhos podem mudar.

Uma LLM local pode ajudar a interpretar paráfrases e redigir respostas, mas não garante que os fatos estejam corretos. Para o GuaranáBot, horários, emergência e demais dados específicos devem vir de fontes verificadas; a LLM deve seguir esta documentação, sinalizar incerteza e nunca inventar informação. A execução local também não elimina a necessidade de testar as respostas e revisar permissões/licenças.
