# Integrações do assistente

Este plano descreve o estado real do protótipo e uma sequência futura. Os itens classificados como previstos ainda não estão implementados, salvo quando indicado explicitamente.

## Integrações previstas

| Integração | Finalidade | Situação |
| --- | --- | --- |
| Interface web ↔ fonte única de horários em JSON | Ler rota, dia, embarcação, horário e contatos da tabela validada sem manter cópias divergentes no código. | **Primeira integração proposta; pendente.** Hoje os horários estão no JavaScript e também documentados em `horarios-fluviais.md`. |
| Navegador ↔ recursos de fala | Reconhecer fala e ler respostas em voz alta em navegadores compatíveis. | Já há uso opcional das APIs de voz do navegador no protótipo; o suporte depende do dispositivo e do navegador. |
| Backend local ↔ Ollama API | Opcionalmente pedir interpretação de linguagem natural ou redação de respostas ao modelo baixado localmente. | Futuro; ainda não existe backend ou chamada a uma LLM. |
| Backend ↔ diretório local autorizado | Consultar hospedagem, alimentação, atrações e serviços, se houver uma fonte mantida e autorizada. | Futuro; nenhum diretório ou serviço externo está cadastrado. |
| Plataforma conversacional ↔ webhook de negócio | Possível uso caso a equipe escolha Dialogflow CX ou outra plataforma que precise consultar dados da aplicação. | Alternativa futura; não selecionada. Um webhook só será criado se a plataforma escolhida exigir. |
| Sistema de atendimento humano | Encaminhar a conversa a uma equipe local com canal, horário e consentimento definidos. | Futuro; não há transferência automática nem canal local verificado implementado. |

A primeira integração será local e simples: mover a tabela para um arquivo JSON versionado e fazer a aplicação carregá-lo pelo servidor web de desenvolvimento ou hospedagem. Isso reduz divergências sem depender de uma API externa. O protótipo deve ser servido por HTTP; abrir arquivos diretamente com `file://` pode impedir a leitura do JSON devido às regras do navegador.

## Primeira integração a implementar

**Interface web ↔ `data/horarios-fluviais.json`**, em uma etapa de desenvolvimento posterior. O arquivo deverá ser a representação estruturada da tabela aprovada em `horarios-fluviais.md`.

- A interface solicita o arquivo com uma requisição `GET` local.
- A aplicação seleciona a rota e o dia e mostra os dados correspondentes.
- Se a leitura falhar, usa uma mensagem de indisponibilidade e oferece os horários atualmente compilados como contingência somente se a cópia estiver marcada e revisada; idealmente, manter apenas a fonte única para evitar discrepância.
- A aplicação informa que a tabela é referência validada, não um feed ao vivo.
- Nenhuma reserva, pagamento ou alteração de horário faz parte dessa integração.

Após estabilizar essa etapa, avaliar a API local do Ollama por meio de um backend. A chamada de chat documentada é `POST http://localhost:11434/api/chat`; ela recebe o nome do modelo e o histórico em mensagens JSON. A API local não exige chave, mas isso não significa que seja seguro expor o serviço para outros computadores. [Documentação de API do Ollama](https://docs.ollama.com/api/introduction), [endpoint de chat](https://docs.ollama.com/api/chat).

## Dados enviados e recebidos

### Leitura da tabela JSON

- **Enviados:** requisição `GET` sem dados pessoais ou conteúdo de conversa.
- **Recebidos:** versão da tabela, rotas, dias da semana, embarcações, horários e contatos públicos fornecidos para a consulta.
- **Validação:** conferir campos obrigatórios e valores conhecidos; não mostrar uma linha incompleta como confirmada.

Formato ilustrativo, ainda não implementado:

```json
{
  "origem": "Maués",
  "destino": "Manaus",
  "dia": "segunda-feira",
  "embarcacao": "F/B Almirante Dinelson - I",
  "horario": "12h",
  "contatos": ["(92) 99151-7907"]
}
```

### Possível integração futura com Ollama

- **Enviados:** texto necessário para entender a solicitação e apenas o contexto documental selecionado. Não incluir nome, telefone, localização precisa ou histórico completo sem necessidade e consentimento.
- **Recebidos:** texto gerado pela LLM e metadados técnicos de resposta. A aplicação deve validar o formato e não assumir que o conteúdo é verdadeiro.
- **Fonte dos fatos:** horários, emergência e contatos devem ser inseridos pela lógica da aplicação a partir das fontes revisadas. A LLM não decide esses valores.

### Possível diretório ou webhook futuro

Enviar somente os campos necessários à consulta, por exemplo categoria de serviço ou rota/data. Receber registros com fonte, data de atualização, identificador e dados de exibição. Evitar enviar transcrição ou dados pessoais. Autenticação, retenção e contrato do fornecedor precisam ser definidos antes de qualquer integração real.

## Plano B quando falhar

- **JSON não encontrado, inválido ou incompleto:** não inventar. Informar que não conseguiu consultar a tabela agora. A cópia embutida atual só deve servir de contingência durante migração se sua revisão estiver sincronizada.
- **Ollama desligado, modelo ausente ou demora excessiva:** voltar à identificação por regras e mensagens predefinidas. Se a pergunta não puder ser respondida assim, explicar o limite e orientar confirmação por um canal verificado.
- **Webhook ou diretório externo indisponível:** mostrar que a consulta externa está temporariamente indisponível e não apresentar cache vencido como informação atual.
- **Falha de reconhecimento de fala:** permitir que a pessoa digite a pergunta.
- **Emergência:** responder com números nacionais documentados sem consultar qualquer integração.
- **Handoff indisponível:** informar que o protótipo não transfere a conversa; nunca afirmar que um atendente recebeu a solicitação.

## Segurança e privacidade

- Servir o site por HTTPS quando publicado e validar os dados recebidos de APIs antes de exibi-los.
- Não colocar chaves secretas em HTML, CSS ou JavaScript enviado ao navegador; credenciais futuras devem ficar no backend e em armazenamento de segredos apropriado.
- Manter eventual Ollama acessível apenas localmente, sem encaminhamento de porta ou publicação na rede pública; usar um backend intermediário com limite de tamanho e de tempo para as chamadas.
- Não enviar dados pessoais à LLM ou a serviços de terceiros por padrão. Solicitar consentimento antes de qualquer encaminhamento de dados a atendimento humano.
- Não gravar áudio nem guardar conversas no protótipo atual. Revisar permissões de microfone e explicar que o reconhecimento de fala depende do navegador.
- Limitar logs a erros técnicos sem texto integral da conversa, números de telefone do usuário ou tokens de acesso.
- Usar contatos comerciais ou comunitários apenas quando autorizados para publicação; revisar atualidade e responsável pela fonte.
- Consultas de emergência devem continuar locais e previsíveis, sem depender de conectividade, modelo ou webhook.

## Status da implementação

| Item | Status atual |
| --- | --- |
| Protótipo web em HTML, CSS e JavaScript | Implementado; executa localmente no navegador. |
| Identificação de intents e respostas predefinidas | Implementada com regras no cliente. |
| Horários fluviais | Tabela documentada em `horarios-fluviais.md` e também codificada no JavaScript. Não há sincronização automática. |
| Reconhecimento de fala e leitura em voz alta | Recursos opcionais do navegador, quando compatíveis; sem integração com serviço próprio de voz. |
| Endpoint de horários JSON | Planejado; ainda não criado. |
| Backend para Ollama, RAG ou API de LLM hospedada | Não implementado. |
| API externa de turismo, hospedagem ou alimentação | Não implementada; falta fonte validada e autorizada. |
| Webhook para plataforma conversacional | Não implementado; plataforma não selecionada. |
| Handoff automático para pessoa | Não implementado; ainda não há canal oficial cadastrado. |
| Reserva, pagamento ou consulta de disponibilidade ao vivo | Fora do escopo documentado nesta etapa. |

