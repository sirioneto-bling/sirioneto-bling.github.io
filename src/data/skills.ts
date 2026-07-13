export const skillCategories = [
  {
    "key": "arch",
    "icon": "git-branch-outline",
    "accentColor": "#1681CA",
    "accentBg": "rgba(22,129,202,0.12)",
    "label_pt": "Arquitetura de Software",
    "label_en": "Software Architecture",
    "tags": [
      {
        "label": "Clean Arch"
      },
      {
        "label": "DDD"
      },
      {
        "label": "TDD"
      },
      {
        "label": "SAGA"
      },
      {
        "label": "SOLID"
      },
      {
        "label": "Hexagonal"
      }
    ],
    "techs": [
      {
        "name": "Clean Architecture",
        "initials": "CA",
        "displayColor": "#1681CA",
        "level": "Expert",
        "desc_pt": "Separação em camadas independentes com inversão de dependências garantindo testabilidade e independência de frameworks.",
        "desc_en": "Independent layer separation with dependency inversion ensuring testability and framework independence."
      },
      {
        "name": "DDD",
        "initials": "DD",
        "displayColor": "#1681CA",
        "level": "Expert",
        "desc_pt": "Modelagem orientada ao domínio com Aggregates, Value Objects e Bounded Contexts para sistemas complexos.",
        "desc_en": "Domain-oriented modeling with Aggregates, Value Objects and Bounded Contexts for complex systems."
      },
      {
        "name": "TDD",
        "initials": "TD",
        "displayColor": "#1681CA",
        "level": "Expert",
        "desc_pt": "Desenvolvimento guiado por testes para design de código limpo, confiante e manutenível.",
        "desc_en": "Test-driven development for clean, confident and maintainable code design."
      },
      {
        "name": "SAGA Pattern",
        "initials": "SG",
        "displayColor": "#1681CA",
        "level": "Advanced",
        "desc_pt": "Gerenciamento de transações distribuídas com consistência eventual em arquiteturas de microsserviços.",
        "desc_en": "Distributed transaction management with eventual consistency in microservices architectures."
      },
      {
        "name": "SOLID",
        "initials": "SO",
        "displayColor": "#1681CA",
        "level": "Expert",
        "desc_pt": "Cinco princípios de design OO para código extensível, manutenível e com baixo acoplamento.",
        "desc_en": "Five OO design principles for extensible, maintainable and loosely coupled code."
      },
      {
        "name": "Hexagonal Arch",
        "initials": "HX",
        "displayColor": "#1681CA",
        "level": "Expert",
        "desc_pt": "Ports & Adapters: núcleo de negócio isolado de bancos, frameworks e protocolos externos.",
        "desc_en": "Ports & Adapters: business core isolated from external databases, frameworks and protocols."
      },
      {
        "name": "Chassis Pattern",
        "initials": "CP",
        "displayColor": "#1681CA",
        "level": "Expert",
        "desc_pt": "Framework estrutural de microsserviços com observabilidade, comunicação e componentes de infra integrados.",
        "desc_en": "Microservices structural framework with integrated observability, communication and infra components."
      }
    ]
  },
  {
    "key": "backend",
    "icon": "code-slash-outline",
    "accentColor": "#2BC866",
    "accentBg": "rgba(43,200,102,0.12)",
    "label_pt": "Backend",
    "label_en": "Backend",
    "tags": [
      {
        "label": "Go"
      },
      {
        "label": "PHP"
      },
      {
        "label": "Node.js"
      },
      {
        "label": "TypeScript"
      },
      {
        "label": "gRPC"
      }
    ],
    "techs": [
      {
        "name": "Go",
        "initials": "Go",
        "displayColor": "#00ADD8",
        "level": "Expert",
        "desc_pt": "Linguagem principal de microsserviços: performance nativa, concorrência robusta com goroutines e canais.",
        "desc_en": "Primary microservices language: native performance, robust concurrency with goroutines and channels."
      },
      {
        "name": "PHP",
        "initials": "PHP",
        "displayColor": "#777BB4",
        "level": "Expert",
        "desc_pt": "Plataforma do ERP Bling com vasta base de código em produção de alta escala e criticidade.",
        "desc_en": "Bling ERP platform with vast high-scale, high-criticality production codebase."
      },
      {
        "name": "Node.js",
        "initials": "JS",
        "displayColor": "#339933",
        "level": "Advanced",
        "desc_pt": "Runtime JavaScript para APIs rápidas, ferramentas de build e scripts de automação.",
        "desc_en": "JavaScript runtime for fast APIs, build tools and automation scripts."
      },
      {
        "name": "TypeScript",
        "initials": "TS",
        "displayColor": "#3178C6",
        "level": "Advanced",
        "desc_pt": "JavaScript com tipos para sistemas robustos: melhor DX, menos bugs em produção.",
        "desc_en": "Typed JavaScript for robust systems: better DX, fewer production bugs."
      },
      {
        "name": "gRPC",
        "initials": "gR",
        "displayColor": "#00BB7E",
        "level": "Expert",
        "desc_pt": "Comunicação eficiente e fortemente tipada entre microsserviços via Protocol Buffers.",
        "desc_en": "Efficient, strongly-typed inter-service communication via Protocol Buffers."
      },
      {
        "name": "REST APIs",
        "initials": "RE",
        "displayColor": "#2BC866",
        "level": "Expert",
        "desc_pt": "Design de APIs RESTful com versionamento, contratos OpenAPI e boas práticas de segurança.",
        "desc_en": "RESTful API design with versioning, OpenAPI contracts and security best practices."
      }
    ]
  },
  {
    "key": "data",
    "icon": "server-outline",
    "accentColor": "#934FE0",
    "accentBg": "rgba(147,79,224,0.12)",
    "label_pt": "Bancos de dados & Mensageria",
    "label_en": "Databases & Messaging",
    "tags": [
      {
        "label": "MongoDB"
      },
      {
        "label": "MySQL"
      },
      {
        "label": "PostgreSQL"
      },
      {
        "label": "Redis"
      },
      {
        "label": "Kafka"
      }
    ],
    "techs": [
      {
        "name": "MongoDB",
        "initials": "MG",
        "displayColor": "#47A248",
        "level": "Expert",
        "desc_pt": "NoSQL de documentos para dados flexíveis em microsserviços com replicação e sharding.",
        "desc_en": "Document NoSQL for flexible data in microservices with replication and sharding."
      },
      {
        "name": "MySQL",
        "initials": "MY",
        "displayColor": "#4479A1",
        "level": "Expert",
        "desc_pt": "SGBD relacional principal do ERP Bling com bilhões de registros críticos em produção.",
        "desc_en": "Bling ERP's primary relational DBMS with billions of critical production records."
      },
      {
        "name": "PostgreSQL",
        "initials": "PG",
        "displayColor": "#4169E1",
        "level": "Advanced",
        "desc_pt": "SGBD avançado com JSONB, Full-Text Search, particionamento e extensões analíticas.",
        "desc_en": "Advanced DBMS with JSONB, Full-Text Search, partitioning and analytical extensions."
      },
      {
        "name": "Redis",
        "initials": "RD",
        "displayColor": "#DC382D",
        "level": "Expert",
        "desc_pt": "Cache distribuído e pub/sub para respostas de alta velocidade, sessions e filas.",
        "desc_en": "Distributed cache and pub/sub for high-speed responses, sessions and queues."
      },
      {
        "name": "ClickHouse",
        "initials": "CH",
        "displayColor": "#D4A800",
        "level": "Advanced",
        "desc_pt": "OLAP colunar de alta performance para analytics e queries analíticas em tempo real.",
        "desc_en": "High-performance columnar OLAP for analytics and real-time analytical queries."
      },
      {
        "name": "InfluxDB",
        "initials": "IF",
        "displayColor": "#22ADF6",
        "level": "Intermediate",
        "desc_pt": "Banco de séries temporais para métricas de infraestrutura e monitoramento de performance.",
        "desc_en": "Time-series database for infrastructure metrics and performance monitoring."
      },
      {
        "name": "Apache Kafka",
        "initials": "KF",
        "displayColor": "#9E9E9E",
        "level": "Expert",
        "desc_pt": "Plataforma de streaming de eventos para comunicação assíncrona e desacoplada entre serviços.",
        "desc_en": "Event streaming platform for asynchronous, decoupled inter-service communication."
      },
      {
        "name": "AWS SQS",
        "initials": "SQ",
        "displayColor": "#FF9900",
        "level": "Advanced",
        "desc_pt": "Filas gerenciadas para desacoplamento e processamento assíncrono confiável de mensagens.",
        "desc_en": "Managed queues for reliable decoupling and asynchronous message processing."
      }
    ]
  },
  {
    "key": "cloud",
    "icon": "cloud-outline",
    "accentColor": "#FE9037",
    "accentBg": "rgba(254,144,55,0.12)",
    "label_pt": "Cloud & DevOps",
    "label_en": "Cloud & DevOps",
    "tags": [
      {
        "label": "AWS"
      },
      {
        "label": "Kubernetes"
      },
      {
        "label": "Docker"
      },
      {
        "label": "GitHub Actions"
      }
    ],
    "techs": [
      {
        "name": "AWS",
        "initials": "AWS",
        "displayColor": "#FF9900",
        "level": "Expert",
        "desc_pt": "Ecossistema completo: ECS, EKS, RDS, DynamoDB, Lambda, SQS, DocumentDB e mais.",
        "desc_en": "Full ecosystem: ECS, EKS, RDS, DynamoDB, Lambda, SQS, DocumentDB and more."
      },
      {
        "name": "Kubernetes",
        "initials": "K8s",
        "displayColor": "#326CE5",
        "level": "Advanced",
        "desc_pt": "Orquestração de contêineres para deploy, escala automática e gestão de serviços em produção.",
        "desc_en": "Container orchestration for deploying, auto-scaling and managing production services."
      },
      {
        "name": "Docker",
        "initials": "DK",
        "displayColor": "#2496ED",
        "level": "Expert",
        "desc_pt": "Containerização para ambientes consistentes e reproduzíveis de dev, staging e produção.",
        "desc_en": "Containerization for consistent, reproducible dev, staging and production environments."
      },
      {
        "name": "GitHub Actions",
        "initials": "GA",
        "displayColor": "#2088FF",
        "level": "Expert",
        "desc_pt": "Pipelines CI/CD: testes automatizados, análise de código, build e deploy na AWS.",
        "desc_en": "CI/CD pipelines: automated tests, code analysis, build and AWS deployment."
      },
      {
        "name": "Serverless",
        "initials": "SL",
        "displayColor": "#FE9037",
        "level": "Advanced",
        "desc_pt": "AWS Lambda para workloads event-driven sem gestão de infraestrutura subjacente.",
        "desc_en": "AWS Lambda for event-driven workloads without underlying infrastructure management."
      }
    ]
  },
  {
    "key": "obs",
    "icon": "pulse-outline",
    "accentColor": "#E7505A",
    "accentBg": "rgba(231,80,90,0.12)",
    "label_pt": "Observabilidade",
    "label_en": "Observability",
    "tags": [
      {
        "label": "OpenTelemetry"
      },
      {
        "label": "Prometheus"
      },
      {
        "label": "Grafana"
      },
      {
        "label": "NewRelic"
      }
    ],
    "techs": [
      {
        "name": "OpenTelemetry",
        "initials": "OT",
        "displayColor": "#F5A800",
        "level": "Expert",
        "desc_pt": "Framework padrão de observabilidade: traces distribuídos, métricas e logs estruturados.",
        "desc_en": "Standard observability framework: distributed traces, metrics and structured logs."
      },
      {
        "name": "Prometheus",
        "initials": "PM",
        "displayColor": "#E6522C",
        "level": "Expert",
        "desc_pt": "Coleta e armazenamento de métricas com alertas baseados em PromQL.",
        "desc_en": "Metrics collection and storage with PromQL-based alerting."
      },
      {
        "name": "Grafana",
        "initials": "GF",
        "displayColor": "#F46800",
        "level": "Expert",
        "desc_pt": "Dashboards interativos de monitoramento em tempo real para infra e aplicações.",
        "desc_en": "Interactive real-time monitoring dashboards for infrastructure and applications."
      },
      {
        "name": "New Relic",
        "initials": "NR",
        "displayColor": "#1CE783",
        "level": "Advanced",
        "desc_pt": "APM completo para monitoramento de performance de aplicações e rastreamento de transações.",
        "desc_en": "Full APM for application performance monitoring and transaction tracing."
      },
      {
        "name": "OpenSearch",
        "initials": "OS",
        "displayColor": "#22ADF6",
        "level": "Advanced",
        "desc_pt": "Análise e busca de logs distribuídos para diagnóstico rápido de problemas em produção.",
        "desc_en": "Distributed log analysis and search for quick production problem diagnostics."
      }
    ]
  },
  {
    "key": "frontend",
    "icon": "layers-outline",
    "accentColor": "#1681CA",
    "accentBg": "rgba(22,129,202,0.08)",
    "label_pt": "Frontend",
    "label_en": "Frontend",
    "tags": [
      {
        "label": "Vue.js"
      },
      {
        "label": "Vite"
      },
      {
        "label": "PrimeVue"
      },
      {
        "label": "TypeScript"
      }
    ],
    "techs": [
      {
        "name": "Vue.js",
        "initials": "VU",
        "displayColor": "#4FC08D",
        "level": "Advanced",
        "desc_pt": "Framework progressivo para SPAs reativas com Composition API e reatividade refinada.",
        "desc_en": "Progressive framework for reactive SPAs with Composition API and fine-grained reactivity."
      },
      {
        "name": "Vite",
        "initials": "VT",
        "displayColor": "#646CFF",
        "level": "Advanced",
        "desc_pt": "Build tool ultrarrápido com HMR instantâneo e bundling otimizado para produção.",
        "desc_en": "Ultra-fast build tool with instant HMR and optimized production bundling."
      },
      {
        "name": "PrimeVue",
        "initials": "PV",
        "displayColor": "#41B883",
        "level": "Advanced",
        "desc_pt": "Biblioteca de componentes rica para Vue 3 com temas customizáveis e acessibilidade.",
        "desc_en": "Rich component library for Vue 3 with customizable themes and accessibility."
      },
      {
        "name": "Pinia",
        "initials": "PN",
        "displayColor": "#C9A800",
        "level": "Advanced",
        "desc_pt": "Gerenciamento de estado moderno e tipado para Vue 3, substituto oficial do Vuex.",
        "desc_en": "Modern, typed state management for Vue 3, official Vuex replacement."
      },
      {
        "name": "Tailwind CSS",
        "initials": "TW",
        "displayColor": "#06B6D4",
        "level": "Advanced",
        "desc_pt": "Utility-first CSS para interfaces rápidas, responsivas e altamente customizáveis.",
        "desc_en": "Utility-first CSS for fast, responsive and highly customizable interfaces."
      }
    ]
  },
  {
    "key": "ai",
    "icon": "sparkles-outline",
    "accentColor": "#8B5CF6",
    "accentBg": "rgba(139,92,246,0.12)",
    "label_pt": "IA & Engenharia Moderna",
    "label_en": "AI & Modern Engineering",
    "tags": [
      {
        "label": "LLMs"
      },
      {
        "label": "SDD"
      },
      {
        "label": "Harness Eng."
      },
      {
        "label": "AI Agents"
      }
    ],
    "techs": [
      {
        "name": "LLMs / OpenAI",
        "initials": "AI",
        "displayColor": "#8B5CF6",
        "level": "Advanced",
        "desc_pt": "Integração de grandes modelos de linguagem em features de produto: validações inteligentes, automações e agentes.",
        "desc_en": "LLM integration in product features: intelligent validations, automations and agents."
      },
      {
        "name": "SDD",
        "initials": "SD",
        "displayColor": "#8B5CF6",
        "level": "Advanced",
        "desc_pt": "Spec-Driven Development: metodologia guiada por especificações detalhadas que usa IA como co-designer, acelerando entregas complexas.",
        "desc_en": "Spec-Driven Development: methodology guided by detailed specifications using AI as co-designer, accelerating complex delivery."
      },
      {
        "name": "Harness Engineering",
        "initials": "HE",
        "displayColor": "#8B5CF6",
        "level": "Intermediate",
        "desc_pt": "Framework de desenvolvimento assistido por IA: estruturação de prompts e contextos para outputs consistentes e de alta qualidade.",
        "desc_en": "AI-assisted development framework: prompt and context structuring for consistent, high-quality outputs."
      },
      {
        "name": "AI Code Review",
        "initials": "CR",
        "displayColor": "#8B5CF6",
        "level": "Advanced",
        "desc_pt": "Pipeline automatizado com agente de IA para análise de qualidade, segurança, performance e aderência a padrões arquiteturais.",
        "desc_en": "Automated pipeline with AI agent for quality, security, performance and architectural pattern analysis."
      },
      {
        "name": "Security AI Validator",
        "initials": "SV",
        "displayColor": "#E7505A",
        "level": "Advanced",
        "desc_pt": "Validação inteligente de templates sensíveis com IA para detecção de riscos e vulnerabilidades antes do deploy.",
        "desc_en": "Intelligent sensitive template validation with AI for risk and vulnerability detection before deployment."
      }
    ]
  }
] as const
