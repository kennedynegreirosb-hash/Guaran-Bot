const guaranaBot = {
  transport: "Ainda não há uma tabela de partidas validada neste protótipo. Não vou inventar horários. Confirme a saída com a empresa responsável ou no porto antes de viajar. Se você informar origem, destino e data, posso ajudar a organizar quais dados conferir. O sistema poderá responder com RAG quando a dupla adicionar documentos oficiais atualizados.",
  services: "Este protótipo ainda não tem uma lista atualizada de hotéis, pousadas ou restaurantes. Posso ajudar a comparar opções que você já encontrou. Confirme funcionamento, localização e preços diretamente com cada estabelecimento.",
  emergency: "Se houver emergência imediata: Polícia Militar 190; SAMU (urgência médica) 192; Corpo de Bombeiros 193. Informe sua localização e siga as instruções do atendente. Este protótipo não tem endereços ou contatos diretos de unidades locais.",
  human: "Este protótipo ainda não transfere a conversa para uma pessoa. Para informação local atualizada, procure o porto, o estabelecimento ou um serviço oficial de Maués. A equipe do projeto pode adicionar um canal humano depois.",
  fallback: "Posso ajudar com transporte fluvial, ideias de roteiros, hospedagem, alimentação e serviços de emergência. Horários de embarcação, disponibilidade de atrações, preços e contatos locais precisam ser confirmados em fontes atuais.",
  askDays: "Posso sugerir um roteiro preliminar. Quantos dias você ficará em Maués e quais atrações prefere? Os locais citados no projeto são praias, Museu, fábricas de guaraná e a Festa do Guaraná; horários e funcionamento ainda precisam ser confirmados."
};

function tourismAnswer(query) {
  const dayMatch = query.match(/\b(\d{1,2})\s*dias?\b/);
  if (!dayMatch) return guaranaBot.askDays;
  const days = Number(dayMatch[1]);
  if (days <= 1) return "Ideia preliminar para 1 dia: escolha uma atração cultural (Museu ou fábrica de guaraná, se estiver recebendo visitantes) e reserve outro período para uma praia acessível. Confirme antes horários, deslocamentos, segurança e funcionamento. Este protótipo não tem esses dados atualizados.";
  if (days === 2) return "Ideia preliminar para 2 dias: no primeiro, considere o Museu e uma fábrica de guaraná, se houver visitação; no segundo, reserve tempo para uma praia e deslocamentos. Se sua estadia coincidir com a Festa do Guaraná, consulte a programação oficial e ajuste o roteiro. Horários, acesso, custos e funcionamento não estão cadastrados neste protótipo.";
  return `Para ${days} dias, distribua as atrações citadas na proposta — Museu, fábrica de guaraná e praias — com períodos livres para deslocamento e descanso. Se houver evento durante a visita, confirme a programação local. A disponibilidade, os horários, custos e transporte precisam ser verificados em fontes atualizadas.`;
}

function answerFor(input) {
  const q = input.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const has = (...words) => words.some(word => q.includes(word));
  // Intents: emergencia_servicos, falar_humano, consultar_transporte,
  // onde_comer_dormir, roteiro_turistico and fallback.
  if (has('emergencia','urgencia','hospital','delegacia','policia','bombeiro','acidente','socorro')) return guaranaBot.emergency;
  if (has('falar com','atendente','humano','pessoa','alguem')) return guaranaBot.human;
  if (has('barco','lancha','fluvial','embarcacao','porto','partida','manaus','transporte')) return guaranaBot.transport;
  if (has('comer','restaurante','alimentacao','hotel','pousada','hospedagem','dormir')) return guaranaBot.services;
  if (has('roteiro','passeio','turismo','turistico','o que fazer','praia','museu','fabrica','guarana','festa','atracao')) return tourismAnswer(q);
  return guaranaBot.fallback;
}

const messages = document.querySelector('#messages');
const welcome = document.querySelector('#welcome');
const form = document.querySelector('#chat-form');
const input = document.querySelector('#message-input');

function addMessage(text, from) {
  if (welcome) welcome.remove();
  const row = document.createElement('div');
  row.className = `message-row ${from === 'user' ? 'user' : 'assistant-message'}`;
  if (from === 'assistant') {
    const avatar = document.createElement('div');
    avatar.className = 'avatar'; avatar.textContent = 'G';
    row.append(avatar);
  }
  const bubble = document.createElement('div');
  bubble.className = 'bubble'; bubble.textContent = text;
  row.append(bubble); messages.append(row); messages.scrollTop = messages.scrollHeight;
}

function send(text) {
  const clean = text.trim();
  if (!clean) return;
  addMessage(clean, 'user');
  input.value = '';
  const loading = document.createElement('div');
  loading.className = 'message-row assistant-message';
  loading.innerHTML = '<div class="avatar">G</div><div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div>';
  messages.append(loading); messages.scrollTop = messages.scrollHeight;
  window.setTimeout(() => { loading.remove(); addMessage(answerFor(clean), 'assistant'); }, 350);
}

form.addEventListener('submit', event => { event.preventDefault(); send(input.value); });
input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 120)}px`; });
input.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); form.requestSubmit(); } });
document.querySelectorAll('[data-prompt]').forEach(button => button.addEventListener('click', () => send(button.dataset.prompt)));
document.querySelector('#clear-chat').addEventListener('click', () => location.reload());

const chatTab = document.querySelector('#chat-tab');
const builderTab = document.querySelector('#builder-tab');
const chatView = document.querySelector('#chat-view');
const builderView = document.querySelector('#builder-view');
function setMode(mode) {
  const isBuilder = mode === 'builder';
  chatView.hidden = isBuilder;
  builderView.hidden = !isBuilder;
  chatTab.classList.toggle('active', !isBuilder);
  builderTab.classList.toggle('active', isBuilder);
  chatTab.setAttribute('aria-selected', String(!isBuilder));
  builderTab.setAttribute('aria-selected', String(isBuilder));
}
chatTab.addEventListener('click', () => setMode('chat'));
builderTab.addEventListener('click', () => setMode('builder'));

const blueprintForm = document.querySelector('#blueprint-form');
const resultSection = document.querySelector('#blueprint-result');
const preview = document.querySelector('#blueprint-preview');
let latestBlueprint = '';
function markdownEscape(value) { return value.trim() || 'A definir pela dupla'; }
blueprintForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(blueprintForm).entries());
  latestBlueprint = [
    markdownEscape(data.name),
    `# Dupla: ${data.team.replace(/[\r\n]+/g, ' ').trim() || '[Seu Nome] e [Nome da Dupla]'}`,
    '',
    '## Cenário', markdownEscape(data.scenario), '',
    '## Público-alvo', markdownEscape(data.audience), '',
    '## Necessidade', markdownEscape(data.need), '',
    '## Objetivo do assistente', markdownEscape(data.goal), '',
    '## Tipo: assistente',
    'Assistente cognitivo com automação conversacional via RAG.'
  ].join('\n');
  preview.textContent = latestBlueprint;
  resultSection.hidden = false;
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('#download-blueprint').addEventListener('click', () => {
  if (!latestBlueprint) return;
  const title = blueprintForm.elements.name.value.trim().toLocaleLowerCase('pt-BR')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'blueprint-assistente';
  const file = new Blob([latestBlueprint], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url; link.download = `${title}-blueprint.md`; link.click();
  URL.revokeObjectURL(url);
});
