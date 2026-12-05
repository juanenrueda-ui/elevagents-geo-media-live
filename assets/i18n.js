(function () {
  // Elevate landing i18n: EN (source) + ES + PT. Translates text nodes by exact English key,
  // so prices, names and accent spans are preserved. Auto-detects browser language, remembers choice.
  var D = {
    Cases: { es: "Casos", pt: "Casos" },
    Product: { es: "Producto", pt: "Produto" },
    Trust: { es: "Confianza", pt: "Confiança" },
    "ChatGPT Ads AI agent": { es: "agente de IA para ChatGPT Ads", pt: "agente de IA para ChatGPT Ads" },
    "AI marketing agents": { es: "Agentes IA de marketing", pt: "Agentes de IA de marketing" },
    "AI paid ads": { es: "Gestión de anuncios con IA", pt: "Gestão de anúncios com IA" },
    "For agencies": { es: "IA para agencias", pt: "IA para agências" },
    "ChatGPT & Claude": { es: "ChatGPT y Claude", pt: "ChatGPT e Claude" },
    Privacy: { es: "Privacidad", pt: "Privacidade" },
    Terms: { es: "Términos", pt: "Termos" },
    Security: { es: "Seguridad", pt: "Segurança" },
    "Data processing": { es: "Tratamiento de datos", pt: "Tratamento de dados" },
    Subprocessors: { es: "Subencargados", pt: "Suboperadores" },
    "Data deletion": { es: "Eliminación de datos", pt: "Exclusão de dados" },
    "Google Ads AI agent": { es: "agente de IA para Google Ads", pt: "agente de IA para Google Ads" },
    "Meta Ads AI agent": { es: "agente de IA para Meta Ads", pt: "agente de IA para Meta Ads" },
    "€350 a month for one business. Agency pricing is available on request. Our":
      {
        es: "€350 al mes para un negocio. El precio para agencias se da bajo petición. Nuestro",
        pt: "€350 por mês para um negócio. O preço para agências é feito sob consulta. Nosso",
      },
    "builds and optimizes campaigns with your approval.": {
      es: "crea y optimiza campañas con tu aprobación.",
      pt: "cria e otimiza campanhas com sua aprovação.",
    },
    "Pricing: AI Ads Agents from €350/mo, No Contract | ElevAgents": {
      es: "Precios: agentes de IA para anuncios desde 350 €/mes, sin permanencia | ElevAgents",
      pt: "Preços: agentes de IA para anúncios a partir de €350/mês, sem fidelização | ElevAgents",
    },
    "Simple pricing for AI agents that run your Google Ads and Meta Ads. From €350/mo, live in about an hour, with your approval or on autopilot.":
      {
        es: "Precios sencillos para agentes de IA que gestionan Google Ads y Meta Ads. Desde 350 €/mes, listos en aproximadamente una hora, con tu aprobación o en piloto automático.",
        pt: "Preços simples para agentes de IA que gerenciam Google Ads e Meta Ads. A partir de €350/mês, prontos em cerca de uma hora, com sua aprovação ou no piloto automático.",
      },
    '<p class="calendar-first">JavaScript is required to save your details. Please use the calendar link above.</p>': {
      es: '<p class="calendar-first">Se necesita JavaScript para guardar tus datos. Por favor, usa el enlace del calendario de arriba.</p>',
      pt: '<p class="calendar-first">O JavaScript é necessário para salvar seus dados. Por favor, use o link do calendário acima.</p>',
    },
    "A dedicated specialist alongside your AI agents": {
      es: "Un especialista dedicado junto a tus agentes de IA",
      pt: "Um especialista dedicado ao lado dos seus agentes de IA",
    },
    "Book a demo or message us and we'll set up the account structure and approvals around your business or agency.": {
      es: "Reserva una demo o escríbenos y configuraremos la estructura de cuentas y aprobaciones adaptada a tu empresa o agencia.",
      pt: "Agende uma demonstração ou envie uma mensagem e configuraremos a estrutura de contas e aprovações para a sua empresa ou agência.",
    },
    "Both plans include Google and Meta Ads management, campaign builds and ongoing optimization, performance reporting, approval controls and 24/7 support.":
      {
        es: "Ambos planes incluyen gestión de Google y Meta Ads, creación de campañas y optimización continua, informes de rendimiento, controles de aprobación y soporte 24/7.",
        pt: "Ambos os planos incluem gestão de Google e Meta Ads, criação de campanhas e otimização contínua, relatórios de desempenho, controles de aprovação e suporte 24/7.",
      },
    "Businesses and every agency client account get the full management service.": {
      es: "Tanto las empresas como cada cuenta de cliente de agencia disponen del servicio de gestión completo.",
      pt: "Tanto empresas quanto cada conta de cliente de agência contam com o serviço de gestão completo.",
    },
    "Choose your plan, or talk to us first.": {
      es: "Elige tu plan o habla primero con nosotros.",
      pt: "Escolha seu plano ou fale com a gente primeiro.",
    },
    "Clear answers before you choose your plan.": {
      es: "Respuestas claras antes de elegir tu plan.",
      pt: "Respostas claras antes de escolher seu plano.",
    },
    "Cookie settings": { es: "Configuración de cookies", pt: "Configurações de cookies" },
    "Custom guardrails, approvals and reporting": {
      es: "Guardrails, aprobaciones e informes personalizados",
      pt: "Guardrails, aprovações e relatórios personalizados",
    },
    "Do Not Sell or Share My Personal Information": {
      es: "No vender ni compartir mi información personal",
      pt: "Não venda nem compartilhe minhas informações pessoais",
    },
    "For companies investing more than €5,000 a month in Google and Meta Ads. We coordinate campaigns across teams, markets and approval workflows, with a setup and price built around your account.":
      {
        es: "Para empresas que invierten más de €5,000 al mes en Google y Meta Ads. Coordinamos campañas entre equipos, mercados y flujos de aprobación, con una configuración y precio adaptados a tu cuenta.",
        pt: "Para empresas que investem mais de €5,000 por mês em Google e Meta Ads. Coordenamos campanhas entre equipes, mercados e fluxos de aprovação, com uma configuração e preço adaptados à sua conta.",
      },
    "Included in both plans": { es: "Incluido en ambos planes", pt: "Incluído em ambos os planos" },
    "Multi-market and multi-account structure": {
      es: "Estructura multimercado y multicuenta",
      pt: "Estrutura multimercado e multicontas",
    },
    "Not sure which plan?": {
      es: "¿No estás seguro de qué plan elegir?",
      pt: "Não tem certeza de qual plano escolher?",
    },
    "See Enterprise →": { es: "Ver Enterprise →", pt: "Ver Enterprise →" },
    "Spending more than €5,000 a month on ads?": {
      es: "¿Inviertes más de €5,000 al mes en anuncios?",
      pt: "Investe mais de €5,000 por mês em anúncios?",
    },
    "Spending over €5,000 a month on ads? Leave your details and pick a time with the founding team.": {
      es: "¿Inviertes más de €5,000 al mes en anuncios? Deja tus datos y reserva una reunión con el equipo fundador.",
      pt: "Investe mais de €5,000 por mês em anúncios? Deixe seus dados e escolha um horário com a equipe fundadora.",
    },
    "The same service on both plans.": {
      es: "El mismo servicio en ambos planes.",
      pt: "O mesmo serviço em ambos os planos.",
    },
    "View the plans": { es: "Ver los planes", pt: "Ver os planos" },
    "We'll help you choose.": { es: "Te ayudamos a elegir.", pt: "Ajudamos você a escolher." },
    "What is included?": { es: "¿Qué incluye?", pt: "O que está incluído?" },
    "Yes. Agency pricing is available on request. Request a tailored quote.":
      {
        es: "Sí. El precio para agencias se da bajo petición. Solicita una propuesta a medida.",
        pt: "Sim. O preço para agências é feito sob consulta. Solicite uma proposta personalizada.",
      },
    "You move to our Enterprise plan, with a setup and price built around your account.": {
      es: "Pasas a nuestro plan Enterprise, con una configuración y precio adaptados a tu cuenta.",
      pt: "Você migra para o nosso plano Enterprise, com uma configuração e preço adaptados à sua conta.",
    },
    "monthly ad spend": { es: "gasto mensual en publicidad", pt: "investimento mensal em anúncios" },
    "A price that stays simple.": { es: "Un precio que se mantiene simple.", pt: "Um preço que continua simples." },
    "€350 a month for one business. Agency pricing is available on request.":
      {
        es: "€350 al mes para un negocio. El precio para agencias se da bajo petición.",
        pt: "€350 por mês para um negócio. O preço para agências é feito sob consulta.",
      },
    "One business": { es: "Un negocio", pt: "Um negócio" },
    "For a single business and its ad accounts.": {
      es: "Para un solo negocio y sus cuentas de anuncios.",
      pt: "Para un único negocio e suas contas de anuncios.",
    },
    "Choose business plan": { es: "Elegir plan para negocio", pt: "Escolher plano para negócio" },
    "On request": { es: "Bajo petición", pt: "Bajo petición" },
    "Request pricing": { es: "Solicitar precio", pt: "Solicitar preço" },
    "The business plan is billed monthly. Agency pricing is available on request. VAT and advertising spend are not included.":
      {
        es: "Ambos los planes se facturan mensualmente. El precio para agencias se da bajo petición. El IVA y la inversión publicitaria no están incluidos.",
        pt: "Ambos os planos são cobrados mensalmente. O preço para agências é feito sob consulta. IVA e investimento em anúncios não estão incluídos.",
      },
    "A business pays €350 a month. Agency pricing is available on request.":
      {
        es: "Un negocio paga €350 al mes. El precio para agencias se da bajo petición.",
        pt: "Um negócio paga €350 por mês. O preço para agências é feito sob consulta.",
      },
    "Choose this plan": { es: "Elegir este plan", pt: "Escolher este plano" },
    "tailored to your agency": {
      es: "tú eliges cuántos, IVA no incluido",
      pt: "você escolhe quantos, IVA não incluído",
    },
    "One clear price for every business.": {
      es: "Un precio claro para cada negocio.",
      pt: "Um preço claro para cada negócio.",
    },
    "€350 a month to manage one business. Agency pricing is available on request.": {
      es: "€350 al mes para gestionar un negocio. El precio para agencias se da bajo petición.",
      pt: "€350 por mês para gerenciar un negocio. O preço para agências é feito sob consulta.",
    },
    "Yes. Agency pricing is available on request. Request a tailored quote.": {
      es: "Sí. El precio para agencias se da bajo petición. Solicita una propuesta a medida.",
      pt: "Sim. O preço para agências é feito sob consulta. Solicite uma proposta personalizada.",
    },
    "One business: €350/mo": { es: "Un negocio: €350/mes", pt: "Um negócio: €350/mês" },
    "· Agencies: pricing on request": {
      es: "· Agencias: precio bajo petición",
      pt: "· Agências: preço sob consulta",
    },
    "Agency pricing on request · VAT not included": {
      es: "Agencias: precio bajo petición · IVA no incluido",
      pt: "Agências: preço sob consulta · IVA não incluído",
    },
    "How it works": { es: "Cómo funciona", pt: "Como funciona" },
    "Google Ads agent": { es: "Agente de Google Ads", pt: "Agente de Google Ads" },
    "Meta Ads agent": { es: "Agente de Meta Ads", pt: "Agente de Meta Ads" },
    About: { es: "Nosotros", pt: "Sobre nós" },
    "Cookie policy": { es: "Política de cookies", pt: "Política de cookies" },
    "The crew": { es: "El equipo", pt: "A tripulação" },
    Pricing: { es: "Precios", pt: "Preços" },
    FAQ: { es: "Preguntas", pt: "Perguntas" },
    "Start today": { es: "Empieza hoy", pt: "Comece hoje" },
    "€1,000": { es: "€1.000", pt: "€1.000" },
    "management fee per month, VAT not included": {
      es: "tarifa de gestión al mes, IVA no incluido",
      pt: "tarifa de gestão por mês, IVA não incluído",
    },
    "Google and Meta Ads management": { es: "Gestión de Google Ads y Meta Ads", pt: "Gestão de Google Ads e Meta Ads" },
    "Google Ads and Meta Ads management": {
      es: "Gestión de Google Ads y Meta Ads",
      pt: "Gestão de Google Ads e Meta Ads",
    },
    "Campaign builds and optimization": {
      es: "Creación y optimización de campañas",
      pt: "Criação e otimização de campanhas",
    },
    "Reporting and approval controls": {
      es: "Informes y controles de aprobación",
      pt: "Relatórios e controles de aprovação",
    },
    "Choose this tier": { es: "Elegir este nivel", pt: "Escolher este nível" },
    "A tailored setup for higher monthly investment.": {
      es: "Una configuración a medida para una inversión mensual mayor.",
      pt: "Uma configuração personalizada para um investimento mensal maior.",
    },
    "Contact us for pricing": { es: "Contáctanos para conocer el precio", pt: "Fale conosco para saber o preço" },
    "Scope matched to your investment": {
      es: "Alcance adaptado a tu inversión",
      pt: "Escopo ajustado ao seu investimento",
    },
    "Clear account structure and guardrails": {
      es: "Estructura de cuenta y límites claros",
      pt: "Estrutura de contas e limites claros",
    },
    "Contact us": { es: "Contáctanos", pt: "Fale conosco" },
    "Agency solution": { es: "Solución para agencias", pt: "Solução para agências" },
    "For agencies managing multiple client accounts.": {
      es: "Para agencias que gestionan varias cuentas de clientes.",
      pt: "Para agências que gerenciam várias contas de clientes.",
    },
    "Multiple client accounts": { es: "Varias cuentas de clientes", pt: "Várias contas de clientes" },
    "A structure built around your agency": {
      es: "Una estructura diseñada para tu agencia",
      pt: "Uma estrutura criada para sua agência",
    },
    "How is my monthly fee calculated?": {
      es: "¿Cómo se calcula mi tarifa mensual?",
      pt: "Como é calculada minha tarifa mensal?",
    },
    "Do you offer pricing for agencies?": {
      es: "¿Ofrecéis precios para agencias?",
      pt: "Vocês oferecem preços para agências?",
    },
    "Yes. If your agency manages multiple client accounts, contact us and we will define the right account structure and pricing with you.":
      {
        es: "Sí. Si tu agencia gestiona varias cuentas de clientes, contáctanos y definiremos contigo la estructura de cuentas y el precio adecuados.",
        pt: "Sim. Se sua agência gerencia várias contas de clientes, fale conosco e definiremos juntos a estrutura de contas e o preço adequados.",
      },
    "Fees start at €350/mo.": { es: "Tarifas desde €350/mes.", pt: "Tarifas a partir de €350/mês." },
    "One service.": { es: "Un servicio.", pt: "Um serviço." },
    "A fee that scales.": { es: "Una tarifa que se adapta.", pt: "Uma tarifa que acompanha seu crescimento." },
    "Monthly management fee": { es: "Tarifa mensual de gestión", pt: "Tarifa mensal de gestão" },
    "Ad investment is paid separately": {
      es: "La inversión publicitaria se paga por separado",
      pt: "O investimento em anúncios é pago separadamente",
    },
    "Performance reporting": { es: "Informes de rendimiento", pt: "Relatórios de desempenho" },
    "Approval controls for major changes": {
      es: "Controles de aprobación para cambios importantes",
      pt: "Controles de aprovação para mudanças importantes",
    },
    "Tailored to your account": { es: "Adaptado a tu cuenta", pt: "Adaptado à sua conta" },
    "For agencies managing multiple client advertising accounts.": {
      es: "Para agencias que gestionan varias cuentas publicitarias de clientes.",
      pt: "Para agências que gerenciam várias contas de anúncios de clientes.",
    },
    "Built around your agency": { es: "Diseñado para tu agencia", pt: "Criado para sua agência" },
    "One service at every fixed tier.": {
      es: "Un servicio en cada nivel de tarifa fija.",
      pt: "Um serviço em todos os níveis de tarifa fixa.",
    },
    "Included at every fixed tier": { es: "Incluido en cada nivel fijo", pt: "Incluído em todos os níveis fixos" },
    "Campaign builds and ongoing optimization": {
      es: "Creación y optimización continua de campañas",
      pt: "Criação e otimização contínua de campanhas",
    },
    "Custom solutions": { es: "Soluciones personalizadas", pt: "Soluções personalizadas" },
    "Higher investment.": { es: "Mayor inversión.", pt: "Maior investimento." },
    "The right setup.": { es: "La configuración adecuada.", pt: "A configuração certa." },
    "Account and team structure matched to your operation.": {
      es: "Estructura de cuentas y equipo adaptada a tu operación.",
      pt: "Estrutura de contas e equipe ajustada à sua operação.",
    },
    "Approval workflows and guardrails tailored to your needs.": {
      es: "Flujos de aprobación y límites adaptados a tus necesidades.",
      pt: "Fluxos de aprovação e limites adaptados às suas necessidades.",
    },
    "One clear proposal before you commit.": {
      es: "Una propuesta clara antes de comprometerte.",
      pt: "Uma proposta clara antes de você se comprometer.",
    },
    "Clear answers before you choose your investment range.": {
      es: "Respuestas claras antes de elegir tu rango de inversión.",
      pt: "Respostas claras antes de escolher sua faixa de investimento.",
    },
    "What is included in every fixed tier?": {
      es: "¿Qué incluye cada nivel de tarifa fija?",
      pt: "O que está incluído em cada nível de tarifa fixa?",
    },
    "Every fixed tier includes Google and Meta Ads management, campaign builds and ongoing optimization, performance reporting, approval controls and 24/7 support.":
      {
        es: "Cada nivel fijo incluye gestión de Google Ads y Meta Ads, creación y optimización continua de campañas, informes de rendimiento, controles de aprobación y soporte 24/7.",
        pt: "Todos os níveis fixos incluem gestão de Google Ads e Meta Ads, criação e otimização contínua de campanhas, relatórios de desempenho, controles de aprovação e suporte 24/7.",
      },
    "Contact us for a tailored service scope, account structure and price matched to your investment.": {
      es: "Contáctanos para definir un alcance de servicio, una estructura de cuentas y un precio adaptados a tu inversión.",
      pt: "Fale conosco para definir um escopo de serviço, uma estrutura de contas e um preço ajustados ao seu investimento.",
    },
    "No. Your media budget is paid directly to Google, Meta or the relevant advertising platform and remains in your own accounts. Elevate's monthly management fee covers the services listed above.":
      {
        es: "No. Tu presupuesto de medios se paga directamente a Google, Meta o la plataforma publicitaria correspondiente y permanece en tus cuentas. La tarifa mensual de gestión de Elevate cubre los servicios indicados arriba.",
        pt: "Não. Seu orçamento de mídia é pago diretamente ao Google, à Meta ou à plataforma de anúncios correspondente e permanece nas suas contas. A tarifa mensal de gestão da Elevate cobre os serviços listados acima.",
      },
    "View the pricing tiers": { es: "Ver los niveles de precios", pt: "Ver os níveis de preços" },
    Basic: { es: "Básico", pt: "Básico" },
    Professional: { es: "Profesional", pt: "Profissional" },
    Managed: { es: "Gestionado", pt: "Gerenciado" },
    "Essential analytics and automation for one advertising account.": {
      es: "Analítica esencial y automatización para una cuenta publicitaria.",
      pt: "Análises essenciais e automação para uma conta de anúncios.",
    },
    "Deeper intelligence and automation across as many as five accounts.": {
      es: "Inteligencia más profunda y automatización en hasta cinco cuentas.",
      pt: "Inteligência mais profunda e automação em até cinco contas.",
    },
    "Full-service account management with a dedicated expert available 24/7.": {
      es: "Gestión integral de cuentas con un experto dedicado disponible 24/7.",
      pt: "Gestão completa de contas com um especialista dedicado disponível 24/7.",
    },
    "A tailored operating model for larger teams, brands and markets.": {
      es: "Un modelo operativo a medida para equipos, marcas y mercados más grandes.",
      pt: "Um modelo operacional personalizado para equipes, marcas e mercados maiores.",
    },
    "Tag, pixel and conversion tracking setup": {
      es: "Configuración de etiquetas, píxeles y seguimiento de conversiones",
      pt: "Configuração de tags, pixels e acompanhamento de conversões",
    },
    "Attribution setup and ongoing management": {
      es: "Configuración y gestión continua de la atribución",
      pt: "Configuração e gestão contínua da atribuição",
    },
    "A dedicated account manager, available 24/7": {
      es: "Un gestor de cuenta dedicado, disponible 24/7",
      pt: "Um gerente de conta dedicado, disponível 24/7",
    },
    "Calls for best practices, strategy and marketing support": {
      es: "Llamadas sobre buenas prácticas, estrategia y apoyo de marketing",
      pt: "Chamadas sobre boas práticas, estratégia e suporte de marketing",
    },
    "Choose Hands Off": { es: "Elegir Hands Off", pt: "Escolher Hands Off" },
    "Everything in Hands Off, plus": { es: "Todo lo de Hands Off, más", pt: "Tudo do Hands Off, mais" },
    "Basic, Professional and Hands Off are billed monthly. Enterprise pricing is tailored to the agreed service scope. VAT and advertising spend are not included.":
      {
        es: "Básico, Profesional y Hands Off se facturan mensualmente. El precio de Empresas se adapta al alcance acordado. El IVA y la inversión publicitaria no están incluidos.",
        pt: "Básico, Profissional e Hands Off são cobrados mensalmente. O preço de Empresas é adaptado ao escopo acordado. IVA e investimento em anúncios não estão incluídos.",
      },
    "Dedicated 24/7 account manager": { es: "Gestor de cuenta dedicado 24/7", pt: "Gerente de conta dedicado 24/7" },
    "Attribution management": { es: "Gestión de la atribución", pt: "Gestão de atribuição" },
    "Strategy and best-practice calls": {
      es: "Llamadas de estrategia y buenas prácticas",
      pt: "Chamadas de estratégia e boas práticas",
    },
    "Dedicated 24/7": { es: "Dedicado 24/7", pt: "Dedicado 24/7" },
    "Included with Hands Off": { es: "Incluido con Hands Off", pt: "Incluído no Hands Off" },
    "A dedicated expert.": { es: "Un experto dedicado.", pt: "Um especialista dedicado." },
    "Hands Off pairs Elevate with a dedicated account manager who is available 24/7 and takes responsibility for tracking, attribution and the day-to-day work in your advertising accounts.":
      {
        es: "Hands Off combina Elevate con un gestor de cuenta dedicado, disponible 24/7, que se responsabiliza del seguimiento, la atribución y el trabajo diario en tus cuentas publicitarias.",
        pt: "O Hands Off combina a Elevate com um gerente de conta dedicado, disponível 24/7, que assume o acompanhamento, a atribuição e o trabalho diário nas suas contas de anúncios.",
      },
    "We implement and maintain your tags, pixels and conversion tracking.": {
      es: "Implementamos y mantenemos tus etiquetas, píxeles y seguimiento de conversiones.",
      pt: "Implementamos e mantemos suas tags, pixels e acompanhamento de conversões.",
    },
    "We manage attribution so performance is measured against the right outcomes.": {
      es: "Gestionamos la atribución para que el rendimiento se mida según los resultados correctos.",
      pt: "Gerenciamos a atribuição para que o desempenho seja medido pelos resultados certos.",
    },
    "Your account manager can join calls to explain best practices, review strategy or help with wider marketing decisions.":
      {
        es: "Tu gestor de cuenta puede participar en llamadas para explicar buenas prácticas, revisar la estrategia o ayudar con decisiones de marketing más amplias.",
        pt: "Seu gerente de conta pode participar de chamadas para explicar boas práticas, revisar a estratégia ou ajudar em decisões mais amplas de marketing.",
      },
    "What is included with Hands Off?": { es: "¿Qué incluye Hands Off?", pt: "O que está incluído no Hands Off?" },
    "Everything in Basic and Professional, plus tag and pixel setup, ongoing attribution management, full day-to-day account management and a dedicated account manager available 24/7. They can also join calls to explain best practices, review marketing strategy or help with other marketing questions.":
      {
        es: "Todo lo de Básico y Profesional, además de configuración de etiquetas y píxeles, gestión continua de la atribución, gestión diaria completa de las cuentas y un gestor de cuenta dedicado disponible 24/7. También puede participar en llamadas para explicar buenas prácticas, revisar la estrategia de marketing o ayudar con otras consultas de marketing.",
        pt: "Tudo do Básico e do Profissional, além de configuração de tags e pixels, gestão contínua de atribuição, gestão diária completa das contas e um gerente de conta dedicado disponível 24/7. Ele também pode participar de chamadas para explicar boas práticas, revisar a estratégia de marketing ou ajudar com outras questões de marketing.",
      },
    "Why is Enterprise custom priced?": {
      es: "¿Por qué Empresas tiene un precio a medida?",
      pt: "Por que Empresas tem preço personalizado?",
    },
    "Enterprise scope depends on your number of accounts, brands, markets, approval workflows and rollout needs. We agree the operating model with you first, then provide a clear price.":
      {
        es: "El alcance de Empresas depende del número de cuentas, marcas, mercados, flujos de aprobación y necesidades de despliegue. Primero acordamos contigo el modelo operativo y después proporcionamos un precio claro.",
        pt: "O escopo de Empresas depende do número de contas, marcas, mercados, fluxos de aprovação e necessidades de implementação. Primeiro alinhamos o modelo operacional com você e depois apresentamos um preço claro.",
      },
    "Start smart.": { es: "Empieza con inteligencia.", pt: "Comece com inteligência." },
    "Scale your way.": { es: "Escala a tu manera.", pt: "Escale do seu jeito." },
    "Start with unlimited analytics and one automated ad account, scale to deeper intelligence across five accounts, or add an experienced marketer to run it with you.":
      {
        es: "Empieza con analítica ilimitada y una cuenta publicitaria automatizada, escala a una inteligencia más profunda en cinco cuentas o añade un profesional de marketing con experiencia para gestionarlo contigo.",
        pt: "Comece com análises ilimitadas e uma conta de anúncios automatizada, avance para inteligência mais profunda em cinco contas ou adicione um profissional de marketing experiente para gerenciar tudo com você.",
      },
    "Monthly pricing": { es: "Precios mensuales", pt: "Preços mensais" },
    "All prices exclude VAT": { es: "Todos los precios excluyen el IVA", pt: "Todos os preços não incluem IVA" },
    "Your ad spend stays in your accounts": {
      es: "Tu inversión publicitaria permanece en tus cuentas",
      pt: "Seu investimento em anúncios permanece nas suas contas",
    },
    "Elevate pricing plans": { es: "Planes y precios de Elevate", pt: "Planos e preços da Elevate" },
    "/month": { es: "/mes", pt: "/mês" },
    "For businesses ready to automate every campaign in one advertising account.": {
      es: "Para negocios listos para automatizar todas las campañas de una cuenta publicitaria.",
      pt: "Para empresas prontas para automatizar todas as campanhas de uma conta de anúncios.",
    },
    "Unlimited core analytics": { es: "Analítica principal ilimitada", pt: "Análises principais ilimitadas" },
    "Automation for 1 ad account": {
      es: "Automatización para 1 cuenta publicitaria",
      pt: "Automação para 1 conta de anúncios",
    },
    "All campaigns in that account": { es: "Todas las campañas de esa cuenta", pt: "Todas as campanhas dessa conta" },
    "24/7 support": { es: "Soporte 24/7", pt: "Suporte 24/7" },
    "Start with Basic": { es: "Empezar con Básico", pt: "Começar com Básico" },
    "Start with the plan that fits.": {
      es: "Empieza con el plan que encaja contigo.",
      pt: "Comece com o plano que combina com você.",
    },
    "Automate one ad account with Basic or scale to five accounts and deeper intelligence with Professional.": {
      es: "Automatiza una cuenta publicitaria con Básico o escala a cinco cuentas y una inteligencia más profunda con Profesional.",
      pt: "Automatize uma conta de anúncios com o Básico ou avance para cinco contas e inteligência mais profunda com o Profissional.",
    },
    "Every campaign in that account": { es: "Todas las campañas de esa cuenta", pt: "Todas as campanhas dessa conta" },
    "Explore Basic": { es: "Explorar Básico", pt: "Explorar Básico" },
    "Everything in Basic": { es: "Todo lo de Básico", pt: "Tudo do Básico" },
    "Everything in Professional": { es: "Todo lo de Profesional", pt: "Tudo do Profissional" },
    "Tag, pixel and attribution setup": {
      es: "Configuración de etiquetas, píxeles y atribución",
      pt: "Configuração de tags, pixels e atribuição",
    },
    "Dedicated account manager, available 24/7": {
      es: "Gestor de cuenta dedicado, disponible 24/7",
      pt: "Gerente de conta dedicado, disponível 24/7",
    },
    "Everything in Hands Off": { es: "Todo lo de Hands Off", pt: "Tudo do Hands Off" },
    "Tailored pricing": { es: "Precio a medida", pt: "Preço personalizado" },
    "In-depth, competitor and industry analysis": {
      es: "Análisis profundo, de competencia y del sector",
      pt: "Análise aprofundada, de concorrentes e do setor",
    },
    "Explore Professional": { es: "Explorar Profesional", pt: "Explorar Profissional" },
    "The Basic plan includes unlimited core analytics and automation across every campaign in one connected ad account, plus 24/7 support. VAT is not included.":
      {
        es: "El plan Básico incluye analítica principal ilimitada y automatización de todas las campañas de una cuenta publicitaria conectada, además de soporte 24/7. El IVA no está incluido.",
        pt: "O plano Básico inclui análises principais ilimitadas e automação de todas as campanhas em uma conta de anúncios conectada, além de suporte 24/7. O IVA não está incluído.",
      },
    "Plans start at €350/mo.": { es: "Planes desde €350/mes.", pt: "Planos a partir de €350/mês." },
    "Basic €350/mo": { es: "Básico €350/mes", pt: "Básico €350/mês" },
    "Automate one ad account with Basic, scale to five with Professional, or let our team run the work with Hands Off.":
      {
        es: "Automatiza una cuenta publicitaria con Básico, escala a cinco con Profesional o deja que nuestro equipo se encargue del trabajo con Hands Off.",
        pt: "Automatize uma conta de anúncios com o Básico, avance para cinco com o Profissional ou deixe nossa equipe cuidar do trabalho com o Hands Off.",
      },
    "Need hands-off management?": {
      es: "¿Necesitas una gestión sin esfuerzo?",
      pt: "Precisa de uma gestão sem esforço?",
    },
    "Hands Off adds tracking setup, attribution management, full account management and a dedicated expert for €1,200/month.":
      {
        es: "Hands Off añade configuración de seguimiento, gestión de la atribución, gestión completa de cuentas y un experto dedicado por €1.200/mes.",
        pt: "O Hands Off adiciona configuração de acompanhamento, gestão de atribuição, gestão completa de contas e um especialista dedicado por €1.200/mês.",
      },
    "Explore Hands Off": { es: "Explorar Hands Off", pt: "Explorar Hands Off" },
    "Hands Off is €1,200/mo · VAT not included": {
      es: "Hands Off cuesta €1.200/mes · IVA no incluido",
      pt: "Hands Off custa €1.200/mês · IVA não incluído",
    },
    "For growing teams that need deeper intelligence across several ad accounts.": {
      es: "Para equipos en crecimiento que necesitan información más profunda en varias cuentas publicitarias.",
      pt: "Para equipes em crescimento que precisam de inteligência mais profunda em várias contas de anúncios.",
    },
    "Everything in Basic, plus": { es: "Todo lo de Básico, más", pt: "Tudo do Básico, mais" },
    "In-depth performance analysis": {
      es: "Análisis de rendimiento en profundidad",
      pt: "Análise aprofundada de desempenho",
    },
    "Competitor and industry analysis": {
      es: "Análisis de la competencia y del sector",
      pt: "Análise de concorrentes e do setor",
    },
    "Tailored recommendations": { es: "Recomendaciones personalizadas", pt: "Recomendações personalizadas" },
    "Automation for up to 5 ad accounts": {
      es: "Automatización para hasta 5 cuentas publicitarias",
      pt: "Automação para até 5 contas de anúncios",
    },
    "Choose Professional": { es: "Elegir Profesional", pt: "Escolher Profissional" },
    Custom: { es: "A medida", pt: "Personalizado" },
    "For businesses that want platform speed with a qualified marketer in the loop.": {
      es: "Para negocios que quieren la velocidad de la plataforma con un profesional de marketing cualificado al mando.",
      pt: "Para empresas que querem a velocidade da plataforma com um profissional de marketing qualificado no processo.",
    },
    "Everything in Professional, plus": { es: "Todo lo de Profesional, más", pt: "Tudo do Profissional, mais" },
    "A dedicated marketing professional": {
      es: "Un profesional de marketing dedicado",
      pt: "Um profissional de marketing dedicado",
    },
    "A specialist trained on Elevate": {
      es: "Un especialista formado en Elevate",
      pt: "Um especialista treinado na Elevate",
    },
    "Tag and conversion tracking setup": {
      es: "Configuración de etiquetas y seguimiento de conversiones",
      pt: "Configuração de tags e acompanhamento de conversões",
    },
    "Full day-to-day account management": {
      es: "Gestión diaria completa de las cuentas",
      pt: "Gestão diária completa das contas",
    },
    "Talk to us": { es: "Habla con nosotros", pt: "Fale conosco" },
    "For multi-brand and multi-market teams that need a tailored operating model.": {
      es: "Para equipos multimarca y multimercado que necesitan un modelo operativo a medida.",
      pt: "Para equipes multimarcas e multimercados que precisam de um modelo operacional personalizado.",
    },
    "Everything in Managed, plus": { es: "Todo lo de Gestionado, más", pt: "Tudo do Gerenciado, mais" },
    "Custom account and team structure": {
      es: "Estructura personalizada de cuentas y equipo",
      pt: "Estrutura personalizada de contas e equipe",
    },
    "Tailored approval workflows and guardrails": {
      es: "Flujos de aprobación y límites personalizados",
      pt: "Fluxos de aprovação e limites personalizados",
    },
    "Multi-market onboarding and rollout": {
      es: "Incorporación y despliegue en varios mercados",
      pt: "Onboarding e implementação em vários mercados",
    },
    "A service scope built around your team": {
      es: "Un alcance de servicio diseñado en torno a tu equipo",
      pt: "Um escopo de serviço criado em torno da sua equipe",
    },
    "Contact enterprise": { es: "Contactar con empresas", pt: "Falar com empresas" },
    "Basic and Professional are billed monthly. Managed and Enterprise pricing is tailored to the agreed service scope. VAT and advertising spend are not included.":
      {
        es: "Básico y Profesional se facturan mensualmente. El precio de Gestionado y Empresas se adapta al alcance acordado. El IVA y la inversión publicitaria no están incluidos.",
        pt: "Básico e Profissional são cobrados mensalmente. Os preços de Gerenciado e Empresas são adaptados ao escopo acordado. IVA e investimento em anúncios não estão incluídos.",
      },
    "Compare plans": { es: "Comparar planes", pt: "Comparar planos" },
    "The right level of help, at a glance.": {
      es: "El nivel de ayuda adecuado, de un vistazo.",
      pt: "O nível certo de ajuda, em um só olhar.",
    },
    "Every tier builds on the one before it, so you can add accounts, intelligence and human expertise when you need them.":
      {
        es: "Cada nivel amplía el anterior para que puedas añadir cuentas, inteligencia y experiencia humana cuando lo necesites.",
        pt: "Cada nível amplia o anterior, para você adicionar contas, inteligência e experiência humana quando precisar.",
      },
    "Swipe to compare all plans": {
      es: "Desliza para comparar todos los planes",
      pt: "Deslize para comparar todos os planos",
    },
    Features: { es: "Funciones", pt: "Recursos" },
    "Platform and automation": { es: "Plataforma y automatización", pt: "Plataforma e automação" },
    "Core analytics": { es: "Analítica principal", pt: "Análises principais" },
    Unlimited: { es: "Ilimitado", pt: "Ilimitado" },
    "Automated ad accounts": { es: "Cuentas publicitarias automatizadas", pt: "Contas de anúncios automatizadas" },
    "Up to 5": { es: "Hasta 5", pt: "Até 5" },
    "Based on scope": { es: "Según el alcance", pt: "Conforme o escopo" },
    "All campaigns in connected accounts": {
      es: "Todas las campañas de las cuentas conectadas",
      pt: "Todas as campanhas das contas conectadas",
    },
    Intelligence: { es: "Inteligencia", pt: "Inteligência" },
    "People and service": { es: "Personas y servicio", pt: "Pessoas e serviço" },
    "Dedicated marketing professional": {
      es: "Profesional de marketing dedicado",
      pt: "Profissional de marketing dedicado",
    },
    Included: { es: "Incluido", pt: "Incluído" },
    "Not included": { es: "No incluido", pt: "Não incluído" },
    "Full account management": { es: "Gestión completa de cuentas", pt: "Gestão completa de contas" },
    "Custom structure, workflows and rollout": {
      es: "Estructura, flujos y despliegue personalizados",
      pt: "Estrutura, fluxos e implementação personalizados",
    },
    Support: { es: "Soporte", pt: "Suporte" },
    Tailored: { es: "A medida", pt: "Personalizado" },
    "Managed by experts": { es: "Gestionado por expertos", pt: "Gerenciado por especialistas" },
    "AI speed.": { es: "Velocidad de IA.", pt: "Velocidade da IA." },
    "Human judgment.": { es: "Criterio humano.", pt: "Julgamento humano." },
    "The Managed plan pairs Elevate with a qualified marketing professional who knows the platform and takes responsibility for the day-to-day work in your accounts.":
      {
        es: "El plan Gestionado combina Elevate con un profesional de marketing cualificado que conoce la plataforma y se responsabiliza del trabajo diario en tus cuentas.",
        pt: "O plano Gerenciado combina a Elevate com um profissional de marketing qualificado que conhece a plataforma e assume o trabalho diário nas suas contas.",
      },
    "Your dedicated marketer works directly inside Elevate.": {
      es: "Tu profesional de marketing dedicado trabaja directamente en Elevate.",
      pt: "Seu profissional de marketing dedicado trabalha diretamente na Elevate.",
    },
    "We handle the tag and conversion tracking setup.": {
      es: "Nos encargamos de configurar las etiquetas y el seguimiento de conversiones.",
      pt: "Nós cuidamos da configuração de tags e do acompanhamento de conversões.",
    },
    "Your campaigns are monitored, managed and improved for you.": {
      es: "Supervisamos, gestionamos y mejoramos tus campañas por ti.",
      pt: "Suas campanhas são monitoradas, gerenciadas e aprimoradas para você.",
    },
    "Clear answers before you choose a plan.": {
      es: "Respuestas claras antes de elegir un plan.",
      pt: "Respostas claras antes de escolher um plano.",
    },
    "What is included in Basic?": { es: "¿Qué incluye Básico?", pt: "O que está incluído no Básico?" },
    "Basic gives you unlimited core analytics and automation across every campaign in one connected advertising account, plus 24/7 support.":
      {
        es: "Básico incluye analítica principal ilimitada y automatización de todas las campañas de una cuenta publicitaria conectada, además de soporte 24/7.",
        pt: "O Básico inclui análises principais ilimitadas e automação de todas as campanhas em uma conta de anúncios conectada, além de suporte 24/7.",
      },
    "What changes with Professional?": { es: "¿Qué cambia con Profesional?", pt: "O que muda no Profissional?" },
    "Professional expands automation to as many as five ad accounts and adds in-depth performance analysis, competitor and industry analysis, and tailored recommendations.":
      {
        es: "Profesional amplía la automatización hasta cinco cuentas publicitarias y añade análisis de rendimiento en profundidad, análisis de competencia y sector, y recomendaciones personalizadas.",
        pt: "O Profissional amplia a automação para até cinco contas de anúncios e adiciona análise aprofundada de desempenho, análise de concorrentes e do setor e recomendações personalizadas.",
      },
    "Who manages my accounts on the Managed plan?": {
      es: "¿Quién gestiona mis cuentas en el plan Gestionado?",
      pt: "Quem gerencia minhas contas no plano Gerenciado?",
    },
    "A qualified marketing professional trained to work with Elevate. They oversee the platform, set up tags and conversion tracking, and manage your advertising accounts day to day.":
      {
        es: "Un profesional de marketing cualificado y formado para trabajar con Elevate. Supervisa la plataforma, configura las etiquetas y el seguimiento de conversiones y gestiona tus cuentas publicitarias día a día.",
        pt: "Um profissional de marketing qualificado e treinado para trabalhar com a Elevate. Ele supervisiona a plataforma, configura tags e acompanhamento de conversões e gerencia suas contas de anúncios diariamente.",
      },
    "Why are Managed and Enterprise custom priced?": {
      es: "¿Por qué Gestionado y Empresas tienen un precio a medida?",
      pt: "Por que Gerenciado e Empresas têm preços personalizados?",
    },
    "The workload depends on your number of accounts, markets, setup and management needs. We agree the service scope with you first, then provide a clear monthly price.":
      {
        es: "La carga de trabajo depende del número de cuentas, mercados, configuración y necesidades de gestión. Primero acordamos contigo el alcance del servicio y después te damos un precio mensual claro.",
        pt: "O volume de trabalho depende do número de contas, mercados, configuração e necessidades de gestão. Primeiro alinhamos o escopo do serviço com você e depois apresentamos um preço mensal claro.",
      },
    "Is my advertising spend included?": {
      es: "¿Está incluida mi inversión publicitaria?",
      pt: "Meu investimento em anúncios está incluído?",
    },
    "No. Your media budget is paid directly to Google, Meta or the relevant advertising platform and remains in your own accounts. Elevate's plan price covers the platform and the services listed above.":
      {
        es: "No. Tu presupuesto de medios se paga directamente a Google, Meta o la plataforma publicitaria correspondiente y permanece en tus propias cuentas. El precio del plan de Elevate cubre la plataforma y los servicios indicados arriba.",
        pt: "Não. Seu orçamento de mídia é pago diretamente ao Google, à Meta ou à plataforma de anúncios correspondente e permanece nas suas próprias contas. O preço do plano da Elevate cobre a plataforma e os serviços listados acima.",
      },
    "Ready to put your advertising on": {
      es: "¿Listo para poner tu publicidad en",
      pt: "Pronto para colocar sua publicidade em",
    },
    "a better system?": { es: "un sistema mejor?", pt: "um sistema melhor?" },
    "Compare the plans": { es: "Comparar los planes", pt: "Comparar os planos" },
    "Choose a self-serve plan or talk to us about a managed setup built around your accounts.": {
      es: "Elige un plan autoservicio o habla con nosotros sobre una configuración gestionada en torno a tus cuentas.",
      pt: "Escolha um plano de autosserviço ou fale conosco sobre uma configuração gerenciada em torno das suas contas.",
    },
    "Book a demo": { es: "Reservar demo", pt: "Agendar demo" },
    Enterprise: { es: "Empresas", pt: "Empresas" },
    "Enterprise solutions, built around your team.": {
      es: "Soluciones para empresas, diseñadas en torno a tu equipo.",
      pt: "Soluções empresariais, criadas em torno da sua equipe.",
    },
    "For enterprise solutions, please book a meeting with us.": {
      es: "Para soluciones empresariales, reserva una reunión con nosotros.",
      pt: "Para soluções empresariais, agende uma reunião conosco.",
    },
    "Book an enterprise meeting": { es: "Reservar reunión empresarial", pt: "Agendar reunião empresarial" },
    "Back to elevagents.com": { es: "Volver a elevagents.com", pt: "Voltar para elevagents.com" },
    "Let's build the right": { es: "Construyamos la solución", pt: "Vamos criar a solução" },
    "enterprise setup.": { es: "empresarial adecuada.", pt: "empresarial certa." },
    "Tell us who to contact, then choose a time that works. We'll come prepared to discuss your channels, markets, approvals, and rollout.":
      {
        es: "Dinos con quién contactar y después elige el horario que te vaya mejor. Llegaremos preparados para hablar de tus canales, mercados, aprobaciones y despliegue.",
        pt: "Diga com quem devemos falar e depois escolha o melhor horário. Chegaremos preparados para conversar sobre seus canais, mercados, aprovações e implementação.",
      },
    Name: { es: "Nombre", pt: "Nome" },
    Company: { es: "Empresa", pt: "Empresa" },
    "Phone number": { es: "Número de teléfono", pt: "Número de telefone" },
    "Continue to calendar": { es: "Continuar al calendario", pt: "Continuar para o calendário" },
    "Your details are only used to arrange this conversation.": {
      es: "Tus datos solo se utilizarán para organizar esta conversación.",
      pt: "Seus dados serão usados apenas para organizar esta conversa.",
    },
    "Prefer to choose a time first?": {
      es: "¿Prefieres elegir primero un horario?",
      pt: "Prefere escolher um horário primeiro?",
    },
    "View the calendar": { es: "Ver el calendario", pt: "Ver o calendário" },
    "Please enter your company.": { es: "Introduce el nombre de tu empresa.", pt: "Informe o nome da sua empresa." },
    "Please enter your phone number.": {
      es: "Introduce tu número de teléfono.",
      pt: "Informe o seu número de telefone.",
    },
    "Saving your details...": { es: "Guardando tus datos...", pt: "Salvando seus dados..." },
    "Thanks — your details are saved. Opening the booking calendar...": {
      es: "Gracias: hemos guardado tus datos. Abriendo el calendario de reservas...",
      pt: "Obrigado — seus dados foram salvos. Abrindo o calendário de reservas...",
    },
    "We couldn't save your details. Please try again, or email hello@elevatebarcelona.com.": {
      es: "No hemos podido guardar tus datos. Inténtalo de nuevo o escribe a hello@elevatebarcelona.com.",
      pt: "Não foi possível salvar seus dados. Tente novamente ou escreva para hello@elevatebarcelona.com.",
    },
    WhatsApp: { es: "WhatsApp", pt: "WhatsApp" },
    "Launch profitable ads, on": { es: "Lanza anuncios rentables, en", pt: "Lance anúncios lucrativos, no" },
    autopilot: { es: "piloto automático", pt: "piloto automático" },
    "without hiring an agency": { es: "sin contratar una agencia", pt: "sem contratar uma agência" },
    "La Patrona and her AI crew run your marketing end to end. You give the go, they execute.": {
      es: "La Patrona y su equipo de IA llevan tu marketing de principio a fin. Tú das el visto bueno, ellos ejecutan.",
      pt: "A La Patrona e a sua tripulação de IA cuidam do seu marketing de ponta a ponta. Você dá o sinal, eles executam.",
    },
    "Across Google Ads and Meta. Optimized 24/7.": {
      es: "En Google Ads y Meta. Optimizado 24/7.",
      pt: "Em Google Ads e Meta. Otimizado 24/7.",
    },
    "Elevate's AI agents build, monitor and optimize your campaigns across Google Ads and Meta Ads. Approve every move, or let them run on autopilot.":
      {
        es: "Los agentes de IA de Elevate crean, supervisan y optimizan tus campañas en Google Ads y Meta Ads. Aprueba cada paso o déjalos en piloto automático.",
        pt: "Os agentes de IA da Elevate criam, monitoram e otimizam suas campanhas no Google Ads e Meta Ads. Aprove cada passo ou deixe no piloto automático.",
      },
    "Start from €350/mo": { es: "Empieza desde €350/mes", pt: "Comece a partir de €350/mês" },
    "One specialist €350/mo": { es: "Un especialista €350/mes", pt: "Um especialista €350/mês" },
    ", full crew €400/mo · VAT not included": {
      es: ", equipo completo €400/mes · IVA no incluido",
      pt: ", tripulação completa €400/mês · IVA não incluído",
    },
    "Your crew": { es: "Tu equipo", pt: "A sua tripulação" },
    "Meet the specialists.": { es: "Conoce a los especialistas.", pt: "Conheça os especialistas." },
    "Built by people who worked at": {
      es: "Creado por gente que ha trabajado en",
      pt: "Criado por gente que já trabalhou na",
    },
    "Backed by people from": { es: "Con el respaldo de gente de", pt: "Com o respaldo de gente da" },
    "La Patrona commands. Each specialist runs one channel, end to end.": {
      es: "La Patrona dirige. Cada especialista lleva un canal, de principio a fin.",
      pt: "A La Patrona comanda. Cada especialista cuida de um canal, de ponta a ponta.",
    },
    Commander: { es: "Comandante", pt: "Comandante" },
    "Run your whole marketing": { es: "Lleva todo tu marketing", pt: "Gerencie todo o seu marketing" },
    "Get the crew": { es: "Consigue el equipo", pt: "Contrate a tripulação" },
    "Google Ads": { es: "Google Ads", pt: "Google Ads" },
    "Launch Google Ads": { es: "Lanza Google Ads", pt: "Lance Google Ads" },
    "Hire La Patrona": { es: "Contrata a La Patrona", pt: "Contrate La Patrona" },
    "Meta Ads": { es: "Meta Ads", pt: "Meta Ads" },
    "Launch Meta Ads": { es: "Lanza Meta Ads", pt: "Lance Meta Ads" },
    "Hire La Patrona": { es: "Contrata a La Patrona", pt: "Contrate La Patrona" },
    "The console": { es: "La consola", pt: "O console" },
    "See your marketing": { es: "Mira tu marketing", pt: "Veja o seu marketing" },
    "run itself": { es: "funcionar solo", pt: "funcionando sozinho" },
    "Watch La Patrona read your accounts, brief the crew, and launch optimized campaigns. You stay in command, approving every major move.":
      {
        es: "Mira a La Patrona analizar tus cuentas, instruir al equipo y lanzar campañas optimizadas. Tú mandas, aprobando cada movimiento importante.",
        pt: "Veja a La Patrona analisar as suas contas, orientar a tripulação e lançar campanhas otimizadas. Você comanda, aprovando cada decisão importante.",
      },
    "Head of Marketing": { es: "Directora de Marketing", pt: "Diretora de Marketing" },
    "Create a campaign to bring me more leads.": {
      es: "Crea una campaña para conseguirme más leads.",
      pt: "Crie uma campanha para me trazer mais leads.",
    },
    "On it. I will launch a lead-gen campaign across Google and Meta, write the ads, and target your best-fit audience.":
      {
        es: "Marchando. Lanzaré una campaña de captación en Google y Meta, escribiré los anuncios y apuntaré a tu audiencia ideal.",
        pt: "É para já. Vou lançar uma campanha de captação no Google e na Meta, escrever os anúncios e segmentar o seu público ideal.",
      },
    "Building your campaign...": { es: "Creando tu campaña...", pt: "Criando a sua campanha..." },
    Overview: { es: "Resumen", pt: "Visão geral" },
    Chat: { es: "Chat", pt: "Chat" },
    Campaigns: { es: "Campañas", pt: "Campanhas" },
    "Marketing overview": { es: "Resumen de marketing", pt: "Visão geral do marketing" },
    Live: { es: "En vivo", pt: "Ao vivo" },
    Conversions: { es: "Conversiones", pt: "Conversões" },
    Impressions: { es: "Impresiones", pt: "Impressões" },
    "Performance, last 30 days": { es: "Rendimiento, últimos 30 días", pt: "Desempenho, últimos 30 dias" },
    "campaign live across Google and Meta. Conversions and ROAS climbing, CPC dropping.": {
      es: "campaña activa en Google y Meta. Conversiones y ROAS subiendo, CPC bajando.",
      pt: "campanha ativa no Google e na Meta. Conversões e ROAS subindo, CPC caindo.",
    },
    "Specialists, one commander": { es: "Especialistas, una comandante", pt: "Especialistas, uma comandante" },
    Every: { es: "Todos", pt: "Todos" },
    "Major channel covered": { es: "los canales principales cubiertos", pt: "os canais principais cobertos" },
    "Same day": { es: "El mismo día", pt: "No mesmo dia" },
    "From signup to live": { es: "Del registro a estar en marcha", pt: "Do registro ao ar" },
    You: { es: "Tú", pt: "Você" },
    "Give the go on every move": { es: "Das el visto bueno a cada movimiento", pt: "Dá o sinal em cada decisão" },
    "You are in command": { es: "Tú mandas", pt: "Você comanda" },
    "Nothing launches": { es: "Nada se lanza", pt: "Nada é lançado" },
    "without your go": { es: "sin tu aprobación", pt: "sem o seu sinal" },
    "The crew works around the clock, but you stay mission commander. Every meaningful move comes to you first. Approve it in one tap, or ask for a change. No marketing expertise needed on your side.":
      {
        es: "El equipo trabaja sin descanso, pero tú sigues al mando. Cada movimiento importante pasa primero por ti. Apruébalo con un toque o pide un cambio. No necesitas saber de marketing.",
        pt: "A tripulação trabalha sem parar, mas é você quem comanda. Cada decisão importante passa primeiro por você. Aprove com um toque ou peça uma alteração. Você não precisa entender de marketing.",
      },
    "· Commander": { es: "· Comandante", pt: "· Comandante" },
    "La Patrona found €280/mo of wasted Google Ads spend on 3 keywords. I want to pause them and move the budget to your top performer. Expected":
      {
        es: "La Patrona encontró €280/mes de gasto desperdiciado en Google Ads en 3 palabras clave. Quiero pausarlas y mover el presupuesto a tu mejor anuncio. Estimado",
        pt: "La Patrona encontrou €280/mês de gasto desperdiçado no Google Ads em 3 palavras-chave. Quero pausá-las e mover o orçamento para o seu melhor anúncio. Estimado",
      },
    "+18% leads": { es: "+18% leads", pt: "+18% leads" },
    "this month.": { es: "este mes.", pt: "este mês." },
    "Give the go": { es: "Dar el visto bueno", pt: "Dar o sinal" },
    Adjust: { es: "Ajustar", pt: "Ajustar" },
    "Every major move waits for your yes.": {
      es: "Cada movimiento importante espera tu sí.",
      pt: "Cada decisão importante espera o seu sim.",
    },
    "Why Elevate": { es: "Por qué Elevate", pt: "Por que a Elevate" },
    "Stop guessing. Start": { es: "Deja de adivinar. Empieza a", pt: "Pare de adivinhar. Comece a" },
    elevating: { es: "elevar", pt: "elevar" },
    "An AI marketing crew, trained on what actually works. They run your campaigns end to end and optimize around the clock. You choose how much they do alone.":
      {
        es: "Un equipo de marketing con IA, entrenado en lo que de verdad funciona. Llevan tus campañas de principio a fin y optimizan sin descanso. Tú decides cuánto hacen solos.",
        pt: "Uma tripulação de marketing com IA, treinada no que realmente funciona. Gerenciam as suas campanhas de ponta a ponta e otimizam sem parar. Você decide quanto eles fazem sozinhos.",
      },
    "Doing it alone rarely works": { es: "Hacerlo solo casi nunca funciona", pt: "Fazê-lo sozinho raramente funciona" },
    "You test one or two ideas and give up too soon": {
      es: "Pruebas una o dos ideas y te rindes demasiado pronto",
      pt: "Você testa uma ou duas ideias e desiste cedo demais",
    },
    "You cannot tell which metrics actually matter": {
      es: "No sabes qué métricas importan de verdad",
      pt: "Você não sabe quais métricas realmente importam",
    },
    "You scale too fast, or too slow": {
      es: "Escalas demasiado rápido, o demasiado lento",
      pt: "Você escala rápido demais, ou devagar demais",
    },
    "Forgettable creative that gets scrolled past": {
      es: "Creativos olvidables que nadie se para a mirar",
      pt: "Criativos esquecíveis que ninguém para para ver",
    },
    "Elevate works because it is built on what wins": {
      es: "Elevate funciona porque está hecho sobre lo que gana",
      pt: "A Elevate funciona porque é feita sobre o que vence",
    },
    "Built by operators who ran 200+ client accounts": {
      es: "Creado por operadores que gestionaron más de 200 clientes",
      pt: "Criado por operadores que gerenciaram mais de 200 clientes",
    },
    "Runs Google and Meta together": { es: "Lleva Google y Meta a la vez", pt: "Gerencia Google e Meta em conjunto" },
    "Tests relentlessly and optimizes 24/7": {
      es: "Prueba sin parar y optimiza 24/7",
      pt: "Testa sem parar e otimiza 24/7",
    },
    "A full crew for less than the cost of one hire": {
      es: "Un equipo completo por menos que una contratación",
      pt: "Uma tripulação completa por menos que uma contratação",
    },
    "The crew handles": { es: "El equipo se encarga de", pt: "A tripulação trata de" },
    "A full ads team, on call.": {
      es: "Un equipo de anuncios completo, a tu disposición.",
      pt: "Uma equipe de anúncios completa, à sua disposição.",
    },
    "Ad copy that converts": { es: "Textos de anuncios que convierten", pt: "Textos de anúncios que convertem" },
    "Scroll-stopping copy and headlines, written and tested in any language.": {
      es: "Textos y titulares que paran el scroll, escritos y probados en cualquier idioma.",
      pt: "Textos e títulos que param o scroll, escritos e testados em qualquer idioma.",
    },
    "Campaign builds": { es: "Montaje de campañas", pt: "Montagem de campanhas" },
    "High-converting visuals and variations, no designer or briefing needed.": {
      es: "Visuales y variaciones que convierten, sin diseñador ni briefing.",
      pt: "Visuais e variações que convertem, sem designer nem briefing.",
    },
    "Audience targeting": { es: "Segmentación de audiencias", pt: "Segmentação de públicos" },
    "Finds and tests the audiences that actually buy, then doubles down.": {
      es: "Encuentra y prueba las audiencias que de verdad compran, y apuesta por ellas.",
      pt: "Encontra e testa os públicos que realmente compram, e aposta neles.",
    },
    "Budget optimization": { es: "Optimización de presupuesto", pt: "Otimização de orçamento" },
    "Scales the winners and cuts the losers, 24/7, in any currency.": {
      es: "Escala los ganadores y corta los perdedores, 24/7, en cualquier moneda.",
      pt: "Escala os vencedores e corta os perdedores, 24/7, em qualquer moeda.",
    },
    "La Patrona commands": { es: "La Patrona dirige", pt: "A La Patrona comanda" },
    "She plans the strategy, routes work to the right specialist, and reports to you.": {
      es: "Diseña la estrategia, asigna el trabajo al especialista adecuado y te informa.",
      pt: "Planeja a estratégia, encaminha o trabalho para o especialista certo e reporta para você.",
    },
    "Who it is for": { es: "Para quién es", pt: "Para quem é" },
    "For founders, stores and local teams.": {
      es: "Para fundadores, tiendas y negocios locales.",
      pt: "Para fundadores, lojas e negócios locais.",
    },
    "For founders": { es: "Para fundadores", pt: "Para fundadores" },
    "Founders and startups": { es: "Fundadores y startups", pt: "Fundadores e startups" },
    "You build the business. La Patrona builds the pipeline, without a hire or an agency retainer.": {
      es: "Tú construyes el negocio. La Patrona construye el pipeline, sin contratar ni pagar una agencia.",
      pt: "Você constrói o negócio. A La Patrona constrói o pipeline, sem contratar nem pagar uma agência.",
    },
    "For e-commerce": { es: "Para e-commerce", pt: "Para e-commerce" },
    "E-commerce and DTC": { es: "E-commerce y DTC", pt: "E-commerce e DTC" },
    "For local": { es: "Para locales", pt: "Para locais" },
    "Local and service businesses": { es: "Negocios locales y de servicios", pt: "Negócios locais e de serviços" },
    "Get found, stay booked. The crew runs your ads while you run the floor.": {
      es: "Que te encuentren y llena tu agenda. El equipo lleva tus anuncios mientras tú llevas el negocio.",
      pt: "Seja encontrado e mantenha a agenda cheia. A tripulação cuida dos anúncios enquanto você cuida do negócio.",
    },
    "The launch sequence": { es: "La secuencia de lanzamiento", pt: "A sequência de lançamento" },
    "From signup to live, in under an hour.": {
      es: "Del registro a estar en marcha, en menos de una hora.",
      pt: "Do registro ao ar, em menos de uma hora.",
    },
    "Brief the commander": { es: "Informa a la comandante", pt: "Oriente a comandante" },
    "Two minutes on your product, goals and budget. La Patrona uses it to plan your strategy.": {
      es: "Dos minutos sobre tu producto, objetivos y presupuesto. La Patrona lo usa para planear tu estrategia.",
      pt: "Dois minutos sobre o seu produto, objetivos e orçamento. A La Patrona usa isso para planejar a sua estratégia.",
    },
    "Mission goal": { es: "Objetivo de la misión", pt: "Objetivo da missão" },
    "Grow revenue": { es: "Aumentar ingresos", pt: "Aumentar receita" },
    "More leads": { es: "Más leads", pt: "Mais leads" },
    "Brand awareness": { es: "Notoriedad de marca", pt: "Reconhecimento de marca" },
    "Connect your accounts": { es: "Conecta tus cuentas", pt: "Conecte as suas contas" },
    "Two-click integrations. La Patrona reads your pixel, history and setup, then briefs the crew.": {
      es: "Integraciones en dos clics. La Patrona lee tu píxel, tu historial y tu configuración, y luego instruye al equipo.",
      pt: "Integrações em dois cliques. A La Patrona lê o seu pixel, o histórico e a configuração, e depois orienta a tripulação.",
    },
    "Data sources": { es: "Fuentes de datos", pt: "Fontes de dados" },
    "Every major move comes to you first. Approve with one tap or ask for a change. The crew handles the rest, every day.":
      {
        es: "Cada movimiento importante pasa primero por ti. Aprueba con un toque o pide un cambio. El equipo hace el resto, cada día.",
        pt: "Cada decisão importante passa primeiro por você. Aprove com um toque ou peça uma alteração. A tripulação faz o resto, todos os dias.",
      },
    "Pending approval": { es: "Pendiente de aprobación", pt: "Aguardando aprovação" },
    "Pause 3 wasted keywords": {
      es: "Pausar 3 palabras clave desperdiciadas",
      pt: "Pausar 3 palavras-chave desperdiçadas",
    },
    Go: { es: "Dale", pt: "Vai" },
    "Shift budget to top ad": { es: "Mover presupuesto al mejor anuncio", pt: "Mover orçamento para o melhor anúncio" },
    "Why this works": { es: "Por qué funciona", pt: "Por que funciona" },
    "When doing it alone did not.": {
      es: "Cuando hacerlo solo no funcionó.",
      pt: "Quando fazer sozinho não deu certo.",
    },
    Yourself: { es: "Tú solo", pt: "Você sozinho" },
    "An agency": { es: "Una agencia", pt: "Uma agência" },
    "Monthly cost": { es: "Coste mensual", pt: "Custo mensal" },
    "Your time": { es: "Tu tiempo", pt: "O seu tempo" },
    "€2,000 and up": { es: "€2.000 o más", pt: "€2.000 ou mais" },
    "From €350": { es: "Desde €350", pt: "A partir de €350" },
    "Time to launch": { es: "Tiempo hasta lanzar", pt: "Tempo até lançar" },
    Weeks: { es: "Semanas", pt: "Semanas" },
    "Covers every channel": { es: "Cubre todos los canales", pt: "Cobre todos os canais" },
    No: { es: "No", pt: "Não" },
    Sometimes: { es: "A veces", pt: "Às vezes" },
    Yes: { es: "Sí", pt: "Sim" },
    "Works nights and weekends": { es: "Trabaja noches y fines de semana", pt: "Trabalha noites e fins de semana" },
    Always: { es: "Siempre", pt: "Sempre" },
    "You stay in control": { es: "Tú mantienes el control", pt: "Você mantém o controle" },
    Rarely: { es: "Casi nunca", pt: "Raramente" },
    "Loved by founders.": { es: "Adorado por fundadores.", pt: "Adorado por fundadores." },
    "The testimonials and performance figures shown above are illustrative examples. Verified client case studies are being prepared.":
      {
        es: "Los testimonios y las cifras de rendimiento anteriores son ejemplos ilustrativos. Estamos preparando casos de clientes verificados.",
        pt: "Os depoimentos e números de desempenho acima são exemplos ilustrativos. Estamos preparando estudos de caso verificados de clientes.",
      },
    '"Cut our cost per lead in half in the first month. It just keeps optimizing."': {
      es: '"Redujo a la mitad nuestro coste por lead el primer mes. No para de optimizar."',
      pt: '"Cortou pela metade nosso custo por lead no primeiro mês. Não para de otimizar."',
    },
    "Marta R. · Founder": { es: "Marta R. · Fundadora", pt: "Marta R. · Fundadora" },
    '"I am not a marketer and now I do not have to be. Live the same day."': {
      es: '"No soy de marketing y ya no tengo que serlo. En marcha el mismo día."',
      pt: '"Não sou de marketing e não preciso mais ser. No ar no mesmo dia."',
    },
    "Tom B. · Owner": { es: "Tom B. · Propietario", pt: "Tom B. · Proprietário" },
    '"Our ROAS went from 1.8x to over 4x in six weeks."': {
      es: '"Nuestro ROAS pasó de 1,8x a más de 4x en seis semanas."',
      pt: '"Nosso ROAS passou de 1,8x para mais de 4x em seis semanas."',
    },
    "Lucia F. · Marketing lead": { es: "Lucía F. · Resp. de marketing", pt: "Lúcia F. · Resp. de marketing" },
    '"Finally, marketing that runs without me babysitting it every day."': {
      es: '"Por fin, marketing que funciona sin que yo lo vigile cada día."',
      pt: '"Finalmente, um marketing que funciona sem eu ficar vigiando todos os dias."',
    },
    "David M. · E-commerce": { es: "David M. · E-commerce", pt: "David M. · E-commerce" },
    '"More bookings, far less time spent. I just approve and go."': {
      es: '"Más reservas, muchísimo menos tiempo. Solo apruebo y listo."',
      pt: '"Mais reservas, muito menos tempo. Só aprovo e pronto."',
    },
    "Sara K. · Clinic owner": { es: "Sara K. · Dueña de clínica", pt: "Sara K. · Dona de clínica" },
    '"It feels like hiring a whole team for the price of one hire."': {
      es: '"Es como contratar un equipo entero por el precio de una persona."',
      pt: '"É como contratar uma equipe inteira pelo preço de uma pessoa."',
    },
    "Pol R. · Founder": { es: "Pol R. · Fundador", pt: "Pol R. · Fundador" },
    "One specialist, or the whole crew.": {
      es: "Un especialista, o el equipo completo.",
      pt: "Um especialista, ou a tripulação completa.",
    },
    "Prices exclude VAT and include a 7-day money-back guarantee. Cancel anytime.": {
      es: "Los precios no incluyen IVA e incluyen una garantía de devolución de 7 días. Cancela cuando quieras.",
      pt: "Os preços não incluem IVA e incluem garantia de devolução de 7 dias. Cancele quando quiser.",
    },
    "One Specialist": { es: "Un especialista", pt: "Um especialista" },
    "per month, VAT not included": { es: "al mes, IVA no incluido", pt: "por mês, IVA não incluído" },
    "Pick one: La Patrona or La Patrona": {
      es: "Elige uno: La Patrona La Patrona",
      pt: "Escolha um: La Patrona ou La Patrona",
    },
    "One channel, run end to end": {
      es: "Un canal, gestionado de principio a fin",
      pt: "Um canal, gerenciado de ponta a ponta",
    },
    "Fully autonomous, you give the go": {
      es: "Totalmente autónomo, tú das el visto bueno",
      pt: "Totalmente autônomo, você dá o sinal",
    },
    "Start for €350/mo": { es: "Empieza por €350/mes", pt: "Comece por €350/mês" },
    "Most popular": { es: "Más popular", pt: "Mais popular" },
    "Full Crew": { es: "Equipo completo", pt: "Tripulação completa" },
    "La Patrona plus both specialists": {
      es: "La Patrona más los 2 especialistas",
      pt: "A La Patrona mais os 2 especialistas",
    },
    "Google and Meta, coordinated": { es: "Google y Meta, coordinados", pt: "Google e Meta, coordenados" },
    "Your ads, fully handled": {
      es: "Tus anuncios, totalmente gestionados",
      pt: "Seus anúncios, totalmente gerenciados",
    },
    "Get the full crew": { es: "Consigue el equipo completo", pt: "Contrate a tripulação completa" },
    "Questions, answered.": { es: "Preguntas, resueltas.", pt: "Perguntas, respondidas." },
    "Do I need marketing experience?": {
      es: "¿Necesito experiencia en marketing?",
      pt: "Preciso de experiência em marketing?",
    },
    "No. The crew handles strategy, copy and optimization. You review what they plan to do and give the go. That is the whole job on your side.":
      {
        es: "No. El equipo se encarga de la estrategia, los textos y la optimización. Tú revisas lo que planean y das el visto bueno. Ese es todo tu trabajo.",
        pt: "Não. A tripulação cuida da estratégia, dos textos e da otimização. Você revê o que planejam e dá o sinal. Esse é o seu único trabalho.",
      },
    "What does €350 get me?": { es: "¿Qué incluye €350?", pt: "O que inclui €350?" },
    "One specialist of your choice, running one channel end to end. The full crew, La Patrona plus both specialists, is €400 a month. VAT is not included.":
      {
        es: "Un especialista a tu elección, llevando un canal de principio a fin. El equipo completo, La Patrona más los dos especialistas, cuesta €400 al mes. El IVA no está incluido.",
        pt: "Um especialista à sua escolha, gerenciando um canal de ponta a ponta. A tripulação completa, a La Patrona mais os dois especialistas, custa €400 por mês. O IVA não está incluído.",
      },
    "How fast does it start?": { es: "¿En cuánto tiempo arranca?", pt: "Em quanto tempo começa?" },
    "Connect your accounts and the crew is active the same day. No onboarding calls, no waiting for an account manager.":
      {
        es: "Conecta tus cuentas y el equipo está activo el mismo día. Sin llamadas de onboarding ni esperar a un gestor de cuenta.",
        pt: "Conecte as suas contas e a tripulação fica ativa no mesmo dia. Sem reuniões de onboarding nem esperar por um gerente de conta.",
      },
    "Is my ad spend included?": {
      es: "¿Está incluida mi inversión publicitaria?",
      pt: "Meu investimento em anúncios está incluído?",
    },
    "Your ad budget stays in your own platform accounts. You choose how much control the crew has over it, from proposing changes you approve, to managing the spend for you.":
      {
        es: "Tu presupuesto de anuncios sigue en tus propias cuentas. Tú eliges cuánto control tiene el equipo sobre él, desde proponerte cambios que apruebas, hasta gestionar la inversión por ti.",
        pt: "O seu orçamento de anúncios fica nas suas próprias contas. Você escolhe quanto controle a tripulação tem sobre ele, desde propor alterações que você aprova, até gerenciar o investimento por você.",
      },
    "What if it is not for me?": { es: "¿Y si no es para mí?", pt: "E se não for para mim?" },
    "You get a full refund within the first 7 days. No questions, no hoops. Cancel anytime after that.": {
      es: "Te devolvemos todo en los primeros 7 días. Sin preguntas ni complicaciones. Cancela cuando quieras después.",
      pt: "Você recebe o reembolso total nos primeiros 7 dias. Sem perguntas nem complicações. Cancele quando quiser depois.",
    },
    "Put your marketing on": { es: "Pon tu marketing en", pt: "Coloque o seu marketing em" },
    "Your crew goes live the same day. You just give the go.": {
      es: "Tu equipo arranca el mismo día. Tú solo das el visto bueno.",
      pt: "A sua tripulação começa no mesmo dia. Você só dá o sinal.",
    },
    "Live the same day.": { es: "En marcha el mismo día.", pt: "No ar no mesmo dia." },
    "One specialist €350/mo · full crew €400/mo · VAT not included": {
      es: "Un especialista €350/mes · equipo completo €400/mes · IVA no incluido",
      pt: "Um especialista €350/mês · tripulação completa €400/mês · IVA não incluído",
    },
    Contact: { es: "Contacto", pt: "Contato" },
    Home: { es: "Inicio", pt: "Início" },
    "2026 ELEVATE AGENTS SL. All prices exclude VAT.": {
      es: "2026 ELEVATE AGENTS SL. Todos los precios excluyen el IVA.",
      pt: "2026 ELEVATE AGENTS SL. Todos os preços não incluem IVA.",
    },
    "Stop worrying.": { es: "Deja de preocuparte.", pt: "Pare de se preocupar." },
    "Start elevating": { es: "Empieza a elevar", pt: "Comece a elevar" },
    "Your AI marketing crew runs your campaigns end to end and optimizes around the clock. You just approve.": {
      es: "Tu equipo de marketing con IA lleva tus campañas de principio a fin y optimiza sin descanso. Tú solo apruebas.",
      pt: "A sua tripulação de marketing com IA gerencia as suas campanhas de ponta a ponta e otimiza sem parar. Você só aprova.",
    },
    "See plans": { es: "Ver planes", pt: "Ver planos" },
    "Any language": { es: "Cualquier idioma", pt: "Qualquer idioma" },
    "Any currency": { es: "Cualquier moneda", pt: "Qualquer moeda" },
    "7-day guarantee": { es: "Garantía de 7 días", pt: "Garantia de 7 dias" },
    from: { es: "desde", pt: "a partir de" },
    "Build your crew": { es: "Crea tu equipo", pt: "Monte a sua tripulação" },
    "Pick your specialists.": { es: "Elige a tus especialistas.", pt: "Escolha os seus especialistas." },
    "Hire one specialist for €350/mo, or take both for €400/mo.": {
      es: "Contrata un especialista por €350/mes, o llévate los dos por €400/mes.",
      pt: "Contrate um especialista por €350/mês, ou leve os dois por €400/mês.",
    },
    "1 specialist selected": { es: "1 especialista seleccionado", pt: "1 especialista selecionado" },
    "Continue to checkout": { es: "Ir al pago", pt: "Ir para o pagamento" },
    "Select a specialist": { es: "Selecciona un especialista", pt: "Selecione um especialista" },
    "specialist selected": { es: "especialista seleccionado", pt: "especialista selecionado" },
    "specialists selected": { es: "especialistas seleccionados", pt: "especialistas selecionados" },
    "Full crew, both specialists": {
      es: "Equipo completo, los 2 especialistas",
      pt: "Tripulação completa, os 2 especialistas",
    },
    "/mo": { es: "/mes", pt: "/mês" },
    "€350/mo": { es: "€350/mes", pt: "€350/mês" },
    "Includes La Patrona coordinating your crew. VAT not included, cancel anytime. Your ad budget stays in your own accounts, you choose how much control the crew has over it.":
      {
        es: "Incluye a La Patrona coordinando tu equipo. IVA no incluido, cancela cuando quieras. Tu presupuesto de anuncios sigue en tus cuentas, tú eliges cuánto control tiene el equipo sobre él.",
        pt: "Inclui a La Patrona coordenando a sua tripulação. IVA não incluído, cancele quando quiser. O seu orçamento de anúncios fica nas suas contas, você escolhe quanto controle a tripulação tem sobre ele.",
      },
    "From idea to live, in": { es: "De la idea a estar en marcha, en", pt: "Da ideia ao ar, em" },
    minutes: { es: "minutos", pt: "minutos" },
    "The brief": { es: "El briefing", pt: "O briefing" },
    "Tell La Patrona about your business and goals, or just connect your accounts. She reads your setup in seconds.": {
      es: "Cuéntale a La Patrona tu negocio y tus objetivos, o simplemente conecta tus cuentas. Lee tu configuración en segundos.",
      pt: "Conte à La Patrona sobre o seu negócio e os seus objetivos, ou simplesmente conecte as suas contas. Ela lê a sua configuração em segundos.",
    },
    "The build": { es: "La construcción", pt: "A construção" },
    "The crew writes the copy and builds the campaigns and targeting across Google and Meta.": {
      es: "El equipo escribe los textos y monta las campañas y la segmentación en Google y Meta.",
      pt: "A tripulação escreve os textos e monta as campanhas e a segmentação no Google e na Meta.",
    },
    "The go-live": { es: "El lanzamiento", pt: "O lançamento" },
    "You approve with one tap. Elevate launches, tests, and scales the winners while you get on with your day.": {
      es: "Apruebas con un toque. Elevate lanza, prueba y escala los ganadores mientras tú sigues con tu día.",
      pt: "Você aprova com um toque. A Elevate lança, testa e escala os vencedores enquanto você segue o seu dia.",
    },
    "Smart guardrails": { es: "Límites inteligentes", pt: "Limites inteligentes" },
    "We never waste your budget.": {
      es: "Nunca desperdiciamos tu presupuesto.",
      pt: "Nunca desperdiçamos o seu orçamento.",
    },
    "If a campaign starts leaking spend or your funnel breaks, La Patrona pauses it, flags exactly what is wrong, and tells you how to fix it. No silent budget burn, ever.":
      {
        es: "Si una campaña empieza a perder dinero o tu embudo se rompe, La Patrona la pausa, señala exactamente qué falla y te dice cómo arreglarlo. Nunca se quema presupuesto en silencio.",
        pt: "Se uma campanha começa a perder dinheiro ou o seu funil falha, a La Patrona pausa a campanha, indica exatamente o que está errado e te diz como corrigir. Nunca se queima orçamento em silêncio.",
      },
    "Results that speak.": { es: "Resultados que hablan.", pt: "Resultados que falam." },
    '"The numbers went up, not down, and I stopped doing it all myself. Elevate just keeps optimizing."': {
      es: '"Los números subieron, no bajaron, y dejé de hacerlo todo yo. Elevate no para de optimizar."',
      pt: '"Os números subiram, não caíram, e parei de fazer tudo sozinho. A Elevate não para de otimizar."',
    },
    "Founder, Casa Verde": { es: "Fundadora, Casa Verde", pt: "Fundadora, Casa Verde" },
    '"Same budget, far more leads. I check it in the morning, approve, and move on with my day."': {
      es: '"Mismo presupuesto, muchos más leads. Lo reviso por la mañana, apruebo y sigo con mi día."',
      pt: '"Mesmo orçamento, muito mais leads. Vejo de manhã, aprovo e sigo o meu dia."',
    },
    "Owner, NordCycle": { es: "Propietario, NordCycle", pt: "Proprietário, NordCycle" },
    '"It launched the same day and found angles we never would have tried. We grew without hiring."': {
      es: '"Se lanzó el mismo día y encontró enfoques que nunca habríamos probado. Crecimos sin contratar."',
      pt: '"Foi lançado no mesmo dia e encontrou ângulos que nunca teríamos tentado. Crescemos sem contratar."',
    },
    "Marketing lead, SkyFit": { es: "Resp. de marketing, SkyFit", pt: "Resp. de marketing, SkyFit" },
    "Sample results shown, real client numbers coming soon.": {
      es: "Resultados de ejemplo, los números reales de clientes llegan pronto.",
      pt: "Resultados de exemplo, os números reais de clientes chegam em breve.",
    },
    "Our guarantee": { es: "Nuestra garantía", pt: "Nossa garantia" },
    "Try it risk-free for 7 days.": {
      es: "Pruébalo sin riesgo durante 7 días.",
      pt: "Experimente sem risco por 7 dias.",
    },
    "7-day money-back": { es: "Devolución en 7 días", pt: "Devolução em 7 dias" },
    "Cancel anytime": { es: "Cancela cuando quieras", pt: "Cancele quando quiser" },
    "No contracts": { es: "Sin contratos", pt: "Sem contratos" },
    "You set the crew's level of control": {
      es: "Tú decides el nivel de control del equipo",
      pt: "Você define o nível de controle da tripulação",
    },
    "A message from the founders": { es: "Un mensaje de los fundadores", pt: "Uma mensagem dos fundadores" },
    "Juan Enrique Rueda and Federico Battiston": {
      es: "Juan Enrique Rueda y Federico Battiston",
      pt: "Juan Enrique Rueda e Federico Battiston",
    },
    "Co-founders, Elevate": { es: "Cofundadores, Elevate", pt: "Cofundadores, Elevate" },
    "today.": { es: "hoy.", pt: "hoje." },
    "Choose your plan": { es: "Elige tu plan", pt: "Escolha o seu plano" },
    "Live the same day. One specialist €350/mo, full crew €400/mo, VAT not included.": {
      es: "En marcha el mismo día. Un especialista €350/mes, equipo completo €400/mes, IVA no incluido.",
      pt: "No ar no mesmo dia. Um especialista €350/mês, tripulação completa €400/mês, IVA não incluído.",
    },
    "Your ads, on": { es: "Tus anuncios, en", pt: "Seus anúncios, no" },
    "We are Juan Enrique Rueda and Federico Battiston. We spent years running a marketing agency together, juggling more than 200 clients, working late nights, and watching great businesses get priced out of great marketing. We know how heavy it feels to carry it all yourself. So we built the team we always wished we had, a crew that does the work and hands you back your time. We would love for it to do the same for you.":
      {
        es: "Somos Juan Enrique Rueda y Federico Battiston. Pasamos años llevando juntos una agencia de marketing, haciendo malabares con más de 200 clientes, trabajando hasta tarde y viendo cómo grandes negocios se quedaban fuera del buen marketing por su precio. Sabemos lo pesado que es cargar con todo tú solo. Así que construimos el equipo que siempre quisimos tener, uno que hace el trabajo y te devuelve tu tiempo. Nos encantaría que hiciera lo mismo por ti.",
        pt: "Somos Juan Enrique Rueda e Federico Battiston. Passamos anos tocando juntos uma agência de marketing, fazendo malabares com mais de 200 clientes, trabalhando noite adentro e vendo ótimos negócios ficarem de fora do bom marketing por causa do preço. Sabemos o quanto pesa carregar tudo sozinho. Então construímos o time que sempre quisemos ter, uma equipe que faz o trabalho e te devolve o seu tempo. Adoraríamos que ele fizesse o mesmo por você.",
      },
    "2 specialists": { es: "2 especialistas", pt: "2 especialistas" },
    "Led by La Patrona": { es: "Liderados por La Patrona", pt: "Liderados pela La Patrona" },
    "Every channel": { es: "Todos los canales", pt: "Todos os canais" },
    "One agent": { es: "Una agente", pt: "Uma agente" },
    "La Patrona, on every channel": { es: "La Patrona, en todos los canales", pt: "La Patrona, em todos os canais" },
    "Google Ads, Meta and ChatGPT Ads": { es: "Google Ads, Meta y ChatGPT Ads", pt: "Google Ads, Meta e ChatGPT Ads" },
    "You choose": { es: "Tú decides", pt: "Você decide" },
    "Approve each move, or run on autopilot": {
      es: "Apruebas cada movimiento o la dejas en piloto automático",
      pt: "Aprova cada decisão ou deixa no piloto automático",
    },
    "Google Ads and Meta": { es: "Google Ads y Meta", pt: "Google Ads e Meta" },
    "You approve": { es: "Tú apruebas", pt: "Você aprova" },
    "Headlines tested in any language.": {
      es: "Titulares probados en cualquier idioma.",
      pt: "Títulos testados em qualquer idioma.",
    },
    "Search, PMax and Meta, built end to end.": {
      es: "Search, PMax y Meta, montadas de principio a fin.",
      pt: "Search, PMax e Meta, montadas de ponta a ponta.",
    },
    "Finds the audiences that buy.": {
      es: "Encuentra las audiencias que compran.",
      pt: "Encontra os públicos que compram.",
    },
    "Scales winners, cuts losers, 24/7.": {
      es: "Escala ganadores, corta perdedores, 24/7.",
      pt: "Escala vencedores, corta perdedores, 24/7.",
    },
    "Clear reports on what ran and what it returned.": {
      es: "Informes claros de lo que se lanzó y lo que devolvió.",
      pt: "Relatórios claros do que rodou e do que retornou.",
    },
    "Plans strategy, routes work, reports to you.": {
      es: "Planea la estrategia, asigna el trabajo y te informa.",
      pt: "Planeja a estratégia, encaminha o trabalho e reporta para você.",
    },
    "You build the business. She builds the pipeline.": {
      es: "Tú construyes el negocio. Ella construye el pipeline.",
      pt: "Você constrói o negócio. Ela constrói o pipeline.",
    },
    "Sharper targeting, every euro works harder.": {
      es: "Segmentación más afilada, cada euro rinde más.",
      pt: "Segmentação mais afiada, cada euro rende mais.",
    },
    "Get found, stay booked, hands-off.": {
      es: "Que te encuentren, llena tu agenda, sin esfuerzo.",
      pt: "Seja encontrado, agenda cheia, sem esforço.",
    },
    "Claim my free spot": { es: "Reserva mi plaza gratis", pt: "Garanta minha vaga grátis" },
    "Let an AI specialist run your": {
      es: "Deja que un especialista de IA lleve tus",
      pt: "Deixe um especialista de IA cuidar dos seus",
    },
    "Google or Meta ads": { es: "anuncios de Google o Meta", pt: "anúncios de Google ou Meta" },
    ". Free for 30 days.": { es: ". Gratis durante 30 días.", pt: ". Grátis por 30 dias." },
    "No credit card. No commitment. We are opening 50 free spots to a first group of businesses, in exchange for your honest feedback and a testimonial if you love it.":
      {
        es: "Sin tarjeta. Sin compromiso. Abrimos 50 plazas gratis para un primer grupo de negocios, a cambio de tu opinión sincera y un testimonio si te encanta.",
        pt: "Sem cartão. Sem compromisso. Estamos abrindo 50 vagas grátis para um primeiro grupo de negócios, em troca da sua opinião sincera e um depoimento se você amar.",
      },
    "of 50 free spots left": { es: "de 50 plazas gratis disponibles", pt: "de 50 vagas grátis disponíveis" },
    "No card": { es: "Sin tarjeta", pt: "Sem cartão" },
    "Live in 48h": { es: "En marcha en 48h", pt: "No ar em 48h" },
    "Your accounts, your data": { es: "Tus cuentas, tus datos", pt: "Suas contas, seus dados" },
    "30 days": { es: "30 días", pt: "30 dias" },
    free: { es: "gratis", pt: "grátis" },
    "Live in": { es: "En marcha en", pt: "No ar em" },
    "48 hours": { es: "48 horas", pt: "48 horas" },
    ", free for 30 days.": { es: ", gratis durante 30 días.", pt: ", grátis por 30 dias." },
    "Pick your channel": { es: "Elige tu canal", pt: "Escolha o seu canal" },
    "Choose Google or Meta and connect your account. It takes about 2 minutes.": {
      es: "Elige Google o Meta y conecta tu cuenta. Tardas unos 2 minutos.",
      pt: "Escolha Google ou Meta e conecte a sua conta. Leva cerca de 2 minutos.",
    },
    "Your specialist builds it": { es: "Tu especialista lo construye", pt: "O seu especialista monta tudo" },
    "La Patrona or La Patrona builds the campaigns, the ad copy and the targeting for your business.": {
      es: "La Patrona La Patrona crean las campañas, los textos y la segmentación para tu negocio.",
      pt: "La Patrona ou La Patrona criam as campanhas, os textos e a segmentação para o seu negócio.",
    },
    "Approve and go live": { es: "Aprueba y lanza", pt: "Aprove e lance" },
    "You approve, it goes live within 48 hours, then runs and optimizes for 30 days free.": {
      es: "Apruebas, se lanza en 48 horas y luego funciona y optimiza durante 30 días gratis.",
      pt: "Você aprova, vai ao ar em 48 horas e depois roda e otimiza por 30 dias grátis.",
    },
    "What you get": { es: "Qué incluye", pt: "O que você recebe" },
    "One specialist, running one channel end to end.": {
      es: "Un especialista, llevando un canal de principio a fin.",
      pt: "Um especialista, gerenciando um canal de ponta a ponta.",
    },
    "Pick Google or Meta and a dedicated AI specialist takes it from strategy to live, optimizing every day. La Patrona coordinates and keeps you reported.":
      {
        es: "Elige Google o Meta y un especialista de IA dedicado lo lleva de la estrategia al lanzamiento, optimizando cada día. La Patrona coordina y te mantiene informado.",
        pt: "Escolha Google ou Meta e um especialista de IA dedicado cuida de tudo, da estratégia ao ar, otimizando todos os dias. A La Patrona coordena e mantém você informado.",
      },
    "Google Ads specialist": { es: "Especialista en Google Ads", pt: "Especialista em Google Ads" },
    "Meta Ads specialist": { es: "Especialista en Meta Ads", pt: "Especialista em Meta Ads" },
    "Campaign build and ad copy": { es: "Montaje de campaña y textos", pt: "Montagem de campanha e textos" },
    "Daily optimization": { es: "Optimización diaria", pt: "Otimização diária" },
    "Full reporting": { es: "Informes completos", pt: "Relatórios completos" },
    "La Patrona coordinating": { es: "La Patrona coordinando", pt: "A La Patrona coordenando" },
    "Limited offer": { es: "Oferta limitada", pt: "Oferta limitada" },
    "Claim one of the 50 free spots.": {
      es: "Reserva una de las 50 plazas gratis.",
      pt: "Garanta uma das 50 vagas grátis.",
    },
    "Pick your channel, tell us where to reach you, and your specialist gets to work.": {
      es: "Elige tu canal, dinos cómo contactarte y tu especialista se pone a trabajar.",
      pt: "Escolha o seu canal, diga como falar com você e o seu especialista começa a trabalhar.",
    },
    "Run by La Patrona": { es: "Lo lleva La Patrona", pt: "Comandado pelo La Patrona" },
    "Run by La Patrona": { es: "Lo lleva La Patrona", pt: "Comandado pelo La Patrona" },
    "Business name": { es: "Nombre del negocio", pt: "Nome do negócio" },
    "Your name": { es: "Tu nombre", pt: "Seu nome" },
    "Work email": { es: "Email de trabajo", pt: "Email de trabalho" },
    Website: { es: "Sitio web", pt: "Site" },
    "You will still need your own ad budget. That spend goes straight to Google or Meta and stays in your account, we never touch your money. What is free is the specialist's work managing your ads for 30 days.":
      {
        es: "Aún necesitarás tu propio presupuesto de anuncios. Ese gasto va directo a Google o Meta y se queda en tu cuenta, nosotros nunca tocamos tu dinero. Lo gratis es el trabajo del especialista gestionando tus anuncios durante 30 días.",
        pt: "Você ainda vai precisar do seu próprio orçamento de anúncios. Esse gasto vai direto para o Google ou a Meta e fica na sua conta, nós nunca tocamos no seu dinheiro. O que é grátis é o trabalho do especialista gerenciando os seus anúncios por 30 dias.",
      },
    "No card required. After 30 days you can continue for €350/mo, or stop. Nothing auto-charges, there is no card on file.":
      {
        es: "Sin tarjeta. Después de 30 días puedes continuar por €350/mes o parar. Nada se cobra solo, no hay tarjeta guardada.",
        pt: "Sem cartão. Depois de 30 dias você pode continuar por €350/mês ou parar. Nada é cobrado automaticamente, não há cartão salvo.",
      },
    "All 50 spots are taken.": { es: "Las 50 plazas están ocupadas.", pt: "As 50 vagas estão preenchidas." },
    "Want in if one opens up? Leave your email and we will reach out the moment a spot frees up.": {
      es: "¿Quieres entrar si se libera una? Deja tu email y te avisamos en cuanto se libere una plaza.",
      pt: "Quer entrar se uma vaga abrir? Deixe o seu email e avisamos assim que uma vaga ficar livre.",
    },
    "Join the waitlist": { es: "Únete a la lista de espera", pt: "Entrar na lista de espera" },
    "Is it really free?": { es: "¿Es realmente gratis?", pt: "É realmente grátis?" },
    "Yes. The specialist's work running your Google or Meta ads is free for 30 days. You only pay your own ad budget to Google or Meta, which stays in your account.":
      {
        es: "Sí. El trabajo del especialista llevando tus anuncios de Google o Meta es gratis durante 30 días. Solo pagas tu propio presupuesto de anuncios a Google o Meta, que se queda en tu cuenta.",
        pt: "Sim. O trabalho do especialista gerenciando os seus anúncios de Google ou Meta é grátis por 30 dias. Você só paga o seu próprio orçamento de anúncios ao Google ou à Meta, que fica na sua conta.",
      },
    "Do I need to enter a card?": { es: "¿Tengo que poner una tarjeta?", pt: "Preciso colocar um cartão?" },
    "No. There is no card and nothing auto-charges. After 30 days you choose whether to continue at €350/mo.": {
      es: "No. No hay tarjeta y nada se cobra solo. Después de 30 días decides si continúas por €350/mes.",
      pt: "Não. Não há cartão e nada é cobrado automaticamente. Depois de 30 dias você decide se continua por €350/mês.",
    },
    "Do I need ad budget?": { es: "¿Necesito presupuesto de anuncios?", pt: "Preciso de orçamento de anúncios?" },
    "Yes, you bring your own ad spend, it goes to Google or Meta, in your own account. We recommend a realistic test budget and your specialist will advise. Elevate managing it is what is free.":
      {
        es: "Sí, pones tu propia inversión en anuncios, que va a Google o Meta, en tu propia cuenta. Recomendamos un presupuesto de prueba realista y tu especialista te aconsejará. Lo gratis es que Elevate lo gestione.",
        pt: "Sim, você traz o seu próprio investimento em anúncios, que vai para o Google ou a Meta, na sua própria conta. Recomendamos um orçamento de teste realista e o seu especialista vai orientar. O que é grátis é a Elevate gerenciar.",
      },
    "Connect your account and your specialist builds your campaigns. You approve and it is live within 48 hours.": {
      es: "Conecta tu cuenta y tu especialista crea tus campañas. Apruebas y se lanza en 48 horas.",
      pt: "Conecte a sua conta e o seu especialista cria as suas campanhas. Você aprova e vai ao ar em 48 horas.",
    },
    "Why only 50 spots?": { es: "¿Por qué solo 50 plazas?", pt: "Por que apenas 50 vagas?" },
    "We are onboarding a first group hands-on to get it perfect and gather real feedback and testimonials. When the 50 are filled, the offer closes.":
      {
        es: "Estamos incorporando un primer grupo de forma personal para dejarlo perfecto y reunir opiniones y testimonios reales. Cuando se llenen las 50, la oferta se cierra.",
        pt: "Estamos integrando um primeiro grupo de forma personalizada para deixar tudo perfeito e reunir opiniões e depoimentos reais. Quando as 50 forem preenchidas, a oferta se encerra.",
      },
    "50 free spots. When they are": { es: "50 plazas gratis. Cuando se", pt: "50 vagas grátis. Quando" },
    gone: { es: "acaben", pt: "acabarem" },
    ", they are gone.": { es: ", se acaban.", pt: ", acabaram." },
    "No card. No commitment. 30 days free.": {
      es: "Sin tarjeta. Sin compromiso. 30 días gratis.",
      pt: "Sem cartão. Sem compromisso. 30 dias grátis.",
    },
    your: { es: "tus", pt: "seus" },
    "You're in!": { es: "¡Ya estás dentro!", pt: "Você está dentro!" },
    "You claimed spot": { es: "Reservaste la plaza", pt: "Você garantiu a vaga" },
    "of 50. We will reach out within 24 hours to get your": {
      es: "de 50. Te contactaremos en 24 horas para poner en marcha tus",
      pt: "de 50. Vamos falar com você em 24 horas para colocar no ar os seus",
    },
    "ads live. Check your inbox and spam for a note from the Elevate team.": {
      es: "anuncios. Revisa tu bandeja de entrada y el spam por un mensaje del equipo de Elevate.",
      pt: "anúncios. Verifique a sua caixa de entrada e o spam por uma mensagem da equipe da Elevate.",
    },
    "You're on the waitlist.": { es: "Estás en la lista de espera.", pt: "Você está na lista de espera." },
    "All 50 spots are currently taken, we will email you the moment one frees up.": {
      es: "Las 50 plazas están ocupadas ahora mismo, te escribiremos en cuanto se libere una.",
      pt: "As 50 vagas estão ocupadas no momento, vamos te avisar por email assim que uma ficar livre.",
    },
    "Claiming...": { es: "Reservando...", pt: "Garantindo..." },
    "Please enter your business name.": {
      es: "Introduce el nombre de tu negocio.",
      pt: "Informe o nome do seu negócio.",
    },
    "Please enter your name.": { es: "Introduce tu nombre.", pt: "Informe o seu nome." },
    "Please enter a valid work email.": {
      es: "Introduce un email de trabajo válido.",
      pt: "Informe um email de trabalho válido.",
    },
    "Please pick Google or Meta first.": { es: "Elige Google o Meta primero.", pt: "Escolha Google ou Meta primeiro." },
    "Something went wrong, please try again.": {
      es: "Algo salió mal, inténtalo de nuevo.",
      pt: "Algo deu errado, tente novamente.",
    },
    "Please enter a valid email.": { es: "Introduce un email válido.", pt: "Informe um email válido." },
  };

  window.ELV = {
    lang: "en",
    t: function (k) {
      var l = window.ELV.lang;
      return l !== "en" && D[k] && D[k][l] ? D[k][l] : k;
    },
  };
  var store = []; // {node, orig}
  function collect(node) {
    for (var n = node.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) {
        if (n.nodeValue && n.nodeValue.trim()) store.push({ node: n, orig: n.nodeValue });
      } else if (n.nodeType === 1) {
        var t = n.tagName;
        if (
          t !== "SCRIPT" &&
          t !== "STYLE" &&
          !(n.classList && (n.classList.contains("lang-switch") || n.classList.contains("no-i18n")))
        )
          collect(n);
      }
    }
  }
  function apply(lang) {
    window.ELV.lang = lang;
    for (var i = 0; i < store.length; i++) {
      var it = store[i],
        key = it.orig.trim(),
        e = D[key];
      if (lang !== "en" && e && e[lang]) it.node.nodeValue = it.orig.replace(key, e[lang]);
      else it.node.nodeValue = it.orig;
    }
    document.documentElement.lang = lang;
    var seoTags = document.querySelectorAll(
      'title,meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]',
    );
    for (var k = 0; k < seoTags.length; k++) {
      var tag = seoTags[k],
        original = tag.getAttribute("data-seo-original");
      if (original === null) {
        original = tag.tagName === "TITLE" ? tag.textContent : tag.getAttribute("content");
        tag.setAttribute("data-seo-original", original || "");
      }
      var translated = lang !== "en" && D[original] && D[original][lang] ? D[original][lang] : original;
      if (tag.tagName === "TITLE") tag.textContent = translated;
      else tag.setAttribute("content", translated);
    }
    var bs = document.querySelectorAll(".lang-switch button");
    for (var j = 0; j < bs.length; j++) bs[j].className = bs[j].getAttribute("data-l") === lang ? "on" : "";
    try {
      window.dispatchEvent(new CustomEvent("elvlang", { detail: lang }));
    } catch (e) {}
  }
  function routeLang() {
    var p = location.pathname || "/";
    var m = p.match(/^\/(es|pt)(?:\/|$)/);
    if (m) return m[1];
    return p === "/" || p === "/explore/" ? "en" : "";
  }
  function localizedUrl(lang) {
    var p = location.pathname || "/";
    if (p === "/" || /^\/(es|pt)\/?$/.test(p)) return lang === "en" ? "/" : "/" + lang + "/";
    if (/^\/((es|pt)\/)?explore\/?$/.test(p)) return lang === "en" ? "/explore/" : "/" + lang + "/explore/";
    return "";
  }
  function detect() {
    var routed = routeLang();
    if (routed) return routed;
    try {
      var s = localStorage.getItem("elv_lang");
      if (s) return s;
    } catch (e) {}
    var n = (navigator.language || "en").slice(0, 2).toLowerCase();
    return n === "es" || n === "pt" ? n : "en";
  }
  function inject() {
    var st = document.createElement("style");
    st.textContent =
      ".lang-switch{display:inline-flex;gap:2px;background:#f0f0f4;border-radius:999px;padding:3px;margin-right:10px}.lang-switch button{border:none;background:transparent;font:inherit;font-size:12px;font-weight:700;color:#8a8a95;padding:5px 9px;border-radius:999px;cursor:pointer;line-height:1}.lang-switch button.on{background:#fff;color:#23282c;box-shadow:0 1px 3px rgba(0,0,0,.12)}@media(max-width:760px){.lang-switch{margin-right:6px}.lang-switch button{padding:5px 7px;font-size:11px}}";
    document.head.appendChild(st);
    var nav = document.querySelector("header .nav");
    if (!nav) return;
    var d = document.createElement("div");
    d.className = "lang-switch";
    ["en", "es", "pt"].forEach(function (l) {
      var b = document.createElement("button");
      b.textContent = l.toUpperCase();
      b.setAttribute("data-l", l);
      b.addEventListener("click", function () {
        var url = localizedUrl(l);
        if (url && url !== location.pathname) {
          location.assign(url + location.search + location.hash);
          return;
        }
        try {
          localStorage.setItem("elv_lang", l);
        } catch (e) {}
        apply(l);
      });
      d.appendChild(b);
    });
    nav.insertBefore(d, nav.lastElementChild);
  }
  function init() {
    collect(document.body);
    inject();
    apply(detect());
  }
  if (document.readyState !== "loading") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
