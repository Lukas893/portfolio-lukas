export type ImplementationStatus = "IMPLEMENTADO" | "PLANEJADO";

export interface DiagramNodeData {
  id: string;
  label: string;
  shortType: string;
  x: number;
  y: number;
  width: number;
  height: number;
  responsibility: string;
  type: string;
  fields?: string[];
  relations: string[];
  status: ImplementationStatus;
  accent: "cyan" | "orange" | "emerald" | "neutral";
}

export interface DiagramEdgeData {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectDiagramData {
  title: string;
  subtitle: string;
  note?: string;
  nodes: DiagramNodeData[];
  edges: DiagramEdgeData[];
}

export interface SecurityItem {
  title: string;
  detail: string;
}

export interface ProjectData {
  id: "floyd-barbershop" | "jarvis-ai" | "pixforge";
  code: string;
  title: string;
  category: string;
  statusLabel: string;
  isPersonal?: boolean;
  description: string;
  problem: string;
  whatIBuilt: string;
  honestNote: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  stackGroups: {
    group: string;
    items: string[];
  }[];
  businessView: {
    sections: {
      code: string;
      title: string;
      content: string;
    }[];
    deliverablesTitle: string;
    deliverables: string[];
    disclaimer?: string;
  };
  engineeringView: {
    architectureSummary: string;
    architectureLayers: {
      layer: string;
      responsibility: string;
      status: ImplementationStatus;
    }[];
    architectureDiagram: ProjectDiagramData;
    databaseDiagram: {
      hasConfirmedDatabase: boolean;
      summary: string;
      diagram?: ProjectDiagramData;
    };
    security: {
      implemented: SecurityItem[];
      planned: SecurityItem[];
      disclaimer: string;
    };
    evolution: {
      summary: string;
      decisions: string[];
    };
  };
}

export const PROJECTS_DATA: ProjectData[] = [
  {
    id: "floyd-barbershop",
    code: "01",
    title: "Floyd Barbershop",
    category: "SISTEMA WEB DE AGENDAMENTO E AUTOMAÇÃO",
    statusLabel: "PROJETO PUBLICADO ONLINE",
    description:
      "Sistema web publicado para organização de agendamentos de barbearia, construído com Node.js, Express, MongoDB e rotinas automáticas via WhatsApp.",
    problem:
      "Agendamentos controlados manualmente por mensagens facilitam conflitos de horário e tornam repetitivo o envio de lembretes e o acompanhamento de clientes.",
    whatIBuilt:
      "API REST em Node.js e Express (padrão MVC) conectada ao MongoDB Atlas, alocação em blocos de 30 minutos sem sobreposição, acréscimo automático em domingos/feriados, painel administrativo, PWA para celular e lembretes/reativação via node-cron e WhatsApp Web API (Baileys).",
    honestNote:
      "Projeto publicado online no Render para demonstração técnica; a barbearia ainda não utilizava o sistema em rotina comercial na última confirmação.",
    liveUrl: "https://floyd-barbershop.onrender.com",
    liveLabel: "VER DEMO ONLINE",
    repoUrl: "https://github.com/Lukas893/floyd-barbershop",
    stackGroups: [
      {
        group: "Back-end & Dados",
        items: ["Node.js", "Express.js", "APIs REST", "MongoDB", "node-cron"],
      },
      {
        group: "Front-end & Automação",
        items: [
          "JavaScript",
          "HTML5",
          "CSS3",
          "PWA",
          "WhatsApp API (Baileys)",
        ],
      },
      {
        group: "Publicação",
        items: ["Git", "Render"],
      },
    ],
    businessView: {
      sections: [
        {
          code: "01 · PROBLEMA",
          title: "Desorganização no agendamento manual",
          content:
            "Controlar horários manualmente por conversa dificulta visualizar a agenda livre, favorece conflitos entre atendimentos e exige esforço repetitivo para avisar clientes.",
        },
        {
          code: "02 · SOLUÇÃO",
          title: "Agenda centralizada com regras no servidor",
          content:
            "A aplicação centraliza a marcação de horários pela web, valida disponibilidade no back-end e dispara rotinas agendadas pelo WhatsApp.",
        },
        {
          code: "03 · FLUXO DO CLIENTE",
          title: "Acesso leve pelo navegador ou PWA",
          content:
            "Interface responsiva com suporte a PWA, escolha de horários disponíveis em blocos contínuos de 30 minutos e cancelamento em um clique com liberação imediata da vaga.",
        },
        {
          code: "04 · PAINEL ADMINISTRATIVO",
          title: "Visão de agenda e histórico",
          content:
            "Área administrativa para consultar horários marcados, serviços registrados e histórico de atendimentos em um único lugar.",
        },
      ],
      deliverablesTitle: "Funcionalidades construídas no projeto",
      deliverables: [
        "API REST em Node.js e Express organizada no padrão MVC",
        "Alocação de horários em blocos contíguos de 30 minutos, evitando sobreposição",
        "Cálculo automático de acréscimo de 20% em agendamentos de domingos e feriados",
        "Lembretes preventivos enviados automaticamente pelo WhatsApp via node-cron e Baileys",
        "Link de cancelamento em um clique com liberação imediata do horário",
        "Rotina periódica para reativação de clientes inativos há mais de 25 dias",
      ],
      disclaimer:
        "Projeto publicado online como demonstração técnica — desenvolvido para prática de back-end e automação, sem afirmação de uso comercial ativo ou métricas de clientes.",
    },
    engineeringView: {
      architectureSummary:
        "API REST em Node.js e Express no padrão MVC, persistência no MongoDB Atlas com índices compostos via Mongoose, automações agendadas com node-cron integradas à WhatsApp Web API (Baileys) e front-end PWA publicado no Render.",
      architectureLayers: [
        {
          layer: "Front-end PWA (HTML5 / CSS3 / JavaScript)",
          responsibility:
            "Interface responsiva com Service Workers para agendamento de horários e painel administrativo.",
          status: "IMPLEMENTADO",
        },
        {
          layer: "Back-end REST MVC (Node.js / Express.js)",
          responsibility:
            "Rotas, controladores e regras de negócio (blocos de 30 min sem conflito e regra tarifária de domingos/feriados).",
          status: "IMPLEMENTADO",
        },
        {
          layer: "Automação & Tarefas Agendadas (node-cron / Baileys)",
          responsibility:
            "Rotinas periódicas para lembretes preventivos, cancelamento com liberação de vaga e reativação (+25 dias).",
          status: "IMPLEMENTADO",
        },
        {
          layer: "Dados & Publicação (MongoDB Atlas / Render)",
          responsibility:
            "Persistência de clientes, serviços e agendamentos no MongoDB Atlas com publicação web no Render.",
          status: "IMPLEMENTADO",
        },
      ],
      architectureDiagram: {
        title: "Fluxo de Arquitetura — Floyd Barbershop",
        subtitle:
          "Selecione um bloco (clique ou teclado) para ver a responsabilidade de cada camada.",
        nodes: [
          {
            id: "pwa-client",
            label: "Front-end PWA",
            shortType: "CLIENTE / ADMIN",
            x: 30,
            y: 120,
            width: 160,
            height: 76,
            type: "Interface Web (HTML5, CSS3, JS, PWA)",
            responsibility:
              "Fluxo de marcação de horários, cancelamento em 1 clique e painel administrativo.",
            relations: ["api-mvc"],
            status: "IMPLEMENTADO",
            accent: "cyan",
          },
          {
            id: "api-mvc",
            label: "API REST (MVC)",
            shortType: "NODE.JS / EXPRESS",
            x: 270,
            y: 120,
            width: 185,
            height: 76,
            type: "Back-end & Regras de Negócio",
            responsibility:
              "Centraliza rotas, rate limit, compressão Gzip, alocação contígua de 30 min e regra de domingos/feriados.",
            relations: ["pwa-client", "mongodb", "cron-whatsapp"],
            status: "IMPLEMENTADO",
            accent: "orange",
          },
          {
            id: "mongodb",
            label: "MongoDB Atlas",
            shortType: "DADOS / ÍNDICES",
            x: 545,
            y: 35,
            width: 185,
            height: 76,
            type: "Banco de Dados NoSQL",
            responsibility:
              "Armazena agendamentos, histórico de serviços e clientes com índices compostos para consultas frequentes.",
            relations: ["api-mvc", "cron-whatsapp"],
            status: "IMPLEMENTADO",
            accent: "emerald",
          },
          {
            id: "cron-whatsapp",
            label: "Cron + WhatsApp",
            shortType: "NODE-CRON / BAILEYS",
            x: 545,
            y: 205,
            width: 185,
            height: 76,
            type: "Rotinas Automáticas",
            responsibility:
              "Disparo programado de lembretes preventivos e mensagens para clientes inativos (+25 dias).",
            relations: ["api-mvc", "mongodb"],
            status: "IMPLEMENTADO",
            accent: "cyan",
          },
        ],
        edges: [
          { from: "pwa-client", to: "api-mvc", label: "HTTP / JSON" },
          { from: "api-mvc", to: "mongodb", label: "Mongoose" },
          { from: "api-mvc", to: "cron-whatsapp", label: "Jobs" },
          { from: "cron-whatsapp", to: "mongodb", label: "Consulta Agenda" },
        ],
      },
      databaseDiagram: {
        hasConfirmedDatabase: true,
        summary:
          "Modelagem no MongoDB Atlas via Mongoose organizada em torno de clientes, agendamentos e serviços, com índices compostos para consultas frequentes de horários e histórico.",
        diagram: {
          title: "Visão Conceitual de Dados — MongoDB Atlas",
          subtitle:
            "Selecione uma coleção para ver como os dados se relacionam no fluxo de agendamento.",
          nodes: [
            {
              id: "db-clientes",
              label: "Clientes",
              shortType: "COLEÇÃO",
              x: 35,
              y: 120,
              width: 195,
              height: 82,
              type: "Coleção MongoDB",
              responsibility:
                "Guarda identificação, contato para notificações no WhatsApp e histórico usado na rotina de reativação (+25 dias).",
              fields: [
                "Dados básicos e contato WhatsApp",
                "Referência ao histórico de atendimentos",
              ],
              relations: ["db-agendamentos"],
              status: "IMPLEMENTADO",
              accent: "cyan",
            },
            {
              id: "db-agendamentos",
              label: "Agendamentos",
              shortType: "ÍNDICE COMPOSTO",
              x: 285,
              y: 120,
              width: 210,
              height: 82,
              type: "Coleção Principal",
              responsibility:
                "Controla blocos contíguos de 30 minutos sem sobreposição, acréscimo de domingos/feriados e status de cancelamento.",
              fields: [
                "Data, horário e duração em blocos de 30 min",
                "Regra tarifária de 20% (domingos/feriados)",
                "Índices compostos para consulta da grade",
              ],
              relations: ["db-clientes", "db-servicos"],
              status: "IMPLEMENTADO",
              accent: "orange",
            },
            {
              id: "db-servicos",
              label: "Serviços",
              shortType: "CATÁLOGO",
              x: 550,
              y: 120,
              width: 180,
              height: 82,
              type: "Coleção de Apoio",
              responsibility:
                "Catálogo de serviços oferecidos com duração e valores base usados no cálculo de cada agendamento.",
              fields: [
                "Nome do serviço e duração base",
                "Valor de referência para o cálculo",
              ],
              relations: ["db-agendamentos"],
              status: "IMPLEMENTADO",
              accent: "emerald",
            },
          ],
          edges: [
            { from: "db-clientes", to: "db-agendamentos", label: "1 : N" },
            { from: "db-agendamentos", to: "db-servicos", label: "Ref. Serviço" },
          ],
        },
      },
      security: {
        implemented: [
          {
            title: "Controle de taxa de requisições (express-rate-limit)",
            detail:
              "Middleware configurado na API Express para limitar excesso de requisições.",
          },
          {
            title: "Separação de variáveis e banco gerenciado",
            detail:
              "Banco hospedado no MongoDB Atlas e aplicação publicada no Render com configuração via variáveis de ambiente.",
          },
        ],
        planned: [
          {
            title: "Testes automatizados e observabilidade mais detalhada",
            detail:
              "Ampliação de testes de regras de agenda e logs estruturados para facilitar manutenção.",
          },
        ],
        disclaimer:
          "Projeto em nível de portfólio e estudo prático; não afirma certificações de segurança nem operação comercial em escala.",
      },
      evolution: {
        summary:
          "Construído de ponta a ponta para praticar modelagem de regras de negócio no back-end, integração com WhatsApp e publicação web em ambiente real.",
        decisions: [
          "Estrutura MVC no Express para separar rotas das regras de validação de agenda.",
          "Índices compostos no MongoDB Atlas para consultas rápidas por data e histórico.",
          "Uso de PWA para oferecer boa leitura e uso direto no navegador do celular.",
          "Compressão Gzip e node-cron para manter respostas leves e lembretes automatizados.",
        ],
      },
    },
  },
  {
    id: "jarvis-ai",
    code: "02",
    title: "Jarvis",
    category: "PROJETO PESSOAL · ASSISTENTE COM AGENTES DE IA",
    statusLabel: "PROJETO PESSOAL · USO LOCAL",
    isPersonal: true,
    description:
      "Projeto pessoal de assistente local com agentes de IA, desenvolvido com Node.js, Python, SQLite, WebSockets e APIs de LLM para apoiar estudos, organização e automações com supervisão humana.",
    problem:
      "Usar modelos de linguagem de forma isolada dificulta manter contexto local entre sessões e integrar automações simples com controle claro sobre o que pode ou não ser executado.",
    whatIBuilt:
      "Assistente pessoal local com comunicação em tempo real via WebSockets, núcleo em Node.js e Python para coordenar tarefas por contexto, persistência em SQLite para memória/histórico, integração com APIs de LLM e etapa explícita de confirmação antes de executar ações locais.",
    honestNote:
      "Projeto pessoal em evolução para estudo e uso próprio — funciona como ferramenta de apoio sob minha revisão, sem autonomia total nem métricas de precisão.",
    stackGroups: [
      {
        group: "Back-end & Linguagens",
        items: ["Node.js", "Python", "WebSockets"],
      },
      {
        group: "Dados, Automação & IA",
        items: ["SQLite", "Agentes de IA", "APIs de LLM", "Automações"],
      },
    ],
    businessView: {
      sections: [
        {
          code: "01 · PROBLEMA",
          title: "Contexto disperso e pouca previsibilidade",
          content:
            "Conversas soltas com LLMs perdem contexto facilmente e não oferecem um fluxo organizado para consultar notas locais ou executar pequenas automações com aprovação prévia.",
        },
        {
          code: "02 · O QUE ELE FAZ HOJE",
          title: "Apoio local a estudos, consultas e automações",
          content:
            "Recebe comandos por uma interface local via WebSockets, consulta o histórico salvo em SQLite, roteia chamadas para APIs de LLM e propõe ações que dependem da minha confirmação.",
        },
        {
          code: "03 · ARQUITETURA SIMPLES",
          title: "Separação entre interface, contexto e execução",
          content:
            "A interface conversa com o núcleo em Node.js/Python, que separa busca de contexto local (SQLite), chamada a modelos de linguagem e execução controlada de scripts.",
        },
        {
          code: "04 · LIMITES CLAROS",
          title: "Controle humano em primeiro lugar",
          content:
            "Não é um sistema que faz tudo sozinho: ações que alteram arquivos ou executam comandos exigem aprovação manual e ficam registradas localmente.",
        },
      ],
      deliverablesTitle: "O que está implementado hoje no projeto pessoal",
      deliverables: [
        "Interface local conectada por WebSockets para interação e acompanhamento de etapas",
        "Núcleo em Node.js e Python organizando o fluxo entre entrada, contexto e resposta",
        "Persistência local em SQLite para salvar histórico, preferências e notas de contexto",
        "Integração com APIs de LLM com possibilidade de alternar provedores",
        "Confirmação manual para ações sensíveis e registro local de eventos",
      ],
      disclaimer:
        "Projeto pessoal de estudo em ambiente local. Sem afirmação de usuários externos, receita, autonomia total ou benchmarks de precisão.",
    },
    engineeringView: {
      architectureSummary:
        "Aplicação local modular em Node.js e Python: interface via WebSockets, orquestração simples de agentes especializados por tarefa, chamadas a APIs de LLM e persistência em SQLite.",
      architectureLayers: [
        {
          layer: "Interface Local (WebSockets)",
          responsibility:
            "Envio de comandos, visualização das etapas em andamento e aprovação manual de ações.",
          status: "IMPLEMENTADO",
        },
        {
          layer: "Orquestração de Agentes (Node.js / Python)",
          responsibility:
            "Interpreta o pedido, busca contexto relevante e direciona a chamada ao fluxo adequado.",
          status: "IMPLEMENTADO",
        },
        {
          layer: "Integração com Modelos (APIs de LLM)",
          responsibility:
            "Conecta o assistente a APIs de LLM com tratamento de erros e troca de provedor quando necessário.",
          status: "IMPLEMENTADO",
        },
        {
          layer: "Persistência & Registro Local (SQLite)",
          responsibility:
            "Armazena contexto, notas e histórico de ações executadas em bancos SQLite locais.",
          status: "IMPLEMENTADO",
        },
      ],
      architectureDiagram: {
        title: "Fluxo em Linguagem Simples — Jarvis",
        subtitle:
          "Selecione um bloco para entender o papel de cada módulo no assistente local.",
        nodes: [
          {
            id: "j-entrada",
            label: "Interface Local",
            shortType: "WEBSOCKETS",
            x: 15,
            y: 120,
            width: 165,
            height: 76,
            type: "Entrada e Aprovação",
            responsibility:
              "Permite enviar pedidos, acompanhar respostas em tempo real e aprovar ou recusar ações sugeridas.",
            relations: ["j-orquestrador"],
            status: "IMPLEMENTADO",
            accent: "cyan",
          },
          {
            id: "j-orquestrador",
            label: "Orquestrador",
            shortType: "NODE.JS / PYTHON",
            x: 280,
            y: 120,
            width: 175,
            height: 76,
            type: "Núcleo do Assistente",
            responsibility:
              "Monta o contexto da solicitação, coordena agentes auxiliares e controla quais ferramentas podem ser acionadas.",
            relations: ["j-entrada", "j-modelos", "j-contexto"],
            status: "IMPLEMENTADO",
            accent: "orange",
          },
          {
            id: "j-modelos",
            label: "APIs de LLM",
            shortType: "MODELOS DE IA",
            x: 555,
            y: 35,
            width: 190,
            height: 76,
            type: "Camada de Modelos",
            responsibility:
              "Envia prompts estruturados para provedores de LLM com fallback simples em caso de indisponibilidade.",
            relations: ["j-orquestrador"],
            status: "IMPLEMENTADO",
            accent: "emerald",
          },
          {
            id: "j-contexto",
            label: "SQLite & Automações",
            shortType: "MEMÓRIA / SCRIPTS",
            x: 555,
            y: 205,
            width: 190,
            height: 76,
            type: "Persistência Local",
            responsibility:
              "Salva contexto e histórico em SQLite e executa automações locais somente após confirmação.",
            relations: ["j-orquestrador"],
            status: "IMPLEMENTADO",
            accent: "cyan",
          },
        ],
        edges: [
          { from: "j-entrada", to: "j-orquestrador", label: "WebSockets" },
          { from: "j-orquestrador", to: "j-modelos", label: "APIs LLM" },
          { from: "j-orquestrador", to: "j-contexto", label: "SQLite / Ações" },
        ],
      },
      databaseDiagram: {
        hasConfirmedDatabase: true,
        summary:
          "Os dados ficam armazenados localmente em SQLite, separando histórico de contexto/notas dos registros de ações aprovadas.",
        diagram: {
          title: "Persistência Local — SQLite",
          subtitle:
            "Selecione um bloco para ver como o contexto e o histórico são organizados localmente.",
          nodes: [
            {
              id: "db-memory",
              label: "Contexto & Notas",
              shortType: "SQLITE",
              x: 40,
              y: 120,
              width: 190,
              height: 76,
              type: "Memória Local",
              responsibility:
                "Guarda resumos de sessões, notas de projetos e busca textual para reaproveitar contexto.",
              relations: ["db-tasks"],
              status: "IMPLEMENTADO",
              accent: "cyan",
            },
            {
              id: "db-tasks",
              label: "Preferências & Tarefas",
              shortType: "ESTADO LOCAL",
              x: 295,
              y: 120,
              width: 195,
              height: 76,
              type: "Organização",
              responsibility:
                "Mantém preferências pessoais e tarefas em andamento usadas durante as interações.",
              relations: ["db-memory", "db-audit"],
              status: "IMPLEMENTADO",
              accent: "orange",
            },
            {
              id: "db-audit",
              label: "Registro de Ações",
              shortType: "HISTÓRICO LOCAL",
              x: 550,
              y: 120,
              width: 185,
              height: 76,
              type: "Log de Execução",
              responsibility:
                "Registra comandos solicitados e se foram aprovados ou recusados pelo usuário.",
              relations: ["db-tasks"],
              status: "IMPLEMENTADO",
              accent: "emerald",
            },
          ],
          edges: [
            { from: "db-memory", to: "db-tasks", label: "Contexto" },
            { from: "db-tasks", to: "db-audit", label: "Registro" },
          ],
        },
      },
      security: {
        implemented: [
          {
            title: "Confirmação manual para ações sensíveis",
            detail:
              "Comandos locais passam por revisão (aprovar ou recusar) antes de serem executados.",
          },
          {
            title: "Chaves isoladas em variáveis de ambiente (.env)",
            detail:
              "Credenciais de APIs de LLM ficam fora do código-fonte versionado.",
          },
        ],
        planned: [
          {
            title: "Documentação pública e organização de repositório",
            detail:
              "Preparação de documentação clara para compartilhar partes do projeto com segurança no GitHub.",
          },
        ],
        disclaimer:
          "Projeto pessoal executado apenas em ambiente local para aprendizado e apoio diário.",
      },
      evolution: {
        summary:
          "Laboratório contínuo para praticar integração entre Node.js, Python, WebSockets, SQLite e APIs de LLM sem perder simplicidade nem controle humano.",
        decisions: [
          "Escolha do SQLite pela simplicidade de manter memória e histórico localmente sem infraestrutura pesada.",
          "Comunicação via WebSockets para acompanhar respostas e aprovações em tempo real.",
          "Fluxo explícito de confirmação humana para evitar automações imprevisíveis.",
        ],
      },
    },
  },
  {
    id: "pixforge",
    code: "03",
    title: "PixForge",
    category: "PROJETO DE ESTUDO · SIMULAÇÃO PIX E WEBHOOKS",
    statusLabel: "PROJETO DE ESTUDO · PROTÓTIPO",
    isPersonal: true,
    description:
      "Protótipo e projeto de estudo de um simulador de cobranças Pix e envio assíncrono de webhooks, criado para praticar filas, retentativas e atualização em tempo real — sem transações financeiras reais.",
    problem:
      "Queria entender na prática como sistemas de pagamento lidam com idempotência em cobranças, falhas de entrega em webhooks (erro 500, timeout) e retentativas em fila sem travar a API.",
    whatIBuilt:
      "Monorepo de estudo com interface web em Next.js e API em TypeScript para simular cobranças Pix fictícias, enfileirar webhooks com assinatura HMAC, simular endpoints com falha/backoff exponencial e exibir as tentativas na tela via Server-Sent Events (SSE).",
    honestNote:
      "Protótipo de aprendizado publicado apenas para estudo — sem uso comercial, não processa Pix real e as tecnologias específicas deste protótipo representam estudo prático, não experiência comercial.",
    liveUrl: "https://pixforge-seven.vercel.app/",
    liveLabel: "VER PROTÓTIPO",
    repoUrl: "https://github.com/Lukas893/pixforge",
    stackGroups: [
      {
        group: "Estudado no protótipo (Back-end & Filas)",
        items: [
          "Node.js",
          "TypeScript",
          "Fastify (estudo)",
          "PostgreSQL / Drizzle (estudo)",
          "Redis / BullMQ (estudo)",
        ],
      },
      {
        group: "Estudado no protótipo (Web & Publicação)",
        items: ["Next.js", "Server-Sent Events (SSE)", "Vercel", "Render"],
      },
    ],
    businessView: {
      sections: [
        {
          code: "01 · O QUE EU QUIS ESTUDAR",
          title: "Webhooks assíncronos e cenários de falha",
          content:
            "Simular problemas comuns em integrações de pagamento — como respostas HTTP 500, timeouts e entregas repetidas — para aprender como filas e retentativas funcionam na prática.",
        },
        {
          code: "02 · O QUE O PROTÓTIPO FAZ",
          title: "Simulação do ciclo de cobrança Pix e webhooks",
          content:
            "Permite criar cobranças Pix fictícias, disparar eventos para URLs de teste e visualizar cada tentativa de entrega com status HTTP e payload JSON.",
        },
        {
          code: "03 · TEMPO REAL",
          title: "Acompanhamento de tentativas via SSE",
          content:
            "Usa Server-Sent Events (SSE) para atualizar a linha do tempo de entregas na interface enquanto o worker processa as retentativas.",
        },
        {
          code: "04 · ESTADO ATUAL",
          title: "Ambiente de estudo, sem uso comercial",
          content:
            "Projeto feito para aprendizado técnico de arquitetura assíncrona. Não há integração bancária real, clientes ativos nem métricas comerciais.",
        },
      ],
      deliverablesTitle: "O que foi implementado no protótipo",
      deliverables: [
        "Monorepo TypeScript separando interface web, API e tipos compartilhados",
        "Estudo do padrão Transactional Outbox com fila assíncrona e backoff exponencial",
        "Simulador de falhas (HTTP 500, timeout e endpoint instável) para testar retentativas",
        "Painel com stream em tempo real via Server-Sent Events (SSE) e inspeção de payload",
        "Assinatura HMAC nos payloads de webhook simulados",
      ],
      disclaimer:
        "Projeto de estudo e protótipo técnico — não processa transações reais de Pix, não está em operação comercial e não representa experiência de produção com PostgreSQL, Fastify, Redis ou BullMQ.",
    },
    engineeringView: {
      architectureSummary:
        "Protótipo em monorepo TypeScript usado para estudar comunicação entre interface Next.js (Vercel), API Fastify + workers assíncronos (Render), banco relacional (estudo com PostgreSQL/Drizzle) e filas (estudo com Redis/BullMQ).",
      architectureLayers: [
        {
          layer: "Interface de Testes (Next.js / Vercel)",
          responsibility:
            "Tela para criar cobranças simuladas, testar falhas e acompanhar entregas via SSE.",
          status: "IMPLEMENTADO",
        },
        {
          layer: "API & Stream SSE (Node.js / TypeScript / Fastify — estudo)",
          responsibility:
            "Endpoints de simulação de cobranças e conexão SSE para envio dos eventos de entrega.",
          status: "IMPLEMENTADO",
        },
        {
          layer: "Persistência & Outbox (PostgreSQL / Drizzle — estudo)",
          responsibility:
            "Gravação das cobranças simuladas, tabela de outbox e histórico das tentativas.",
          status: "IMPLEMENTADO",
        },
        {
          layer: "Filas & Retentativas (Redis / BullMQ — estudo)",
          responsibility:
            "Processamento assíncrono dos webhooks simulados com backoff exponencial.",
          status: "IMPLEMENTADO",
        },
      ],
      architectureDiagram: {
        title: "Fluxo de Estudo — PixForge (Protótipo)",
        subtitle:
          "Selecione um bloco para ver o papel de cada parte no protótipo de estudo.",
        note: "Arquitetura montada para fins de aprendizado em ambiente de protótipo.",
        nodes: [
          {
            id: "pf-web",
            label: "Interface Next.js",
            shortType: "PAINEL DE TESTES",
            x: 20,
            y: 120,
            width: 165,
            height: 76,
            type: "Front-end do Protótipo",
            responsibility:
              "Cria cobranças fictícias, aciona cenários de falha e acompanha os eventos SSE.",
            relations: ["pf-api"],
            status: "IMPLEMENTADO",
            accent: "cyan",
          },
          {
            id: "pf-api",
            label: "API + SSE",
            shortType: "NODE / TS (ESTUDO)",
            x: 265,
            y: 120,
            width: 190,
            height: 76,
            type: "API de Simulação",
            responsibility:
              "Recebe requisições de simulação, grava cobrança/outbox e mantém o stream SSE.",
            relations: ["pf-web", "pf-pg", "pf-redis"],
            status: "IMPLEMENTADO",
            accent: "orange",
          },
          {
            id: "pf-pg",
            label: "Banco & Outbox",
            shortType: "ESTUDO RELACIONAL",
            x: 540,
            y: 35,
            width: 195,
            height: 76,
            type: "Persistência de Estudo",
            responsibility:
              "Armazena cobranças simuladas, eventos pendentes (outbox) e histórico de entregas.",
            relations: ["pf-api", "pf-redis"],
            status: "IMPLEMENTADO",
            accent: "emerald",
          },
          {
            id: "pf-redis",
            label: "Fila & Workers",
            shortType: "BULLMQ (ESTUDO)",
            x: 540,
            y: 205,
            width: 195,
            height: 76,
            type: "Fila Assíncrona",
            responsibility:
              "Executa disparos HTTP simulados com retentativas e envia o status de volta ao stream.",
            relations: ["pf-api", "pf-pg"],
            status: "IMPLEMENTADO",
            accent: "cyan",
          },
        ],
        edges: [
          { from: "pf-web", to: "pf-api", label: "REST / SSE" },
          { from: "pf-api", to: "pf-pg", label: "Outbox" },
          { from: "pf-api", to: "pf-redis", label: "Fila" },
          { from: "pf-redis", to: "pf-pg", label: "Log Retry" },
        ],
      },
      databaseDiagram: {
        hasConfirmedDatabase: true,
        summary:
          "Modelagem de estudo voltada ao padrão Transactional Outbox, separando cobranças simuladas, eventos pendentes e histórico de tentativas de webhook.",
        diagram: {
          title: "Modelagem de Estudo — Outbox & Entregas",
          subtitle:
            "Selecione uma entidade para ver seu papel no fluxo simulado.",
          nodes: [
            {
              id: "pf-db-charges",
              label: "Cobranças",
              shortType: "SIMULAÇÃO",
              x: 35,
              y: 120,
              width: 190,
              height: 82,
              type: "Entidade Principal",
              responsibility:
                "Guarda valor fictício, status da cobrança e chave de idempotência para evitar duplicidade.",
              fields: ["id, status, amount_cents", "idempotency_key"],
              relations: ["pf-db-outbox"],
              status: "IMPLEMENTADO",
              accent: "cyan",
            },
            {
              id: "pf-db-outbox",
              label: "Outbox",
              shortType: "EVENTOS",
              x: 285,
              y: 120,
              width: 205,
              height: 82,
              type: "Tabela de Eventos",
              responsibility:
                "Registra eventos na mesma transação da cobrança para despacho aos workers de fila.",
              fields: ["event_type, payload_json", "status (pending / published)"],
              relations: ["pf-db-charges", "pf-db-deliveries"],
              status: "IMPLEMENTADO",
              accent: "orange",
            },
            {
              id: "pf-db-deliveries",
              label: "Entregas",
              shortType: "HISTÓRICO",
              x: 550,
              y: 120,
              width: 190,
              height: 82,
              type: "Log de Tentativas",
              responsibility:
                "Registra cada tentativa simulada, código HTTP retornado e status de retentativa.",
              fields: ["attempt_number, http_status", "response_body"],
              relations: ["pf-db-outbox"],
              status: "IMPLEMENTADO",
              accent: "emerald",
            },
          ],
          edges: [
            { from: "pf-db-charges", to: "pf-db-outbox", label: "Transação" },
            { from: "pf-db-outbox", to: "pf-db-deliveries", label: "1 : N" },
          ],
        },
      },
      security: {
        implemented: [
          {
            title: "Assinatura HMAC nos payloads de webhook (estudo)",
            detail:
              "Implementada no protótipo para praticar validação de integridade em receptores de webhook.",
          },
          {
            title: "Controle básico de CORS e limite de requisições",
            detail:
              "Configurado na API de estudo para evitar requisições excessivas no ambiente de demonstração.",
          },
        ],
        planned: [
          {
            title: "Cobertura maior de testes automatizados",
            detail:
              "Escrever testes focados em idempotência e cenários de retentativa.",
          },
        ],
        disclaimer:
          "Protótipo de estudo técnico — não projetado nem auditado para processar pagamentos reais.",
      },
      evolution: {
        summary:
          "Construído como exercício prático para estudar como funcionam filas assíncronas, idempotência, Transactional Outbox e SSE.",
        decisions: [
          "Separação em monorepo para compartilhar tipos TypeScript entre API e interface.",
          "Uso de Outbox e fila em estudo para entender como evitar perda de eventos em falhas.",
          "Uso de SSE por ser simples para acompanhar logs unidirecionais na interface.",
        ],
      },
    },
  },
];
