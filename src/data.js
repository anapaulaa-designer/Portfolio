import { isEN } from './i18n.js';
import { en } from './data-en.js';
// Conteúdo do portfólio. Edite aqui para atualizar textos, imagens e links.

export const profile = {
  name: 'Ana Paula Araujo',
  fullName: 'Ana Paula Araújo Santos',
  role: 'UX e Product Designer',
  city: 'Uberlândia, MG',
  coords: '18°55′S  48°16′O',
  email: 'anapaulaa.designer@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anapaulaa-designer',
};

// Categorias: cada uma vira uma trilha colorida e uma região no mapa
export const categories = [
  { id: 'web', name: 'Web e mobile', color: '#e8335e', label: { x: 820, y: 1080, rotate: -8 } },
  { id: 'soft', name: 'Softwares', color: '#1d4e89', label: { x: 1760, y: 590, rotate: 6 } },
  { id: 'brand', name: 'Identidade visual', color: '#e39b1a', label: { x: 820, y: 1400, rotate: -4 } },
];

export const projects = [
  {
    slug: 'fator-rh',
    category: 'web',
    name: 'Fator RH',
    kind: 'App mobile',
    area: 'Gestão de pessoas',
    accent: '#1f6fa0',
    accentSoft: '#d7ecf7',
    cover: 'img/fator/cover.webp',
    video: 'video/fator-rh.mp4',
    poster: 'img/fator/poster.webp',
    screensCount: 30,
    tools: ['Adobe XD', 'Illustrator'],
    prototype: 'https://xd.adobe.com/view/319ebc2f-266a-4101-a08d-4a843effe26d-64cd/',
    summary:
      'Redesenhei o app de gestão por competências da Fator RH: avaliei o app antigo, reorganizei os fluxos e a arquitetura de informação e desenhei todas as telas do ciclo de desempenho, do login à conclusão da avaliação, com as transições do protótipo.',
    challenge:
      'O app antigo funcionava, mas cansava quem usava: ícones de clip-art com pouco contraste, funções desativadas em cinza sem explicação, uma barra de oito ícones sem rótulo repetida em todas as telas e notas escolhidas em listas suspensas. O desafio de UX era reduzir a carga cognitiva de quem avalia várias pessoas pelo celular, sem perder o rigor de cada indicador.',
    decisions: [
      {
        title: 'Home organizada por intenção',
        text: 'Problema: no app antigo, as funções eram ícones de clip-art e algumas apareciam em cinza, sem dizer por quê. Solução: oito blocos grandes, um por tarefa, com ícone e rótulo no mesmo estilo (reconhecer em vez de lembrar) e um contador de pendências em cima do que pede atenção.',
        img: 'img/fator/home.webp', loop: ['img/fator/home.webp', 'img/fator/avaliacao.webp'],
      },
      {
        title: 'Escala de cor para decidir rápido',
        text: 'Problema: no app antigo, a nota ficava escondida numa lista suspensa, misturada ao nome do indicador. Solução: cada indicador mostra a descrição e uma fileira de botões do vermelho ao verde, com toque grande e leitura imediata, e a justificativa só aparece quando o gestor pede.',
        img: 'img/fator/avaliacao1-2.webp', loop: ['img/fator/avaliacao1-1.webp', 'img/fator/avaliacao1-2.webp'],
      },
      {
        title: 'Prevenção de erro no fim do fluxo',
        text: 'Concluir encerra o processo e não pode ser desfeito. Por isso o app pede confirmação explicando a consequência, e sair no meio pergunta antes de descartar o que foi preenchido.',
        img: 'img/fator/avaliacao1-6.webp',
      },
    ],
    beforeAfterKind: 'phone',
    beforeAfter: [
      { title: 'Tela inicial', text: 'Antes, ícones de clip-art e funções inativas em cinza, sem explicar por quê. Depois, blocos com ícone e rótulo no mesmo estilo e um contador mostrando o que está pendente.', before: 'img/fator/antes-home.webp', after: 'img/fator/home.webp' },
      { title: 'Escolher a tarefa', text: 'Antes, dois botões pequenos e uma barra de oito ícones sem rótulo em todas as telas. Depois, botões grandes com área de toque generosa e a navegação recolhida, para a tela mostrar só a decisão do momento.', before: 'img/fator/antes-feedback.webp', after: 'img/fator/feedback.webp' },
      { title: 'Dar a nota', text: 'Antes, competência e indicador eram escolhidos em listas suspensas e a nota vinha escondida no texto da opção. Depois, cada indicador mostra a descrição e uma escala de cor de 0 a 10: um toque por nota.', before: 'img/fator/antes-indicador.webp', after: 'img/fator/avaliacao1-2.webp' },
    ],
    gallery: [
      'img/fator/login.webp',
      'img/fator/home.webp',
      'img/fator/feedback.webp',
      'img/fator/avaliacao.webp',
      'img/fator/avaliacao1.webp',
      'img/fator/avaliacao1-1.webp',
      'img/fator/avaliacao1-2.webp',
    ],
    galleryType: 'phone',
    // posição no mapa (coordenadas do mapa 2400×1600)
    approach: [
      { title: 'Avaliei o app antigo', text: 'Percorri o app antigo tela a tela e listei os problemas: falta de rótulos, baixo contraste, funções inativas sem explicação e notas escondidas em listas suspensas.' },
      { title: 'Mapeei o ciclo', text: 'Desenhei o fluxo completo do ciclo de desempenho (avaliar, justificar, planejar, acompanhar) para entender onde o gestor travava e o que precisava estar a um toque.' },
      { title: 'Organizei a informação', text: 'Agrupei as tarefas por intenção na home e separei avaliação de colaborador de autoavaliação, com contadores de pendências em cada porta.' },
      { title: 'Prototipei a interação', text: 'No XD, montei o protótipo com auto-animate para validar com o cliente o ritmo do fluxo: filtros que se recolhem, cards que abrem e campos de justificativa que surgem só quando são pedidos.' },
    ],
    impact: [
      { title: 'Menos esforço por avaliação', text: 'A nota vira um toque numa escala colorida, em vez de digitar números em formulário.' },
      { title: 'Pendências sempre visíveis', text: 'O gestor sabe o que falta sem abrir nada, pelos contadores da home.' },
      { title: 'Menos erro irreversível', text: 'A confirmação antes de concluir evita fechar uma avaliação por engano.' },
    ],
    pin: { x: 620, y: 900 },
  },
  {
    slug: 'vitazure',
    category: 'web',
    name: 'Vitazure',
    kind: 'Plataforma web',
    area: 'Saúde mental',
    accent: '#0a8fd6',
    accentSoft: '#dcf1fc',
    cover: 'img/vita/cover.webp',
    video: 'video/vitazure.mp4',
    poster: 'img/vita/poster.webp',
    screensCount: 11,
    tools: ['Adobe XD', 'Illustrator'],
    prototype: 'https://xd.adobe.com/view/8476a0ed-7c58-45a0-bc37-fdd6c902263d-d125/',
    summary:
      'Fui responsável pela experiência e pela interface da plataforma: jornada de quem busca terapia, perfil dos psicólogos, agendamento, pagamento, área para empresas e o design system.',
    challenge:
      'Quem procura terapia pela primeira vez muitas vezes não sabe nomear o que precisa, e uma lista enorme de profissionais paralisa. Era preciso guiar a escolha com empatia, sem parecer um formulário de triagem, e ao mesmo tempo atender empresas que compram atendimento para o time.',
    decisions: [
      {
        title: 'Uma jornada de descobertas',
        text: 'Problema: filtros como “abordagem” e “especialidade” não fazem sentido para quem nunca fez terapia. Solução: perguntas em primeira pessoa (“Eu sou…”, “Estou procurando…”) com respostas em chips, que filtram por trás sem exigir vocabulário técnico.',
        img: 'img/vita/descobertas.webp', loop: ['img/vita/filtros.webp', 'img/vita/descobertas.webp'],
      },
      {
        title: 'Perfil que responde as dúvidas antes da pergunta',
        text: 'Reuni no mesmo card tudo o que pesa na decisão (valor, especialidades, avaliações, formação e horários livres) e coloquei o agendamento direto no calendário da semana, reduzindo passos até a consulta.',
        img: 'img/vita/filtros1.webp',
      },
      {
        title: 'Um caminho próprio para empresas',
        text: 'Empresas têm outra tarefa: comprar pacotes e acompanhar o uso. Criei uma área com extrato de consultas e gráficos, sem misturar com a experiência íntima de quem busca terapia.',
        img: 'img/vita/gestao.webp',
      },
      {
        title: 'Consistência com design system',
        text: 'Documentei tipografia, cores, sombras e todos os estados de botões e ícones. Isso reduz decisões repetidas no desenvolvimento e mantém a interface previsível para o usuário.',
        img: 'img/vita/designsystem.webp',
      },
    ],
    gallery: [
      'img/vita/login.webp',
      'img/vita/filtros.webp',
      'img/vita/filtros2.webp',
      'img/vita/pagamento.webp',
      'img/vita/gestao1.webp',
    ],
    galleryType: 'web',
    approach: [
      { title: 'Entendi os dois públicos', text: 'Separei as jornadas de quem busca atendimento, de quem atende e de empresas, e defini o que cada um precisava ver primeiro.' },
      { title: 'Transformei filtro em conversa', text: 'Troquei os filtros técnicos por perguntas em linguagem do usuário, que vão filtrando os profissionais aos poucos.' },
      { title: 'Documentei o sistema', text: 'Criei o design system com tipografia, cores, sombras e estados de cada componente, para a plataforma crescer sem perder consistência.' },
    ],
    impact: [
      { title: 'Escolha com menos ansiedade', text: 'Perguntas simples levam a poucos profissionais adequados, em vez de uma lista infinita.' },
      { title: 'Decisão em uma tela', text: 'Preço, especialidades, avaliações e horários juntos evitam idas e vindas antes de agendar.' },
    ],
    pin: { x: 1080, y: 560 },
  },
  {
    slug: 'clinica-escola',
    category: 'web',
    name: 'Clínica Escola',
    kind: 'Site e sistema web',
    area: 'Psicologia e educação',
    accent: '#7a2fd0',
    accentSoft: '#eee3fb',
    cover: 'img/clin/cover.webp',
    video: 'video/clinica-escola.mp4',
    poster: 'img/clin/poster.webp',
    screensCount: 24,
    tools: ['Adobe XD', 'Photoshop'],
    prototype: 'https://xd.adobe.com/view/1717bdaf-6c63-4a53-8c1c-be32a8ef7919-4244/',
    summary:
      'Desenhei o site e o sistema da clínica: wireframes, arquitetura das páginas, fluxos de agendamento e de prontuário, e uma interface white label que se adapta à identidade de cada instituição.',
    challenge:
      'Três pessoas muito diferentes usam o mesmo produto: o paciente, o aluno que atende e o supervisor que revisa. O desafio era dar a cada uma só o que ela precisa, com conteúdo direto e um visual limpo que funcionasse para qualquer instituição cliente.',
    process: {
      title: 'Primeiro, a estrutura',
      text: 'O wireframe definiu a ordem das informações com o cliente: no site, como funciona, benefícios, parceiros e depoimentos; no sistema, plano de trabalho e registros. Validar a estrutura cedo evitou retrabalho na interface.',
      img: 'img/clin/wireframe.webp',
    },
    decisions: [
      {
        title: 'Duas portas logo na home',
        text: 'Problema: pacientes e alunos chegam pelo mesmo site com objetivos opostos. Solução: “Quero atendimento” e “Sou aluno” como as duas primeiras ações, para cada um seguir o próprio caminho sem ler o que não é para ele.',
        img: 'img/clin/queroatendimento.webp',
      },
      {
        title: 'Um sistema, três papéis',
        text: 'O paciente vê consultas e pagamentos; o aluno agenda, escreve o plano de trabalho e o prontuário; o supervisor revisa e comenta cada registro. Mesma linguagem visual, menus diferentes por papel.',
        img: 'img/clin/registros.webp', loop: ['img/clin/minhasconsultas.webp', 'img/clin/planotrabalho.webp', 'img/clin/registros.webp'], labels: ['Paciente', 'Aluno', 'Supervisor'],
      },
      {
        title: 'Status do tratamento à vista',
        text: 'Sessões realizadas e restantes aparecem ao lado da lista de consultas. É uma informação que o usuário procurava toda vez, então deixou de exigir clique.',
        img: 'img/clin/minhasconsultas.webp',
      },
    ],
    gallery: [
      'img/clin/apresentacao1.webp',
      'img/clin/comofunciona.webp',
      'img/clin/soualuno.webp',
      'img/clin/login.webp',
      'img/clin/agendar.webp',
      'img/clin/planotrabalho.webp',
      'img/clin/prontuario.webp',
    ],
    galleryType: 'web',
    approach: [
      { title: 'Wireframe antes da tela', text: 'Alinhei com o cliente a hierarquia do site e do sistema em wireframes, antes de qualquer decisão visual.' },
      { title: 'Fluxos por papel', text: 'Desenhei um fluxo para cada perfil (paciente, aluno e supervisor) e só depois juntei tudo num sistema com permissões diferentes.' },
      { title: 'White label', text: 'Defini uma estrutura neutra em que cor e logo mudam por instituição sem quebrar o contraste e a leitura.' },
    ],
    pin: { x: 1460, y: 640 },
  },
  {
    slug: 'dashboards-tribanco',
    category: 'web',
    name: 'Dashboards Tribanco',
    kind: 'Painéis de BI no Cognos',
    area: 'Banco e varejo',
    accent: '#11579c',
    accentSoft: '#e1edf9',
    cover: 'img/tri/cover.webp',
    video: 'video/dashboards-tribanco.mp4',
    poster: 'img/tri/poster.webp',
    screensCount: 34,
    tools: ['Adobe XD', 'IBM Cognos'],
    prototypes: [
      { label: 'Ver o Painel 360', url: 'https://xd.adobe.com/view/fbb109b6-2faa-496d-be80-c5eb94a5eb0f-aee2/' },
      { label: 'Ver o Ranking de performance', url: 'https://xd.adobe.com/view/b47c7583-c95d-47d8-9780-bc1c683f9994-e12f/' },
    ],
    summary:
      'Desenhei oito painéis de BI para áreas diferentes do Tribanco: parti das perguntas que cada área precisava responder, defini a hierarquia dos indicadores e criei uma linguagem visual comum dentro das limitações do IBM Cognos.',
    challenge:
      'Os dados existiam, mas ninguém conseguia ler rápido o que importava. Cada área tinha suas perguntas (estou na meta? quanto falta?) e o Cognos impõe regras de layout. O desafio era aplicar hierarquia visual e leitura escaneável num ambiente cheio de números.',
    parts: [
      { name: 'Painel 360', role: 'Cartões, faturamento e seguros', text: 'Cartões aprovados, faturamento, seguros e portadores num só lugar, com filtros por rede, loja, superintendência e gerentes.', screens: 10, img: 'img/tri/360-claro.webp', loop: ['img/tri/360-claro.webp', 'img/tri/360-claro-2.webp'], url: 'https://xd.adobe.com/view/fbb109b6-2faa-496d-be80-c5eb94a5eb0f-aee2/' },
      { name: 'Painel diário de clientes', role: 'Acompanhamento por loja', text: 'Cartões emitidos e aprovados por canal e conversão em seguros, dia a dia e por loja.', screens: 1, img: 'img/tri/diario.webp', url: 'https://xd.adobe.com/view/0625da4c-6339-4c69-bd71-45522cad0420-5376/' },
      { name: 'Planos de negócios', role: 'Meta contra realizado', text: 'Cartões, faturamento e seguros contra a meta, com evolução diária e mensal lado a lado.', screens: 1, img: 'img/tri/planos.webp', url: 'https://xd.adobe.com/view/be4283e3-b0eb-40eb-862b-40af1e59ce1a-eb11/' },
      { name: 'Gestão mensal', role: 'Programa de performance', text: 'Os níveis de cada mês, de bronze a diamante, com posição geral e percentual final, na web e no celular.', screens: 2, img: 'img/tri/mensal.webp', url: 'https://xd.adobe.com/view/7933752c-c264-4a61-afe5-e4a0e1f9b14e-2c60/' },
      { name: 'Ranking de performance', role: 'Visão de cada gerente', text: 'Nível atual, quanto falta para o próximo, posição regional e geral e a consecução de cada indicador.', screens: 6, img: 'img/tri/ranking.webp', loop: ['img/tri/ranking.webp', 'img/tri/ranking-2.webp'], url: 'https://xd.adobe.com/view/b47c7583-c95d-47d8-9780-bc1c683f9994-e12f/' },
      { name: 'Saldo Ponta', role: 'Varejo e indústria', text: 'Saldo contra o orçado, desafio de crescimento e evolução diária, com detalhamento por segmento.', screens: 3, img: 'img/tri/saldo.webp', url: 'https://xd.adobe.com/view/c672251b-9b00-4779-997e-976f1f2611ae-9321/' },
      { name: 'Tricard One Page', role: 'Hub gerencial', text: 'Faturamento, lojas, propostas, contas, risco e MDR em blocos ao redor da marca, cada um levando ao seu detalhamento.', screens: 7, img: 'img/tri/tricard.webp', loop: ['img/tri/tricard.webp', 'img/tri/tricard-2.webp'], url: 'https://xd.adobe.com/view/6aefb317-0dd6-44b5-bc63-79d24bd75739-3fbc/' },
      { name: 'Indicadores de TI para TV', role: 'Governança de TI', text: 'Backlog, eficiência, tendências e tickets mais antigos em telas pensadas para serem lidas de longe.', screens: 4, img: 'img/tri/tv.webp', loop: ['img/tri/tv.webp', 'img/tri/tv-2.webp', 'img/tri/tv-3.webp', 'img/tri/tv-4.webp'], url: 'https://xd.adobe.com/view/02a1f125-754e-4b45-be37-ce8fe96e5867-57f2/' },
    ],
    decisions: [
      { title: 'Claro e escuro, mesma leitura', text: 'O Painel 360 tem versão clara e escura com os mesmos blocos e a mesma ordem. Quem troca de tema não perde a referência espacial dos números.', img: 'img/tri/360-escuro.webp', loop: ['img/tri/360-escuro.webp', 'img/tri/360-claro.webp'], labels: ['Escuro', 'Claro'] },
      { title: 'Gamificação para dar sentido ao número', text: 'No ranking, antes das tabelas, o gerente vê o nível atual, a barra até o próximo e sua posição na região. Um objetivo claro motiva mais do que um percentual solto.', img: 'img/tri/ranking-2.webp', loop: ['img/tri/ranking.webp', 'img/tri/ranking-2.webp'], labels: ['Claro', 'Escuro'] },
      { title: 'Pensado para ler de longe', text: 'Os indicadores de TI ficam numa TV: números grandes, poucos elementos por tela e cores fixas por tipo de chamado, para leitura à distância em poucos segundos.', img: 'img/tri/tv-3.webp', loop: ['img/tri/tv.webp', 'img/tri/tv-2.webp', 'img/tri/tv-3.webp', 'img/tri/tv-4.webp'] },
    ],
    gallery: [
      'img/tri/360-claro-2.webp',
      'img/tri/360-escuro-2.webp',
      'img/tri/tricard-2.webp',
      'img/tri/tv-2.webp',
      'img/tri/tv-4.webp',
    ],
    galleryType: 'web',
    privacyNote: 'Os nomes de pessoas foram substituídos ou borrados; os números são fictícios do protótipo.',
    approach: [
      { title: 'Pergunta antes do gráfico', text: 'Para cada área, listei as perguntas que o painel precisava responder e só então escolhi o tipo de visualização.' },
      { title: 'Hierarquia em três níveis', text: 'Resumo com meta, realizado e tendência no topo; comparação no meio; detalhe em tabela no fim.' },
      { title: 'Uma linguagem para todos', text: 'Padronizei cores de status, cabeçalho, filtros e espaçamentos para quem usa mais de um painel não precisar reaprender.' },
    ],
    impact: [
      { title: 'Resposta em segundos', text: 'A pergunta principal de cada área fica no primeiro bloco, sem rolar.' },
      { title: 'Motivação dentro do BI', text: 'O gerente vê quanto falta para o próximo nível, não só o número do mês.' },
    ],
    pin: { x: 1180, y: 900 },
  },
  {
    slug: 'workplayer',
    category: 'soft',
    featured: true,
    theme: 'dark',
    name: 'WorkPlayer',
    kind: 'Plataforma web e app',
    area: 'Gestão de trabalho gamificada',
    role: 'Product Designer',
    accent: '#5a8afb',
    accentSoft: '#2b3052',
    cover: 'img/wp/cover.webp',
    video: 'video/workplayer.mp4',
    poster: 'img/wp/poster.webp',
    screensCount: 33,
    tools: ['Adobe XD', 'Photoshop', 'Illustrator', 'Midjourney'],
    prototypes: [
      { label: 'Ver o tour e as telas', url: 'https://xd.adobe.com/view/1a30bdc8-3505-4424-813d-4697b7867c0e-4f63/' },
      { label: 'Ver a pesquisa com usuários', url: 'https://xd.adobe.com/view/ae2fc02d-f583-4f9d-83bc-d3c1d1674410-fb7c/' },
      { label: 'Ver a landing page PeopleMap', url: 'https://xd.adobe.com/view/a60acaa1-f22e-444d-97ba-4f59833e560b-f359/' },
      { label: 'Ver a página de produtos', url: 'https://xd.adobe.com/view/fe63b2ea-97c6-441c-bf19-7d97e49389eb-ab30/' },
    ],
    summary:
      'Fui a Product Designer do WorkPlayer: pesquisa de mercado, estratégia de gamificação, arquitetura do produto, design system, todas as telas web e mobile, o tutorial e o marketing, acompanhando o time de desenvolvimento até a entrega.',
    challenge:
      'Ferramentas de gestão são vistas como obrigação, e gamificação mal feita vira distração. O desafio de produto era usar mecânicas de jogo para dar reconhecimento e clareza ao trabalho, sem atrapalhar quem só quer registrar uma tarefa, e manter tudo isso adaptável a várias marcas clientes.',
    responsibilities: [
      { title: 'Design system', text: 'Logos, tipografia, cores, grid, componentes, ícones e ilustrações para web e mobile, em modo escuro.' },
      { title: 'Todas as telas', text: 'O sistema web e o app: missões, cockpit, competências, selos, dashboards, processos e perfil.' },
      { title: 'Gamificação', text: 'Pontos, esforço, cartas de competência, selos, níveis, ranking e recursos que se desbloqueiam.' },
      { title: 'Tutorial gamificado', text: 'Um tour de boas-vindas em forma de missão, na web e no celular.' },
      { title: 'Pesquisa', text: 'Pesquisa de mercado e um plano de pesquisa com usuários para o produto.' },
      { title: 'Lado a lado com o time', text: 'Acompanhamento e apoio aos desenvolvedores do protótipo até a entrega.' },
      { title: 'Site e landing pages', text: 'A página de produtos do site e as landing pages que vendem a plataforma e o PeopleMap.' },
    ],
    sections: [
      {
        type: 'palette',
        title: 'Cor quente só para o que vale ponto',
        text: 'Decidi que amarelo e laranja seriam exclusivos da gamificação (pontos e esforço), sobre uma base azul-noite. É uma regra de affordance visual: em qualquer tela, o olho encontra primeiro o que conta para o jogo.',
        img: 'img/wp/ds-mobile.webp',
        colors: [
          { hex: '#2D324E', name: 'Primária', use: 'Fundos e modais' },
          { hex: '#5A8AFB', name: 'Marca', use: 'Ações e destaques' },
          { hex: '#F5B82E', name: 'Amarelo', use: 'Pontos' },
          { hex: '#E5821E', name: 'Laranja', use: 'Esforço' },
          { hex: '#B5B9D2', name: 'Texto secundário', use: 'Apoio' },
        ],
        board: 'img/wp/ds-board.webp',
      },
      {
        type: 'feature',
        title: 'Tarefa vira missão, sem perder a função',
        text: 'A lista de atividades continua sendo uma lista de trabalho (status e prazo na frente), e a camada de jogo entra como duas medalhas discretas: horas de esforço e pontos. Quem só quer registrar a tarefa não precisa interagir com o jogo.',
        imgs: ['img/wp/phone-1.webp', 'img/wp/phone-2.webp', 'img/wp/phone-3.webp'],
        layout: 'phones',
        badges: true,
      },
      {
        type: 'feature',
        title: 'Competências como cartas, interesses como selos',
        text: 'Transformei um dado abstrato (competências) em algo colecionável: cartas com personagens que evoluem de bronze a ouro. Isso dá ao gestor uma leitura rápida do time e ao profissional uma meta clara de crescimento.',
        imgs: ['img/wp/perfil.webp', 'img/wp/ds-personagens.webp', 'img/wp/ds-estrelas.webp'],
        layout: 'mosaic',
      },
      {
        type: 'tour',
        title: 'Onboarding que ensina fazendo',
        text: 'Em vez de um manual, a astronauta guia o player por cada área do produto. Cada passo pede uma ação real e recompensa com pontos, então o usuário aprende a interface e a lógica do jogo ao mesmo tempo.',
        quotes: [
          'Bem-vindo a bordo do WorkPlayer',
          'A nossa parte favorita: as competências!',
          'Esta é a tela de selos!',
          'Tour finalizado! A nave agora está sob seu comando, Capitão.',
        ],
        imgs: ['img/wp/tour-2.webp', 'img/wp/tour-3.webp', 'img/wp/tour-5.webp', 'img/wp/tour-6.webp'],
        phones: ['img/wp/m-tour-1.webp', 'img/wp/m-tour-2.webp', 'img/wp/m-tour-3.webp', 'img/wp/m-tour-4.webp', 'img/wp/m-tour-5.webp', 'img/wp/m-tour-6.webp'],
      },
      {
        type: 'feature',
        title: 'Funcionalidades que se desbloqueiam',
        text: 'Para não sobrecarregar o primeiro uso, os módulos avançados ficam visíveis mas bloqueados (divulgação progressiva). O usuário entende que existe mais e ganha acesso conforme evolui.',
        imgs: ['img/wp/bloqueada.webp'],
        layout: 'single',
      },
      {
        type: 'compare',
        title: 'White label sem perder a usabilidade',
        text: 'Separei estrutura e marca: cor, fundo e logo mudam por cliente, enquanto componentes, espaçamentos e contraste continuam iguais. Testei a mesma tela em tema escuro e claro para garantir que a leitura se mantém.',
        imgs: ['img/wp/wl-escuro.webp', 'img/wp/wl-claro.webp'],
        extra: 'img/wp/ds-marcas.webp',
      },
      {
        type: 'research',
        title: 'Pesquisa com usuários planejada',
        text: 'Montei um plano de pesquisa de julho a dezembro com estudos qualitativos (satisfação, gamificação, elementos visuais), quantitativos (observação e testes remotos de usabilidade) e avaliações recorrentes (heurísticas, SUS, taxa de abandono e de sucesso).',
        points: [
          { title: 'Cinco perfis de player', text: 'Recrutamento por nível de experiência, de quem nunca usou a quem domina tudo, para comparar respostas entre perfis.' },
          { title: 'Avaliação dentro do produto', text: 'Uma avaliação de 1 a 5 estrelas dentro do fluxo coleta dados sem tirar o player da tarefa.' },
        ],
        imgs: ['img/wp/res-script.webp', 'img/wp/res-calendario.webp', 'img/wp/res-perfis.webp', 'img/wp/res-avaliacao.webp'],
      },
      {
        type: 'pan',
        title: 'Landing pages com a mesma linguagem do produto',
        text: 'Desenhei a landing page do PeopleMap e a página de produtos com o design system do app. A página abre com a dor do gestor (“você conhece as competências da sua equipe ou está no feeling?”), mostra benefícios para os dois públicos, prova social e planos claros, levando a uma única ação: pedir a demonstração.',
        imgs: ['img/wpm/peoplemap.webp', 'img/wpm/produtos.webp'],
        frame: 'browser',
      },
      {
        type: 'compare',
        title: 'Variações para decidir com o time',
        text: 'Cada dobra foi desenhada em versões A e B, mudando chamada, cor do botão e imagem de fundo, para comparar com o time de marketing qual comunicava melhor antes de publicar.',
        imgs: ['img/wpm/d1-3.webp', 'img/wpm/d1-2.webp'],
        captions: ['Versão A', 'Versão B'],
        extra: 'img/wpm/personagens.webp',
      },
    ],
    decisions: [],
    gallery: [
      'img/wp/atividades.webp',
      'img/wp/missao.webp',
      'img/wp/cockpit.webp',
      'img/wp/cockpit-2.webp',
      'img/wp/cockpit-4.webp',
      'img/wp/competencias.webp',
      'img/wp/selos.webp',
      'img/wp/tour-1.webp',
    ],
    galleryType: 'web',
    approach: [
      { title: 'Pesquisa de mercado', text: 'Analisei ferramentas de gestão e produtos gamificados para entender o que motiva e o que cansa, e defini onde o jogo agrega e onde só atrapalha.' },
      { title: 'Sistema antes das telas', text: 'Construí o design system escuro com tokens de cor, tipografia, grid e componentes para web e mobile, incluindo a versão white label.' },
      { title: 'Onboarding como missão', text: 'Desenhei o tutorial como a primeira missão do jogo, ensinando o produto pela ação e não por um manual.' },
      { title: 'Pesquisa contínua', text: 'Montei um plano de pesquisa com usuários para medir satisfação, usabilidade e o efeito da gamificação ao longo do semestre.' },
      { title: 'Junto do time', text: 'Acompanhei os desenvolvedores do protótipo à entrega, ajustando componentes e estados conforme as limitações técnicas apareciam.' },
    ],
    impact: [
      { title: 'Reconhecimento visível', text: 'Cada entrega gera pontos e evolução de personagem, tornando o esforço do time visível para todos.' },
      { title: 'Primeiro uso guiado', text: 'O tutorial em forma de missão leva o player por cada área fazendo, em vez de ler.' },
      { title: 'Um produto, várias marcas', text: 'O white label permite vender a mesma plataforma para clientes diferentes sem redesenhar telas.' },
    ],
    pin: { x: 1560, y: 1000 },
  },
  {
    slug: 'portais-algar',
    category: 'soft',
    name: 'Portais Algar',
    kind: 'Portais web',
    area: 'Telecom',
    accent: '#0a6fc2',
    accentSoft: '#dff0fb',
    cover: 'img/algar/cover.webp',
    video: 'video/portais-algar.mp4',
    poster: 'img/algar/poster.webp',
    screensCount: 21,
    tools: ['Adobe XD'],
    prototypes: [
      { label: 'Ver protótipo do GERAR', url: 'https://xd.adobe.com/view/c04342ac-70cb-4d1c-b659-88e2fcfed9ee-9510/' },
      { label: 'Ver protótipo do Portal de Relatórios', url: 'https://xd.adobe.com/view/56833ba4-053c-488c-9f24-406a68c3f16a-03d0/' },
    ],
    summary:
      'Desenhei dois portais internos da Algar Telecom do zero: parti das tarefas do dia a dia das equipes, organizei a arquitetura de informação, desenhei os fluxos de cadastro, agregação e relatórios e todas as telas.',
    challenge:
      'Não existia um lugar para configurar, cadastrar e consultar circuitos de internet e relatórios. As equipes dependiam de planilhas e de outras áreas para tarefas do dia a dia. O desafio era transformar processos técnicos e repetitivos em fluxos curtos, com pouca chance de erro.',
    parts: [
      {
        name: 'GERAR',
        role: 'Gestão de circuitos',
        text: 'Visualização de circuitos com busca e exportação de dados, agregação de circuitos por produto, histórico de agregações e de atualizações de equipamentos, e relatório de utilização de banda.',
        screens: 12,
        img: 'img/algar/gerar-circuitos.webp',
        url: 'https://xd.adobe.com/view/c04342ac-70cb-4d1c-b659-88e2fcfed9ee-9510/',
      },
      {
        name: 'Portal de Relatórios',
        role: 'Templates, relatórios e usuários',
        text: 'Cadastro de templates de relatório com regras de preenchimento, relatórios organizados em pastas e gestão de usuários e perfis de acesso.',
        screens: 9,
        img: 'img/algar/rel-templates.webp',
        url: 'https://xd.adobe.com/view/56833ba4-053c-488c-9f24-406a68c3f16a-03d0/',
      },
    ],
    decisions: [
      {
        title: 'Atalhos para as tarefas frequentes',
        text: 'A tela inicial abre com atalhos grandes para o que mais se faz, e o menu lateral repete as mesmas seções. Iniciantes usam os atalhos, quem já conhece vai direto pelo menu (flexibilidade e eficiência de uso).',
        img: 'img/algar/rel-inicial.webp',
      },
      {
        title: 'Agregar sem perder o contexto',
        text: 'Problema: agregar circuitos exigia sair da lista e refazer filtros. Solução: uma janela sobre a lista com circuitos agrupados por produto, seleção em massa, contador de selecionados e histórico a um clique.',
        img: 'img/algar/gerar-agregacao.webp', loop: ['img/algar/gerar-circuitos.webp', 'img/algar/gerar-agregacao.webp', 'img/algar/gerar-agregacao1.webp', 'img/algar/gerar-hist-agregacoes.webp'],
      },
      {
        title: 'Dado técnico em visual simples',
        text: 'No relatório de utilização, o percentual de uso de cada dia vira uma barra. Picos e quedas aparecem sem leitura de tabela, e os dados do circuito ficam fixos no topo como referência.',
        img: 'img/algar/gerar-relatorio1.webp',
      },
      {
        title: 'Regras no lugar de texto livre',
        text: 'Templates de relatório são montados linha a linha com tipo, variável e valor. Restringir as opções previne erros de preenchimento, e cada regra pode ser removida sem refazer as outras.',
        img: 'img/algar/rel-add-template3.webp',
      },
    ],
    gallery: [
      'img/algar/gerar-login.webp',
      'img/algar/gerar-agregacao1.webp',
      'img/algar/gerar-hist-agregacoes.webp',
      'img/algar/gerar-hist-atualizacoes.webp',
      'img/algar/rel-login.webp',
      'img/algar/rel-relatorios.webp',
      'img/algar/rel-usuarios.webp',
      'img/algar/rel-usuarios2.webp',
    ],
    galleryType: 'web',
    approach: [
      { title: 'Levantamento de tarefas', text: 'Separei as tarefas mais frequentes e as mais críticas, que viraram os atalhos e as telas principais.' },
      { title: 'Arquitetura em dois portais', text: 'Separei circuitos (GERAR) de relatórios em dois portais com a mesma estrutura de navegação, para quem usa os dois não reaprender.' },
      { title: 'Fluxos sem sair do contexto', text: 'Ações em massa e históricos abrem em janelas sobre a lista, preservando filtros e seleção.' },
    ],
    pin: { x: 1900, y: 760 },
  },
  {
    slug: 'a10',
    category: 'soft',
    name: 'A10',
    kind: 'Sistema web (redesign)',
    area: 'Inteligência fiscal',
    accent: '#e08a00',
    accentSoft: '#fdf0dc',
    cover: 'img/a10/cover.webp',
    video: 'video/a10.mp4',
    poster: 'img/a10/poster.webp',
    screensCount: 126,
    countLabel: '126 telas por tema',
    tools: ['Adobe XD', 'Illustrator'],
    prototypes: [
      { label: 'Ver protótipo (modo escuro)', url: 'https://xd.adobe.com/view/03b699d9-740e-439b-b0af-e4d74d5bbf83-56e5/' },
      { label: 'Ver protótipo (modo claro)', url: 'https://xd.adobe.com/view/c9920ee8-7ce5-47d5-838c-dd69c4e6b87c-9cc1/' },
    ],
    summary:
      'Fiz o redesign do sistema: avaliei as telas antigas com heurísticas de usabilidade, reorganizei a arquitetura das tarefas fiscais, criei o design system nos temas escuro e claro e redesenhei 126 telas.',
    challenge:
      'Um sistema fiscal antigo e denso: telas cheias de campos sem hierarquia, ações escondidas e pouca indicação do estado de cada análise. O desafio era modernizar sem quebrar o trabalho de quem já usava, otimizando os processos internos e a experiência do administrador e dos usuários.',
    beforeAfter: [
      {
        title: 'Lista de análises',
        text: 'Antes, filtros soltos e status em texto. Agora os filtros formam um bloco de consulta, o status ganha cor (visibilidade do estado do sistema) e as ações ficam na própria linha.',
        before: 'img/a10/antes-lista.webp',
        after: 'img/a10/stda.webp',
      },
      {
        title: 'Análise de um item da nota',
        text: 'Separei a tela pela ordem em que o analista pensa: dados da nota no topo, alíquota interna e redução em blocos, e a decisão de aplicar a regra ao lado da vigência.',
        before: 'img/a10/antes-item.webp',
        after: 'img/a10/stda-item.webp',
      },
      {
        title: 'Geração da guia DAE',
        text: 'A tarefa saiu de várias telas para um painel único: código da receita, datas, seleção de documentos e totais, com a ação principal em destaque.',
        before: 'img/a10/antes-dae.webp',
        after: 'img/a10/dae.webp',
      },
    ],
    sections: [
      {
        type: 'feature',
        title: 'Design system com a energia da marca',
        text: 'Azul profundo como base para reduzir o cansaço visual em uso prolongado; laranja e amarelo do logo reservados para ações e alertas, criando uma hierarquia clara do que é clicável e do que exige atenção.',
        imgs: ['img/a10/ds.webp'],
        layout: 'single',
      },
      {
        type: 'feature',
        title: 'Uma home personalizável',
        text: 'Cada usuário escolhe os atalhos que aparecem na tela inicial. Como perfis diferentes fazem tarefas diferentes, o próprio usuário adapta o sistema à sua rotina.',
        imgs: ['img/a10/home.webp', 'img/a10/atalhos.webp', 'img/a10/upload.webp'],
        layout: 'mosaic',
      },
      {
        type: 'feature',
        title: 'Um painel para quem administra',
        text: 'O administrador precisava de uma visão geral rápida. Criei um resumo da situação dos clientes, a lista de usuários conectados e o envio de mensagens, tudo na mesma tela.',
        imgs: ['img/a10/painel-admin.webp', 'img/a10/mensagem.webp', 'img/a10/indicadores.webp'],
        layout: 'mosaic',
      },
      {
        type: 'themes',
        title: 'Modo escuro e modo claro',
        text: 'Desenhei o sistema inteiro nos dois temas com a mesma estrutura, para o usuário trocar sem perder a referência. Use o botão para alternar e as miniaturas para trocar de tela.',
        prototype: 'https://xd.adobe.com/view/c9920ee8-7ce5-47d5-838c-dd69c4e6b87c-9cc1/',
        pairs: [
          { label: 'Início', dark: 'img/a10/home.webp', light: 'img/a10c/home.webp' },
          { label: 'Análise ST/DA', dark: 'img/a10/stda.webp', light: 'img/a10c/stda.webp' },
          { label: 'Item da nota', dark: 'img/a10/stda-item.webp', light: 'img/a10c/stda-item.webp' },
          { label: 'Painel do administrador', dark: 'img/a10/painel-admin.webp', light: 'img/a10c/painel-admin.webp' },
          { label: 'Cruzamento XML x SPED', dark: 'img/a10/cruzamento.webp', light: 'img/a10c/cruzamento.webp' },
          { label: 'Login', dark: 'img/a10/login.webp', light: 'img/a10c/login.webp' },
        ],
      },
    ],
    decisions: [],
    gallery: [
      'img/a10/login.webp',
      'img/a10/relacao.webp',
      'img/a10/sped.webp',
      'img/a10/cruzamento.webp',
      'img/a10/st.webp',
      'img/a10/aliquota.webp',
      'img/a10/empresa.webp',
      'img/a10/tipi.webp',
    ],
    galleryType: 'web',
    privacyNote: 'Nomes de empresas, CNPJs e e-mails foram borrados para proteger dados de clientes.',
    approach: [
      { title: 'Avaliação heurística', text: 'Revisei as telas antigas apontando os problemas: falta de visibilidade do status, excesso de informação no mesmo nível e ações difíceis de encontrar.' },
      { title: 'Reorganização das tarefas', text: 'Agrupei campos por etapa do raciocínio fiscal (dados da nota, regra, decisão) e levei as ações para perto de onde são usadas.' },
      { title: 'Design system em dois temas', text: 'Criei componentes, estados e tokens para tema escuro e claro, garantindo contraste nas duas versões.' },
    ],
    impact: [
      { title: 'Status legível de longe', text: 'Cores e etiquetas mostram o que está pendente, em análise ou concluído sem abrir cada item.' },
      { title: 'Menos telas por tarefa', text: 'Tarefas como gerar a guia DAE passaram a acontecer num painel só.' },
      { title: 'Conforto para longas jornadas', text: 'O modo escuro e o modo claro deixam o usuário escolher o que cansa menos a vista.' },
    ],
    pin: { x: 1840, y: 1180 },
  },
  {
    slug: 'audicon',
    category: 'soft',
    name: 'Audicon',
    kind: 'Sistema web de ordens de serviço',
    area: 'Contabilidade e departamento pessoal',
    accent: '#1d3f7a',
    accentSoft: '#e3eaf6',
    cover: 'img/aud/cover.webp',
    video: 'video/audicon.mp4',
    poster: 'img/aud/poster.webp',
    screensCount: 23,
    tools: ['Adobe XD', 'Miro'],
    prototype: 'https://xd.adobe.com/view/7710ecc7-dcbb-4044-8065-3f24e9ee91f9-2243/',
    summary:
      'Redesenhei o sistema de ordens de serviço: mapeei os processos do departamento pessoal, desenhei a nova estrutura no Miro, criei os fluxos de cadastro e de atendimento e todas as telas.',
    challenge:
      'Os processos são complexos por natureza (várias empresas e filiais por cliente, regras trabalhistas em cada pedido, muitas etapas até concluir) e o sistema antigo deixava tudo isso nas costas do usuário. O desafio era tornar os processos internos mais fluidos e o uso mais fácil, mesmo sem simplificar as regras.',
    beforeAfter: [
      {
        title: 'Pedir um serviço',
        text: 'Antes, um painel de botões isolado. Agora os serviços ficam no menu lateral, ao lado da árvore de empresas, e o pedido abre num formulário curto que já explica a regra envolvida (ajuda no contexto, em vez de manual).',
        before: 'img/aud/antes-painel.webp',
        after: 'img/aud/a19.webp',
      },
      {
        title: 'Acompanhar as ordens de serviço',
        text: 'A tabela ganhou filtro por empresa, ordenação e paginação, e cada ordem abre um detalhe com a etapa em que ela está.',
        before: 'img/aud/antes-os.webp',
        after: 'img/aud/a15.webp',
      },
      {
        title: 'Listas de cada serviço',
        text: 'Ações de editar, excluir e anexar viraram ícones na linha, e o botão de criar fica sempre no mesmo lugar (consistência e padrões).',
        before: 'img/aud/antes-rescisao.webp',
        after: 'img/aud/a20.webp',
      },
    ],
    process: {
      title: 'Primeiro, a estrutura',
      text: 'Antes das telas, desenhei a estrutura no Miro: menu fixo à esquerda, filas de atendimento, lista de ordens no centro e, embaixo, calendário, tabelas e gráficos da operação. Validar a estrutura primeiro evitou discutir detalhes visuais cedo demais.',
      img: 'img/aud/wire-1.webp',
    },
    sections: [
      {
        type: 'feature',
        title: 'Cadastro de cliente em etapas',
        text: 'Um cadastro de cliente tinha dezenas de campos numa tela só. Dividi em etapas (empresa, filiais, horário, sindicato, cargos, locais, centro de custo, eventos) e dei a cada etapa e filial uma cor de completude: vermelho falta, amarelo incompleto, verde pronto.',
        imgs: ['img/aud/a00.webp', 'img/aud/a04.webp', 'img/aud/a22.webp'],
        layout: 'mosaic',
      },
    ],
    decisions: [
      { title: 'Buscar dados em vez de digitar', text: 'Os dados da empresa podem ser importados do RUBI, o sistema de folha do escritório, com aviso de progresso. Reduz digitação e erro de transcrição.', img: 'img/aud/a10.webp', loop: ['img/aud/a09.webp', 'img/aud/a10.webp'] },
      { title: 'Avisar antes de concluir', text: 'Se faltar um dado importante, o sistema avisa e deixa a pessoa escolher entre completar agora ou concluir mesmo assim. Prevenção de erro sem bloquear o trabalho.', img: 'img/aud/a05.webp', loop: ['img/aud/a06.webp', 'img/aud/a05.webp'] },
      { title: 'A etapa de cada ordem à vista', text: 'Uma linha de progresso mostra se a ordem está aguardando, em atendimento, devolvida para revisão ou concluída. Cliente e equipe deixam de perguntar “em que pé está?”.', img: 'img/aud/a16.webp' },
    ],
    gallery: ['img/aud/a01.webp', 'img/aud/a06.webp', 'img/aud/a09.webp', 'img/aud/a17.webp', 'img/aud/a21.webp', 'img/aud/a12.webp', 'img/aud/wire-2.webp'],
    galleryType: 'web',
    privacyNote: 'Nas telas do sistema antigo, nomes de pessoas, empresas e CNPJs foram borrados.',
    approach: [
      { title: 'Mapeei o processo', text: 'Entendi o caminho de uma ordem de serviço do pedido à conclusão e onde ela parava.' },
      { title: 'Estrutura no Miro', text: 'Desenhei a nova estrutura de tela em wireframes antes da interface, validando filas, lista e indicadores.' },
      { title: 'Etapas e status', text: 'Quebrei os cadastros longos em etapas com indicador de completude e dei a cada ordem uma linha de progresso.' },
    ],
    impact: [
      { title: 'Menos digitação', text: 'A importação de dados do RUBI evita redigitar o que já existe.' },
      { title: 'Sem dúvida sobre o que falta', text: 'Cores por etapa e por filial mostram o que está incompleto antes de virar problema.' },
      { title: 'Pedidos com regra explicada', text: 'Cada formulário já traz a regra trabalhista envolvida, reduzindo erros e idas e vindas.' },
    ],
    pin: { x: 1500, y: 1290 },
  },
  {
    slug: 'kyros',
    category: 'brand',
    name: 'Kyros Tecnologia',
    kind: 'Identidade visual e marketing',
    area: 'Empresa de software',
    accent: '#3f9e89',
    accentSoft: '#e1f2ee',
    cover: 'img/ky/cover.webp',
    video: 'video/kyros.mp4',
    poster: 'img/ky/poster.webp',
    countLabel: 'Logo, manual, site e campanhas',
    tools: ['Illustrator', 'Photoshop', 'Adobe XD', 'After Effects'],
    prototypes: [
      { label: 'Ver o site', url: 'https://xd.adobe.com/view/10d1713c-52fa-4c2e-b414-5fa4423635b9-4582/' },
      { label: 'Ver a landing page', url: 'https://xd.adobe.com/view/807fadab-d121-46b8-86bd-4bd215552a8d-d52c/' },
    ],
    summary:
      'Fiz o rebranding da Kyros Tecnologia: referências e moodboard, conceito do símbolo, nova logo, manual de marca, site, landing pages e as peças de comunicação interna, externa e de redes sociais.',
    challenge:
      'A marca antiga era cinza e não comunicava tecnologia nem pessoas. O desafio era renovar sem perder o reconhecimento já construído, e garantir que a nova identidade fosse aplicada de forma consistente por qualquer pessoa da empresa.',
    responsibilities: [
      { title: 'Nova logo', text: 'Bordas levemente arredondadas e um símbolo de duas telas interligadas, que também lembram dois balões de conversa.' },
      { title: 'Manual de marca', text: 'Simbolismos, cores, tipografia, espaçamentos, variações, ícone, slogan e moodboard.' },
      { title: 'Site e landing pages', text: 'O site institucional e páginas de produtos, como a da fábrica de software.' },
      { title: 'Comunicação interna', text: 'Kit de boas-vindas para quem entra no time, com camiseta, caderno, caneca e o cartão de “Kyrer”.' },
      { title: 'Comunicação externa', text: 'Materiais de marca e peças para clientes e parceiros.' },
      { title: 'Redes sociais', text: 'Posts e campanhas seguindo a nova identidade.' },
    ],
    sections: [
      {
        type: 'pan',
        title: 'Da proposta à marca',
        text: 'A proposta de renovação mostrava o antes e o depois lado a lado: o cinza saiu, entrou um azul esverdeado ligado à tecnologia e à renovação, e o símbolo ganhou significado próprio, a junção de ideias que vira inovação.',
        imgs: ['img/ky/logo-proposta.webp'],
        frame: 'paper',
      },
      {
        type: 'video',
        title: 'A marca em movimento',
        text: 'Uma animação curta da logo, com o slogan “Conecte-se ao futuro”, para abrir vídeos e apresentações.',
        src: 'video/kyros-logo.mp4',
        poster: 'img/ky/logo-poster.webp',
      },
      {
        type: 'palette',
        title: 'Três cores, com proporção definida',
        text: 'O manual define quanto de cada cor usar: o azul esverdeado lidera, o roxo dá contraste e o amarelo aparece pouco, como destaque. Títulos em Cocomat Light e textos em Montserrat.',
        img: 'img/ky/manual/p06.webp',
        colors: [
          { hex: '#4DAF9A', name: 'Azul esverdeado', use: '45% · tecnologia e renovação' },
          { hex: '#5F0684', name: 'Roxo vivo', use: '35% · inovação' },
          { hex: '#FABA00', name: 'Amarelo', use: '20% · criatividade' },
        ],
      },
      {
        type: 'deck',
        title: 'O manual de marca',
        text: 'Dezesseis páginas com tudo o que é preciso para usar a marca sem a designer por perto. Clique na página ou use as setas para folhear.',
        imgs: ['img/ky/manual/p01.webp', 'img/ky/manual/p04.webp', 'img/ky/manual/p05.webp', 'img/ky/manual/p07.webp', 'img/ky/manual/p09.webp', 'img/ky/manual/p10.webp', 'img/ky/manual/p12.webp', 'img/ky/manual/p13.webp', 'img/ky/manual/p15.webp', 'img/ky/manual/p16.webp'],
        labels: ['Capa', 'A marca', 'Simbolismos', 'Cores', 'Tipografia', 'Marca prioritária', 'Variações', 'Ícone', 'Slogan', 'Moodboard'],
      },
      {
        type: 'feature',
        title: 'A marca no dia a dia',
        text: 'Camisetas com o ícone no peito e o nome nas costas, mousepad com a assinatura “Tecnologia” e um kit de boas-vindas que transforma cada pessoa nova em “Kyrer”.',
        imgs: ['img/ky/camiseta-branca.webp', 'img/ky/kit.webp', 'img/ky/mousepad.webp'],
        layout: 'mosaic',
      },
      {
        type: 'pan',
        title: 'Site e landing pages',
        text: 'O site institucional apresenta números, áreas de atuação, produtos e clientes. As landing pages de produto seguem a mesma marca com foco em conversão, como a da fábrica de software, com casos de sucesso e um convite para falar com um especialista.',
        imgs: ['img/ky/site.webp', 'img/ky/lp.webp'],
        frame: 'browser',
      },
    ],
    decisions: [],
    gallery: ['img/ky/manual/p13.webp', 'img/ky/manual/p05.webp', 'img/ky/manual/p12.webp', 'img/ky/manual/p15.webp', 'img/ky/manual/p16.webp'],
    galleryType: 'web',
    galleryNote: 'Peças da identidade',
    approach: [
      { title: 'Conceito', text: 'Partindo do nome e da cultura da empresa (“mais cafés e menos e-mails”), cheguei ao símbolo de duas telas que também são dois balões de conversa.' },
      { title: 'Evolução, não ruptura', text: 'Mantive o desenho do nome e suavizei as bordas, para a marca parecer atual sem perder a memória visual.' },
      { title: 'Regras de uso', text: 'Documentei tudo no manual: proporção de cores, tipografia, espaçamentos e variações, para a marca não depender da designer.' },
    ],
    pin: { x: 1080, y: 1230 },
  },
];

// Trilhas futuras no mapa (aparecem como pontos “em breve”)
export const upcoming = [];

export const start = { name: 'Você está aqui', pin: { x: 430, y: 1150 } };

// Linha do tempo (sem datas exatas: adicione o ano em `when` se quiser)
export const journey = [
  {
    title: 'Design gráfico',
    text: 'Graduação em Design Gráfico na ESAMC Uberlândia. Quatro anos de composição, tipografia, cor e identidade visual.',
    images: ['img/ky/logo-proposta.webp', 'img/ky/manual/p05.webp', 'img/ky/manual/p09.webp', 'img/ky/camiseta-branca.webp'],
  },
  {
    title: 'Marketing',
    text: 'Trainee na Algar Tech, estágios na Dental Dantas e na Kyros Tecnologia, depois analista de marketing. Aprendi a olhar para dados, campanhas e para quem está do outro lado da tela.',
    images: ['img/ky/mousepad.webp', 'img/wpm/peoplemap.webp', 'img/ky/kit.webp', 'img/ky/lp.webp'],
  },
  {
    title: 'Experiência do usuário',
    text: 'Pós-graduação em User Experience na Anhembi Morumbi e quatro anos como UX Designer na Kyros Tecnologia, desenhando apps, plataformas e sistemas web: pesquisa, arquitetura da informação, protótipos e testes.',
    images: ['img/vita/descobertas.webp', 'img/a10/home.webp', 'img/clin/agendar.webp', 'img/aud/a00.webp'],
  },
  {
    title: 'Product Designer',
    text: 'No WorkPlayer, fui Product Designer: montei o design system, desenhei todas as telas web e mobile, criei a gamificação e o tutorial, fiz pesquisa de mercado e acompanhei os desenvolvedores até a entrega.',
    images: ['img/wp/ds-mobile.webp', 'img/wp/perfil.webp', 'img/wp/missao.webp', 'img/wp/bloqueada.webp'],
  },
  {
    title: 'Hoje',
    text: 'Estudando IA aplicada ao processo de design, com Claude e Gemini, e procurando o próximo produto para tornar mais simples.',
    images: ['img/tri/360-escuro.webp', 'img/a10c/home.webp', 'img/aud/a16.webp', 'img/algar/rel-inicial.webp'],
  },
];

export const skills = {
  soft: ['Criatividade', 'Comunicação', 'Trabalho em equipe', 'Curiosidade', 'Flexibilidade', 'Pensamento crítico', 'Empatia', 'Organização', 'Escuta ativa', 'Extração de insights'],
  hard: ['Figma', 'Adobe XD', 'Illustrator', 'Photoshop', 'InDesign', 'After Effects', 'HTML', 'Miro', 'Trello', 'SketchUp', 'RD Station', 'Metodologia ágil', 'Scrum', 'Kanban', 'Pacote Office'],
};

export const education = [
  { title: 'Pós-graduação em User Experience', place: 'Anhembi Morumbi, São Paulo', time: '1 ano' },
  { title: 'Graduação em Design Gráfico', place: 'ESAMC Uberlândia', time: '4 anos' },
];

export const courses = [
  { title: 'Claude e Gemini IA', time: '3 meses' },
  { title: 'Figma', time: '1 ano' },
  { title: 'Adobe XD', time: '1 ano' },
  { title: 'Inglês avançado, CCAA', time: '5 anos' },
  { title: 'Cognos', time: '1 ano' },
  { title: 'Informática e Pacote Office', time: '1 ano' },
  { title: 'Musicalização', time: '3 anos' },
];

export const experience = [
  { title: 'UX Designer', place: 'Kyros Tecnologia', time: '4 anos' },
  { title: 'Product Designer do WorkPlayer', place: 'Kyros Tecnologia', time: '' },
  { title: 'Analista de Marketing', place: 'Kyros Tecnologia', time: '1 ano' },
  { title: 'Estágio em Marketing', place: 'Kyros Tecnologia', time: '1 ano' },
  { title: 'Estágio em Marketing', place: 'Dental Dantas', time: '6 meses' },
  { title: 'Trainee', place: 'Algar Tech', time: '1 mês' },
];

// Em inglês, troca cada texto pelo da tradução (projetos são identificados pelo slug)
if (isEN) {
  const roots = { categories, projects, start, journey, skills, education, courses, experience };
  for (const [path, value] of Object.entries(en)) {
    const keys = path.split('.');
    let obj = roots[keys.shift()];
    if (keys[0] && Array.isArray(obj) && obj === projects) { const slug = keys.shift(); obj = projects.find((p) => p.slug === slug); }
    for (let i = 0; obj && i < keys.length - 1; i++) obj = obj[keys[i]];
    if (obj && keys.length) obj[keys.at(-1)] = value;
  }
}
