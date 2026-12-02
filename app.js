const guaranaBot = {
  services: "Este protótipo ainda não tem uma lista atualizada de hotéis, pousadas ou restaurantes. Posso ajudar a comparar opções que você já encontrou. Confirme funcionamento, localização e preços diretamente com cada estabelecimento.",
  emergency: "Se houver emergência imediata: Polícia Militar 190; SAMU (urgência médica) 192; Corpo de Bombeiros 193. Informe sua localização e siga as instruções do atendente. Este protótipo não tem endereços ou contatos diretos de unidades locais.",
  human: "Este protótipo ainda não transfere a conversa para uma pessoa. Para informação local atualizada, procure o porto, o estabelecimento ou um serviço oficial de Maués. Um canal de atendimento humano pode ser adicionado em uma etapa futura.",
  fallback: "Posso ajudar com a tabela válida de barcos entre Maués e Manaus, ideias de roteiros, hospedagem, alimentação e serviços de emergência. Para consultar o barco, diga a rota e o dia da semana.",
  culture: "Maués é conhecida como Terra do Guaraná. A Lei Estadual nº 4.294/2016 reconhece o guaraná produzido no município e suas lendas, mitos e costumes como patrimônio cultural material e imaterial do Amazonas. Posso falar sobre esse patrimônio e a Festa do Guaraná; para datas e programação do ano, consulte os canais oficiais.",
  traditionalKnowledge: "Os saberes Sateré-Mawé são cultura viva. Para informações sobre práticas e cerimônias específicas, o GuaranáBot deve usar materiais autorizados pelas próprias comunidades e não transformar conhecimentos tradicionais em atração turística.",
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
const monthIndices = {
  janeiro: 0, fevereiro: 1, marco: 2, abril: 3, maio: 4, junho: 5,
  julho: 6, agosto: 7, setembro: 8, outubro: 9, novembro: 10, dezembro: 11
};
const weekdaysByIndex = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];

const conversationContext = { route: null, day: null };

function routeFromQuery(query) {
  const hasManaus = query.includes('manaus');
  const hasMaues = query.includes('maues');
  if (hasManaus && hasMaues) {
    const fromManaus = /(?:de|saindo de)\s+manaus/.test(query) || /manaus\s*(?:-|para|ate)\s*maues/.test(query);
    const fromMaues = /(?:de|saindo de)\s+maues/.test(query) || /maues\s*(?:-|para|ate)\s*manaus/.test(query);
    if (fromManaus) return 'manausMaues';
    if (fromMaues) return 'mauesManaus';
    return query.indexOf('manaus') < query.indexOf('maues') ? 'manausMaues' : 'mauesManaus';
  }
  if (query.includes('para manaus') || query.includes('ate manaus')) return 'mauesManaus';
  if (query.includes('para maues') || query.includes('ate maues')) {
    return conversationContext.route === 'manausMaues' ? 'manausMaues' : null;
  }
  if (query.includes('de manaus') || query.includes('saindo de manaus')) return 'manausMaues';
  if (query.includes('de maues') || query.includes('saindo de maues')) return 'mauesManaus';
  return conversationContext.route;
}

function transportAnswer(query) {
  const routeKey = routeFromQuery(query);
  if (routeKey) conversationContext.route = routeKey;
  const route = conversationContext.route === 'manausMaues' ? sailingSchedule.manausMaues : sailingSchedule.mauesManaus;
  const routeName = conversationContext.route === 'manausMaues' ? 'Manaus → Maués' : 'Maués → Manaus';
  const mentionedDay = Object.keys(weekdayNames).find(name => query.includes(name));
  const dateMatch = query.match(/(?:\bdia\s+)?(\d{1,2})\s+de\s+(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?:\s+de\s+(\d{4}))?\b/);
  let requestedDay = mentionedDay;
  if (dateMatch && dateMatch[3]) {
    const dayNumber = Number(dateMatch[1]);
    const monthNumber = monthIndices[dateMatch[2]];
    const yearNumber = Number(dateMatch[3]);
    const date = new Date(yearNumber, monthNumber, dayNumber, 12);
    if (date.getFullYear() !== yearNumber || date.getMonth() !== monthNumber || date.getDate() !== dayNumber) {
      return 'Essa data não existe no calendário. Confira o dia, mês e ano e tente novamente.';
    }
    requestedDay = weekdaysByIndex[date.getDay()];
  }
  if (requestedDay) conversationContext.day = requestedDay;
  const day = conversationContext.day;
  const dateOnly = /\bdia\s+\d{1,2}\b/.test(query) && !mentionedDay;
  if (!conversationContext.route) return 'Você quer sair de Maués ou de Manaus? Diga a cidade de destino e o dia da semana para eu consultar a tabela.';
  if (dateOnly && !dateMatch) return 'A tabela está organizada por dia da semana. Qual é a data completa? Por exemplo: 20 de dezembro de 2026.';
  if (dateMatch && !dateMatch[3]) return 'Qual é o ano dessa data? Com dia, mês e ano, identifico o dia da semana e consulto a rota.';
  if (!day) {
    if (conversationContext.route === 'manausMaues') return `Segundo a tabela válida, as saídas de ${routeName} aparecem às 17h de segunda a quinta e no domingo, às 18h na sexta e às 12h no sábado. Qual dia você pretende viajar? Posso informar a embarcação e o telefone.`;
    return `Segundo a tabela válida, a saída de ${routeName} aparece às 12h todos os dias. A embarcação e os telefones variam conforme o dia. Qual dia você pretende viajar? Posso informar os detalhes.`;
  }
  const trip = route.find(item => item.day === day);
  return `Tabela válida — ${routeName}, ${weekdayNames[day]}: ${trip.vessel}, saída às ${trip.time}. Contato(s): ${trip.phones.join(' / ')}. Para mais informações, entre em contato pelos telefones da embarcação.`;
}

function tourismAnswer(query) {
  const dayMatch = query.match(/\b(\d{1,2})\s*dias?\b/);
  if (!dayMatch) return guaranaBot.askDays;
  const days = Number(dayMatch[1]);
  if (days <= 1) return "Ideia preliminar para 1 dia: escolha uma atração cultural (Museu ou fábrica de guaraná, se estiver recebendo visitantes) e reserve outro período para uma praia acessível. Confirme antes horários, deslocamentos, segurança e funcionamento. Este protótipo não tem esses dados atualizados.";
  if (days === 2) return "Ideia preliminar para 2 dias: no primeiro, considere o Museu e uma fábrica de guaraná, se houver visitação; no segundo, reserve tempo para uma praia e deslocamentos. Se sua estadia coincidir com a Festa do Guaraná, consulte a programação oficial e ajuste o roteiro. Horários, acesso, custos e funcionamento não estão cadastrados neste protótipo.";
  return `Para ${days} dias, distribua as atrações citadas na proposta — Museu, fábrica de guaraná e praias — com períodos livres para deslocamento e descanso. Se houver evento durante a visita, confirme a programação local. A disponibilidade, os horários, custos e transporte precisam ser verificados em fontes atualizadas.`;
}

function culturalAnswer(query) {
  const has = (...words) => words.some(word => query.includes(word));
  if (has('satare','mawe','ritual','tucandeira','sapo','cerimonia')) return guaranaBot.traditionalKnowledge;
  return guaranaBot.culture;
}

function answerFor(input) {
  const q = input.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const has = (...words) => words.some(word => q.includes(word));
  // Intents: emergencia_servicos, falar_humano, consultar_transporte,
  // onde_comer_dormir, roteiro_turistico, cultura_local and fallback.
  if (has('emergencia','urgencia','hospital','delegacia','policia','bombeiro','acidente','socorro')) return guaranaBot.emergency;
  if (has('falar com','atendente','humano','pessoa','alguem')) return guaranaBot.human;
  const hasBothCities = q.includes('manaus') && q.includes('maues');
  const hasTravelVerb = has('viajar','viagem','viajo','viajarei','embarcar','embarque','sair','saio','partir','partida','ir para','vou para','vou de');
  const explicitTransport = has('barco','lancha','fluvial','embarcacao','porto','partida','transporte','passagem','horario do barco','horario de barco');
  const cultureTopic = has('guarana','cultura','cultural','patrimonio','satare','mawe','ritual','tucandeira','sapo','lenda','mito','costume','festa do guarana','origem do guarana');
  const itineraryRequest = has('roteiro','passeio','turismo','o que fazer','visitar');
  const serviceRequest = has('comer','restaurante','alimentacao','hotel','pousada','hospedagem','dormir');
  const mentionsWeekday = Object.keys(weekdayNames).some(day => q.includes(day));
  const routeStatement = hasBothCities && (hasTravelVerb || has('horario','rota','sair') || mentionsWeekday);
  const contextualTrip = Boolean(conversationContext.route) && hasTravelVerb && (q.includes('manaus') || q.includes('maues'));
  const isDateFollowUp = Boolean(conversationContext.route) && (/\bdia\s+\d{1,2}\b/.test(q) || /\b\d{1,2}\s+de\s+(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\b/.test(q)) && !cultureTopic && !itineraryRequest && !serviceRequest;
  const isDayFollowUp = Boolean(conversationContext.route) && mentionsWeekday && q.trim().split(/\s+/).length <= 6 && !cultureTopic && !itineraryRequest && !serviceRequest;
  if (explicitTransport || routeStatement || contextualTrip || isDateFollowUp || isDayFollowUp) return transportAnswer(q);
  if (cultureTopic && !itineraryRequest) return culturalAnswer(q);
  if (serviceRequest) return guaranaBot.services;
  if (itineraryRequest || has('turistico','praia','museu','fabrica','atracao')) return tourismAnswer(q);
  if (has('maues','guarana','terra do guarana')) return culturalAnswer(q);
  return guaranaBot.fallback;
}

const messages = document.querySelector('#messages');
const welcome = document.querySelector('#welcome');
const form = document.querySelector('#chat-form');
const input = document.querySelector('#message-input');
const voiceInputButton = document.querySelector('#voice-input');
const voiceOutputButton = document.querySelector('#voice-output');
const voiceStatus = document.querySelector('#voice-status');
let readResponsesAloud = false;
let availableSpeechVoices = [];
let latestAssistantResponse = '';

function refreshSpeechVoices() {
  if ('speechSynthesis' in window) availableSpeechVoices = window.speechSynthesis.getVoices();
}
refreshSpeechVoices();
if ('speechSynthesis' in window) window.speechSynthesis.addEventListener('voiceschanged', refreshSpeechVoices);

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
  if (from === 'assistant') {
    latestAssistantResponse = text;
    if (readResponsesAloud) speakResponse(text);
  }
}

function speakResponse(text) {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    voiceStatus.textContent = 'A leitura em voz alta não está disponível neste navegador.';
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR';
  utterance.rate = 0.96;
  utterance.pitch = 1.03;
  utterance.volume = 1;
  const voices = availableSpeechVoices.length ? availableSpeechVoices : window.speechSynthesis.getVoices();
  const feminineHints = /\b(female|woman|feminina|maria|francisca|luciana|camila|julia|bruna|raquel|helena|isabela|isabel|fernanda|bianca|ana|mariana|clara|sofia|gabriela|tatiana|monica|carolina)\b/;
  const naturalHints = /\b(natural|online|neural|premium|enhanced)\b/;
  const preferredVoice = voices
    .filter(voice => voice.lang.toLowerCase().startsWith('pt'))
    .map(voice => {
      const name = voice.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const languageScore = voice.lang.toLowerCase() === 'pt-br' ? 100 : 30;
      const feminineScore = feminineHints.test(name) ? 50 : 0;
      const naturalScore = naturalHints.test(name) ? 30 : 0;
      const defaultScore = voice.default ? 5 : 0;
      return { voice, score: languageScore + feminineScore + naturalScore + defaultScore };
    })
    .sort((a, b) => b.score - a.score)[0]?.voice;
  if (preferredVoice) utterance.voice = preferredVoice;
  window.speechSynthesis.speak(utterance);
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

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isListening = false;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'pt-BR';
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => {
    isListening = true;
    voiceInputButton.classList.add('active');
    voiceInputButton.setAttribute('aria-pressed', 'true');
    voiceInputButton.setAttribute('aria-label', 'Parar de ouvir');
    voiceStatus.textContent = 'Ouvindo. Fale sua pergunta em português.';
  };
  recognition.onresult = event => {
    const spokenText = event.results[0][0].transcript.trim();
    if (!spokenText) return;
    input.value = spokenText;
    voiceStatus.textContent = `Pergunta reconhecida: ${spokenText}`;
    send(spokenText);
  };
  recognition.onerror = event => {
    const errors = {
      'not-allowed': 'Permita o uso do microfone nas configurações do navegador para falar com o GuaranáBot.',
      'service-not-allowed': 'O serviço de reconhecimento de voz não está disponível no navegador.',
      'no-speech': 'Não ouvi sua pergunta. Toque no microfone e tente novamente.',
      'network': 'O reconhecimento de voz está indisponível. Tente novamente ou digite sua pergunta.'
    };
    voiceStatus.textContent = errors[event.error] || 'Não consegui reconhecer a fala. Tente novamente ou digite sua pergunta.';
  };
  recognition.onend = () => {
    isListening = false;
    voiceInputButton.classList.remove('active');
    voiceInputButton.setAttribute('aria-pressed', 'false');
    voiceInputButton.setAttribute('aria-label', 'Perguntar por voz');
    if (voiceStatus.textContent.startsWith('Ouvindo.')) voiceStatus.textContent = 'Escuta encerrada.';
  };
}

voiceInputButton.addEventListener('click', () => {
  if (!recognition) {
    voiceStatus.textContent = 'Este navegador não oferece reconhecimento de voz. Tente no Chrome ou Edge, ou digite sua pergunta.';
    return;
  }
  if (isListening) {
    recognition.stop();
    return;
  }
  try { recognition.start(); }
  catch { voiceStatus.textContent = 'Não foi possível iniciar o microfone. Aguarde um instante e tente novamente.'; }
});

voiceOutputButton.addEventListener('click', () => {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    voiceStatus.textContent = 'A leitura em voz alta não está disponível neste navegador.';
    return;
  }
  readResponsesAloud = !readResponsesAloud;
  voiceOutputButton.classList.toggle('active', readResponsesAloud);
  voiceOutputButton.setAttribute('aria-pressed', String(readResponsesAloud));
  voiceOutputButton.setAttribute('aria-label', readResponsesAloud ? 'Desativar leitura das respostas' : 'Ativar leitura das respostas');
  voiceStatus.textContent = readResponsesAloud ? 'Leitura em voz alta ativada.' : 'Leitura em voz alta desativada.';
  if (readResponsesAloud && latestAssistantResponse) speakResponse(latestAssistantResponse);
  if (!readResponsesAloud) window.speechSynthesis.cancel();
});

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
function markdownEscape(value) { return value.trim() || 'A definir pelo estudante'; }
blueprintForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(blueprintForm).entries());
  latestBlueprint = [
    markdownEscape(data.name),
    `# Autor: ${data.author.replace(/[\r\n]+/g, ' ').trim() || '[Seu Nome]'}`,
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
