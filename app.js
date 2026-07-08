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

const questionLibrarySeedBlocks = [
  {
    id: "qualificacao",
    title: "Qualificação inicial",
    explanation: "Antes de aprofundar, o Consultor Virtual entende o porte, o contexto e o papel de quem está respondendo.",
    questions: [
      {
        id: "realidade_atual",
        question: "Qual realidade descreve melhor o negócio hoje?",
        consultantPrompt: "Para começar com a lente correta, preciso entender que tipo de operação estamos analisando. Isso muda a forma de ler risco, maturidade e potencial.",
        objective: "Classificar o contexto organizacional para calibrar complexidade, governança e potencial econômico.",
        options: ["Profissional autônomo", "Pequena empresa", "Média empresa", "Grande empresa"],
        detailPlaceholder: "Descreva brevemente como o negócio opera hoje e se há unidades, sócios ou parceiros relevantes.",
        helpText: "Observe a estrutura real de decisão e execução. Se a empresa parece estar entre dois portes, escolha o que melhor representa a rotina atual e explique a diferença no detalhe.",
        indices: ["ICO", "IPE", "IGIA"],
        reportHook: "Calibra o Pré-Diagnóstico pelo porte real da operação, evitando recomendações desproporcionais ao nível de complexidade e governança.",
      },
      {
        id: "porte_operacao",
        question: "Quantas pessoas participam da operação?",
        consultantPrompt: "Agora quero medir o tamanho prático da operação, não apenas o quadro formal. Pessoas envolvidas revelam dependências, comunicação e capacidade de mudança.",
        objective: "Estimar escala operacional, dependência de pessoas-chave e esforço de coordenação.",
        options: ["Até 5 pessoas", "6 a 20 pessoas", "21 a 100 pessoas", "Acima de 100 pessoas"],
        detailPlaceholder: "Inclua equipe própria, terceiros recorrentes, parceiros ou áreas que participam do fluxo principal.",
        helpText: "Considere quem executa, decide, aprova ou sustenta a rotina. O número aproximado já ajuda a identificar complexidade e risco de coordenação.",
        indices: ["ICO", "IPA", "IPV"],
        reportHook: "Ajuda a identificar se a perda de valor vem de escala, comunicação, concentração de tarefas ou falta de padronização.",
      },
      {
        id: "faturamento_anual",
        question: "Qual faixa representa melhor o faturamento anual?",
        consultantPrompt: "Esta resposta não é para julgar o negócio. Ela ajuda a dimensionar impacto, urgência e o nível de esforço que faria sentido em uma próxima etapa.",
        objective: "Dimensionar potencial econômico e proporcionalidade das oportunidades identificadas.",
        options: [
          "Até R$500 mil/ano",
          "R$500 mil a R$2 milhões/ano",
          "R$2 milhões a R$10 milhões/ano",
          "R$10 milhões a R$50 milhões/ano",
          "Acima de R$50 milhões/ano",
          "Prefiro não informar agora",
        ],
        detailPlaceholder: "Se preferir, indique apenas se o negócio cresce, estabilizou ou está sob pressão de margem.",
        helpText: "Use a faixa mais próxima. Se não quiser informar, tudo bem: descreva no detalhe se a empresa tem margem apertada, crescimento forte ou receita recorrente.",
        indices: ["IPE", "IPV"],
        reportHook: "Conecta achados operacionais ao potencial econômico e à gravidade de perdas recorrentes.",
      },
      {
        id: "papel_decisao",
        question: "Como você participa dessa decisão?",
        consultantPrompt: "Também preciso entender de qual lugar você observa a empresa. A leitura muda quando a resposta vem de quem decide, executa ou acompanha a rotina.",
        objective: "Identificar nível de patrocínio, visão operacional e capacidade de decisão sobre mudanças.",
        options: ["Dono/sócio", "Diretor/executivo", "Gestor de área", "Profissional responsável pela operação", "Outro"],
        detailPlaceholder: "Explique sua função, área de atuação e quanto você participa das decisões sobre processos e tecnologia.",
        helpText: "Marque o papel mais próximo da sua responsabilidade real. Se você acumula funções, escolha a posição com maior influência sobre mudanças.",
        indices: ["IGIA", "IMIA"],
        reportHook: "Mostra o nível de patrocínio e a perspectiva usada para interpretar prioridades, riscos e viabilidade de adoção.",
      },
      {
        id: "area_negocio",
        question: "Qual setor representa melhor o negócio?",
        consultantPrompt: "Por fim, quero situar o setor. O mesmo gargalo pode ter impacto diferente em saúde, serviços, comércio, indústria ou tecnologia.",
        objective: "Contextualizar processos, riscos, dados e oportunidades conforme o setor predominante.",
        options: ["Serviços profissionais", "Saúde", "Educação", "Comércio", "Indústria", "Tecnologia", "Imobiliário", "Outro"],
        detailPlaceholder: "Informe o nicho, público atendido, produto ou serviço principal, se isso ajudar a contextualizar.",
        helpText: "Escolha a fonte principal de receita. Se a empresa atua em mais de um setor, marque o predominante e detalhe os demais.",
        indices: ["IPE", "IPA", "IGIA"],
        reportHook: "Permite conectar achados a riscos setoriais, dinâmica de receita e maturidade esperada para o tipo de operação.",
      },
    ],
  },
  {
    id: "contexto",
    title: "Contexto do negócio",
    explanation: "Começamos pelo momento da empresa, pelas prioridades e pelos limites atuais de evolução.",
    questions: [
      {
        id: "motivacao",
        question: "O que trouxe esta conversa para a pauta agora?",
        consultantPrompt: "Antes de falar de ferramentas, quero entender o sinal de negócio que acendeu essa necessidade. Normalmente existe uma pressão, uma perda ou uma ambição por trás.",
        objective: "Identificar gatilho estratégico, urgência e tipo de valor esperado.",
        options: ["Crescimento ficou difícil de controlar", "A rotina consome tempo demais", "Margem ou custo virou pressão", "Clientes exigem mais velocidade", "A liderança quer mais clareza"],
        detailPlaceholder: "Conte o episódio, meta ou incômodo que tornou esse tema importante agora.",
        helpText: "Observe o que mudou recentemente: volume, margem, equipe, clientes, concorrência, atrasos ou decisões mais difíceis. O gatilho ajuda a priorizar o diagnóstico.",
        indices: ["IPE", "IPV", "IMIA"],
        reportHook: "Define a tensão principal que levou ao assessment e orienta se o achado central é crescimento, eficiência, risco ou clareza executiva.",
      },
      {
        id: "momento_atual",
        question: "Como está o momento da empresa?",
        consultantPrompt: "Quero posicionar a empresa no ciclo atual. Uma operação em crescimento pede uma leitura diferente de uma operação em reorganização ou sob pressão.",
        objective: "Ler fase do negócio, capacidade de absorção de mudança e risco operacional associado.",
        options: ["Crescendo com controle", "Crescendo com gargalos", "Estável, mas pouco previsível", "Reorganizando processos", "Sob pressão por resultado"],
        detailPlaceholder: "Descreva o momento em poucas linhas, incluindo mudanças recentes de demanda, equipe, margem ou atendimento.",
        helpText: "Escolha a frase que melhor explica a rotina dos últimos meses. O detalhe deve mostrar se a empresa tem fôlego para mudar ou precisa primeiro reduzir pressão.",
        indices: ["ICO", "IPE", "IPV"],
        reportHook: "Ajuda a interpretar se as oportunidades devem focar escala, estabilização, previsibilidade ou redução de perda de valor.",
      },
      {
        id: "prioridade",
        question: "Qual prioridade pesa mais nos próximos meses?",
        consultantPrompt: "Se precisássemos proteger foco executivo, eu gostaria de saber qual resultado não pode ficar difuso neste ciclo.",
        objective: "Capturar prioridade de negócio que deve orientar achados e próximos passos.",
        options: ["Vender mais com previsibilidade", "Reduzir retrabalho e custo", "Melhorar experiência do cliente", "Organizar indicadores de gestão", "Escalar sem perder controle"],
        detailPlaceholder: "Explique por que essa prioridade vem antes das outras e qual área sente mais impacto.",
        helpText: "Não escolha a prioridade mais genérica. Escolha aquela que, se avançar, destrava valor mensurável para o negócio nos próximos meses.",
        indices: ["IPE", "IPA", "IGIA"],
        reportHook: "Conecta o Pré-Diagnóstico a uma prioridade executiva, evitando uma lista solta de problemas sem hierarquia.",
      },
      {
        id: "funcionando_bem",
        question: "O que não deveria ser perdido?",
        consultantPrompt: "Toda melhoria precisa respeitar o que já sustenta o negócio. Quero identificar ativos que devem ser preservados antes de mexer em processos.",
        objective: "Identificar forças operacionais, comerciais ou culturais que não devem ser prejudicadas.",
        options: ["Qualidade da entrega", "Confiança dos clientes", "Agilidade da equipe", "Conhecimento técnico", "Relacionamento próximo"],
        detailPlaceholder: "Cite exemplos concretos do que funciona bem e por que isso diferencia a empresa.",
        helpText: "Observe o que clientes elogiam, o que a equipe faz bem sem grande esforço e o que sustenta receita ou reputação.",
        indices: ["IPE", "IGIA"],
        reportHook: "Registra ativos que devem orientar qualquer recomendação, reduzindo risco de eficiência operacional à custa de valor percebido.",
      },
      {
        id: "limite_evolucao",
        question: "O que mais limita a evolução hoje?",
        consultantPrompt: "Agora quero localizar o principal freio. Normalmente ele aparece como atraso, dependência, falta de informação ou decisão lenta.",
        objective: "Identificar restrição dominante que gera perda de valor ou impede escala.",
        options: ["Tempo da equipe virou gargalo", "Informações ficam espalhadas", "Rotinas dependem de controle manual", "Decisões ficam concentradas", "Resultados são pouco previsíveis"],
        detailPlaceholder: "Descreva onde esse limite aparece, com exemplos de impacto em cliente, equipe, receita ou gestão.",
        helpText: "Observe a restrição que se repete e cria consequências. Se várias opções fizerem sentido, escolha a que mais bloqueia avanço hoje.",
        indices: ["ICO", "IPA", "IPV"],
        reportHook: "Define a restrição central para achados de risco, perda operacional e hipóteses futuras de melhoria.",
      },
    ],
  },
  {
    id: "operacao",
    title: "Operação e processos",
    explanation: "Aqui investigamos como o trabalho acontece na prática e onde surgem perdas, atrasos ou dependências.",
    questions: [
      {
        id: "processos_importantes",
        question: "Quais rotinas sustentam o negócio?",
        consultantPrompt: "Quero separar as rotinas realmente críticas daquelas que apenas ocupam tempo. As críticas são as que afetam receita, entrega, cliente ou controle.",
        objective: "Mapear processos centrais para impacto, continuidade e priorização operacional.",
        options: ["Captação e vendas", "Atendimento e relacionamento", "Entrega ou produção", "Financeiro e cobrança", "Gestão e acompanhamento"],
        detailPlaceholder: "Liste as rotinas críticas, quem participa delas e o que acontece quando falham.",
        helpText: "Observe quais fluxos não podem parar sem afetar cliente, caixa, prazo, qualidade ou decisão da liderança.",
        indices: ["ICO", "IPA", "IPV"],
        reportHook: "Identifica onde uma melhoria teria maior impacto por estar ligada ao funcionamento essencial do negócio.",
      },
      {
        id: "retrabalho",
        question: "Onde o trabalho costuma voltar?",
        consultantPrompt: "Retrabalho é um sinal forte de processo mal definido, dado incompleto ou decisão feita tarde. Quero entender onde isso aparece com mais frequência.",
        objective: "Detectar perda operacional, falhas de qualidade e pontos de padronização futura.",
        options: ["Atendimento precisa refazer informações", "Dados precisam ser conferidos", "Relatórios são refeitos", "Financeiro corrige lançamentos", "Entrega volta por ajuste"],
        detailPlaceholder: "Descreva exemplos recentes de retrabalho, causa provável e frequência.",
        helpText: "Observe tarefas que precisam ser repetidas, corrigidas ou revisadas por falta de padrão, informação incompleta ou falha de passagem.",
        indices: ["ICO", "IPA", "IPV"],
        reportHook: "Aponta perdas de tempo e qualidade que podem compor achados sobre complexidade, desperdício e potencial de automação.",
      },
      {
        id: "controles_manuais",
        question: "Onde o controle ainda é manual?",
        consultantPrompt: "Quero localizar pontos em que a operação depende de memória, planilha, mensagem ou conferência manual para seguir funcionando.",
        objective: "Mapear dependência de controles informais e risco de inconsistência operacional.",
        options: ["Follow-up e lembretes", "Propostas e negociações", "Indicadores e relatórios", "Aprovações e solicitações", "Cadastros e atualizações"],
        detailPlaceholder: "Informe quais ferramentas são usadas, quem atualiza e que problema aparece quando o controle falha.",
        helpText: "Observe onde alguém precisa copiar informação, lembrar prazo, procurar mensagem, atualizar planilha ou conferir dado antes de agir.",
        indices: ["ICO", "IPA", "IGIA", "IPV"],
        reportHook: "Mostra oportunidades futuras de padronização e automação, além de riscos de informação duplicada ou esquecida.",
      },
      {
        id: "dependencia_pessoa",
        question: "Onde há dependência de uma pessoa?",
        consultantPrompt: "Quando uma rotina depende demais de alguém específico, a empresa pode até funcionar bem, mas fica vulnerável. Quero entender se isso acontece.",
        objective: "Identificar concentração de conhecimento, decisão ou execução em pessoas-chave.",
        options: ["Decisões ficam na liderança", "Conhecimento técnico fica concentrado", "Comercial depende de poucos contatos", "Operação depende de uma pessoa", "Processos já são bem distribuídos"],
        detailPlaceholder: "Explique qual rotina depende de quem e o que acontece quando essa pessoa não está disponível.",
        helpText: "Observe onde a equipe trava quando alguém falta, demora a responder ou precisa aprovar tudo.",
        indices: ["ICO", "IGIA", "IPV"],
        reportHook: "Evidencia risco de continuidade e maturidade de governança operacional.",
      },
      {
        id: "pressao_demanda",
        question: "Se a demanda crescesse, onde travaria primeiro?",
        consultantPrompt: "Vamos testar a operação em cenário de crescimento. O primeiro ponto de ruptura costuma revelar a prioridade real de melhoria.",
        objective: "Identificar gargalo de escala e fragilidade operacional sob aumento de volume.",
        options: ["Entrada de novos contatos", "Orçamento e proposta", "Entrega ou produção", "Financeiro e cobrança", "Gestão de prazos e prioridades"],
        detailPlaceholder: "Descreva o gargalo provável e quais sinais já indicam essa limitação.",
        helpText: "Observe a etapa que ficaria lenta, confusa ou dependente de esforço extra se o volume aumentasse 30% ou 50%.",
        indices: ["ICO", "IPA", "IPE", "IPV"],
        reportHook: "Projeta risco de escala e mostra onde crescimento pode virar perda de margem, atraso ou queda de qualidade.",
      },
    ],
  },
  {
    id: "clientes",
    title: "Clientes e receita",
    explanation: "O objetivo é entender como oportunidades chegam, avançam e eventualmente se perdem.",
    questions: [
      {
        id: "origem_clientes",
        question: "De onde vêm as oportunidades?",
        consultantPrompt: "Quero entender a origem da demanda porque previsibilidade de receita começa antes da venda: começa no canal e no tipo de oportunidade que chega.",
        objective: "Identificar canais de aquisição, dependência comercial e previsibilidade de demanda.",
        options: ["Indicações recorrentes", "WhatsApp e redes sociais", "Site ou tráfego pago", "Prospecção ativa", "Base atual de clientes"],
        detailPlaceholder: "Descreva quais canais trazem mais volume, qualidade ou recorrência.",
        helpText: "Observe não só quantidade, mas também qualidade: quem chega mais pronto, quem compra melhor e onde a empresa depende de sorte ou relacionamento.",
        indices: ["IPE", "IPA", "IPV"],
        reportHook: "Ajuda a avaliar previsibilidade comercial, dependência de canal e potencial de perda de receita no funil.",
      },
      {
        id: "primeiro_contato",
        question: "Como o primeiro contato é tratado?",
        consultantPrompt: "O primeiro contato costuma revelar muita coisa: velocidade, padrão, registro e clareza sobre quem deve agir.",
        objective: "Avaliar padronização, velocidade e rastreabilidade do atendimento inicial.",
        options: ["Cada pessoa responde do seu jeito", "Existe um roteiro simples", "Há registro em sistema", "Especialista assume direto", "O retorno depende da disponibilidade"],
        detailPlaceholder: "Descreva o caminho do cliente desde a primeira mensagem até o próximo passo comercial.",
        helpText: "Observe tempo de resposta, perguntas feitas, registro da conversa, passagem para responsáveis e acompanhamento posterior.",
        indices: ["ICO", "IPA", "IPE", "IPV"],
        reportHook: "Mostra risco de perda no início do funil e maturidade do atendimento como processo, não apenas como esforço individual.",
      },
      {
        id: "oportunidades_perdidas",
        question: "Oportunidades esfriam por falta de acompanhamento?",
        consultantPrompt: "Quero investigar perdas que nem sempre aparecem no financeiro: contatos que eram bons, mas não receberam retorno, prioridade ou sequência.",
        objective: "Identificar perda de receita por ausência de follow-up, rotina comercial ou visibilidade.",
        options: ["Acontece com frequência", "Acontece em picos de demanda", "Acontece em casos pontuais", "Não conseguimos medir", "Quase não acontece"],
        detailPlaceholder: "Cite exemplos de oportunidades que esfriaram e o que faltou para avançarem.",
        helpText: "Observe propostas sem retorno, leads esquecidos, mensagens não respondidas, ausência de agenda de follow-up ou falta de dono para a próxima ação.",
        indices: ["IPE", "IPA", "IPV"],
        reportHook: "Quantifica qualitativamente perda de valor comercial e indica onde previsibilidade pode estar sendo comprometida.",
      },
      {
        id: "acompanha_propostas",
        question: "Como propostas e retornos são acompanhados?",
        consultantPrompt: "Depois do primeiro contato, quero saber se a oportunidade vira um fluxo visível ou se passa a depender da memória de alguém.",
        objective: "Avaliar controle comercial, gestão de pipeline e risco de oportunidades invisíveis.",
        options: ["Planilhas atualizadas manualmente", "Mensagens e e-mails soltos", "CRM ou sistema de pipeline", "Controle individual por responsável", "Não há rotina clara"],
        detailPlaceholder: "Explique como propostas são registradas, quem acompanha e como retornos são cobrados.",
        helpText: "Observe se a liderança consegue saber o que está aberto, parado, perdido, ganho e quem deve agir em cada caso.",
        indices: ["ICO", "IPA", "IPE", "IPV"],
        reportHook: "Revela maturidade do funil e risco de perda por baixa visibilidade comercial.",
      },
      {
        id: "clientes_base",
        question: "A base atual é trabalhada com método?",
        consultantPrompt: "Muitas empresas buscam novos clientes enquanto deixam valor parado na própria base. Quero entender se isso acontece aqui.",
        objective: "Identificar potencial econômico em recorrência, reativação e expansão da base existente.",
        options: ["Há rotina ativa de relacionamento", "Ações acontecem sem frequência", "Só lembramos quando há campanha", "Não sabemos medir potencial", "O modelo não depende de base"],
        detailPlaceholder: "Descreva oportunidades de recompra, recorrência, indicação, reativação ou venda complementar.",
        helpText: "Observe clientes antigos, recorrentes, inativos ou satisfeitos que poderiam comprar mais, indicar ou receber ofertas complementares.",
        indices: ["IPE", "IPA", "IPV"],
        reportHook: "Aponta potencial econômico escondido na base e risco de receita subaproveitada.",
      },
    ],
  },
  {
    id: "informacoes",
    title: "Informações e decisões",
    explanation: "Nesta etapa observamos se os dados apoiam decisões ou se ainda existe dependência excessiva de percepção.",
    questions: [
      {
        id: "informacoes_essenciais",
        question: "Quais indicadores guiam a gestão?",
        consultantPrompt: "Quero separar dados úteis de dados apenas disponíveis. Indicador bom é aquele que muda uma decisão ou revela uma perda.",
        objective: "Identificar informações críticas para gestão, controle e priorização.",
        options: ["Vendas e conversão", "Prazos e produtividade", "Custos, margem e caixa", "Satisfação e atendimento", "Capacidade, estoque ou produção"],
        detailPlaceholder: "Liste os indicadores acompanhados e quais decisões dependem deles.",
        helpText: "Observe quais números a liderança usa para decidir preço, equipe, investimento, prioridade, atendimento ou correção de rota.",
        indices: ["IGIA", "IPE", "IPA"],
        reportHook: "Define quais dados são críticos para maturidade de gestão e onde a empresa pode ganhar clareza executiva.",
      },
      {
        id: "onde_ficam",
        question: "Onde ficam as informações críticas?",
        consultantPrompt: "Agora quero entender o caminho da informação. Quando dados importantes ficam espalhados, a decisão pode ficar lenta ou pouco confiável.",
        objective: "Avaliar dispersão, acessibilidade e confiabilidade das fontes de dados.",
        options: ["Planilhas de áreas diferentes", "Mensagens, e-mails e documentos", "Sistemas que não conversam", "Sistema centralizado", "Memória das pessoas"],
        detailPlaceholder: "Explique onde ficam os dados essenciais, quem atualiza e quem consegue acessar.",
        helpText: "Observe se alguém precisa procurar informação em muitos lugares, perguntar para pessoas específicas ou conferir versões antes de decidir.",
        indices: ["IGIA", "ICO", "IPA", "IPV"],
        reportHook: "Sinaliza risco de decisão com dados dispersos, baixa rastreabilidade e perda de tempo para consolidar informação.",
      },
      {
        id: "decisoes_dados",
        question: "Como as decisões importantes são tomadas?",
        consultantPrompt: "Quero entender se a empresa decide com evidências consistentes ou se depende mais de experiência, urgência e percepção individual.",
        objective: "Avaliar maturidade decisória, confiabilidade de dados e dependência de julgamento informal.",
        options: ["Dados confiáveis orientam a decisão", "Dados e experiência são combinados", "Experiência pesa mais que dados", "Faltam dados no momento certo", "Varia muito por área"],
        detailPlaceholder: "Dê um exemplo recente de decisão importante e quais informações estavam disponíveis.",
        helpText: "Observe se os dados chegam no tempo certo, se são confiáveis e se todos enxergam a mesma informação ao decidir.",
        indices: ["IGIA", "IMIA", "IPE"],
        reportHook: "Indica maturidade de decisão e risco de gestão baseada em percepção quando dados críticos não estão prontos.",
      },
      {
        id: "relatorios_manuais",
        question: "Que relatórios exigem montagem manual?",
        consultantPrompt: "Relatórios manuais são bons indicadores de retrabalho. Eles mostram onde dados existem, mas ainda não viraram rotina confiável.",
        objective: "Mapear esforço recorrente de consolidação, conferência e reporte.",
        options: ["Comercial e pipeline", "Financeiro e cobrança", "Produtividade e operação", "Atendimento e clientes", "Não há relatórios regulares"],
        detailPlaceholder: "Explique quais relatórios são montados, por quem, com que frequência e quanto tempo consomem.",
        helpText: "Observe relatórios feitos em planilhas, apresentações ou mensagens recorrentes que dependem de copiar, colar, conferir ou pedir dados.",
        indices: ["ICO", "IPA", "IGIA", "IPV"],
        reportHook: "Evidencia perda operacional por consolidação manual e indica dados que poderiam ganhar rotina mais confiável.",
      },
      {
        id: "falta_informacao",
        question: "Que decisão sofre por falta de informação?",
        consultantPrompt: "Quero localizar uma decisão importante que hoje chega atrasada, incompleta ou depende de intuição porque falta informação confiável.",
        objective: "Identificar lacunas de dados com impacto direto em receita, custo, atendimento ou gestão.",
        options: ["Priorizar clientes ou oportunidades", "Prever demanda e capacidade", "Contratar ou alocar equipe", "Controlar margem e custos", "Encontrar gargalos operacionais"],
        detailPlaceholder: "Descreva a decisão afetada, o dado que falta e a consequência dessa falta.",
        helpText: "Observe decisões que poderiam ser melhores com histórico, alerta, painel, indicador ou registro mais confiável.",
        indices: ["IGIA", "IPE", "IPV"],
        reportHook: "Conecta lacunas de informação a perda de valor, risco executivo e oportunidades de maturidade analítica.",
      },
    ],
  },
  {
    id: "pessoas",
    title: "Pessoas e rotina",
    explanation: "A análise considera carga de trabalho, conhecimento crítico e disposição para mudança.",
    questions: [
      {
        id: "conhecimento_critico",
        question: "Onde está o conhecimento crítico?",
        consultantPrompt: "Quero entender onde está o conhecimento que faz a empresa funcionar quando surge uma exceção, uma decisão difícil ou um problema urgente.",
        objective: "Identificar concentração de conhecimento e risco de continuidade.",
        options: ["Na liderança", "No comercial ou atendimento", "Na operação ou entrega", "No financeiro ou administrativo", "Na equipe técnica"],
        detailPlaceholder: "Explique qual conhecimento fica concentrado e o que a empresa perde quando ele não está acessível.",
        helpText: "Observe quem sabe resolver exceções, lembrar histórico, interpretar cliente, aprovar caminhos ou encontrar informação que não está documentada.",
        indices: ["ICO", "IGIA", "IPV"],
        reportHook: "Mostra risco de dependência humana e maturidade de documentação, governança e continuidade operacional.",
      },
      {
        id: "carga_equipe",
        question: "Como está a carga da equipe?",
        consultantPrompt: "Carga de trabalho ajuda a entender se a empresa tem espaço para melhorar ou se a rotina já opera no limite.",
        objective: "Avaliar pressão operacional, capacidade de adoção e risco de sobrecarga.",
        options: ["Sobrecarga constante", "Sobrecarga em áreas-chave", "Carga equilibrada", "Ociosidade em alguns momentos", "Oscila muito por período"],
        detailPlaceholder: "Descreva quais áreas sentem pressão, quando isso acontece e quais tarefas geram acúmulo.",
        helpText: "Observe horas extras, atrasos, filas, acúmulo de mensagens, dependência de pessoas-chave e variações sazonais.",
        indices: ["ICO", "IPA", "IPV"],
        reportHook: "Ajuda a avaliar se oportunidades futuras devem priorizar alívio operacional, redistribuição de rotina ou previsibilidade de demanda.",
      },
      {
        id: "tarefas_desgaste",
        question: "Quais tarefas mais desgastam a equipe?",
        consultantPrompt: "Quero identificar tarefas que consomem energia sem gerar valor proporcional. Elas costumam revelar perdas silenciosas.",
        objective: "Detectar tarefas repetitivas, burocráticas, fragmentadas ou propensas a erro.",
        options: ["Cobrar retornos e prazos", "Conferir dados e documentos", "Atualizar controles", "Procurar informações", "Responder dúvidas repetidas"],
        detailPlaceholder: "Descreva as tarefas, frequência, responsáveis e impacto na rotina.",
        helpText: "Observe atividades que a equipe evita, refaz, reclama, deixa para depois ou executa com muita atenção para não errar.",
        indices: ["ICO", "IPA", "IPV"],
        reportHook: "Sinaliza perda de produtividade e oportunidades futuras de padronização, automação ou apoio à rotina.",
      },
      {
        id: "resistencia_mudanca",
        question: "Como a equipe reage a mudanças?",
        consultantPrompt: "Antes de qualquer avanço, quero entender a disposição real para mudar processos. A adoção depende tanto da rotina quanto da tecnologia.",
        objective: "Avaliar risco de adoção, clareza de benefícios e maturidade para mudança.",
        options: ["Resiste quando muda a rotina", "Aceita se houver orientação clara", "Adota bem quando vê benefício", "Propõe melhorias com frequência", "Não sei avaliar"],
        detailPlaceholder: "Conte como a equipe reagiu a mudanças recentes de processo, sistema, regra ou indicador.",
        helpText: "Observe se a resistência vem de medo, falta de tempo, baixa clareza, histórico ruim de implantação ou excesso de mudanças simultâneas.",
        indices: ["IMIA", "IGIA", "IPV"],
        reportHook: "Indica risco de adoção e necessidade de governança, comunicação e implantação gradual.",
      },
      {
        id: "ausencia_chave",
        question: "Se alguém-chave faltasse, o que travaria?",
        consultantPrompt: "Essa pergunta testa a resiliência da operação. Quando uma ausência curta causa travas relevantes, existe risco de continuidade.",
        objective: "Avaliar dependência de pessoas-chave, documentação e distribuição de responsabilidades.",
        options: ["Decisões ficariam paradas", "Clientes ou prazos seriam afetados", "Dados importantes ficariam inacessíveis", "A equipe contornaria com esforço", "Pouco impacto"],
        detailPlaceholder: "Descreva quais rotinas seriam afetadas e como a equipe tentaria contornar.",
        helpText: "Observe senhas, históricos, aprovações, contatos, exceções, planilhas e decisões que dependem de uma pessoa específica.",
        indices: ["ICO", "IGIA", "IPV"],
        reportHook: "Mostra risco de continuidade e indica maturidade de documentação, distribuição de conhecimento e governança operacional.",
      },
    ],
  },
  {
    id: "tecnologia",
    title: "Tecnologia, automação e IA",
    explanation: "Investigamos ferramentas, integrações, automações existentes e cuidados de governança.",
    questions: [
      {
        id: "ferramentas",
        question: "Quais ferramentas sustentam a rotina?",
        consultantPrompt: "Agora vou olhar para a base tecnológica como ela é, não como deveria ser. Ferramentas informais também fazem parte da operação real.",
        objective: "Mapear ferramentas usadas, maturidade digital e dependência de controles paralelos.",
        options: ["WhatsApp, e-mail e planilhas", "Sistema financeiro ou ERP", "CRM ou ferramenta comercial", "Gestão de tarefas ou projetos", "Vários sistemas especializados"],
        detailPlaceholder: "Liste as principais ferramentas, áreas que usam e onde ainda há controle paralelo.",
        helpText: "Observe o que a equipe usa todos os dias para vender, entregar, cobrar, acompanhar, registrar e decidir.",
        indices: ["IMIA", "IPA", "IGIA"],
        reportHook: "Mostra a base real sobre a qual qualquer evolução teria que se apoiar, incluindo riscos de controles paralelos.",
      },
      {
        id: "integracoes",
        question: "As informações fluem entre ferramentas?",
        consultantPrompt: "Quero entender se as ferramentas reduzem esforço ou se criam pontes manuais entre áreas, sistemas e decisões.",
        objective: "Avaliar integração, duplicidade de dados e retrabalho entre ferramentas.",
        options: ["Quase tudo precisa ser copiado", "Há integrações pontuais", "Alguns fluxos já conversam", "A operação é bem integrada", "Não temos clareza"],
        detailPlaceholder: "Explique onde há cópia manual, exportação, importação, duplicidade ou conferência entre sistemas.",
        helpText: "Observe se uma mesma informação precisa ser digitada mais de uma vez ou se alguém faz planilha para juntar dados de ferramentas diferentes.",
        indices: ["ICO", "IPA", "IGIA", "IPV"],
        reportHook: "Indica risco de inconsistência, perda de tempo e oportunidade futura de integração ou simplificação de fluxo.",
      },
      {
        id: "automacoes",
        question: "Que rotinas já acontecem automaticamente?",
        consultantPrompt: "Quero saber se a empresa já tem alguma experiência prática com automação, mesmo simples. Isso mostra maturidade e também possíveis aprendizados.",
        objective: "Avaliar maturidade de automação, experiência prévia e confiabilidade dos fluxos existentes.",
        options: ["Nada relevante é automático", "Há alertas ou respostas simples", "Há integrações pontuais", "Alguns fluxos economizam tempo", "Automação já faz parte da rotina"],
        detailPlaceholder: "Descreva automações existentes, onde funcionam bem e onde ainda exigem intervenção manual.",
        helpText: "Considere lembretes, respostas automáticas, integrações, disparos, geração de documentos, atualizações de status ou rotinas de sistema.",
        indices: ["IMIA", "IPA", "IGIA"],
        reportHook: "Mostra maturidade operacional para automação e se a empresa já tem base para evoluir com menor risco.",
      },
      {
        id: "uso_ia",
        question: "Como recursos inteligentes aparecem na rotina?",
        consultantPrompt: "Agora quero entender se tecnologias mais recentes já entraram na rotina ou se aparecem apenas como iniciativas isoladas de algumas pessoas.",
        objective: "Avaliar maturidade inicial em IA, adoção informal e risco de uso sem critério.",
        options: ["Não aparecem na rotina", "Uso individual e informal", "Apoiam textos ou pesquisas", "Apoiam tarefas de áreas específicas", "Já influenciam processos recorrentes"],
        detailPlaceholder: "Explique quais usos existem, quem usa, com que frequência e se há algum cuidado definido.",
        helpText: "Observe usos em texto, pesquisa, análise, atendimento, resumo, classificação, organização de informação ou apoio a decisões. O foco é prática real, não intenção futura.",
        indices: ["IMIA", "IGIA", "IPA"],
        reportHook: "Alimenta maturidade em IA e revela risco de uso informal sem governança, registro ou critério de qualidade.",
      },
      {
        id: "politica_ia",
        question: "Há regras para dados e uso de tecnologia?",
        consultantPrompt: "Antes de ampliar qualquer uso tecnológico, preciso entender se existem limites claros sobre dados, segurança, privacidade e responsabilidade.",
        objective: "Avaliar governança, segurança, LGPD e clareza de responsabilidades no uso de tecnologia e IA.",
        options: ["Não há orientação definida", "Há combinados informais", "Há regras básicas documentadas", "Há política formal e conhecida", "Não sei avaliar"],
        detailPlaceholder: "Descreva regras, restrições, aprovações, cuidados com dados ou orientações dadas à equipe.",
        helpText: "Observe se a equipe sabe que dados pode usar, que informações não deve inserir em ferramentas, quem aprova usos sensíveis e como erros são tratados.",
        indices: ["IGIA", "IMIA", "IPV"],
        reportHook: "Sinaliza maturidade de governança e risco de exposição de dados, uso inconsistente ou baixa responsabilização.",
      },
    ],
  },
  {
    id: "sintese",
    title: "Síntese final",
    explanation: "Fechamos a entrevista conectando prioridades, resultado esperado e próximos passos.",
    questions: [
      {
        id: "ponto_importante",
        question: "Que contexto ainda falta considerar?",
        consultantPrompt: "Antes de fechar, quero abrir espaço para algo que o roteiro não capturou. Muitas vezes o ponto mais importante está numa exceção.",
        objective: "Capturar restrições, riscos, iniciativas paralelas ou contexto estratégico não mapeado.",
        options: ["Há uma mudança estratégica em curso", "Há um risco operacional relevante", "Há restrição de orçamento ou prazo", "Há projeto paralelo relacionado", "Nada relevante agora"],
        detailPlaceholder: "Inclua qualquer contexto que possa mudar a leitura do diagnóstico.",
        helpText: "Observe mudanças societárias, expansão, troca de sistema, pressão de caixa, contratação, crise, auditoria, meta agressiva ou limitação técnica.",
        indices: ["IGIA", "IPE", "IPV"],
        reportHook: "Evita diagnóstico descolado do contexto e registra fatores que podem alterar prioridade, risco ou viabilidade.",
      },
      {
        id: "prioridade_final",
        question: "Qual prioridade deveria vir primeiro?",
        consultantPrompt: "Depois de percorrer operação, clientes, dados, pessoas e tecnologia, quero sua leitura final sobre o que mais precisa de atenção.",
        objective: "Confirmar prioridade executiva após reflexão guiada pela entrevista.",
        options: ["Organizar dados e indicadores", "Reduzir controles manuais", "Melhorar acompanhamento comercial", "Diminuir dependências críticas", "Definir regras de governança"],
        detailPlaceholder: "Explique por que essa prioridade vem antes das outras e qual problema ela destravaria.",
        helpText: "Escolha a prioridade que reduz perda, risco ou incerteza de forma mais relevante. Ela pode confirmar ou mudar sua percepção inicial.",
        indices: ["IPE", "IPA", "IGIA", "IPV"],
        reportHook: "Define o eixo do resumo executivo e ajuda a separar prioridade real de temas secundários.",
      },
      {
        id: "resultado_pratico",
        question: "Que resultado provaria avanço?",
        consultantPrompt: "Quero traduzir prioridade em evidência prática. Um bom próximo passo precisa ser percebido na rotina, não apenas descrito em intenção.",
        objective: "Definir resultado observável para avaliar impacto futuro.",
        options: ["Menos tempo em tarefas repetidas", "Menos oportunidades perdidas", "Mais previsibilidade de gestão", "Melhor resposta ao cliente", "Decisões com dados mais claros"],
        detailPlaceholder: "Descreva como a empresa perceberia esse avanço na prática.",
        helpText: "Observe sinais mensuráveis ou visíveis: horas poupadas, prazo menor, menos erros, mais retorno no tempo certo ou informação confiável para decidir.",
        indices: ["IPE", "IPA", "IPV"],
        reportHook: "Conecta achados a impacto prático e cria referência para avaliar valor em uma etapa posterior.",
      },
      {
        id: "contato_achados",
        question: "Faz sentido revisar os achados em conversa?",
        consultantPrompt: "Com a entrevista concluída, posso registrar se uma leitura acompanhada dos achados ajudaria a organizar prioridades e próximos passos.",
        objective: "Registrar interesse em aprofundamento consultivo sem alterar o diagnóstico.",
        options: ["Sim, quero revisar os achados", "Talvez, após ver o relatório", "Prefiro apenas receber o diagnóstico", "Não neste momento"],
        detailPlaceholder: "Se quiser, informe disponibilidade, canal preferido ou ponto que gostaria de aprofundar.",
        helpText: "Esta resposta não muda a análise. Ela apenas indica se você quer discutir interpretação, prioridades e riscos depois do Pré-Diagnóstico.",
        indices: ["IGIA"],
        reportHook: "Indica intenção de continuidade e necessidade de traduzir achados em decisão executiva.",
      },
    ],
  },
];

const questionBlockDefinitions = questionLibrarySeedBlocks.map(({ questions, ...block }, index) => ({
  ...block,
  order: block.order ?? (index + 1) * 10,
}));

const questionMetadataByBlock = {
  qualificacao: {
    subtheme: "Qualificação e enquadramento",
    frameworkBase: "Qualificação consultiva IA 360",
    findingType: "contexto",
  },
  contexto: {
    subtheme: "Prioridade e restrições do negócio",
    frameworkBase: "Contexto estratégico IA 360",
    findingType: "prioridade",
  },
  operacao: {
    subtheme: "Processos, gargalos e dependências",
    frameworkBase: "Complexidade operacional IA 360",
    findingType: "risco_operacional",
  },
  clientes: {
    subtheme: "Receita, clientes e perda comercial",
    frameworkBase: "Potencial econômico IA 360",
    findingType: "perda_valor",
  },
  informacoes: {
    subtheme: "Dados, indicadores e decisão",
    frameworkBase: "Maturidade informacional IA 360",
    findingType: "maturidade_dados",
  },
  pessoas: {
    subtheme: "Rotina, conhecimento e adoção",
    frameworkBase: "Capacidade organizacional IA 360",
    findingType: "risco_adocao",
  },
  tecnologia: {
    subtheme: "Ferramentas, automação e governança",
    frameworkBase: "Maturidade tecnológica IA 360",
    findingType: "maturidade_tecnologica",
  },
  sintese: {
    subtheme: "Síntese executiva e próximos passos",
    frameworkBase: "Síntese consultiva IA 360",
    findingType: "sintese",
  },
};

const defaultQuestionApplicability = {
  applicableProfiles: ["all"],
  applicableCompanySizes: ["all"],
  applicableSegments: ["all"],
  applicableRespondentRoles: ["all"],
};

function slugifyOptionValue(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/r\$/g, "reais")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 80);
}

function inferDiagnosticSignal(blockId, questionId, label) {
  const text = String(label || "").toLowerCase();

  if (/duplic|copiad|digitad|manual|planilha|confer|refeit|corrig|atualiz/.test(text)) return "retrabalho_operacional";
  if (/atras|trav|gargal|demora|praz|fila|sobrecarga|limite|pressÃ£o|pressão/.test(text)) return "gargalo_operacional";
  if (/perdid|esfri|oportunidade|receita|vender|margem|custo|caixa|faturamento/.test(text)) return "sinal_economico";
  if (/depend|concentr|lideran|pessoa|memÃ³ria|memória|ausente|falta/.test(text)) return "dependencia_critica";
  if (/dados|indicador|informa|relat|decis|histÃ³rico|historico|painel/.test(text)) return "maturidade_dados";
  if (/governan|regra|polÃ­tica|politica|lgpd|seguran|privacidade|aprova/.test(text)) return "sinal_governanca";
  if (/crm|erp|sistema|integra|ferramenta|autom/.test(text)) return "maturidade_tecnologica";
  if (/qualidade|confian|relacionamento|agilidade|conhecimento|controle|centralizado/.test(text)) return "capacidade_existente";

  return `${blockId}_${questionId}_diagnostico`;
}

function optionReportMeaning(question, label, diagnosticSignal) {
  const meaningBySignal = {
    retrabalho_operacional: "hÃ¡ indÃ­cio de retrabalho, esforÃ§o manual ou risco de erro na rotina",
    gargalo_operacional: "hÃ¡ sinal de gargalo, atraso ou limitaÃ§Ã£o de capacidade operacional",
    sinal_economico: "hÃ¡ relaÃ§Ã£o direta com potencial econÃ´mico, perda comercial ou pressÃ£o de margem",
    dependencia_critica: "hÃ¡ sinal de dependÃªncia crÃ­tica de pessoas, conhecimento ou decisÃ£o concentrada",
    maturidade_dados: "hÃ¡ sinal sobre maturidade de dados, confiabilidade da informaÃ§Ã£o ou qualidade da decisÃ£o",
    sinal_governanca: "hÃ¡ sinal de governanÃ§a, seguranÃ§a, responsabilidade ou risco de uso sem critÃ©rio",
    maturidade_tecnologica: "hÃ¡ sinal sobre maturidade tecnolÃ³gica, integraÃ§Ã£o ou potencial de automaÃ§Ã£o",
    capacidade_existente: "hÃ¡ capacidade existente que deve ser preservada ou usada como base de evoluÃ§Ã£o",
  };

  return `${label}: ${meaningBySignal[diagnosticSignal] || question.reportHook}`;
}

function normalizeLibraryOption(option, blockId, question, optionIndex) {
  const optionObject = typeof option === "object" && option ? option : { label: option };
  const label = optionObject.label || String(optionObject.value || "");
  const value = optionObject.value || `${question.id}_${slugifyOptionValue(label) || optionIndex + 1}`;
  const diagnosticSignal = optionObject.diagnosticSignal || inferDiagnosticSignal(blockId, question.id, label);

  return {
    label,
    value,
    diagnosticSignal,
    indicesImpact: optionObject.indicesImpact || question.indices || [],
    reportMeaning: optionObject.reportMeaning || optionReportMeaning(question, label, diagnosticSignal),
  };
}

function questionExamples(question, options) {
  if (Array.isArray(question.examples) && question.examples.length) return question.examples;

  const firstOption = options[0]?.label || "uma situaÃ§Ã£o marcada";
  const secondOption = options[1]?.label || "outro sinal observado";

  return [
    `Exemplo: se vocÃª marcou "${firstOption}", acrescente onde isso aparece com mais frequÃªncia.`,
    `Exemplo: se tambÃ©m ocorre "${secondOption}", informe a Ã¡rea, rotina ou momento em que isso acontece.`,
  ];
}

function guidedHelpText(question) {
  return `${question.helpText} Marque todas as situaÃ§Ãµes que acontecem com alguma frequÃªncia. Use o complemento apenas para citar um exemplo, Ã¡rea envolvida ou consequÃªncia observada.`;
}

function createLibraryQuestion(blockId, question, questionIndex) {
  const blockMetadata = questionMetadataByBlock[blockId] || {};
  const options = question.options.map((option, optionIndex) => normalizeLibraryOption(option, blockId, question, optionIndex));

  return {
    id: question.id,
    version: question.version || "1.0.0",
    status: question.status || "active",
    block: blockId,
    subtheme: question.subtheme || blockMetadata.subtheme || "Diagnóstico consultivo",
    frameworkBase: question.frameworkBase || blockMetadata.frameworkBase || "Assessment IA 360",
    question: question.question,
    consultantPrompt: question.consultantPrompt,
    objective: question.objective,
    hypothesis: question.hypothesis || question.reportHook || question.objective,
    options,
    detailPlaceholder: question.shortDetailPlaceholder || "Se quiser, acrescente um exemplo rÃ¡pido.",
    helpText: guidedHelpText(question),
    examples: questionExamples(question, options),
    reportHook: question.reportHook,
    findingType: question.findingType || blockMetadata.findingType || "achado_consultivo",
    indices: question.indices,
    weight: question.weight ?? 1,
    applicableProfiles: question.applicableProfiles || defaultQuestionApplicability.applicableProfiles,
    applicableCompanySizes: question.applicableCompanySizes || defaultQuestionApplicability.applicableCompanySizes,
    applicableSegments: question.applicableSegments || defaultQuestionApplicability.applicableSegments,
    applicableRespondentRoles: question.applicableRespondentRoles || defaultQuestionApplicability.applicableRespondentRoles,
    order: question.order ?? (questionIndex + 1) * 10,
  };
}

const questionLibrary = questionLibrarySeedBlocks.flatMap((block) =>
  block.questions.map((question, questionIndex) => createLibraryQuestion(block.id, question, questionIndex))
);

function buildInterviewFlowFromLibrary(library = questionLibrary) {
  const blockOrderById = new Map(questionBlockDefinitions.map((block) => [block.id, block.order]));
  const activeQuestions = library
    .filter((question) => question.status === "active")
    .sort((a, b) => {
      const blockOrderA = blockOrderById.get(a.block) ?? Number.MAX_SAFE_INTEGER;
      const blockOrderB = blockOrderById.get(b.block) ?? Number.MAX_SAFE_INTEGER;
      return blockOrderA - blockOrderB || a.order - b.order || a.id.localeCompare(b.id);
    });

  const questionsByBlock = activeQuestions.reduce((groups, question) => {
    if (!groups.has(question.block)) groups.set(question.block, []);
    groups.get(question.block).push(question);
    return groups;
  }, new Map());

  return questionBlockDefinitions
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((block) => ({
      id: block.id,
      title: block.title,
      explanation: block.explanation,
      questions: questionsByBlock.get(block.id) || [],
    }))
    .filter((block) => block.questions.length > 0);
}

const interviewFlow = buildInterviewFlowFromLibrary(questionLibrary);
const assessmentStages = interviewFlow;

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
const ASSESSMENT_FLOW_VERSION = "ASSESSMENT_GUIDED_MULTISELECT_BUILD_04";
const app = document.querySelector("#app");
let assessmentState = loadAssessmentState();

function defaultAssessmentState() {
  return {
    flowVersion: ASSESSMENT_FLOW_VERSION,
    currentStage: 0,
    answers: {},
    blockNotes: {},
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
      flowVersion: ASSESSMENT_FLOW_VERSION,
      answers: parsed.answers || {},
      blockNotes: parsed.blockNotes || {},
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
          ${stage.questions.map((question) => interviewQuestion(stage, question)).join("")}
          ${blockReflectionField(stage)}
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

function interviewQuestion(stage, question) {
  const key = answerKey(stage.id, question.id);
  const answer = getStructuredAnswer(key, question);
  const selectedOptions = answer.selectedOptions || [];
  const detailValue = answer.detail || "";
  const questionText = question.question || question.title;

  return `
    <article class="interview-question" data-question-key="${key}">
      <div class="consultant-prompt">
        <span>Consultor Virtual</span>
        <p>${escapeHtml(question.consultantPrompt)}</p>
      </div>
      <div class="question-body">
        <h2>${escapeHtml(questionText)}</h2>
        <p class="selection-guidance">Selecione uma ou mais opÃ§Ãµes.</p>
        <div class="answer-options" role="group" aria-label="${escapeHtml(questionText)}">
          ${question.options
            .map(
              (option) => {
                const isSelected = selectedOptions.includes(option.value) || answer.selectedOption === option.label || answer.selectedOption === option.value;
                return `
                <button
                  class="option-card ${isSelected ? "selected" : ""}"
                  type="button"
                  data-action="select-option"
                  data-answer-option="${key}"
                  data-option-value="${escapeHtml(option.value)}"
                  aria-pressed="${isSelected ? "true" : "false"}"
                >
                  <span>${escapeHtml(option.label)}</span>
                </button>
              `;
              }
            )
            .join("")}
        </div>
      </div>
      <label class="detail-field" for="${key}">
        <span>Complemento opcional</span>
        <textarea id="${key}" data-answer-detail="${key}" rows="2" placeholder="${escapeHtml(question.detailPlaceholder)}">${escapeHtml(detailValue)}</textarea>
      </label>
      <div class="question-support-actions">
        <button class="help-answer" type="button" data-action="toggle-help">Preciso de ajuda para responder</button>
        <button class="help-answer" type="button" data-action="toggle-examples">Ver exemplos</button>
      </div>
      <div class="answer-help">
        <strong>Ajuda do Consultor Virtual</strong>
        <p>${escapeHtml(question.helpText)}</p>
      </div>
      <div class="answer-examples">
        <strong>Exemplos</strong>
        <ul>
          ${question.examples.map((example) => `<li>${escapeHtml(example)}</li>`).join("")}
        </ul>
      </div>
    </article>
  `;
}

function blockReflectionKey(stageId) {
  return `${stageId}.block_reflection`;
}

function blockReflectionField(stage) {
  const key = blockReflectionKey(stage.id);
  const value = assessmentState.blockNotes?.[key] || "";

  return `
    <article class="block-reflection">
      <label for="${key}">
        <span>Fechamento do tema</span>
        <strong>O que faltou nas opÃ§Ãµes acima ou que seria importante entender sobre este tema?</strong>
        <textarea id="${key}" data-block-note="${key}" rows="6" placeholder="Use este espaÃ§o para acrescentar contexto, exceÃ§Ãµes, exemplos ou algo que nÃ£o apareceu nas opÃ§Ãµes.">${escapeHtml(value)}</textarea>
      </label>
    </article>
  `;
}

function answerKey(stageId, questionId) {
  return `${stageId}.${questionId}`;
}

function isStructuredAnswer(answer) {
  return answer && typeof answer === "object" && !Array.isArray(answer);
}

function getStructuredAnswer(key, question) {
  const existing = assessmentState.answers[key];

  if (isStructuredAnswer(existing)) {
    const legacySelectedOption = existing.selectedOption ? [existing.selectedOption] : [];
    const rawSelectedOptions = Array.isArray(existing.selectedOptions) ? existing.selectedOptions : legacySelectedOption;
    const selectedOptions = normalizeSelectedOptionValues(question, rawSelectedOptions);

    return {
      selectedOptions,
      detail: "",
      objective: question?.objective || "",
      indices: question?.indices || [],
      reportHook: question?.reportHook || "",
      ...existing,
      selectedOptions,
    };
  }

  return {
    selectedOptions: [],
    detail: typeof existing === "string" ? existing : "",
    objective: question?.objective || "",
    indices: question?.indices || [],
    reportHook: question?.reportHook || "",
    questionId: question?.id || key,
    question: question?.question || question?.title || "",
  };
}

function optionLabelForValue(question, value) {
  const option = question?.options?.find((item) => item.value === value || item.label === value);
  return option?.label || value;
}

function normalizeSelectedOptionValues(question, values = []) {
  return [...new Set(values
    .map((value) => question?.options?.find((option) => option.value === value || option.label === value)?.value || value)
    .filter(Boolean))];
}

function answerToText(answer, question = null) {
  if (typeof answer === "string") return answer.trim();
  if (!isStructuredAnswer(answer)) return "";

  const selectedValues = Array.isArray(answer.selectedOptions) ? answer.selectedOptions : [];
  const selectedLabels = selectedValues.map((value) => optionLabelForValue(question, value));
  const legacySelected = answer.selectedOption ? [optionLabelForValue(question, answer.selectedOption)] : [];

  return [...new Set([...selectedLabels, ...legacySelected, answer.detail]
    .map((part) => String(part || "").trim())
    .filter(Boolean))]
    .join(" - ");
}

function isAnswerFilled(answer) {
  return Boolean(answerToText(answer));
}

function getAnswer(stageId, questionId) {
  return answerToText(assessmentState.answers[answerKey(stageId, questionId)], findQuestionByKey(answerKey(stageId, questionId)));
}

function getAssessmentProgress() {
  const total = assessmentStages.reduce((sum, stage) => sum + stage.questions.length, 0);
  const answered = Object.values(assessmentState.answers).filter(isAnswerFilled).length;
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

function findQuestionByKey(key) {
  const [stageId, questionId] = String(key || "").split(".");
  const stage = assessmentStages.find((item) => item.id === stageId);
  return stage?.questions.find((question) => question.id === questionId) || null;
}

function selectedOptionDetails(question, selectedOptions = []) {
  return selectedOptions
    .map((value) => question?.options?.find((option) => option.value === value || option.label === value))
    .filter(Boolean)
    .map((option) => ({
      label: option.label,
      value: option.value,
      diagnosticSignal: option.diagnosticSignal,
      indicesImpact: option.indicesImpact,
      reportMeaning: option.reportMeaning,
    }));
}

function setStructuredAnswer(key, question, patch) {
  const [stageId, questionId] = String(key || "").split(".");
  const currentAnswer = getStructuredAnswer(key, question);
  const selectedOptions = normalizeSelectedOptionValues(question, patch.selectedOptions || currentAnswer.selectedOptions || []);
  const nextAnswer = {
    ...currentAnswer,
    stageId,
    questionId,
    question: question?.question || question?.title || "",
    objective: question?.objective || "",
    indices: question?.indices || [],
    reportHook: question?.reportHook || "",
    ...patch,
    selectedOptions,
    selectedOptionDetails: selectedOptionDetails(question, selectedOptions),
    updatedAt: new Date().toISOString(),
  };

  assessmentState.hasStarted = true;
  assessmentState.orientationSeen = true;
  assessmentState.answers[key] = nextAnswer;
  assessmentState.completed = false;
  assessmentState.report = null;
  saveAssessmentState();
}

function toggleAnswerOption(key, value) {
  const question = findQuestionByKey(key);
  const currentAnswer = getStructuredAnswer(key, question);
  const selectedOptions = currentAnswer.selectedOptions.includes(value)
    ? currentAnswer.selectedOptions.filter((item) => item !== value)
    : [...currentAnswer.selectedOptions, value];

  setStructuredAnswer(key, question, { selectedOptions, selectedOption: "" });
}

function setAnswerDetail(key, value) {
  const question = findQuestionByKey(key);
  setStructuredAnswer(key, question, { detail: value });
}

function setBlockNote(key, value) {
  assessmentState.hasStarted = true;
  assessmentState.orientationSeen = true;
  assessmentState.blockNotes = {
    ...(assessmentState.blockNotes || {}),
    [key]: value,
  };
  assessmentState.completed = false;
  assessmentState.report = null;
  saveAssessmentState();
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

  document.querySelectorAll('[data-action="select-option"]').forEach((item) => {
    item.addEventListener("click", () => {
      const key = item.dataset.answerOption;
      const value = item.dataset.optionValue;
      toggleAnswerOption(key, value);

      const isSelected = item.classList.toggle("selected");
      item.setAttribute("aria-pressed", String(isSelected));
    });
  });

  document.querySelectorAll("[data-answer-detail]").forEach((input) => {
    input.addEventListener("input", () => {
      setAnswerDetail(input.dataset.answerDetail, input.value);
    });
  });

  document.querySelectorAll("[data-block-note]").forEach((input) => {
    input.addEventListener("input", () => {
      setBlockNote(input.dataset.blockNote, input.value);
    });
  });

  document.querySelectorAll("[data-answer-input]").forEach((input) => {
    input.addEventListener("input", () => {
      setAnswer(input.dataset.answerInput, input.value);
    });
  });

  document.querySelectorAll('[data-action="toggle-help"]').forEach((item) => {
    item.addEventListener("click", () => {
      item.closest(".interview-question")?.classList.toggle("show-help");
    });
  });

  document.querySelectorAll('[data-action="toggle-examples"]').forEach((item) => {
    item.addEventListener("click", () => {
      item.closest(".interview-question")?.classList.toggle("show-examples");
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
