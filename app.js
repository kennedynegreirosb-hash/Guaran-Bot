const guaranaBot = {
  transport: "Consigo consultar a tabela de referência recebida, mas a imagem não mostra a data de vigência. Confirme o horário e a embarcação pelo telefone listado antes de viajar.",
  services: "Este protótipo ainda não tem uma lista atualizada de hotéis, pousadas ou restaurantes. Posso ajudar a comparar opções que você já encontrou. Confirme funcionamento, localização e preços diretamente com cada estabelecimento.",
  emergency: "Se houver emergência imediata: Polícia Militar 190; SAMU (urgência médica) 192; Corpo de Bombeiros 193. Informe sua localização e siga as instruções do atendente. Este protótipo não tem endereços ou contatos diretos de unidades locais.",
  human: "Este protótipo ainda não transfere a conversa para uma pessoa. Para informação local atualizada, procure o porto, o estabelecimento ou um serviço oficial de Maués. A equipe do projeto pode adicionar um canal humano depois.",
  fallback: "Posso ajudar com horários de referência de barcos entre Maués e Manaus, ideias de roteiros, hospedagem, alimentação e serviços de emergência. A tabela de barcos recebida não mostra data de vigência; confirme os dados antes de viajar.",
  askDays: "Posso sugerir um roteiro preliminar. Quantos dias você ficará em Maués e quais atrações prefere? Os locais citados no projeto são praias, Museu, fábricas de guaraná e a Festa do Guaraná; horários e funcionamento ainda precisam ser confirmados."
};

const sailingSchedule = {
  mauesManaus: [
    { day: 'segunda', vessel: 'F/B Almirante Dinelson - I', time: '12h', phones: ['(92) 99151-7907'] },
    { day: 'terca', vessel: 'F/B Expresso PP', time: '12h', phones: ['(92) 99422-9763', '(92) 99520-3514'] },
    { day: 'quarta', vessel: 'F/B Estrela PP - III', time: '12h', phones: ['(92) 99422-9763', '(92) 99520-3514'] },
    { day: 'quinta', vessel: 'F/B Lady Cristina', time: '12h', phones: ['(92) 99116-9274', '(92) 99298-9191'] },
    { day: 'sexta', vessel: 'F/B Estrela PP - II', time: '12h', phones: ['(92) 99422-9763', '(92) 99520-3514'] },
    { day: 'sabado', vessel: 'F/B Expresso PP', time: '12h', phones: ['(92) 99422-9763', '(92) 99520-3514'] },
    { day: 'domingo', vessel: 'F/B Estrela PP - IV', time: '12h', phones: ['(92) 99422-9763', '(92) 99520-3514'] }
  ],
  manausMaues: [
    { day: 'segunda', vessel: 'F/B Lady Cristina', time: '17h', phones: ['(92) 99116-9274', '(92) 99298-9191'] },
    { day: 'terca', vessel: 'F/B Estrela PP - II', time: '17h', phones: ['(92) 99422-9763', '(92) 99520-3514'] },
    { day: 'quarta', vessel: 'F/B Estrela PP - IV', time: '17h', phones: ['(92) 99422-9763', '(92) 99520-3514'] },
    { day: 'quinta', vessel: 'F/B Expresso PP', time: '17h', phones: ['(92) 99422-9763', '(92) 99520-3514'] },
    { day: 'sexta', vessel: 'F/B Almirante Dinelson - I', time: '18h', phones: ['(92) 99151-7907'] },
    { day: 'sabado', vessel: 'F/B Estrela PP - III', time: '12h', phones: ['(92) 99422-9763', '(92) 99520-3514'] },
    { day: 'domingo', vessel: 'F/B Expresso PP', time: '17h', phones: ['(92) 99422-9763', '(92) 99520-3514'] }
  ]
};

const weekdayNames = {
  segunda: 'segunda-feira', terca: 'terça-feira', quarta: 'quarta-feira',
  quinta: 'quinta-feira', sexta: 'sexta-feira', sabado: 'sábado', domingo: 'domingo'
};

function transportAnswer(query) {
  const reverse = query.includes('maues') && query.includes('manaus') && query.indexOf('manaus') < query.indexOf('maues');
  const route = reverse ? sailingSchedule.manausMaues : sailingSchedule.mauesManaus;
  const routeName = reverse ? 'Manaus → Maués' : 'Maués → Manaus';
  const day = Object.keys(weekdayNames).find(name => query.includes(name));
  if (!query.includes('manaus')) return 'Você quer viajar de Maués para Manaus ou de Manaus para Maués? Diga também o dia da semana para eu consultar a tabela.';
  if (!day) {
    if (reverse) return `Na tabela recebida, as saídas de ${routeName} aparecem às 17h de segunda a quinta e no domingo, às 18h na sexta e às 12h no sábado. Qual dia você pretende viajar? A imagem não informa a validade dos horários.`;
    return `Na tabela recebida, a saída de ${routeName} aparece às 12h todos os dias. A embarcação e os telefones mudam conforme o dia. Qual dia você pretende viajar? A imagem não informa a validade dos horários.`;
  }
  const trip = route.find(item => item.day === day);
  return `Tabela recebida — ${routeName}, ${weekdayNames[day]}: ${trip.vessel}, saída às ${trip.time}. Contato(s): ${trip.phones.join(' / ')}. A imagem não mostra a data de vigência; ligue para confirmar horário e disponibilidade antes de embarcar.`;
}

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
  if (has('barco','lancha','fluvial','embarcacao','porto','partida','manaus','transporte')) return transportAnswer(q);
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
