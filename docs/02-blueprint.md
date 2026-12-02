# GuaranáBot — Blueprint inicial

**Entrega do Desafio 01:** 07/12/2026.

## Persona conversacional

- **Nome:** GuaranáBot (Curumim pode ser usado como nome da persona).
- **Tom:** acolhedor, prestativo e claro, com expressões regionais leves e compreensíveis para quem visita a cidade.
- **Voz:** reconhecer perguntas em português do Brasil e permitir a leitura falada das respostas, preferindo vozes femininas e naturais disponíveis no dispositivo.
- **Limite:** usar a tabela de barcos validada pelo autor do projeto; não inventar preços, disponibilidade de atrações ou contatos locais que não estejam cadastrados.

## Intents iniciais

| Intent | Exemplo | Comportamento esperado |
| --- | --- | --- |
| `consultar_transporte` | “Que horas sai o barco para Manaus?” | Consultar a tabela validada em `horarios-fluviais.md` e exibir embarcação, horário e telefone para informações adicionais. |
| `roteiro_turistico` | “O que fazer em Maués em 2 dias?” | Perguntar duração e preferências, sugerir um roteiro preliminar e indicar que acesso e funcionamento devem ser confirmados. |
| `onde_comer_dormir` | “Onde posso comer ou me hospedar?” | Consultar uma lista local atualizada; sem ela, não inventar estabelecimentos e oferecer ajuda para comparar opções fornecidas pelo usuário. |
| `emergencia_servicos` | “Preciso de ajuda de emergência.” | Informar os números nacionais confirmados e deixar claro que endereços e contatos diretos de serviços locais ainda não estão cadastrados. |
| `falar_humano` | “Quero falar com uma pessoa.” | Informar que a transferência ainda não existe no protótipo e indicar atendimento local/contato oficial a ser cadastrado. |
| `cultura_local` | “Qual a importância do guaraná para Maués?” | Responder com informação cultural documentada; encaminhar datas de eventos e conteúdos específicos a fontes oficiais ou autorizadas. |
| `fallback` | Pedido fora do escopo | Explicar o limite e oferecer os temas que o assistente atende. |

## Fluxo principal

1. Identificar a intenção e coletar só os dados necessários, por exemplo destino e dia/data para transporte ou duração e interesses para um roteiro.
2. Manter rota e dia informados durante a conversa atual para compreender perguntas de continuidade, como “e na segunda?”.
3. Consultar uma base de documentos revisada e com fonte e data de atualização.
4. Responder com as informações encontradas, sem completar lacunas por suposição.
5. Se a base não trouxer a resposta, explicar o limite e encaminhar para confirmação humana/local.
6. Permitir que o usuário corrija a intenção ou peça atendimento humano.

## Fontes necessárias para a base RAG

- Horários de barcos e lanchas, com empresa responsável, rota, data de vigência e canal de confirmação.
- Atrações, praias, fábricas e Museu, com localização, horários, custo quando divulgado e condições de visitação.
- Programação oficial da Festa do Guaraná e outros eventos, sempre com período de validade.
- Lista autorizada e atualizada de hospedagem, alimentação e serviços úteis.
- Endereços e canais locais de serviços de saúde, segurança e atendimento ao visitante.

O protótipo contém em `horarios-fluviais.md` a tabela fornecida pelo autor do projeto, que confirmou ser válida e não mudar. Os telefones estão disponíveis para informações adicionais. Ainda não há cadastro local de estabelecimentos, atrações ou contatos diretos de serviços.

## Emergências

O protótipo informa os números nacionais: Polícia Militar **190**, SAMU **192** e Corpo de Bombeiros **193**. Endereços e telefones diretos de unidades em Maués precisam ser verificados e adicionados separadamente.

Fonte oficial para os números: [Ministério das Comunicações — números de emergência](https://www.gov.br/mcom/pt-br/noticias/2026/setembro/emergencia-voce-sabe-para-quem-ligar-quando-precisa-de-ajuda/). Para o SAMU, consulte também [Ministério da Saúde — SAMU 192](https://www.gov.br/saude/pt-br/composicao/saes/samu-192/samu-192).

## Cultura local

O chat pode explicar que o guaraná produzido em Maués e suas lendas, mitos e costumes são reconhecidos como patrimônio cultural do Amazonas pela Lei Estadual nº 4.294/2016. Para detalhes sobre conhecimentos ou cerimônias Sateré-Mawé, usar apenas fontes autorizadas pelas comunidades. A direção visual botânica está descrita em `referencias-culturais.md`.

## Plataforma e evolução

- Para a atividade, avaliar Dify ou Botpress conforme as orientações da aula e os recursos disponíveis para a turma.
- Adicionar documentos à base de conhecimento RAG apenas depois de verificar fonte, responsável e validade.
- Configurar fallback e atendimento humano antes de divulgar o sistema ao público.
- O protótipo local atual usa intents, respostas predefinidas e a tabela de referência transcrita. Ele ainda não está ligado ao Dify, Botpress, RAG, a um serviço de horários ao vivo ou a um diretório local de serviços.

## Cuidados e validação

- Mostrar quando uma informação foi atualizada e de onde veio.
- Usar os telefones listados na tabela para dúvidas e informações adicionais sobre as partidas.
- Não recolher dados pessoais desnecessários nem publicar contatos sem autorização.
- Pedir acesso ao microfone somente após a pessoa tocar no botão de voz; informar que o reconhecimento depende do navegador.
- Não gravar nem salvar áudio no protótipo; permitir o uso por texto caso a voz não esteja disponível.
- Testar com perguntas de turistas, moradores e comerciantes, incluindo casos sem resposta na base.
- Revisar a exatidão das respostas de emergência e manter fontes oficiais acessíveis.
