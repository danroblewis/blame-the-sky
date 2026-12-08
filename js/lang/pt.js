// Brazilian Portuguese. Same shape as en.js.
const signs = ['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'];
// feel ends in "vai" or "vão" and runs on into one of ways, which are adverbial so nothing has to agree.
const bodies = {
  Sun: { name: 'Sol', feel: 'O orgulho vai', rules: 'a identidade e a vitalidade', noun: 'o ego', gift: 'confiança' },
  Moon: { name: 'Lua', feel: 'O humor vai', rules: 'o humor, o sono e o instinto', noun: 'os sentimentos', gift: 'paz emocional' },
  Mercury: { name: 'Mercúrio', feel: 'As conversas vão', rules: 'a fala, os aparelhos, as viagens e a papelada', noun: 'a comunicação', gift: 'clareza na conversa' },
  Venus: { name: 'Vênus', feel: 'O carinho vai', rules: 'o amor, o dinheiro e o gosto', noun: 'o carinho', gift: 'doçura' },
  Mars: { name: 'Marte', feel: 'O pavio vai', rules: 'a garra, a raiva e o sexo', noun: 'o pavio curto', gift: 'persistência' },
  Jupiter: { name: 'Júpiter', feel: 'As grandes esperanças vão', rules: 'a sorte, a fé e os excessos', noun: 'a vontade de mais', gift: 'boa sorte' },
  Saturn: { name: 'Saturno', feel: 'Chefes, pais e prazos vão', rules: 'os limites, o dever e o tempo', noun: 'a responsabilidade', gift: 'firmeza' },
  Uranus: { name: 'Urano', feel: 'As surpresas vão', rules: 'os choques, a liberdade e a tecnologia', noun: 'o inesperado', gift: 'surpresa boa' },
  Neptune: { name: 'Netuno', feel: 'Os devaneios vão', rules: 'os sonhos, a névoa e a vontade de fugir', noun: 'a ilusão', gift: 'imaginação' },
  Pluto: { name: 'Plutão', feel: 'Os jogos de poder vão', rules: 'o poder, a obsessão e os finais', noun: 'o controle', gift: 'profundidade' },
  Chiron: { name: 'Quíron', feel: 'Os pontos sensíveis vão', rules: 'as velhas feridas e o jeito como elas saram', noun: 'as velhas mágoas', gift: 'cura' },
  'North Node': { name: 'Nodo Norte', feel: 'O chamado do futuro vai', rules: 'o rumo e o destino', noun: 'o rumo', gift: 'propósito' },
  Lilith: { name: 'Lilith', feel: 'A rebeldia vai', rules: 'a fúria e tudo aquilo que você se recusa a dizer com educação', noun: 'a rebeldia', gift: 'ousadia' },
};
const ways = [
  'com pressa, sem filtro e furando a fila',
  'com calma, com vontade de conforto e sem pressa nenhuma',
  'com curiosidade, com muita conversa e com duas opiniões ao mesmo tempo',
  'com instinto protetor, com nostalgia e com o coração na mão',
  'com calor, com orgulho e com fome de aplauso',
  'com lupa, com vontade de ajudar e com uma crítica para tudo',
  'com diplomacia, com charme e sem se decidir',
  'com intensidade, com segredos e no tudo ou nada',
  'com inquietação, com franqueza e com tendência ao exagero',
  'com disciplina, com humor seco e com ambição',
  'com distância, com princípios e na contramão',
  'com ar sonhador, sem limites e com a cabeça nas nuvens',
];
const moons = [
  'Os sentimentos chegam a toda velocidade e vão embora do mesmo jeito. As pessoas explodem e depois não entendem por que você se chateou.',
  'Todo mundo quer conforto e ninguém quer sair do lugar. A teimosia se passa por calma.',
  'As cabeças estão a mil e os planos mudam no meio da frase. As pessoas falam do que sentem em vez de sentir.',
  'Aqui a Lua está em casa, então tudo bate fundo. As pessoas ficam grudentas, nostálgicas ou magoadas em silêncio.',
  'As pessoas precisam ser notadas. Quem se sentir ignorado vai dar um jeito nisso.',
  'Todo mundo enxerga o que está errado em tudo, inclusive em você. A preocupação se disfarça de ajuda.',
  'As pessoas mantêm a paz por fora e anotam tudo por dentro. Ninguém vai escolher o restaurante.',
  'Aqui a Lua está em queda. A desconfiança está alta, o ciúme ronda e ninguém diz o que pensa.',
  'As pessoas estão inquietas e sinceras até perder a noção. São feitas promessas que ninguém vai cumprir.',
  'Aqui a Lua está em exílio. Sentimentos são tratados como um incômodo, e as pessoas parecem frias.',
  'As pessoas ficam distantes e analíticas. Alguém próximo pode te tratar como colega de trabalho.',
  'Os limites se dissolvem. As pessoas absorvem o humor umas das outras, choram com propaganda e perdem as chaves.',
];
const retro = {
  Mercury: { excuse: 'As mensagens se perdem, os aparelhos fazem birra e gente do seu passado acha o seu número.', people: 'As pessoas interpretam mal o tom, esquecem o que combinaram e respondem no grupo errado. Ex e velhos amigos reaparecem. Onde mais dói é em contratos, reservas e atualizações.', advice: 'Releia antes de enviar. Faça backup. Não trate uma mensagem estranha como a palavra final de ninguém.' },
  Venus: { excuse: 'O amor e o dinheiro estão em revisão, mesmo que ninguém tenha pedido.', people: 'As pessoas questionam relações que iam bem no mês passado. O carinho esfria ou volta de onde menos se espera. Bate arrependimento de compras e cortes de cabelo.', advice: 'Deixe as pessoas ficarem estranhas com o amor por um tempo. Adie o corte de cabelo radical.' },
  Mars: { excuse: 'A garra está em marcha a ré, então a raiva vaza pelos lados.', people: 'As pessoas fervem por dentro em vez de dizer o que foi, e depois explodem por causa de um prato sujo. A motivação some. Velhas brigas recomeçam de onde pararam.', advice: 'Não comece uma briga que você queira ganhar. Melhor terminar algo antigo.' },
  Jupiter: { excuse: 'A sorte deu uma saidinha, e o crescimento se voltou para dentro.', people: 'As pessoas perdem a fé em planos que viviam pregando. O otimismo dá mais trabalho que o normal.', advice: 'Esta semana pode duvidar. Espere antes de largar o plano.' },
  Saturn: { excuse: 'Cada obrigação pesa o dobro enquanto Saturno está parado.', people: 'As pessoas se sentem julgadas, atrasadas e responsáveis por tudo. Figuras de autoridade ficam mais frias. Velhos deveres voltam pedindo para ser terminados direito.', advice: 'Faça uma única coisa atrasada. A culpa é de Saturno, e o prazo também.' },
  Uranus: { excuse: 'O planeta das mudanças repentinas está parado, e dá para sentir a estática.', people: 'As pessoas fazem anúncios do nada. A tecnologia se comporta como se tivesse opinião. Há inquietação, mas sem alvo.', advice: 'Deixe folga na agenda. Não peça demissão de nada antes do almoço.' },
  Neptune: { excuse: 'A névoa está grossa, e parte dela vem de dentro de casa.', people: 'As pessoas estão vagas, cansadas e com uma vontade estranha de chorar. Os sonhos são vívidos. Alguém talvez finalmente pare de acreditar na própria história.', advice: 'Não assine nada que você só entendeu pela metade. Durma cedo.' },
  Pluto: { excuse: 'Alguém está desenterrando alguma coisa e provavelmente não vai admitir.', people: 'A mania de controle aparece. As pessoas ficam caladas e estratégicas, ou obcecadas por uma coisa só.', advice: 'Não entre numa disputa de poder por causa de algo pequeno.' },
  Chiron: { excuse: 'Um velho ponto sensível voltou a doer, seu ou dos outros.', people: 'As pessoas reagem demais a algo pequeno porque ele cai em cima de algo antigo.', advice: 'Se a reação é maior que a causa, a causa é mais antiga.' },
};
const pairs = {
  'Sun Mercury': ['Hoje cada um só pensa em si.', 'As pessoas se atropelam na conversa e confundem opinião com fato.'],
  'Sun Venus': ['Todo mundo quer agradar, e dá para notar.', 'As pessoas caçam elogios e gastam demais com pequenos mimos.'],
  'Sun Mars': ['Egos e pavios curtos estão dividindo um quarto pequeno.', 'As pessoas competem por coisas que não são competição. O trânsito piora.'],
  'Sun Jupiter': ['Todo mundo está exagerando e se sentindo ótimo.', 'As pessoas prometem demais, comem demais e contam demais.'],
  'Sun Saturn': ['O Sol está com Saturno em pé no peito.', 'As pessoas se sentem criticadas, travadas ou velhas. Falta elogio e os chefes estão rígidos.'],
  'Sun Uranus': ['Ninguém consegue ficar quieto nem receber ordens.', 'As pessoas se rebelam contra acordos que elas mesmas fizeram. Os planos furam.'],
  'Sun Neptune': ['O Sol está brilhando na névoa, e o bom senso também.', 'As pessoas estão sem energia, fáceis de enganar e sem saber o que querem.'],
  'Sun Pluto': ['Alguém quer o controle e não vai admitir.', 'Disputas de poder estouram por bobagem. As pessoas procuram segundas intenções.'],
  'Mercury Venus': ['Palavra doce está em promoção hoje.', 'As pessoas dizem o que é gentil em vez do que é verdade.'],
  'Mercury Mars': ['As palavras estão saindo mais afiadas do que qualquer um queria.', 'As brigas começam por mensagem. As pessoas interrompem, se apressam e enviam cedo demais.'],
  'Mercury Jupiter': ['Muito discurso, muita letra miúda.', 'As pessoas exageram e pulam os detalhes que importam.'],
  'Mercury Saturn': ['As cabeças travaram na pior versão dos fatos.', 'As pessoas estão secas e pessimistas, e demoram para responder. Notícia ruim é dada do pior jeito.'],
  'Mercury Uranus': ['Os nervos são fios desencapados, e o wifi também.', 'As pessoas soltam o que pensam, mudam de assunto e não conseguem dormir. Os aparelhos aprontam.'],
  'Mercury Neptune': ['Ninguém está ouvindo o que ninguém está dizendo.', 'Os detalhes se dissolvem, o endereço está errado e alguém não está sendo muito sincero.'],
  'Mercury Pluto': ['Todo mundo está lendo entrelinhas que não existem.', 'As conversas viram interrogatório. Os pensamentos andam em círculos.'],
  'Venus Mars': ['Está difícil separar atração de irritação.', 'A paquera vira bate-boca e depois paquera de novo. Os casais se provocam.'],
  'Venus Jupiter': ['Todo mundo quer sobremesa e ninguém quer a conta.', 'As pessoas estão generosas, preguiçosas e gastadeiras.'],
  'Venus Saturn': ['O carinho está racionado.', 'As pessoas se sentem mal-amadas ou agem sem amor. O afeto vem com condições.'],
  'Venus Uranus': ['Os corações estão mudando de ideia sem aviso prévio.', 'Paixonites repentinas, frieza repentina e compras por impulso.'],
  'Venus Neptune': ['Todo mundo está apaixonado por alguém que não existe.', 'As pessoas idealizam, suspiram e ignoram os sinais de alerta.'],
  'Venus Pluto': ['O amor ficou meio selvagem.', 'Ciúme, fixação e testes de lealdade. Alguém vai mexer no celular de alguém.'],
  'Mars Jupiter': ['Todo mundo tem certeza de que está certo e energia de sobra para provar.', 'As pessoas passam do ponto, compram brigas grandes e correm riscos bobos.'],
  'Mars Saturn': ['Um pé no acelerador, outro no freio.', 'O esforço não leva a lugar nenhum. As pessoas estão ressentidas, duras e furiosas em silêncio.'],
  'Mars Uranus': ['Alguém vai surtar e alguma coisa vai quebrar.', 'Explosões repentinas, acidentes e decisões imprudentes.'],
  'Mars Neptune': ['A vontade de brigar escorreu pelo ralo.', 'As pessoas estão passivo-agressivas, desmotivadas ou mirando no alvo errado.'],
  'Mars Pluto': ['Ninguém está disposto a perder esta discussão.', 'Raiva, ultimatos e rancor. As pessoas insistem muito além da conta.'],
  'Jupiter Saturn': ['A esperança e a cautela empataram.', 'As pessoas não sabem se crescem ou se se recolhem.'],
  'Jupiter Uranus': ['O mundo inteiro quer recomeçar do zero até sexta.', 'Grandes saltos, rompimentos repentinos e sorte improvável.'],
  'Jupiter Neptune': ['O nível de ilusão está em alerta de enchente.', 'As pessoas acreditam no que querem. Grandes promessas, planos vagos.'],
  'Jupiter Pluto': ['A ambição perdeu a educação.', 'As pessoas empurram grandes planos e não aceitam um não.'],
  'Saturn Uranus': ['As regras velhas e as novas estão brigando.', 'Tensão entre manter as coisas e mandar tudo pelos ares.'],
  'Saturn Neptune': ['O que era sólido não é mais, e isso cansa.', 'Desilusão. As pessoas questionam aquilo por que vêm trabalhando.'],
  'Saturn Pluto': ['A pressão é estrutural. Não é só você.', 'Determinação sombria. As pessoas se sentem presas a sistemas e obrigações.'],
  'Uranus Neptune': ['Tem esquisitice coletiva na água.', 'Uma geração inteira com a sensação de que a realidade está mudando.'],
  'Uranus Pluto': ['A turbulência é o ruído de fundo.', 'Uma pressão profunda e impessoal para mudar tudo.'],
  'Neptune Pluto': ['Algo muito lento está se mexendo por baixo de tudo.', 'Uma mudança tão gradual que ninguém sabe dar nome.'],
};
const moonPairs = {
  Mercury: ['A cabeça e o coração estão falando ao mesmo tempo.', 'As pessoas dizem o que sentem antes de saber o que é.'],
  Venus: ['Todo mundo precisa de um pouco mais de carinho que o normal.', 'As pessoas estão molengas, carentes e beliscando a geladeira.'],
  Mars: ['Pavio curto, mas só por algumas horas.', 'As pessoas levam para o lado pessoal e respondem na hora.'],
  Jupiter: ['Os sentimentos estão vindo em tamanho família.', 'As pessoas reagem demais, quase sempre de bom humor.'],
  Saturn: ['Está passando uma nuvenzinha fria.', 'As pessoas se sentem sozinhas, culpadas ou sem apoio por algumas horas.'],
  Uranus: ['O humor está pulando feito disco riscado.', 'As pessoas cancelam, falam sem pensar e precisam de espaço agora mesmo.'],
  Neptune: ['Algumas horas de névoa emocional.', 'As pessoas estão choronas, sonhadoras e sem escutar.'],
  Pluto: ['Hoje os pequenos sentimentos têm raízes grandes.', 'As pessoas ficam intensas por causa de algo pequeno.'],
};
const quarters = [
  { title: 'Lua nova', the: 'a lua nova', excuse: 'A Lua apagou e levou junto a energia de todo mundo.', before: 'A bateria da Lua está acabando, e a de todo mundo também.', after: 'A Lua acabou de acender de novo. Dê um ou dois dias para as pessoas.', people: 'As pessoas estão apagadas, voltadas para dentro e difíceis de alcançar. É a maré baixa do mês: cansaço e dúvida são normais, e querer ficar só também.', advice: 'Descanse. Comece algo pequeno e não conte para ninguém.' },
  { title: 'Quarto crescente', the: 'o quarto crescente', excuse: 'A meia-lua está comprando briga com os planos de todo mundo.', before: 'A meia-lua está perto, e a paciência está acabando.', after: 'A meia-lua acabou de passar, e o atrito ainda está no ar.', people: 'O que era fácil na semana passada agora encontra resistência. As pessoas ficam impacientes e forçam decisões.', advice: 'Conserte o obstáculo, não a pessoa que está perto dele.' },
  { title: 'Lua cheia', the: 'a lua cheia', excuse: 'É lua cheia. Ninguém está normal.', before: 'A lua cheia está quase aí. O transbordamento começou mais cedo.', after: 'Você está na ressaca da lua cheia.', people: 'Os sentimentos chegam ao pico e transbordam. As pessoas dormem mal, contam demais, choram, pedem em casamento e terminam namoro. O que estava em fogo baixo agora está à vista de todos.', advice: 'Acredite em mais ou menos metade do que ouvir. Decida daqui a três dias.' },
  { title: 'Quarto minguante', the: 'o quarto minguante', excuse: 'A Lua está esvaziando as gavetas, e todo mundo também.', before: 'A Lua está desacelerando, e a tolerância de todos também.', after: 'A meia-lua acabou de passar, e as pessoas ainda estão largando coisas.', people: 'As pessoas cansaram. Espere pedidos de demissão, ressentimento calado e faxina de madrugada.', advice: 'Solte alguma coisa antes que a tirem de você.' },
];
const houses = ['o eu e as primeiras impressões', 'o dinheiro e os bens', 'os irmãos, os vizinhos e as mensagens', 'o lar e a família', 'o romance, a diversão e os filhos', 'o trabalho, a saúde e a rotina', 'os parceiros e os inimigos declarados', 'as dívidas, a intimidade e os finais', 'as viagens, os estudos e as crenças', 'a carreira e a reputação', 'os amigos e os grupos', 'os segredos, o sono e a solidão'];
const phases = ['lua nova', 'quarto crescente', 'lua cheia', 'quarto minguante', 'lua crescente', 'gibosa crescente', 'gibosa minguante', 'lua minguante'];
const aspects = { 0: 'Conjunção', 60: 'Sextil', 90: 'Quadratura', 120: 'Trígono', 180: 'Oposição' };
const kinds = { total: 'total', partial: 'parcial', annular: 'anular', penumbral: 'penumbral' }, types = { lunar: 'lunar', solar: 'solar' };
const numbers = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'];
const elements = { fire: 'fogo', earth: 'terra', air: 'ar', water: 'água' }, modes = { cardinal: 'cardinal', fixed: 'fixo', mutable: 'mutável' };
const dignities = { domicile: ['domicílio', 'em casa e com força total'], exaltation: ['exaltação', 'com tratamento de visita ilustre e seus melhores modos'], detriment: ['exílio', 'longe de casa e trabalhando mal'], fall: ['queda', 'sem receber atenção, e com mágoa disso'] };

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} e ${a.at(-1)}`);
const name = (b) => bodies[b].name;
const the = (b) => ({ Sun: 'o Sol', Moon: 'a Lua', 'North Node': 'o Nodo Norte' }[b] || name(b));
const The = (b) => cap(the(b));
const of = (b) => ({ Sun: 'do Sol', Moon: 'da Lua', 'North Node': 'do Nodo Norte' }[b] || `de ${name(b)}`);
const ruledBy = (b) => ({ Sun: 'pelo Sol', Moon: 'pela Lua' }[b] || `por ${name(b)}`);
const together = (b) => `com ${the(b)}`;
const aspect = (a, angle, b) => `${name(a)} em ${aspects[angle].toLowerCase()} ${together(b)}`;
const eclipse = (e) => `eclipse ${types[e.type]} ${kinds[e.kind]}`;
const at = (time) => `${/^0?1\D/.test(time) ? 'à' : 'às'} ${time}`;
const culprit = (c) => ({ eclipse: 'do eclipse', newmoon: 'da lua nova', fullmoon: 'da lua cheia', retrogrades: 'de todos esses retrógrados', sign: `de ${signs[c.sign]}` }[c.who] || of(c.who) + (c.with ? ` e ${of(c.with)}` : ''));

const yours = ['Hoje nada está contra você.', 'Trate-se com carinho hoje.', 'Deixe a compra grande para depois.', 'Releia as mensagens antes de enviar.', 'Tenha paciência com a família.', 'Deixe o amor ser meio esquisito hoje.', 'Desacelere e coma direito.', 'Pegue leve com quem está mais perto.', 'Deixe os assuntos antigos quietos.', 'Saia com tempo de sobra.', 'Hoje, trabalho simples.', 'Perdoe se os amigos furarem.', 'Durma cedo.'];
const ups = ['', 'E charme é o que não falta.', 'O dinheiro está sendo gentil.', 'Vem uma boa conversa por aí.', 'Sua casa é seu refúgio.', 'A diversão está te procurando.', 'Pequenas rotinas vão fazer bem.', 'Tem alguém do seu lado.', 'É um bom dia para desapegar.', 'Algo novo vai te animar.', 'Seu trabalho está sendo notado.', 'Os amigos são sua alegria.', 'Hoje o descanso vai render.'];

export default {
  locale: 'pt-BR',
  ui: {
    'Blame the Sky': 'Culpa do céu', 'Something feels off today. Find out which planet did it, and how sure we are.': 'Hoje tem alguma coisa estranha. Descubra qual planeta foi, e quanta certeza a gente tem.',
    'Skip to the evidence': 'Ir para as provas', 'Day being read': 'Dia da leitura', 'Previous day': 'Dia anterior', 'Pick a day': 'Escolha um dia', 'Next day': 'Próximo dia', Today: 'Hoje',
    'Copy this excuse': 'Copiar esta desculpa', 'Open the full chart': 'Ver o mapa completo', 'Suspects. Bigger means more to blame.': 'Suspeitos. Quanto maior, mais culpa.', 'How today feels': 'Como está o dia',
    'Moods and events. Press any that are bothering you.': 'Humores e acontecimentos. Toque nos que estão te incomodando.', 'Average day': 'Dia normal', 'What’s going wrong?': 'O que deu errado?',
    'The usual suspects': 'Os suspeitos de sempre', 'The evidence': 'As provas', 'The weather ahead': 'A previsão', 'How far to look': 'Até onde olhar', Week: 'Semana', Month: 'Mês', Season: 'Trimestre', Year: 'Ano', Earlier: 'Antes', Later: 'Depois', 'Bands in the chart': 'Faixas do gráfico',
    'See it go backwards': 'Veja ele andar para trás', 'What sits in the middle': 'O que fica no centro', 'Earth in the middle': 'Terra no centro', 'Sun in the middle': 'Sol no centro', 'Planet to follow': 'Planeta para acompanhar', forwards: 'para a frente', retrograde: 'retrógrado', 'Map of the planets\' paths': 'Mapa do caminho dos planetas', 'Zoom in': 'Aproximar', 'Zoom out': 'Afastar', Play: 'Iniciar', 'Move through time': 'Andar no tempo',
    'The positions are real.': 'As posições são reais.', 'They’re computed in your browser and match NASA JPL’s to within half an arcminute.': 'Elas são calculadas no seu navegador e batem com as do JPL da NASA com margem de meio minuto de arco.', 'The meanings are tradition.': 'Os significados são tradição.',
    'Confidence is how strongly astrologers would point at a thing, based on how exact it is and how well it fits what you picked. It isn’t evidence. If something keeps feeling wrong after the sky clears, it’s worth asking the person.': 'A confiança é o quanto um astrólogo apontaria o dedo para aquilo, conforme a exatidão e o quanto combina com o que você escolheu. Não é prova científica. Se algo continuar estranho depois que o céu abrir, vale perguntar para a pessoa.',
    'Your sign': 'Seu signo', 'That’s me': 'Sou eu', 'Nope': 'Não', 'What’s your sign?': 'Qual é o seu signo?', 'It’s the sign the Sun was in when you were born. Born on the first or last day of one? It depends on the year and the hour. Your sign stays on this device.': 'É o signo em que o Sol estava quando você nasceu. Nasceu no primeiro ou no último dia de um deles? Depende do ano e da hora. Seu signo fica neste aparelho.', 'No sign, just the sky': 'Sem signo, só o céu',
    'Plan my month': 'Planejar meu mês', Done: 'Pronto', 'Clear all': 'Limpar', 'Show the suspects as': 'Mostrar os suspeitos como', Planets: 'Planetas', Faces: 'Caras', Symbols: 'Símbolos', 'The full chart': 'O mapa completo', Close: 'Fechar', Language: 'Idioma',
  },
  signs, bodies, houses, cap, list,
  labels: { Eclipse: 'Eclipse', Retro: 'Retrógrados', Earth: 'Você' },

  todayAt: (time) => `hoje ${at(time)}`,
  onDay: (date) => date,

  moods: { M: 'Perrengues', D: 'Atrasos', P: 'Dívidas', U: 'Surpresas', E: 'Términos', L: 'Saudade', S: 'Tristeza', F: 'Cansaço', C: 'Confusão', X: 'Ansiedade', A: 'Raiva', V: 'Altos e baixos' },
  claim: (p, f) => `As pessoas estão ${{ L: 'suspirando por alguém', S: 'de coração pesado', F: 'sem bateria', C: 'sem falar coisa com coisa', X: 'com os nervos à flor da pele', A: 'de pavio curto', V: 'numa montanha-russa' }[p] || 'bem, na medida do possível,'} e ${{ M: 'tudo resolve quebrar', D: 'está tudo atrasado', P: 'o dinheiro escorre pelos dedos', U: 'nada sai como planejado', E: 'alguma coisa está acabando' }[f] || 'o destino está na dele'}.`,
  score: (mood, v, usual) => `${mood}, ${v} de 100${usual === null ? '' : `, normalmente ${usual}`}`,
  remedies: { M: 'Tudo quebrando? Vá com calma, use a caneca velha e salve o trabalho.', D: 'Nada anda? Leve um lanche e um livro. Não é você.', P: 'Dinheiro escorrendo? Durma antes de decidir.', U: 'Os planos furaram? Mantenha igual uma coisa pequena.', E: 'Algo acabando? Fique com a parte boa. Anote.', L: 'Saudade? Escreva para quem sempre responde.', S: 'Para baixo? Saia por dez minutos. Já conta como vitória.', F: 'Sem bateria? Faça uma coisa só e pare. Descansar conta.', C: 'Cabeça nublada? Anote e decida amanhã.', X: 'Com os nervos à flor da pele? Solte o ar devagar e ocupe as mãos.', A: 'Clima quente? Dê uma volta antes de responder.', V: 'Montanha-russa? Coma alguma coisa e veja como fica.', sleep: 'Dormiu mal? Tarefas fáceis hoje e cama cedo.', said: 'Falou demais? Uma desculpa curta resolve quase tudo.', ignored: 'Te ignoraram? Estão no mundo da lua. Pergunte algo simples.', work: 'Caos no trabalho? Escolha o que importa e deixe o resto.' },
  troubleGroups: ['Eu', 'Os outros', 'A vida'],
  troubles: { X: 'Nervos à flor da pele', S: 'Tristeza sem motivo', F: 'Cansaço sem fim', C: 'Não consigo pensar direito', sleep: 'Dormi mal e sonhei esquisito', said: 'Falei o que não devia', V: 'As pessoas estão estranhas', A: 'Todo mundo está com raiva', L: 'Ex mandou mensagem', ignored: 'Sinto que me ignoram', M: 'Tudo está quebrando', D: 'Nada anda', P: 'Problemas de dinheiro', U: 'Meus planos furaram', E: 'Alguma coisa acabou', work: 'O trabalho está um caos' },

  causes: {
    eclipse: ({ e, when }) => ({
      title: `${cap(eclipse(e))} em ${signs[e.sign]}`,
      excuse: when < 0 ? 'Um eclipse está chegando, e todo mundo está tenso sem saber por quê.' : when > 0 ? 'Você ainda está no rastro de um eclipse. As coisas estão se assentando onde caíram.' : 'É eclipse. Tudo pode acontecer.',
      people: 'Os eclipses são as reviravoltas da astrologia. As pessoas vão embora, chegam, confessam e desabam. Tudo parece coisa do destino, o sono é ruim e ninguém age como sempre por umas duas semanas antes e depois.',
      advice: 'Observe o que vem à tona. Não force nada.',
      term: `Um ${eclipse(e)} em ${signs[e.sign]}, perto dos nodos lunares.`,
    }),
    phase: ({ quarter, sign, when, phase, isSuper, angle, lit, km }) => {
      const q = quarters[quarter];
      return {
        title: when === 'exact' ? `${isSuper ? `Super${q.title.toLowerCase()}` : q.title} em ${signs[sign]}` : when === 'far' ? cap(phases[phase]) : `${cap(q.the)} ${when === 'before' ? 'está chegando' : 'acabou de passar'}`,
        excuse: when === 'far' ? 'A Lua está entre seus grandes momentos, então só pode levar parte do crédito.' : when === 'exact' ? q.excuse : q[when],
        people: q.people, advice: q.advice,
        term: `A Lua está ${angle}° à frente do Sol e ${lit}% iluminada.${isSuper ? ` No momento exato da fase ela está a ${km} km, então conta como superlua.` : ''}`,
      };
    },
    retro: ({ body, state, startsLater, endsLater, from, to: end }) => {
      const n = name(body), turning = /^(to|in)(Retro|Direct)$/.test(state);
      return {
        title: `${n} ${{ toRetro: 'está prestes a ficar retrógrado', inRetro: 'acabou de ficar retrógrado', toDirect: 'está prestes a ficar direto', inDirect: 'acabou de ficar direto', shadowBefore: 'está na sombra do retrógrado', shadowAfter: 'está na sombra do retrógrado', retrograde: 'está retrógrado', slowing: 'está desacelerando' }[state]}`,
        excuse: state === 'shadowBefore' ? `${n} ainda não virou, mas já está pisando no chão onde vai tropeçar.` : state === 'shadowAfter' ? `${n} já está direto, mas ainda está limpando a própria bagunça.` : retro[body].excuse,
        people: retro[body].people, advice: retro[body].advice,
        term: `${turning ? 'Dizem que um planeta fica mais forte quando está estacionário, ou seja, quando parece parar antes de mudar de direção. ' : ''}${n} ${startsLater ? 'estaciona' : 'estacionou'} retrógrado a ${from.deg}° de ${signs[from.sign]} e ${endsLater ? 'estaciona' : 'estacionou'} direto a ${end.deg}° de ${signs[end.sign]}. Rege ${bodies[body].rules}.`,
      };
    },
    pileup: ({ planets }) => ({
      title: `${cap(numbers[planets.length])} planetas retrógrados ao mesmo tempo`,
      excuse: 'Com tanto céu andando para trás, ir para a frente é pedir demais.',
      people: `${list(planets.map(name))} estão em marcha a ré. A vida parece burocracia: tudo volta para mais uma revisão e nada anda.`,
      advice: 'Refaça, conserte e reveja. Lance depois.',
      term: 'Os planetas exteriores passam uns cinco meses por ano retrógrados, então três ao mesmo tempo é comum. Cinco ou mais é mais raro.',
    }),
    aspect: ({ a, b, pair, angle, hard, orb, applying }) => {
      const p = pair ? pairs[pair] : moonPairs[b];
      return {
        title: aspect(a, angle, b),
        excuse: hard ? p[0] : `${The(a)} e ${the(b)} estão se dando bem, e isso empresta a todo mundo um pouco de ${bodies[b].gift}.`,
        people: hard ? p[1] : `Um ângulo fácil entre ${bodies[a].noun} e ${bodies[b].noun}. Dá uma aliviada.`,
        advice: !hard ? 'Aproveite enquanto dura.' : pair ? 'Diga em voz alta qual é a tensão antes que ela ache a própria saída.' : 'Espere algumas horas. Passa rápido.',
        term: `${aspects[angle]} (${angle}°), a ${orb}° do ponto exato. ${applying ? 'É aplicativo: ainda está crescendo' : 'É separativo: está se apagando'}.`,
      };
    },
    moonSign: ({ sign, mode, element, ruler }) => ({
      title: `Lua em ${signs[sign]}`, excuse: `O humor do dia vai ${ways[sign]}.`, people: moons[sign],
      advice: 'A Lua muda de signo a cada dois dias e meio, então isso passa logo.',
      term: `Um signo ${modes[mode]} de ${elements[element]}, regido ${ruledBy(ruler)}.`,
    }),
    outOfBounds: ({ dec, north, max }) => ({
      title: 'Lua fora dos limites', excuse: 'A Lua passou dos limites do Sol, e os humores foram atrás.',
      people: 'As pessoas fazem coisas em que normalmente pensariam duas vezes. As regras emocionais parecem opcionais.',
      advice: 'Aproveite as esquisitices. Só não transforme em regra.',
      term: `A declinação da Lua é de ${dec}° ${north ? 'norte' : 'sul'}, além do máximo do Sol, que é de ${max}°.`,
    }),
    firstDegree: ({ body, sign, deg, speed }) => ({
      title: `${name(body)} no primeiro grau de ${signs[sign]}`, excuse: `${The(body)} trocou de roupa, e todo mundo está se acostumando com o visual.`,
      people: `${cap(bodies[body].rules)} agora vão ${ways[sign]}.`, advice: 'Dê uns dias antes de decidir que você odeia.',
      term: `Um ingresso, a ${deg}° de ${signs[sign]}, andando ${speed}° por dia.`,
    }),
    lastDegree: ({ body, sign, deg }) => ({
      title: `${name(body)} no último grau de ${signs[sign]}`, excuse: 'Este é o grau anarético, em que tudo parece a última hora antes do prazo.',
      people: `${cap(bodies[body].rules)} parecem urgentes e pela metade.`, advice: 'A urgência é emprestada. Termine uma coisa só.',
      term: `O grau 29, ou anarético: ${deg}° de ${signs[sign]}.`,
    }),
    stellium: ({ planets, sign }) => ({
      title: `${cap(numbers[planets.length])} astros amontoados em ${signs[sign]}`, excuse: `O céu inteiro vai ${ways[sign]}.`,
      people: `${cap(list(planets.map(the)))} estão em ${signs[sign]}. Todo mundo está pendendo para o mesmo lado, e é demais.`,
      advice: 'Faça o contrário dos outros por uma hora.', term: 'Isto é um stellium: quatro astros ou mais no mesmo signo.',
    }),
    voidMoon: ({ sign, next, by }) => ({
      title: 'Lua fora de curso', excuse: 'A Lua está entre um compromisso e outro, então nada do que se fizer agora vai vingar.',
      people: 'As pessoas divagam, esquecem o que foram fazer e começam coisas que não dão em nada. As reuniões de agora vão se repetir.',
      advice: `Espere a Lua entrar em ${signs[next]}.`,
      term: `A Lua já fez seu último aspecto maior em ${signs[sign]}${by ? `, ${together(by)}` : ''}, e ainda não chegou a ${signs[next]}.`,
    }),
  },

  page: {
    brand: 'Culpa do céu',
    blame: (c) => `A culpa é ${culprit(c)}`,
    ownIt: ['Talvez essa seja culpa sua.', 'Hoje o céu quase não tem nada a ver com isso.'],
    trim: /^(.*?)\. É lua cheia\. /,
    onEarth: 'Provavelmente é alguma coisa da Terra.',
    guilt: ['Visto nas redondezas', 'Provável cúmplice', 'Muito suspeito', 'Principal suspeito', 'Pego no flagra'],
    eases: (when) => `Passa até ${when}.`, easesTomorrow: 'Passa amanhã.',
    clear: 'Já conferi. O céu está limpo. Essa talvez seja culpa minha.',
    excuse: (day, title, excuse, eases) => `Não me responsabilizo por ${day || 'hoje'}. ${title}. ${excuse} ${eases}`.trim(),
    yourSign: 'Seu signo',
    yours, ups, goodDay: (a) => `Bom dia para ${list(a)}.`, planAhead: 'Planejar',
    iAm: (me) => `Além disso, sou de ${signs[me]}.`,
    guessHint: 'Escolha dois ou mais e eu adivinho seu signo.', guess: (s) => `Você tem cara de ${signs[s]}.`,
    guessRight: (s) => `${signs[s]}. Eu sabia.`, guessWrong: (s) => `${signs[s]}? Você disfarça bem.`, guessKnown: (s) => `Leitura para ${signs[s]}.`,
    copy: 'Copiar esta desculpa', copied: 'Copiada', copyPrompt: 'Copie sua desculpa:',
    act: 'Como as pessoas agem:', advice: 'O que fazer:', when: 'Quando:', fromTo: (a, b) => `de ${a} até ${b}.`, terms: 'Em termos astrológicos:',
    showMore: (n) => `Mostrar mais ${n}`,
    earth: ['Alguma coisa da Terra', 'O sono, o almoço ou algo que alguém disse de verdade.', 'É o que sobra se não foi nenhum dos três principais suspeitos. A astrologia acha pouco provável. Claro que acha.'],
    fullMoon: 'Lua cheia?',
    fullNow: (when) => `Sim. Momento exato: ${when}.`,
    fullSoon: (n) => `Quase. É ${n === 1 ? 'amanhã' : 'daqui a dois dias'}.`,
    fullPast: (n) => `Passou raspando. Foi ${['hoje mais cedo', 'ontem', 'há dois dias'][n]}.`,
    fullNo: (phase, n, date) => `Não, a fase é ${phases[phase]}. A próxima lua cheia é daqui a ${n} dias: ${date}.`,
    mercury: 'Mercúrio retrógrado?', mercuryYes: (when) => `Sim, até ${when}.`, mercuryNo: (when) => `Não, Mercúrio tem álibi. O próximo já tem data: ${when}.`,
    others: 'Outros retrógrados?', othersYes: (rs) => `Sim: ${list(rs.map((r) => `${name(r.body)} (até ${r.until})`))}.`, othersNo: 'Nenhum. Todo o resto está andando para a frente.',
    eclipse: 'Eclipse?', eclipseYes: (e, when) => `Sim, é temporada de eclipses. ${cap(eclipse(e))}, ${when}.`, eclipseNo: (when) => `Não. O próximo: ${when}.`,
  },

  weather: {
    levels: ['Calmo', 'Leve', 'Agitado', 'Difícil', 'Brutal'],
    bands: { AV: 'Explosões', XC: 'Nervos', PE: 'Perdas', LS: 'Mágoas', FD: 'Peso', MU: 'Caos' },
    span: (a, b) => `${a} a ${b}`,
    nothing: 'Quase nada para culpar',
    mostly: (title, band) => `${title}. Principalmente ${band.toLowerCase()}.`,
    calmest: (date) => `O mais calmo: ${date}`, calmAdvice: 'Marque aquela conversa difícil para esse dia.',
    phase: (q, e) => `${cap(phases[q])}${e ? `, com ${eclipse(e)}` : ''}`,
    phaseOn: (q, sign, date, e) => `${cap(phases[q])} em ${signs[sign]}, ${date}${e ? `, com ${eclipse(e)}` : ''}`,
    retrograde: (b) => `${name(b)} retrógrado`,
    day: 'Dia da previsão', read: 'Ler este dia', open: (month) => `Abrir ${month}`,
    stacked: 'Quanto mais alto, pior. Toque numa faixa para ver só ela.', alone: (band) => `Só ${band.toLowerCase()}, de 0 a 100. Toque de novo para ver tudo.`, smoothed: 'Média de uma semana.',
  },

  plan: {
    title: 'Planejar meu mês', done: 'Pronto', again: 'Toque de novo para incluir mais um.', intro: 'Toque no que vem por aí. Toque de novo para incluir mais um.',
    kinds: { meeting: 'Reunião importante', talk: 'Conversa difícil', start: 'Começar algo', fix: 'Consertar coisas', solo: 'Trabalhar só', creative: 'Criar algo', chores: 'Lavar, limpar', shop: 'Compras grandes', cook: 'Cozinhar muito', friends: 'Ver os amigos', party: 'Dar uma festa', date: 'Encontro a dois' },
    nouns: { meeting: 'fazer reuniões', talk: 'ter conversas difíceis', start: 'começar coisas', fix: 'consertar coisas', solo: 'trabalhar só', creative: 'criar algo', chores: 'arrumar a casa', shop: 'fazer compras', cook: 'cozinhar', friends: 'ver os amigos', party: 'dar uma festa', date: 'um encontro' },
    fits: ['Difícil', 'Mais ou menos', 'Razoável', 'Bom', 'O melhor'], shade: (k) => `Quanto mais verde, melhor para ${k}.`, shadeAll: 'Quanto mais verde, mais gentil o dia.',
    hint: 'Cada coisa vai para o melhor dia que sobrar. Toque num dia para ver para o que ele serve.',
    count: (n) => `${n} no plano`, full: (k) => `Não sobrou dia para ${k}. Libere um e tente de novo.`,
    why: (moon, low) => `${moon === null ? '' : `A Lua está em ${signs[moon]}, o que ajuda. `}${low.length ? `${cap(list(low))}.` : moon === null ? 'É o melhor dia que sobrou.' : ''}`,
    low: { M: 'as coisas não estão quebrando', D: 'tudo está andando', P: 'o dinheiro está estável', U: 'os planos estão de pé', E: 'nada está desmoronando', L: 'os corações estão em paz', S: 'o astral está bom', F: 'as pessoas têm energia', C: 'as cabeças estão claras', X: 'os nervos estão calmos', A: 'ninguém está de mau humor', V: 'o humor está estável' },
    idle: (from, to) => `A Lua está fora de curso ${from && to ? `${at(from).replace(/^à/, 'da')} ${at(to)}` : from ? `a partir ${at(from).replace(/^à/, 'da')}` : to ? `até ${at(to)}` : 'o dia todo'}. ${from || to ? 'Se der, comece fora desse horário.' : 'Vá com calma.'}`,
    expect: 'O que esperar:', tip: 'Dica:', whyLabel: 'Por quê:', good: 'Bom para:', easy: 'Pegue leve:',
    cant: 'Esse dia não dá', can: 'Esse dia dá, sim', remove: 'Tirar', here: 'Passar para cá',
    list: 'Seu plano', empty: 'Nada ainda.', typical: 'Preencher um mês típico', clear: 'Começar de novo',
    week: 'Os próximos sete dias', moods: 'Sua semana em humores', moodsNote: 'Mais escuro é mais forte. Planeje em volta do escuro.', today: 'Hoje',
    steps: ['muito baixo', 'baixo', 'médio', 'alto', 'muito alto'],
    tips: {
      meeting: ['Que seja curta, e fale primeiro. Vão decidir rápido.', 'Leve números e um lanche. Ninguém vai ter pressa.', 'Leve uma pauta, ou vão render nove assuntos paralelos.', 'Pergunte como as pessoas estão antes de pedir algo.'],
      talk: ['Diga em uma frase e pare. Melhor caminhando.', 'Seja específico sobre o que quer mudar.', 'Converse ao vivo. As mensagens vão se multiplicar.', 'Comece pelo que você gosta na pessoa. Leve lenços.'],
      start: ['Comece antes de terminar de se preocupar.', 'Comece pela base sem graça. Ela vai durar.', 'Conte para três pessoas. Uma delas pode ajudar.', 'Comece em silêncio. Deixe ficar ruim por uma semana.'],
      fix: ['Backup primeiro. Vai dar vontade de correr.', 'Ótimo para aquele conserto chato que você sempre adia.', 'Leia o manual. Hoje ele faz sentido.', 'Procure vazamentos, nos canos e no software.'],
      solo: ['Ligue o cronômetro e tente ganhar dele.', 'Celular na gaveta. Um período longo e só.', 'Escreva, organize, zere os e-mails. O profundo fica para depois.', 'Fone, cobertor e um problema difícil.'],
      creative: ['Faça grande e rápido. Depois você conserta.', 'Use as mãos: argila, madeira, pão.', 'Escreva, ou faça com alguém.', 'Música, pouca luz e nenhum plano.'],
      chores: ['Música alta, vinte minutos e pronto.', 'A lavagem grande e aquele armário da vergonha.', 'Ligue para alguém e dobre a roupa conversando.', 'Lave os lençóis. Passe pano. A água quer ajudar.'],
      shop: ['Leve uma lista. Você vai querer o vermelho.', 'Bom dia para o que dura: sapato, panela, colchão.', 'Compare três e pergunte a alguém.', 'Coma antes. Não compre nada só porque parecia sozinho.'],
      cook: ['Chili, curry, qualquer coisa na brasa.', 'Legumes assados, pão, e encha o freezer.', 'Várias coisinhas: saladas, wraps, pastinhas.', 'Sopa. Uma panela grande. Guarde um pouco para alguém.'],
      friends: ['Façam algo: boliche, trilha, uma aposta boba.', 'Boa comida e sofá confortável. Ninguém vai querer ir embora.', 'Um café ou um jogo de tabuleiro. Eles vêm para conversar.', 'Perto da água, ou no sofá de alguém.'],
      party: ['Um lugar para dançar. Comida apimentada. Alguém vai discursar.', 'Em casa, com comida demais. Vão chegar tarde e sair mais tarde ainda.', 'Misture as turmas. Petiscos e nada de lugar marcado.', 'Pouca luz, boa música e uma panela de algo quente. Vai ter abraço na cozinha.'],
      date: ['Tentem algo em que nenhum dos dois é bom.', 'Um jantar de verdade. Peçam sobremesa.', 'Uma livraria e depois um drinque. Faça perguntas estranhas.', 'Cozinhem juntos ou caminhem perto da água.'],
    },
    expects: moons,
  },

  sky: {
    play: 'Iniciar', pause: 'Pausar', retrograde: 'retrógrado',
    back: (b, sign, from, until) => `${name(b)} está retrógrado em ${signs[sign]} de ${from} a ${until}.`,
    forward: (b, sign, next) => `${name(b)} está avançando por ${signs[sign]}. ${next ? `Fica retrógrado de novo em ${next}.` : 'Vai ficar retrógrado de novo mais adiante.'}`,
    earth: 'Esta é a vista que a astrologia usa, com a Terra parada. A parte rosa de cada laço é onde o planeta desliza para trás em relação aos signos.',
    sun: (b, inner) => `Visto do Sol, nada anda para trás. ${inner ? `${name(b)} ultrapassa a Terra pela pista de dentro` : `A Terra ultrapassa ${name(b)} pela pista de dentro`}, e a linha de visão entre os dois gira para trás na passagem.`,
  },

  chart: {
    aspect,
    wheel: 'Roda do zodíaco. Todas as posições estão na lista abaixo.',
    angles: ['ASC', 'DSC', 'MC', 'FC'],
    intro: (date) => `${date}. Zodíaco tropical, visto do centro da Terra.`,
    hard: 'Aspectos tensos', easy: 'Aspectos fáceis',
    rising: (sign, asc, mc) => `<strong>O ascendente é ${signs[sign]}</strong>, a ${asc}, com o Meio do Céu a ${mc}. As casas são de signos inteiros. Neste momento as primeiras impressões vão ${ways[sign]}.`,
    locate: 'Usar minha localização para ascendente e casas', stays: 'Sua localização fica neste navegador.', asking: 'Pedindo a localização ao seu navegador…',
    noLocation: 'Este navegador não consegue compartilhar a localização, então não há casas.', refused: 'A localização não foi compartilhada. Permita para este site nas configurações do navegador e tente de novo.',
    reading: 'A leitura',
    sunMoon: (sun, moon, phase, lit) => `O Sol está em ${signs[sun]}, então a temporada como um todo vai ${ways[sun]}. A Lua está em ${signs[moon]} (${phases[phase]}, ${lit}% iluminada). ${moons[moon]}`,
    balance: (el, n, missing, mode) => `O elemento dominante é ${elements[el]}, com ${n} dos dez planetas, e isso deixa as pessoas ${{ fire: 'impulsivas e barulhentas', earth: 'práticas e difíceis de mover', air: 'falantes e difíceis de decifrar', water: 'sensíveis e fáceis de encharcar' }[el]}. ${missing.length ? `Não há nada de ${list(missing.map((m) => elements[m]))}, então pode faltar ${list(missing.map((m) => ({ fire: 'motivação', earth: 'bom senso', air: 'perspectiva', water: 'compaixão' }[m])))}. ` : ''}A modalidade dominante é a ${{ cardinal: 'cardinal', fixed: 'fixa', mutable: 'mutável' }[mode]}, então as pessoas estão ${{ cardinal: 'começando coisas', fixed: 'se recusando a ceder', mutable: 'mudando de ideia' }[mode]}.`,
    retro: (bs) => (!bs.length ? 'Não há nada retrógrado. Essa desculpa não está disponível.' : bs.length > 1 ? `${list(bs.map(name))} estão retrógrados, e isso vira os assuntos deles para dentro e para trás. Em revisão: ${list(bs.slice(0, 3).map((b) => bodies[b].noun))}.` : `${name(bs[0])} está retrógrado, e isso vira os assuntos dele para dentro e para trás. Em revisão: ${bodies[bs[0]].noun}.`),
    voidNow: (end) => `A Lua está fora de curso até ${end}.`,
    voidNext: (start, startTime, endDay, endTime) => `Próxima Lua fora de curso: ${start.includes(startTime) ? start : `${start}, ${at(startTime)}`}, até ${endDay}, ${at(endTime)}.`,
    helping: 'O que está ajudando:',
    yours: (me) => `Para ${signs[me]}`, yoursIntro: (me) => `Conte de ${signs[me]} até cada planeta e você descobre em que parte da sua vida ele está.`,
    placements: 'Posições', retrograde: 'retrógrado', inSign: (b, sign) => `${name(b)} em ${signs[sign]}`, house: (n) => `, casa ${n}`,
    placement: (b, sign, house, dignity) => `${bodies[b].feel} ${ways[sign]}. ${The(b)} rege ${bodies[b].rules}.${house ? ` Está na casa ${house}: ${houses[house - 1]}.` : ''}${dignity ? ` Aqui ${the(b)} está em ${dignities[dignity][0]}: ${dignities[dignity][1]}.` : ''}`,
    aspects: 'Aspectos', orb: (orb, applying) => `, orbe ${orb}, ${applying ? 'aplicativo' : 'separativo'}`,
    chiron: (b, hard) => `${cap(bodies[b].rules)} ${hard ? 'apertam velhas feridas' : 'ajudam a fechar velhas feridas'}.`,
    isPhase: (phase) => `Esta é a fase da Lua: ${phases[phase]}.`, background: 'Uma influência de fundo.',
    positions: 'Posições exatas', columns: ['Astro', 'Longitude', 'Latitude', 'Declinação', 'Movimento diário'], mean: 'O Nodo Norte e Lilith são os pontos médios.',
  },
};
