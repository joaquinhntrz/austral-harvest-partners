/* ============================================================
   AUSTRAL HARVEST PARTNERS — Main JavaScript
   Navigation, Animations, Form Handling, i18n
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // TRANSLATIONS — Legally prudent, boutique-grade copy
  // ============================================================
  const translations = {
    en: {
      // Nav
      nav_about: 'About',
      nav_services: 'Services',
      nav_markets: 'Markets',
      nav_approach: 'Approach',
      nav_insights: 'Insights',
      nav_contact: 'Contact',

      // Hero
      hero_label: 'Independent Advisory · Agroindustrial Focus',
      hero_title: 'Strategic Reach,<br><em>Disciplined Execution</em>',
      hero_desc: 'We develop cross-border commercial relationships in the agroindustrial sector — connecting Latin American supply with international demand through structured, hands-on engagement.',
      hero_cta1: 'Explore Our Approach <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      hero_cta2: 'Get in Touch',
      hero_scroll: 'Scroll',

      // About
      about_label: 'About the Firm',
      about_title: 'Independent. Sector-Focused. <span class="text-gold">Operationally Driven.</span>',
      about_p1: 'Austral Harvest Partners is an independent business development and commercial advisory firm focused on the agroindustrial sector.',
      about_p2: 'We operate at the intersection of agricultural production, commodity trade, and cross-border commerce — facilitating introductions, structuring commercial relationships, and coordinating negotiations between Latin American producers and international buyers.',
      about_p3: 'We are not a bank, a fund, or a regulated financial institution. We are professionals with direct sector knowledge, cultural fluency across markets, and a clear mandate: to create tangible commercial value through disciplined execution and relevant market access.',

      // Value Proposition
      vp1_title: 'Discretion',
      vp1_text: 'Every mandate is handled under strict confidentiality. Information flows only where it should, when it should, and to whom it should.',
      vp2_title: 'Sector Knowledge',
      vp2_text: 'We understand the agroindustrial value chain — from farmgate to port, from production cycles to trade dynamics. This is not generic consulting.',
      vp3_title: 'Disciplined Execution',
      vp3_text: 'We commit to mandates we can deliver. No overextension, no empty promises. We work on what we know and where we can add measurable value.',
      vp4_title: 'Long-Term Orientation',
      vp4_text: 'We build relationships, not transactions. Our work is designed to compound value over successive commercial cycles, not to close a single deal.',

      // Services
      services_label: 'Services',
      services_title: 'What We <span class="text-gold">Do</span>',
      services_subtitle: 'Practical, clearly defined services for companies and principals operating in or entering the agroindustrial trade space.',
      svc1_title: 'Commercial Representation',
      svc1_desc: 'We act as your commercial eyes and hands in Latin American markets — identifying counterparties, protecting your interests, and ensuring alignment between your objectives and local execution.',
      svc2_title: 'Cross-Border Business Development',
      svc2_desc: 'Structured introductions between qualified principals across jurisdictions. We map the relevant counterparties, prepare the commercial rationale, and facilitate the initial engagement.',
      svc3_title: 'Agricultural Commodity Sourcing',
      svc3_desc: 'Access to verified producers and cooperatives for grains, oilseeds, proteins, and specialty crops. We coordinate supply-side qualification, quality parameters, and logistics alignment.',
      svc4_title: 'Preliminary Asset Evaluation',
      svc4_desc: 'Initial commercial assessment of productive assets — farmland, processing facilities, storage infrastructure — focused on operational viability, market positioning, and commercial context. Not a formal valuation.',
      svc5_title: 'Commercial Due Diligence',
      svc5_desc: 'Before you commit, we verify. Counterparty background, operational capacity, supply chain reliability, and market conditions — providing clarity for informed commercial decisions.',
      svc6_title: 'Market Intelligence & Strategic Advisory',
      svc6_desc: 'Sector-specific insights on pricing dynamics, trade flows, regulatory shifts, and competitive landscapes. Designed for principals who need actionable context, not generic reports.',
      learn_more: 'Inquire',

      // Markets
      markets_label: 'Markets',
      markets_title: 'Where We <span class="text-gold">Operate</span>',
      markets_subtitle: 'Our work connects supply-origin regions with demand-driven markets. We focus where we have direct knowledge and established relationships.',
      market_latam_title: '<span>🌎</span> Latin America — Supply Origin',
      market_latam_desc: 'The Southern Cone and Andean regions represent some of the world\'s most competitive agricultural production zones. We work directly with producers, cooperatives, and commercial operators across these corridors.',
      market_intl_title: '<span>🌏</span> International — Demand Markets',
      market_intl_desc: 'We engage with buyers, importers, and commercial groups in markets where Latin American agroindustrial products hold structural demand — with a particular focus on the Middle East, East Asia, and selected global corridors.',
      focus_title: 'Sector <span class="text-gold">Focus</span>',
      focus1_title: 'Grains & Oilseeds',
      focus1_desc: 'Soybeans, corn, wheat, sorghum, and their processed derivatives across the Southern Cone export corridors.',
      focus2_title: 'Proteins',
      focus2_desc: 'Beef, poultry, and aquaculture products from established producing regions to premium international markets.',
      focus3_title: 'Productive Assets & Infrastructure',
      focus3_desc: 'Farmland, processing facilities, storage, and logistics infrastructure across the agroindustrial value chain.',

      // Approach
      approach_label: 'Our Approach',
      approach_title: 'How We <span class="text-gold">Work</span>',
      approach_subtitle: 'Every engagement follows a structured process. We don\'t improvise — we prepare, we qualify, and we execute with precision.',
      step1_title: 'Mandate Understanding',
      step1_desc: 'We listen. We understand your commercial objectives, constraints, timeline, and risk appetite before committing to anything.',
      step2_title: 'Opportunity Screening',
      step2_desc: 'We filter. Not every lead deserves your attention. We qualify opportunities against your criteria before presenting them.',
      step3_title: 'Counterparty Introduction',
      step3_desc: 'We connect. Structured introductions between qualified principals, with context, preparation, and commercial rationale.',
      step4_title: 'Negotiation Coordination',
      step4_desc: 'We facilitate. We support the commercial dialogue, align expectations, and help navigate cultural and technical complexities.',
      step5_title: 'Follow-Through',
      step5_desc: 'We stay. Our engagement doesn\'t end at the handshake. We monitor execution, address friction points, and protect the relationship.',

      // CTA
      cta_title: 'Looking for a <span class="text-gold">Serious Counterpart</span>?',
      cta_desc: 'If you operate in the agroindustrial space and need structured commercial support across borders — let\'s have a conversation.',
      cta_btn1: 'Start a Conversation <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',

      // Insights
      insights_label: 'Insights',
      insights_title: 'Market <span class="text-gold">Perspective</span>',
      insight1_cat: 'Trade Dynamics',
      insight1_title: 'Southern Cone Grain Flows: What Buyers Should Watch in the Coming Cycle',
      insight1_desc: 'A sector note on projected export volumes, port capacity constraints, and pricing signals across Argentina, Brazil, and Paraguay.',
      insight1_date: 'April 2026',
      insight2_cat: 'Commercial Strategy',
      insight2_title: 'Entering the GCC as a LATAM Agri Exporter: Practical Considerations',
      insight2_desc: 'Key regulatory, logistical, and cultural factors for Latin American producers exploring direct commercial relationships with Gulf-based buyers.',
      insight2_date: 'March 2026',
      insight3_cat: 'Sector View',
      insight3_title: 'Post-Harvest Infrastructure: An Underserved Segment in LATAM Agriculture',
      insight3_desc: 'Why cold-chain, storage, and conditioning infrastructure remain among the most compelling commercial opportunities in the region.',
      insight3_date: 'February 2026',
      read_more: 'Read',

      // Contact
      contact_label: 'Contact',
      contact_title: 'Let\'s <span class="text-gold">Talk</span>',
      contact_desc: 'If you have a specific commercial objective in the agroindustrial sector and are looking for a serious, discreet counterpart — reach out. We respond to every qualified inquiry.',
      contact_email_label: 'Email',
      contact_base_label: 'Base of Operations',
      form_title: 'Send an Inquiry',
      form_fname: 'Full Name *',
      form_company: 'Company / Organization',
      form_email: 'Email *',
      form_phone: 'Phone',
      form_interest: 'Area of Interest',
      form_message: 'Message *',
      form_submit: 'Send Inquiry <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      form_note: 'All inquiries are treated with strict confidentiality.',
      form_interest_default: 'Select',
      form_opt_representation: 'Commercial Representation',
      form_opt_sourcing: 'Commodity Sourcing',
      form_opt_bizdev: 'Business Development',
      form_opt_evaluation: 'Asset Evaluation',
      form_opt_intelligence: 'Market Intelligence',
      form_opt_other: 'Other',
      form_fname_ph: 'Your name',
      form_company_ph: 'Your organization',
      form_message_ph: 'Briefly describe your commercial objective or inquiry...',

      // Footer
      footer_desc: 'Independent advisory firm focused on cross-border business development and commercial representation in the agroindustrial sector.',
      footer_services: 'Services',
      footer_svc1: 'Commercial Representation',
      footer_svc2: 'Business Development',
      footer_svc3: 'Commodity Sourcing',
      footer_svc4: 'Market Intelligence',
      footer_company: 'Company',
      footer_about: 'About',
      footer_approach: 'Approach',
      footer_markets_link: 'Markets',
      footer_insights: 'Insights',
      footer_contact: 'Contact',
      footer_markets: 'Focus Regions',
      footer_latam: 'Latin America',
      footer_me: 'Middle East',
      footer_asia: 'East Asia',
      footer_rights: 'All rights reserved.',
      footer_privacy: 'Privacy Policy',
      footer_terms: 'Terms',
      disclaimer: '<strong>Disclaimer:</strong> The information contained on this website is provided for general informational purposes only and does not constitute a public offering, investment solicitation, financial recommendation, or legal or tax advice. Austral Harvest Partners is not a regulated financial institution, investment fund, or licensed broker-dealer. Any potential transaction is subject to independent review, due diligence, and formal documentation between the corresponding parties. Past references to sectors, markets, or commercial dynamics do not imply guaranteed outcomes.',
    },

    es: {
      // Nav
      nav_about: 'Nosotros',
      nav_services: 'Servicios',
      nav_markets: 'Mercados',
      nav_approach: 'Enfoque',
      nav_insights: 'Análisis',
      nav_contact: 'Contacto',

      // Hero
      hero_label: 'Asesoría Independiente · Enfoque Agroindustrial',
      hero_title: 'Alcance Estratégico,<br><em>Ejecución Disciplinada</em>',
      hero_desc: 'Desarrollamos relaciones comerciales transfronterizas en el sector agroindustrial — conectando la oferta latinoamericana con la demanda internacional mediante un enfoque estructurado y operativo.',
      hero_cta1: 'Conozca Nuestro Enfoque <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      hero_cta2: 'Contacto',
      hero_scroll: 'Desplazar',

      // About
      about_label: 'Sobre la Firma',
      about_title: 'Independiente. Enfocada en el sector. <span class="text-gold">Orientada a la ejecución.</span>',
      about_p1: 'Austral Harvest Partners es una firma independiente de desarrollo de negocios y asesoría comercial enfocada en el sector agroindustrial.',
      about_p2: 'Operamos en la intersección de la producción agrícola, el comercio de commodities y el comercio transfronterizo — facilitando presentaciones, estructurando relaciones comerciales y coordinando negociaciones entre productores latinoamericanos y compradores internacionales.',
      about_p3: 'No somos un banco, un fondo, ni una institución financiera regulada. Somos profesionales con conocimiento directo del sector, fluidez cultural entre mercados y un mandato claro: generar valor comercial tangible a través de ejecución disciplinada y acceso relevante a mercados.',

      // Value Proposition
      vp1_title: 'Discreción',
      vp1_text: 'Cada mandato se maneja bajo estricta confidencialidad. La información fluye solo hacia donde debe, cuando debe y a quien corresponde.',
      vp2_title: 'Conocimiento Sectorial',
      vp2_text: 'Entendemos la cadena de valor agroindustrial — desde la tranquera hasta el puerto, desde los ciclos productivos hasta la dinámica comercial. Esto no es consultoría genérica.',
      vp3_title: 'Ejecución Disciplinada',
      vp3_text: 'Nos comprometemos con mandatos que podemos cumplir. Sin sobreextensión, sin promesas vacías. Trabajamos en lo que conocemos y donde podemos agregar valor medible.',
      vp4_title: 'Orientación de Largo Plazo',
      vp4_text: 'Construimos relaciones, no transacciones. Nuestro trabajo está diseñado para generar valor compuesto a lo largo de sucesivos ciclos comerciales, no para cerrar un solo negocio.',

      // Services
      services_label: 'Servicios',
      services_title: 'Qué <span class="text-gold">Hacemos</span>',
      services_subtitle: 'Servicios prácticos y claramente definidos para empresas y principales que operan o buscan ingresar al espacio comercial agroindustrial.',
      svc1_title: 'Representación Comercial',
      svc1_desc: 'Actuamos como sus ojos y manos comerciales en mercados latinoamericanos — identificando contrapartes, protegiendo sus intereses y asegurando la alineación entre sus objetivos y la ejecución local.',
      svc2_title: 'Desarrollo de Negocios Transfronterizos',
      svc2_desc: 'Presentaciones estructuradas entre principales calificados en distintas jurisdicciones. Mapeamos las contrapartes relevantes, preparamos la fundamentación comercial y facilitamos el acercamiento inicial.',
      svc3_title: 'Abastecimiento de Commodities Agrícolas',
      svc3_desc: 'Acceso a productores y cooperativas verificados para granos, oleaginosas, proteínas y cultivos especializados. Coordinamos calificación de proveedores, parámetros de calidad y alineación logística.',
      svc4_title: 'Evaluación Preliminar de Activos',
      svc4_desc: 'Evaluación comercial inicial de activos productivos — tierras agrícolas, plantas de procesamiento, infraestructura de almacenamiento — enfocada en viabilidad operativa, posicionamiento de mercado y contexto comercial. No constituye una valuación formal.',
      svc5_title: 'Debida Diligencia Comercial',
      svc5_desc: 'Antes de comprometerse, verificamos. Antecedentes de contrapartes, capacidad operativa, confiabilidad de la cadena de suministro y condiciones de mercado — brindando claridad para decisiones comerciales informadas.',
      svc6_title: 'Inteligencia de Mercado y Asesoría Estratégica',
      svc6_desc: 'Insights sectoriales sobre dinámica de precios, flujos comerciales, cambios regulatorios y panoramas competitivos. Diseñado para principales que necesitan contexto accionable, no reportes genéricos.',
      learn_more: 'Consultar',

      // Markets
      markets_label: 'Mercados',
      markets_title: 'Dónde <span class="text-gold">Operamos</span>',
      markets_subtitle: 'Nuestro trabajo conecta regiones de origen de oferta con mercados impulsados por la demanda. Nos enfocamos donde tenemos conocimiento directo y relaciones establecidas.',
      market_latam_title: '<span>🌎</span> América Latina — Origen de Oferta',
      market_latam_desc: 'El Cono Sur y la región Andina representan algunas de las zonas de producción agrícola más competitivas del mundo. Trabajamos directamente con productores, cooperativas y operadores comerciales en estos corredores.',
      market_intl_title: '<span>🌏</span> Internacional — Mercados de Demanda',
      market_intl_desc: 'Nos vinculamos con compradores, importadores y grupos comerciales en mercados donde los productos agroindustriales latinoamericanos tienen demanda estructural — con foco particular en Medio Oriente, Asia Oriental y corredores globales seleccionados.',
      focus_title: 'Enfoque <span class="text-gold">Sectorial</span>',
      focus1_title: 'Granos y Oleaginosas',
      focus1_desc: 'Soja, maíz, trigo, sorgo y sus derivados procesados a lo largo de los corredores de exportación del Cono Sur.',
      focus2_title: 'Proteínas',
      focus2_desc: 'Carne vacuna, avícola y productos acuícolas desde regiones productoras establecidas hacia mercados internacionales premium.',
      focus3_title: 'Activos Productivos e Infraestructura',
      focus3_desc: 'Tierras agrícolas, plantas de procesamiento, almacenamiento e infraestructura logística a lo largo de la cadena de valor agroindustrial.',

      // Approach
      approach_label: 'Nuestro Enfoque',
      approach_title: 'Cómo <span class="text-gold">Trabajamos</span>',
      approach_subtitle: 'Cada compromiso sigue un proceso estructurado. No improvisamos — preparamos, calificamos y ejecutamos con precisión.',
      step1_title: 'Comprensión del Mandato',
      step1_desc: 'Escuchamos. Entendemos sus objetivos comerciales, restricciones, plazos y apetito de riesgo antes de comprometernos con nada.',
      step2_title: 'Filtrado de Oportunidades',
      step2_desc: 'Filtramos. No toda oportunidad merece su atención. Calificamos las oportunidades contra sus criterios antes de presentarlas.',
      step3_title: 'Presentación de Contrapartes',
      step3_desc: 'Conectamos. Presentaciones estructuradas entre principales calificados, con contexto, preparación y fundamentación comercial.',
      step4_title: 'Coordinación de Negociación',
      step4_desc: 'Facilitamos. Apoyamos el diálogo comercial, alineamos expectativas y ayudamos a navegar complejidades culturales y técnicas.',
      step5_title: 'Seguimiento',
      step5_desc: 'Permanecemos. Nuestro compromiso no termina en el apretón de manos. Monitoreamos la ejecución, abordamos puntos de fricción y protegemos la relación.',

      // CTA
      cta_title: '¿Busca una <span class="text-gold">Contraparte Seria</span>?',
      cta_desc: 'Si opera en el espacio agroindustrial y necesita soporte comercial estructurado a través de fronteras — conversemos.',
      cta_btn1: 'Iniciar Conversación <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',

      // Insights
      insights_label: 'Análisis',
      insights_title: 'Perspectiva de <span class="text-gold">Mercado</span>',
      insight1_cat: 'Dinámica Comercial',
      insight1_title: 'Flujos de Granos del Cono Sur: Qué Deben Observar los Compradores en el Próximo Ciclo',
      insight1_desc: 'Nota sectorial sobre volúmenes de exportación proyectados, restricciones portuarias y señales de precios en Argentina, Brasil y Paraguay.',
      insight1_date: 'Abril 2026',
      insight2_cat: 'Estrategia Comercial',
      insight2_title: 'Ingresar al CCG como Exportador Agrícola LATAM: Consideraciones Prácticas',
      insight2_desc: 'Factores regulatorios, logísticos y culturales clave para productores latinoamericanos que exploran relaciones comerciales directas con compradores del Golfo.',
      insight2_date: 'Marzo 2026',
      insight3_cat: 'Visión Sectorial',
      insight3_title: 'Infraestructura Post-Cosecha: Un Segmento Desatendido en la Agricultura LATAM',
      insight3_desc: 'Por qué la infraestructura de cadena de frío, almacenamiento y acondicionamiento sigue siendo una de las oportunidades comerciales más atractivas de la región.',
      insight3_date: 'Febrero 2026',
      read_more: 'Leer',

      // Contact
      contact_label: 'Contacto',
      contact_title: '<span class="text-gold">Conversemos</span>',
      contact_desc: 'Si tiene un objetivo comercial específico en el sector agroindustrial y busca una contraparte seria y discreta — escríbanos. Respondemos a cada consulta calificada.',
      contact_email_label: 'Correo',
      contact_base_label: 'Base de Operaciones',
      form_title: 'Enviar Consulta',
      form_fname: 'Nombre Completo *',
      form_company: 'Empresa / Organización',
      form_email: 'Correo *',
      form_phone: 'Teléfono',
      form_interest: 'Área de Interés',
      form_message: 'Mensaje *',
      form_submit: 'Enviar Consulta <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      form_note: 'Todas las consultas se tratan con estricta confidencialidad.',
      form_interest_default: 'Seleccione',
      form_opt_representation: 'Representación Comercial',
      form_opt_sourcing: 'Abastecimiento de Commodities',
      form_opt_bizdev: 'Desarrollo de Negocios',
      form_opt_evaluation: 'Evaluación de Activos',
      form_opt_intelligence: 'Inteligencia de Mercado',
      form_opt_other: 'Otro',
      form_fname_ph: 'Su nombre',
      form_company_ph: 'Su organización',
      form_message_ph: 'Describa brevemente su objetivo comercial o consulta...',

      // Footer
      footer_desc: 'Firma independiente de asesoría enfocada en desarrollo de negocios transfronterizos y representación comercial en el sector agroindustrial.',
      footer_services: 'Servicios',
      footer_svc1: 'Representación Comercial',
      footer_svc2: 'Desarrollo de Negocios',
      footer_svc3: 'Abastecimiento de Commodities',
      footer_svc4: 'Inteligencia de Mercado',
      footer_company: 'Empresa',
      footer_about: 'Nosotros',
      footer_approach: 'Enfoque',
      footer_markets_link: 'Mercados',
      footer_insights: 'Análisis',
      footer_contact: 'Contacto',
      footer_markets: 'Regiones de Enfoque',
      footer_latam: 'América Latina',
      footer_me: 'Medio Oriente',
      footer_asia: 'Asia Oriental',
      footer_rights: 'Todos los derechos reservados.',
      footer_privacy: 'Privacidad',
      footer_terms: 'Términos',
      disclaimer: '<strong>Aviso Legal:</strong> La información contenida en este sitio se proporciona con fines exclusivamente informativos y no constituye oferta pública, solicitud de inversión, recomendación financiera, ni asesoría legal o tributaria. Austral Harvest Partners no es una institución financiera regulada, fondo de inversión, ni corredor de valores autorizado. Toda eventual operación se encuentra sujeta a revisión independiente, debida diligencia y documentación formal entre las partes correspondientes. Las referencias a sectores, mercados o dinámicas comerciales no implican resultados garantizados.',
    }
  };

  let currentLang = 'en';

  // ============================================================
  // LANGUAGE SWITCHING
  // ============================================================
  const langToggle = document.getElementById('langToggle');
  const langOptions = langToggle.querySelectorAll('.lang-option');

  function setLanguage(lang) {
    currentLang = lang;
    langToggle.setAttribute('data-active', lang);
    document.documentElement.lang = lang;

    langOptions.forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const text = translations[lang][key];
      if (text !== undefined) {
        if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = text;
        } else {
          el.textContent = text;
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const text = translations[lang][key];
      if (text !== undefined) {
        el.placeholder = text;
      }
    });

    if (lang === 'es') {
      document.title = 'Austral Harvest Partners | Asesoría Agroindustrial Transfronteriza';
    } else {
      document.title = 'Austral Harvest Partners | Cross-Border Agroindustrial Advisory';
    }

    localStorage.setItem('ahp_lang', lang);
  }

  langToggle.addEventListener('click', () => {
    setLanguage(currentLang === 'en' ? 'es' : 'en');
  });

  const savedLang = localStorage.getItem('ahp_lang');
  if (savedLang && savedLang !== 'en') {
    setLanguage(savedLang);
  }

  // ============================================================
  // NAVIGATION
  // ============================================================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const allNavLinks = navLinks.querySelectorAll('a');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  function toggleMobileMenu() {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    mobileOverlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  navToggle.addEventListener('click', toggleMobileMenu);
  mobileOverlay.addEventListener('click', toggleMobileMenu);

  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    const scrollPos = window.pageYOffset + 150;
    sections.forEach(section => {
      const id = section.getAttribute('id');
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        allNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ============================================================
  // SMOOTH SCROLL
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ============================================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ============================================================
  // PARALLAX EFFECT ON HERO
  // ============================================================
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px) scale(1.05)`;
      }
    }, { passive: true });
  }

  // ============================================================
  // CONTACT FORM HANDLING
  // ============================================================
  const form = document.getElementById('inquiryForm');
  const submitBtn = document.getElementById('submitBtn');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const required = form.querySelectorAll('[required]');
      let isValid = true;

      required.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#e74c3c';
          isValid = false;
        }
        if (field.type === 'email' && field.value.trim()) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(field.value)) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
          }
        }
      });

      if (!isValid) return;

      const successMsg = currentLang === 'es' ? '✓ Consulta enviada' : '✓ Inquiry sent';
      submitBtn.innerHTML = `<span>${successMsg}</span>`;
      submitBtn.style.background = 'linear-gradient(135deg, #3d7a55, #2d5a3f)';
      submitBtn.style.color = '#ffffff';
      submitBtn.disabled = true;

      setTimeout(() => {
        form.reset();
        submitBtn.innerHTML = translations[currentLang]['form_submit'];
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        submitBtn.disabled = false;
      }, 4000);
    });

    form.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => { field.style.borderColor = ''; });
    });
  }

  // ============================================================
  // SUBTLE TILT ON SERVICE CARDS
  // ============================================================
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (y - rect.height / 2) / rect.height * -2;
      const rotateY = (x - rect.width / 2) / rect.width * 2;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // ============================================================
  // FOOTER YEAR
  // ============================================================
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
