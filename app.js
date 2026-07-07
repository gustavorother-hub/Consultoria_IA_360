const pageRoutes = {
  home: "Home",
  ajuda: "Como ajudamos",
  governanca: "Governança",
  automacao: "Automação",
  dados: "Dados",
  metodologia: "Metodologia",
  assessment: "Assessment IA 360",
  prediagnostico: "Pré-Diagnóstico V0",
  contato: "Contato",
  admin: "Admin mock",
  diagnostico: "Diagnóstico",
  assessmentExemplo: "Exemplo do Pré-Diagnóstico",
  assessmentOrientacao: "Orientação da entrevista",
};

const navItems = [
  { route: "assessment", label: "Diagnóstico", activeRoutes: ["diagnostico", "assessmentOrientacao"] },
  { route: "governanca", label: "Governança", activeRoutes: ["governanca"] },
  { route: "automacao", label: "Automação", activeRoutes: ["automacao"] },
  { route: "dados", label: "Dados", activeRoutes: ["dados"] },
  { route: "metodologia", label: "Método", activeRoutes: ["metodologia"] },
  { route: "assessment", label: "Assessment IA 360", activeRoutes: ["assessment", "assessmentExemplo", "prediagnostico"] },
];

const services = [
  {
    title: "Governança e Estratégia com IA",
    text: "Definição de prioridades, critérios de decisão, riscos e governança para usar IA com clareza executiva.",
  },
  {
    title: "Automação de Processos",
    text: "Mapeamento de rotinas, gargalos e oportunidades para reduzir esforço operacional sem perder controle.",
  },
  {
    title: "Auditoria de Workflows",
    text: "Revisão de fluxos existentes para encontrar retrabalho, dependências frágeis e pontos de perda de valor.",
  },
  {
    title: "Implementação de Agentes Automatizados",
    text: "Desenho de agentes para tarefas específicas, com regras, supervisão e integração ao contexto do negócio.",
  },
  {
    title: "Organização e Gestão de Dados com IA",
    text: "Estruturação de dados, fontes e rotinas de uso para apoiar decisões e preparar a operação para evoluir.",
  },
  {
    title: "Implementação de Soluções com IA",
    text: "Entrega incremental de soluções aplicadas ao negócio, conectando tecnologia, processo e valor econômico.",
  },
];

const methodology = [
  {
    step: "Estratégia",
    text: "Entender objetivos, restrições, modelo de operação e onde a IA precisa gerar resultado.",
  },
  {
    step: "Diagnosticar",
    text: "Investigar processos, dados, riscos, perdas de valor e maturidade antes de sugerir ferramentas.",
  },
  {
    step: "Priorizar",
    text: "Selecionar oportunidades por impacto, viabilidade, risco e tempo de retorno.",
  },
  {
    step: "Implementar",
    text: "Construir soluções em ciclos curtos, com controle, validação e adoção pela operação.",
  },
  {
    step: "Governar",
    text: "Definir regras, responsabilidades, indicadores e limites para escalar com segurança.",
  },
  {
    step: "Evoluir",
    text: "Medir resultados, ajustar processos e ampliar o uso conforme a organização amadurece.",
  },
];

const assessmentStages = [
  {
    id: "contexto",
    title: "Contexto do negócio",
    explanation: "Começamos pelo momento da empresa, pelas prioridades e pelos limites atuais de evolução.",
    questions: [
      ["motivacao", "O que motivou você a procurar esta conversa hoje?", "Buscamos IA porque a operação cresceu, mas os processos ainda dependem de controles manuais e decisões concentradas."],
      ["momento_atual", "Como você descreveria o momento atual da empresa?", "A empresa tem demanda, mas precisa organizar melhor processos, dados e acompanhamento para crescer com segurança."],
      ["prioridade", "Qual é a principal prioridade da empresa nos próximos meses?", "Reduzir retrabalho, melhorar atendimento e aumentar previsibilidade comercial."],
      ["funcionando_bem", "O que hoje está funcionando bem?", "A relação com clientes e a qualidade da entrega são pontos fortes."],
      ["limite_evolucao", "O que hoje mais limita a evolução do negócio?", "Falta de tempo, informações dispersas e pouca clareza sobre onde automatizar primeiro."],
    ],
  },
  {
    id: "operacao",
    title: "Operação e processos",
    explanation: "Aqui investigamos como o trabalho acontece na prática e onde surgem perdas, atrasos ou dependências.",
    questions: [
      ["processos_importantes", "Quais processos são mais importantes para a empresa funcionar bem?", "Atendimento, vendas, entrega, financeiro e acompanhamento dos clientes."],
      ["retrabalho", "Onde costuma haver retrabalho, atraso ou erro?", "No follow-up comercial, na conferência de informações e na geração de relatórios."],
      ["controles_manuais", "Quais atividades ainda dependem muito de planilhas, WhatsApp, e-mail ou controles manuais?", "Controle de propostas, lembretes de retorno, cobranças e consolidação de indicadores."],
      ["dependencia_pessoa", "Existe algum processo que depende demais de uma pessoa específica?", "Sim. Algumas decisões e informações importantes ficam concentradas na liderança."],
      ["pressao_demanda", "Se a demanda aumentasse, qual parte da operação sofreria primeiro?", "Atendimento e entrega, porque ainda dependem de acompanhamento manual."],
    ],
  },
  {
    id: "clientes",
    title: "Clientes e receita",
    explanation: "O objetivo é entender como oportunidades chegam, avançam e eventualmente se perdem.",
    questions: [
      ["origem_clientes", "Como os clientes chegam hoje até a empresa?", "Indicações, WhatsApp, Instagram e base atual de clientes."],
      ["primeiro_contato", "Como acontece o primeiro atendimento ou contato comercial?", "Normalmente por WhatsApp, com registro manual e pouca padronização."],
      ["oportunidades_perdidas", "Existem oportunidades que se perdem por demora, falta de retorno ou falta de acompanhamento?", "Sim. Alguns contatos não recebem retorno no tempo ideal."],
      ["acompanha_propostas", "Como a empresa acompanha propostas, negociações e retornos?", "Por planilhas e mensagens, sem um fluxo único de acompanhamento."],
      ["clientes_base", "Existem clientes que poderiam comprar mais, mas não são trabalhados de forma estruturada?", "Sim. A base atual tem potencial, mas não há rotina clara de reativação."],
    ],
  },
  {
    id: "informacoes",
    title: "Informações e decisões",
    explanation: "Nesta etapa observamos se os dados apoiam decisões ou se ainda existe dependência excessiva de percepção.",
    questions: [
      ["informacoes_essenciais", "Quais informações são essenciais para gerir a empresa?", "Volume de leads, propostas, conversão, prazo de entrega, inadimplência e satisfação dos clientes."],
      ["onde_ficam", "Onde essas informações ficam hoje?", "Em planilhas, WhatsApp, documentos e alguns sistemas separados."],
      ["decisoes_dados", "As decisões são tomadas com dados confiáveis ou mais com base em experiência e percepção?", "Parte com dados, mas muitas decisões ainda dependem de experiência e sensação da equipe."],
      ["relatorios_manuais", "Quais relatórios são montados manualmente?", "Relatórios comerciais, financeiros e de produtividade operacional."],
      ["falta_informacao", "Onde a falta de informação atrapalha uma decisão importante?", "Na priorização de clientes, previsão de demanda e identificação de gargalos."],
    ],
  },
  {
    id: "pessoas",
    title: "Pessoas e rotina",
    explanation: "A análise considera carga de trabalho, conhecimento crítico e disposição para mudança.",
    questions: [
      ["conhecimento_critico", "Quais pessoas ou áreas concentram mais conhecimento crítico?", "Comercial, financeiro e a liderança operacional."],
      ["carga_equipe", "A equipe está mais sobrecarregada, equilibrada ou ociosa?", "Algumas pessoas-chave estão sobrecarregadas, principalmente em períodos de maior demanda."],
      ["tarefas_desgaste", "Quais tarefas geram mais desgaste?", "Cobrança de retorno, conferência manual, atualização de planilhas e busca de informações."],
      ["resistencia_mudanca", "Existe resistência a mudanças de processo ou tecnologia?", "Existe alguma resistência quando a mudança parece complexa ou sem benefício claro."],
      ["ausencia_chave", "O que aconteceria se uma pessoa-chave ficasse ausente por alguns dias?", "Alguns processos ficariam lentos porque nem tudo está documentado ou distribuído."],
    ],
  },
  {
    id: "tecnologia",
    title: "Tecnologia, automação e IA",
    explanation: "Investigamos ferramentas, integrações, automações existentes e cuidados de governança.",
    questions: [
      ["ferramentas", "Quais sistemas ou ferramentas a empresa usa hoje?", "WhatsApp, planilhas, e-mail, sistema financeiro e ferramentas de gestão pontuais."],
      ["integracoes", "Esses sistemas conversam entre si?", "Pouco. A maior parte das informações precisa ser copiada ou conferida manualmente."],
      ["automacoes", "Existem automações em funcionamento?", "Existem automações simples, mas ainda sem desenho estratégico."],
      ["uso_ia", "A empresa já usa IA em alguma área?", "Usa pontualmente para texto, pesquisa e apoio operacional, mas sem governança definida."],
      ["politica_ia", "Existe alguma política, orientação ou cuidado sobre uso de IA, dados, segurança ou LGPD?", "Ainda não existe uma política formal."],
    ],
  },
  {
    id: "sintese",
    title: "Síntese final",
    explanation: "Fechamos a entrevista conectando prioridades, resultado esperado e próximos passos.",
    questions: [
      ["ponto_importante", "Existe algum ponto importante sobre a empresa que ainda não apareceu?", "Ainda há dúvidas sobre quais iniciativas devem ser priorizadas primeiro."],
      ["prioridade_final", "Se você tivesse que escolher uma prioridade para os próximos meses, qual seria?", "Organizar dados e automatizar acompanhamento comercial e operacional."],
      ["resultado_pratico", "Qual seria um bom resultado prático dessa iniciativa para a empresa?", "Ganhar tempo, reduzir perdas de oportunidade e tomar decisões com mais clareza."],
      ["contato_achados", "Você gostaria de ser contatado para uma conversa sobre os achados do diagnóstico?", "Sim, gostaria de conversar sobre os principais achados e próximos passos."],
    ],
  },
];

const adminItems = [
  "Dashboard",
  "Conteúdo",
  "Serviços",
  "Assessment",
  "Perguntas",
  "Relatórios",
  "Leads",
  "Configurações",
];

const ASSESSMENT_STORAGE_KEY = "geia_assessment_build_01";
const app = document.querySelector("#app");
let assessmentState = loadAssessmentState();

function defaultAssessmentState() {
  return {
    currentStage: 0,
    answers: {},
    hasStarted: false,
    orientationSeen: false,
    completed: false,
    report: null,
  };
}

function loadAssessmentState() {
  try {
    const saved = window.localStorage.getItem(ASSESSMENT_STORAGE_KEY);
    if (!saved) return defaultAssessmentState();

    const parsed = JSON.parse(saved);
    return {
      ...defaultAssessmentState(),
      ...parsed,
      answers: parsed.answers || {},
      currentStage: Number.isInteger(parsed.currentStage) ? parsed.currentStage : parsed.step || 0,
    };
  } catch {
    return defaultAssessmentState();
  }
}

function saveAssessmentState() {
  try {
    window.localStorage.setItem(ASSESSMENT_STORAGE_KEY, JSON.stringify(assessmentState));
  } catch {
    // Local storage is best-effort. The in-memory state still keeps the flow usable.
  }
}

function getRoute() {
  const route = window.location.hash.replace("#/", "") || "home";
  return pageRoutes[route] ? route : "home";
}

function getActiveNavRoute() {
  const route = getRoute();
  return route === "diagnostico" ? "assessment" : route;
}

function linkTo(route) {
  return `#/${route}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function button(label, route, variant = "primary") {
  return `<a class="btn btn-${variant}" href="${linkTo(route)}">${label}</a>`;
}

function actionButton(label, action, variant = "primary", extra = "") {
  return `<button class="btn btn-${variant}" type="button" data-action="${action}" ${extra}>${label}</button>`;
}

function sectionIntro(kicker, title, text) {
  return `
    <div class="section-intro">
      <span class="kicker">${kicker}</span>
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
  `;
}

function serviceCards() {
  const icons = [
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z"/><path d="M9.5 12l1.7 1.7 3.5-4"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8a4 4 0 100 8 4 4 0 000-8z"/><path d="M4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="8" width="14" height="10" rx="2"/><path d="M12 5v3M9 12h.01M15 12h.01M9 16h6"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></svg>',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19h16"/><path d="M6 16l4-4 3 3 5-7"/><path d="M16 8h2v2"/></svg>',
  ];

  return `
    <div class="card-grid service-grid">
      ${services
        .map(
          (service, index) => `
            <article class="service-card">
              <span class="card-index">${String(index + 1).padStart(2, "0")}</span>
              <span class="service-icon">${icons[index]}</span>
              <h3>${service.title}</h3>
              <p>${service.text}</p>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function methodologyRail(compact = false) {
  const stepColors = ["#0F172A", "#123044", "#0F4C5C", "#2F6670", "#8B8567", "#E8B87A"];
  const icons = ["⌑", "⌕", "◎", "▱", "◇", "↻"];
  return `
    <div class="methodology-rail ${compact ? "compact" : ""}">
      ${methodology
        .map(
          (item, index) => `
            <article class="method-step" style="--step-color: ${stepColors[index]}">
              <div class="step-marker">${index + 1}</div>
              <span class="method-icon">${icons[index]}</span>
              <h3>${item.step}</h3>
              <p>${item.text}</p>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function guidancePanel() {
  return `
    <section class="guided-panel">
      <div>
        <span class="kicker">Próximo passo</span>
        <h2>Um diagnóstico antes de qualquer recomendação.</h2>
        <p>O Assessment IA 360 organiza contexto, identifica sinais de perda e mostra onde a inteligência artificial pode gerar valor real com controle.</p>
      </div>
      <div class="cta-row">
        ${button("Iniciar Assessment IA 360", "assessment")}
        ${button("Falar sobre minha necessidade", "contato", "secondary")}
      </div>
    </section>
  `;
}

function institutionalPrinciples() {
  const principles = [
    "Clareza antes da tecnologia",
    "Estratégia antes da implementação",
    "Governança antes da escala",
  ];

  return `
    <section class="institutional-band" aria-label="Princípios da consultoria">
      ${principles
        .map(
          (principle, index) => `
            <article>
              <span>${String(index + 1).padStart(2, "0")}</span>
              <strong>${principle}</strong>
            </article>
          `
        )
        .join("")}
    </section>
  `;
}

function topicPage(config) {
  return `
    <section class="page-hero topic-hero">
      <span class="kicker">${config.kicker}</span>
      <h1>${config.title}</h1>
      <p>${config.text}</p>
      <div class="cta-row">
        ${button("Iniciar Assessment IA 360", "assessment")}
        ${button("Falar sobre minha necessidade", "contato", "secondary")}
      </div>
    </section>
    <section class="topic-band">
      ${config.points
        .map(
          (point, index) => `
            <article>
              <span>${String(index + 1).padStart(2, "0")}</span>
              <h3>${point.title}</h3>
              <p>${point.text}</p>
            </article>
          `
        )
        .join("")}
    </section>
    ${guidancePanel()}
  `;
}

function shell(pageHtml) {
  const activeRoute = getRoute();
  return `
    <header class="site-header">
      <a class="brand" href="${linkTo("home")}" aria-label="Governança e Estratégia com IA">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>
          <strong>Governança e<br />Estratégia com IA</strong>
          <small>Consultoria estratégica</small>
        </span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Abrir navegação" aria-expanded="false">
        <span></span>
        <span></span>
      </button>
      <nav class="site-nav" aria-label="Navegação principal">
        ${navItems
          .map(
            (item) => `
              <a class="${item.activeRoutes.includes(activeRoute) ? "active" : ""}" href="${linkTo(item.route)}">${item.label}</a>
            `
          )
          .join("")}
      </nav>
      <div class="header-actions">
        ${button("Iniciar Assessment", "assessment")}
      </div>
    </header>
    <main>${pageHtml}</main>
    <footer class="site-footer">
      <div>
        <strong>Governança e Estratégia com IA</strong>
        <p>IA não começa pela ferramenta. Começa pela clareza, estratégia, governança e geração real de valor.</p>
      </div>
      <div class="footer-links">
        <a href="${linkTo("governanca")}">Governança</a>
        <a href="${linkTo("dados")}">Dados</a>
        <a href="${linkTo("metodologia")}">Método</a>
        <a href="${linkTo("assessment")}">Assessment IA 360</a>
      </div>
    </footer>
  `;
}

function homePage() {
  return `
    <section class="hero">
      <div class="hero-copy">
        <p class="hero-microcopy">Diagnóstico antes da solução. Governança antes da escala.</p>
        <h1>Estratégia, governança e IA aplicadas ao <span>crescimento</span> do seu negócio.</h1>
        <p>Antes de automatizar, é preciso entender onde a inteligência artificial pode gerar valor real: reduzir desperdícios, ampliar receita, organizar dados e proteger a operação.</p>
        <div class="cta-row">
          ${button("Iniciar Assessment IA 360", "assessment")}
          ${button("Conhecer metodologia", "metodologia", "secondary")}
        </div>
      </div>
      <div class="hero-visual" aria-label="Ambiente executivo com documentos estratégicos e sinais de dados">
        <img src="assets/hero-baseline-v0.png" alt="" />
      </div>
    </section>

    ${institutionalPrinciples()}

    <section class="section-shell home-services">
      <div class="home-section-copy">
        <span class="kicker">Como ajudamos</span>
        <h2>Áreas de atuação conectadas ao valor do negócio.</h2>
        <a href="${linkTo("ajuda")}">Ver todas as soluções</a>
      </div>
      <div class="home-section-content">
        ${serviceCards()}
      </div>
    </section>

    <section class="section-shell methodology-home">
      <div class="home-section-copy">
        <span class="kicker">Nosso método</span>
        <h2>Uma jornada estruturada para gerar valor com IA.</h2>
        <p>Conectamos estratégia, diagnóstico e governança para transformar intenção em capacidade operacional com controle.</p>
      </div>
      <div class="home-section-content">
        ${methodologyRail(true)}
      </div>
    </section>
  `;
}

function ajudaPage() {
  return `
    <section class="page-hero">
      <span class="kicker">Como ajudamos</span>
      <h1>Clareza antes da solução. Valor antes da ferramenta.</h1>
      <p>Atuamos onde a IA encontra estratégia, processos, dados e governança. A proposta é orientar decisões, não vender tecnologia por impulso.</p>
      <div class="cta-row">
        ${button("Iniciar Assessment IA 360", "assessment")}
        ${button("Falar sobre minha necessidade", "contato", "secondary")}
      </div>
    </section>
    <section class="section-shell">
      ${serviceCards()}
    </section>
    <section class="split-section">
      <div>
        <span class="kicker">Critério de decisão</span>
        <h2>Nem todo processo deve ser automatizado agora.</h2>
      </div>
      <p>Alguns fluxos precisam primeiro de padronização. Outros exigem dados melhores, regras claras ou controles de risco. A consultoria ajuda a separar oportunidade real de ruído operacional.</p>
    </section>
    ${guidancePanel()}
  `;
}

function governancaPage() {
  return topicPage({
    kicker: "Governança",
    title: "IA como decisão executiva, não como experimento solto.",
    text: "A governança define critérios, responsabilidades, dados críticos e limites de uso para que a adoção de IA avance com segurança e geração real de valor.",
    points: [
      {
        title: "Critérios de decisão",
        text: "Separar iniciativas úteis de ruído tecnológico antes de investir tempo e orçamento.",
      },
      {
        title: "Risco e responsabilidade",
        text: "Definir limites, supervisão e donos claros para cada uso relevante de IA.",
      },
      {
        title: "Escala com controle",
        text: "Criar bases para ampliar automações sem perder qualidade, segurança ou rastreabilidade.",
      },
    ],
  });
}

function automacaoPage() {
  return topicPage({
    kicker: "Automação",
    title: "Automatizar o que já faz sentido para a operação.",
    text: "Automação com IA precisa começar pelos gargalos certos: rotinas repetitivas, alto volume, baixa padronização e perda de tempo que afeta receita ou qualidade.",
    points: [
      {
        title: "Processos antes de ferramentas",
        text: "Mapear o fluxo real para entender o que deve ser padronizado, automatizado ou mantido humano.",
      },
      {
        title: "Impacto operacional",
        text: "Priorizar atendimento, vendas, relatórios, documentos e follow-up quando há perda clara de capacidade.",
      },
      {
        title: "Implementação incremental",
        text: "Entregar em ciclos curtos, validar adoção e medir ganho antes de ampliar.",
      },
    ],
  });
}

function dadosPage() {
  return topicPage({
    kicker: "Dados",
    title: "Dados organizados reduzem incerteza e destravam IA aplicada.",
    text: "Sem dados minimamente confiáveis, a IA amplia inconsistências. O trabalho começa por fontes, registros, contexto e rotinas de uso que sustentem decisões melhores.",
    points: [
      {
        title: "Registro e contexto",
        text: "Identificar onde a informação está hoje e o que precisa ser estruturado primeiro.",
      },
      {
        title: "Maturidade prática",
        text: "Avaliar se planilhas, conversas, CRM, ERP e documentos sustentam a operação atual.",
      },
      {
        title: "Base para evolução",
        text: "Preparar dados para automação, agentes e indicadores com menos retrabalho.",
      },
    ],
  });
}

function metodologiaPage() {
  return `
    <section class="page-hero">
      <span class="kicker">Metodologia</span>
      <h1>Uma jornada consultiva para sair da intenção e chegar à capacidade.</h1>
      <p>O método evita começar pela escolha da ferramenta. Primeiro vem o entendimento do negócio, depois a priorização e a implementação governada.</p>
      <div class="cta-row">
        ${button("Iniciar Assessment IA 360", "assessment")}
        ${button("Falar sobre minha necessidade", "contato", "secondary")}
      </div>
    </section>
    <section class="section-shell">
      ${methodologyRail()}
    </section>
    <section class="principles-grid">
      <article>
        <h3>Diagnóstico antes da prescrição</h3>
        <p>A recomendação nasce do contexto do negócio, não de uma lista pronta de ferramentas.</p>
      </article>
      <article>
        <h3>Priorização executiva</h3>
        <p>Oportunidades são avaliadas por impacto, viabilidade, risco e valor econômico.</p>
      </article>
      <article>
        <h3>Governança desde o início</h3>
        <p>Responsabilidades, dados, limites e indicadores acompanham a implementação.</p>
      </article>
    </section>
    ${guidancePanel()}
  `;
}

function assessmentPage() {
  const progress = getAssessmentProgress();
  const hasProgress = assessmentState.hasStarted && !assessmentState.completed && progress.answered > 0;

  return `
    <section class="assessment-intro">
      <div>
        <span class="kicker">Assessment IA 360</span>
        <h1>Antes de falar de IA, vamos entender a realidade do negócio.</h1>
        <p class="assessment-lead">Você investiria uma parte do seu tempo para receber um pré-diagnóstico executivo da sua empresa, elaborado com o mesmo raciocínio utilizado em uma consultoria estratégica?</p>
        <p>Ao final desta entrevista consultiva, você receberá uma visão estruturada sobre oportunidades, riscos, gargalos, potencial de automação, maturidade digital e possíveis aplicações de IA no seu negócio.</p>
        <div class="cta-row assessment-intro-actions">
          ${actionButton("Ver exemplo do Pré-Diagnóstico", "view-example")}
          ${actionButton(hasProgress ? "Continuar entrevista" : "Iniciar entrevista", hasProgress ? "continue-assessment" : "start-assessment", "secondary")}
        </div>
      </div>
      <aside class="assessment-intro-panel">
        <strong>O que você recebe</strong>
        <span>Resumo executivo</span>
        <span>Índices IA 360</span>
        <span>Oportunidades e riscos</span>
        <span>Hipóteses de automação e IA</span>
        <span>Próximos passos recomendados</span>
      </aside>
    </section>

    ${
      hasProgress
        ? `<section class="assessment-resume">
            <div>
              <span class="kicker">Entrevista em andamento</span>
              <h2>Suas respostas foram salvas automaticamente.</h2>
              <p>Você está na etapa ${assessmentState.currentStage + 1} de ${assessmentStages.length}. Já existem ${progress.answered} respostas registradas.</p>
            </div>
            ${actionButton("Continuar de onde parei", "continue-assessment")}
          </section>`
        : ""
    }
  `;
}

function assessmentExamplePage() {
  const exampleIndices = [
    ["IMIA", "Maturidade em IA", "2.1"],
    ["ICO", "Complexidade Operacional", "4.2"],
    ["IPA", "Potencial de Automação", "4.5"],
    ["IPE", "Potencial Econômico", "3.8"],
    ["IGIA", "Governança em IA", "1.9"],
    ["IPV", "Perda de Valor", "4.0"],
  ];

  const sections = [
    ["Resumo Executivo", "A operação demonstra bom potencial de crescimento, mas apresenta dependência relevante de processos manuais, informações dispersas e pessoas-chave."],
    ["Tema prioritário identificado", "Organização da operação comercial e dos dados críticos para reduzir perda de oportunidades e preparar automações com controle."],
    ["Principais achados", "Há sinais de retrabalho em follow-up, concentração de conhecimento e baixa padronização na gestão de propostas e retornos."],
    ["Oportunidades percebidas", "Automatizar acompanhamento comercial, estruturar indicadores de conversão e organizar base de clientes para ações recorrentes."],
    ["Riscos percebidos", "Escalar demanda sem governança pode ampliar erros, atrasos e dependência de controles informais."],
    ["Hipóteses de automação", "Alertas de follow-up, geração assistida de propostas, consolidação de relatórios e rotinas de reativação de clientes."],
    ["Hipóteses de IA", "Agente de apoio comercial, sumarização de interações, classificação de oportunidades e análise de gargalos operacionais."],
    ["Próximos passos recomendados", "Validar prioridades em conversa estratégica, selecionar uma iniciativa piloto e definir critérios de governança antes da implementação."],
  ];

  return `
    <section class="report-hero assessment-report-hero">
      <div>
        <span class="kicker">Exemplo demonstrativo</span>
        <h1>Pré-Diagnóstico Executivo IA 360</h1>
      </div>
      <div class="report-meta">
        <span>Status</span>
        <strong>Dados fictícios</strong>
      </div>
    </section>

    <section class="example-disclaimer">
      Este é um exemplo com dados fictícios, criado apenas para demonstrar o nível de análise, estrutura e profundidade do Pré-Diagnóstico Executivo IA 360.
    </section>

    <section class="index-panel">
      <div class="index-panel-heading">
        <span class="kicker">Painel de Índices IA 360</span>
        <h2>Leitura executiva de maturidade, risco e potencial.</h2>
      </div>
      <div class="index-grid">
        ${exampleIndices.map(([code, label, score]) => indexCard(code, label, score)).join("")}
      </div>
    </section>

    <section class="executive-report-grid">
      ${sections.map(([title, text]) => reportSection(title, text)).join("")}
    </section>

    <section class="report-actions-block">
      ${actionButton("Iniciar entrevista", "start-assessment")}
      ${button("Falar sobre minha necessidade", "contato", "secondary")}
    </section>
  `;
}

function assessmentOrientationPage() {
  return `
    <section class="orientation-shell">
      <div class="orientation-copy">
        <span class="kicker">Antes de começar</span>
        <h1>Esta é uma entrevista consultiva, não um formulário de certo ou errado.</h1>
        <p>As respostas ajudam a entender a realidade do negócio, seus gargalos e as oportunidades possíveis com IA, automação e governança.</p>
      </div>
      <div class="orientation-list">
        <article>
          <strong>Não existem respostas certas ou erradas.</strong>
          <p>O objetivo é capturar contexto real, não avaliar performance.</p>
        </article>
        <article>
          <strong>O objetivo é entender a realidade do negócio.</strong>
          <p>Processos, clientes, dados, pessoas e tecnologia serão analisados em conjunto.</p>
        </article>
        <article>
          <strong>As respostas serão salvas automaticamente.</strong>
          <p>Você pode avançar com tranquilidade, voltar e ajustar respostas quando quiser.</p>
        </article>
        <article>
          <strong>Você poderá pausar e continuar depois.</strong>
          <p>Ao retornar ao Assessment, a entrevista continua da etapa salva.</p>
        </article>
      </div>
      <div class="orientation-actions">
        ${button("Voltar", "assessment", "secondary")}
        ${actionButton("Começar entrevista", "begin-interview")}
      </div>
    </section>
  `;
}

function diagnosisPage() {
  const currentIndex = Math.min(Math.max(assessmentState.currentStage || 0, 0), assessmentStages.length - 1);
  assessmentState.currentStage = currentIndex;
  const stage = assessmentStages[currentIndex];
  const progress = getAssessmentProgress();
  const continueLabel = currentIndex === assessmentStages.length - 1 ? "Finalizar diagnóstico" : "Continuar";

  return `
    <section class="interview-layout">
      ${assessmentProgressPanel(currentIndex, progress)}
      <div class="interview-main">
        <div class="interview-stage-header">
          <span class="kicker">Entrevista consultiva</span>
          <h1>${stage.title}</h1>
          <p>${stage.explanation}</p>
        </div>
        <div class="interview-questions">
          ${stage.questions.map(([id, question, example]) => interviewQuestion(stage.id, id, question, example)).join("")}
        </div>
        <div class="diagnosis-actions">
          ${actionButton("Voltar", "stage-back", "secondary")}
          ${actionButton("Salvar e sair", "save-exit", "secondary")}
          ${actionButton(continueLabel, "stage-continue")}
        </div>
      </div>
    </section>
  `;
}

function assessmentProgressPanel(currentIndex, progress) {
  return `
    <aside class="assessment-progress-panel">
      <span class="kicker">Progresso</span>
      <strong>${assessmentStages[currentIndex].title}</strong>
      <p>Progresso: ${currentIndex + 1} de ${assessmentStages.length}</p>
      <p>Status: Em andamento</p>
      <div class="stage-list">
        ${assessmentStages
          .map(
            (stage, index) => `
              <span class="${index === currentIndex ? "active" : ""} ${index < currentIndex ? "done" : ""}">
                ${stage.title}
              </span>
            `
          )
          .join("")}
      </div>
    </aside>
  `;
}

function interviewQuestion(stageId, questionId, question, example) {
  const key = answerKey(stageId, questionId);
  const value = assessmentState.answers[key] || "";

  return `
    <article class="interview-question">
      <label for="${key}">
        <span>${question}</span>
        <textarea id="${key}" data-answer-input="${key}" rows="4" placeholder="Responda com o máximo de contexto que fizer sentido.">${escapeHtml(value)}</textarea>
      </label>
      <button class="help-answer" type="button" data-action="toggle-help">Preciso de ajuda para responder</button>
      <div class="answer-example">
        <strong>Exemplo de resposta</strong>
        <p>${example}</p>
      </div>
    </article>
  `;
}

function answerKey(stageId, questionId) {
  return `${stageId}.${questionId}`;
}

function getAnswer(stageId, questionId) {
  return assessmentState.answers[answerKey(stageId, questionId)] || "";
}

function getAssessmentProgress() {
  const total = assessmentStages.reduce((sum, stage) => sum + stage.questions.length, 0);
  const answered = Object.values(assessmentState.answers).filter((answer) => String(answer).trim()).length;
  return { total, answered };
}

function scoreFromSignals(...signals) {
  const text = signals.join(" ").toLowerCase();
  let score = 2.4;
  if (/manual|planilha|whatsapp|retrabalho|atraso|erro|sobrecarg|dispers|depende/.test(text)) score += 0.8;
  if (/ia|autom|sistema|crm|erp|integra/.test(text)) score += 0.4;
  if (/governan|lgpd|seguran|política|politica/.test(text)) score += 0.2;
  return Math.min(4.8, score).toFixed(1);
}

function generateReport() {
  const priority = getAnswer("sintese", "prioridade_final") || getAnswer("contexto", "prioridade") || "organizar prioridades, dados e processos antes de escalar IA";
  const constraint = getAnswer("contexto", "limite_evolucao") || getAnswer("operacao", "retrabalho") || "informações dispersas e processos manuais";
  const systems = getAnswer("tecnologia", "ferramentas") || "ferramentas e controles atuais";
  const commercial = getAnswer("clientes", "oportunidades_perdidas") || "oportunidades comerciais sem acompanhamento estruturado";

  const indices = [
    ["IMIA", "Maturidade em IA", scoreFromSignals(getAnswer("tecnologia", "uso_ia"), getAnswer("tecnologia", "politica_ia"))],
    ["ICO", "Complexidade Operacional", scoreFromSignals(getAnswer("operacao", "retrabalho"), getAnswer("operacao", "controles_manuais"), constraint)],
    ["IPA", "Potencial de Automação", scoreFromSignals(getAnswer("operacao", "controles_manuais"), getAnswer("tecnologia", "automacoes"))],
    ["IPE", "Potencial Econômico", scoreFromSignals(commercial, getAnswer("clientes", "clientes_base"))],
    ["IGIA", "Governança em IA", scoreFromSignals(getAnswer("tecnologia", "politica_ia"), getAnswer("informacoes", "onde_ficam"))],
    ["IPV", "Perda de Valor", scoreFromSignals(getAnswer("clientes", "oportunidades_perdidas"), getAnswer("pessoas", "tarefas_desgaste"), constraint)],
  ];

  return {
    generatedAt: new Date().toISOString(),
    headline: "Pré-Diagnóstico Executivo IA 360 concluído.",
    summary: `Com base nas respostas, o ponto central parece ser ${priority}. O diagnóstico preliminar indica que ${constraint} pode estar limitando evolução, previsibilidade e capacidade de escala. A análise também sugere avaliar ${systems} e priorizar iniciativas que reduzam perdas operacionais sem abrir mão de governança.`,
    sections: [
      ["Tema prioritário identificado", priority],
      ["Principais achados", `Foram identificados sinais ligados a ${constraint}, além de possíveis perdas em ${commercial}.`],
      ["Oportunidades percebidas", "Estruturar dados críticos, padronizar rotinas de acompanhamento e selecionar automações com impacto mensurável."],
      ["Riscos percebidos", "Avançar com IA sem clareza de processo, responsabilidade e dados pode ampliar complexidade operacional."],
      ["Hipóteses de automação", "Follow-up, relatórios manuais, organização de informações e alertas operacionais são hipóteses iniciais de automação."],
      ["Hipóteses de IA", "Agentes de apoio, sumarização de informações, classificação de oportunidades e análise de gargalos podem ser avaliados em profundidade."],
      ["Próximos passos recomendados", "Validar prioridades em uma conversa consultiva, estimar impacto e escolher um piloto com governança desde o início."],
    ],
    indices,
  };
}

function indexCard(code, label, score) {
  return `
    <article class="index-card">
      <span>${code}</span>
      <strong>${score}</strong>
      <p>${label}</p>
    </article>
  `;
}

function reportSection(title, text) {
  return `
    <article class="executive-report-section">
      <h3>${title}</h3>
      <p>${text}</p>
    </article>
  `;
}

function emptyReportPage() {
  return `
    <section class="report-hero">
      <div>
        <span class="kicker">Pré-Diagnóstico V0</span>
        <h1>Conclua o Assessment IA 360 para gerar seu diagnóstico inicial.</h1>
      </div>
      <div class="report-meta">
        <span>Status</span>
        <strong>Aguardando respostas</strong>
      </div>
    </section>

    <section class="report-summary empty-report">
      <span class="kicker">Diagnóstico ainda não gerado</span>
      <h2>O Pré-Diagnóstico V0 será calculado a partir das suas respostas.</h2>
      <p>A entrevista consultiva percorre contexto, operação, clientes, informações, pessoas, tecnologia e síntese final.</p>
      ${actionButton("Iniciar Assessment IA 360", "start-assessment")}
    </section>
  `;
}

function prediagnosticoPage() {
  const report = assessmentState.completed && assessmentState.report ? assessmentState.report : null;
  if (!report) return emptyReportPage();

  return `
    <section class="report-hero assessment-report-hero">
      <div>
        <span class="kicker">Pré-Diagnóstico V0</span>
        <h1>${report.headline}</h1>
      </div>
      <div class="report-meta">
        <span>Status</span>
        <strong>Gerado pelo Assessment</strong>
      </div>
    </section>

    <section class="report-summary">
      <span class="kicker">Resumo executivo</span>
      <p>${report.summary}</p>
    </section>

    <section class="index-panel">
      <div class="index-panel-heading">
        <span class="kicker">Painel dos seis índices</span>
        <h2>Notas mockadas para orientar a conversa estratégica.</h2>
      </div>
      <div class="index-grid">
        ${report.indices.map(([code, label, score]) => indexCard(code, label, score)).join("")}
      </div>
    </section>

    <section class="executive-report-grid">
      ${report.sections.map(([title, text]) => reportSection(title, text)).join("")}
    </section>

    <section class="report-actions-block">
      ${button("Agendar conversa consultiva", "contato")}
      <button class="btn btn-secondary" type="button" disabled>Baixar Pré-Diagnóstico</button>
      ${actionButton("Reiniciar assessment", "restart-assessment", "secondary")}
    </section>
  `;
}

function contatoPage() {
  return `
    <section class="contact-layout">
      <div class="contact-copy">
        <span class="kicker">Contato</span>
        <h1>Fale sobre sua necessidade</h1>
        <p>Compartilhe o contexto da sua operação. A conversa inicial serve para entender prioridades, desafios e se o Assessment IA 360 é o próximo passo adequado.</p>
        <div class="contact-note">
          <strong>O que ajuda na primeira conversa</strong>
          <p>Objetivo do negócio, principais gargalos, áreas envolvidas e iniciativas de IA já tentadas.</p>
        </div>
      </div>
      <form class="contact-form">
        <label>
          Nome
          <input type="text" name="nome" placeholder="Seu nome" />
        </label>
        <label>
          Empresa
          <input type="text" name="empresa" placeholder="Nome da empresa" />
        </label>
        <label>
          E-mail
          <input type="email" name="email" placeholder="voce@empresa.com" />
        </label>
        <label>
          Mensagem
          <textarea name="mensagem" rows="6" placeholder="Conte brevemente o que precisa resolver"></textarea>
        </label>
        <button class="btn btn-primary" type="button">Enviar mensagem</button>
      </form>
    </section>
  `;
}

function adminPage() {
  return `
    <section class="admin-layout">
      <aside class="admin-sidebar">
        <strong>Admin mock</strong>
        <nav>
          ${adminItems.map((item, index) => `<a class="${index === 0 ? "active" : ""}" href="${linkTo("admin")}">${item}</a>`).join("")}
        </nav>
      </aside>
      <div class="admin-main">
        <div class="admin-topbar">
          <div>
            <span class="kicker">Painel interno</span>
            <h1>Dashboard</h1>
          </div>
          <button class="btn btn-secondary" type="button">Exportar relatório</button>
        </div>
        <div class="admin-metrics">
          <article>
            <span>Leads recebidos</span>
            <strong>24</strong>
          </article>
          <article>
            <span>Assessments iniciados</span>
            <strong>11</strong>
          </article>
          <article>
            <span>Relatórios mock</span>
            <strong>7</strong>
          </article>
        </div>
        <div class="admin-panel">
          <div class="admin-panel-header">
            <h2>Fila consultiva</h2>
            <span>Mock</span>
          </div>
          <div class="admin-row">
            <span>Empresa Alpha</span>
            <strong>Potencial alto</strong>
            <em>Agendar conversa</em>
          </div>
          <div class="admin-row">
            <span>Operação Beta</span>
            <strong>Maturidade média</strong>
            <em>Revisar diagnóstico</em>
          </div>
          <div class="admin-row">
            <span>Grupo Delta</span>
            <strong>Risco médio</strong>
            <em>Solicitar dados</em>
          </div>
        </div>
      </div>
    </section>
  `;
}

const pages = {
  home: homePage,
  ajuda: ajudaPage,
  governanca: governancaPage,
  automacao: automacaoPage,
  dados: dadosPage,
  metodologia: metodologiaPage,
  assessment: assessmentPage,
  assessmentExemplo: assessmentExamplePage,
  assessmentOrientacao: assessmentOrientationPage,
  diagnostico: diagnosisPage,
  prediagnostico: prediagnosticoPage,
  contato: contatoPage,
  admin: adminPage,
};

function startAssessment() {
  if (!assessmentState.hasStarted || assessmentState.completed) {
    assessmentState = defaultAssessmentState();
    assessmentState.hasStarted = true;
  } else {
    assessmentState.hasStarted = true;
  }

  saveAssessmentState();
  window.location.hash = assessmentState.orientationSeen ? linkTo("diagnostico") : linkTo("assessmentOrientacao");
}

function restartAssessment() {
  assessmentState = defaultAssessmentState();
  assessmentState.hasStarted = true;
  saveAssessmentState();
  window.location.hash = linkTo("assessmentOrientacao");
}

function continueAssessment() {
  assessmentState.hasStarted = true;
  saveAssessmentState();
  window.location.hash = assessmentState.orientationSeen ? linkTo("diagnostico") : linkTo("assessmentOrientacao");
}

function beginInterview() {
  assessmentState.hasStarted = true;
  assessmentState.orientationSeen = true;
  assessmentState.completed = false;
  saveAssessmentState();
  window.location.hash = linkTo("diagnostico");
}

function viewExample() {
  window.location.hash = linkTo("assessmentExemplo");
}

function setAnswer(key, value) {
  assessmentState.hasStarted = true;
  assessmentState.orientationSeen = true;
  assessmentState.answers[key] = value;
  assessmentState.completed = false;
  assessmentState.report = null;
  saveAssessmentState();
}

function goBackStage() {
  if (assessmentState.currentStage <= 0) {
    window.location.hash = linkTo("assessmentOrientacao");
    return;
  }

  assessmentState.currentStage -= 1;
  saveAssessmentState();
  render();
}

function goForwardStage() {
  if (assessmentState.currentStage < assessmentStages.length - 1) {
    assessmentState.currentStage += 1;
    saveAssessmentState();
    render();
    return;
  }

  assessmentState.report = generateReport();
  assessmentState.completed = true;
  assessmentState.currentStage = assessmentStages.length - 1;
  saveAssessmentState();
  window.location.hash = linkTo("prediagnostico");
}

function saveAndExit() {
  saveAssessmentState();
  window.location.hash = linkTo("assessment");
}

function bindNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((item) => {
    item.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function bindAssessmentFlow() {
  document.querySelectorAll('[data-action="start-assessment"]').forEach((item) => {
    item.addEventListener("click", startAssessment);
  });

  document.querySelectorAll('[data-action="restart-assessment"]').forEach((item) => {
    item.addEventListener("click", restartAssessment);
  });

  document.querySelectorAll('[data-action="continue-assessment"]').forEach((item) => {
    item.addEventListener("click", continueAssessment);
  });

  document.querySelectorAll('[data-action="begin-interview"]').forEach((item) => {
    item.addEventListener("click", beginInterview);
  });

  document.querySelectorAll('[data-action="view-example"]').forEach((item) => {
    item.addEventListener("click", viewExample);
  });

  document.querySelectorAll("[data-answer-input]").forEach((input) => {
    input.addEventListener("input", () => {
      setAnswer(input.dataset.answerInput, input.value);
    });
  });

  document.querySelectorAll('[data-action="toggle-help"]').forEach((item) => {
    item.addEventListener("click", () => {
      item.closest(".interview-question")?.classList.toggle("show-example");
    });
  });

  const backButton = document.querySelector('[data-action="stage-back"]');
  if (backButton) backButton.addEventListener("click", goBackStage);

  const saveButton = document.querySelector('[data-action="save-exit"]');
  if (saveButton) saveButton.addEventListener("click", saveAndExit);

  const continueButton = document.querySelector('[data-action="stage-continue"]');
  if (continueButton) continueButton.addEventListener("click", goForwardStage);
}

function render() {
  const route = getRoute();
  app.innerHTML = shell(pages[route]());
  bindNavigation();
  bindAssessmentFlow();
  window.scrollTo({ top: 0, behavior: "auto" });
}

window.addEventListener("hashchange", render);
render();
