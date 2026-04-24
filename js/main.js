/* ============================================================
   AUSTRAL HARVEST PARTNERS — Main JavaScript
   Navigation, Animations, Counters, Form Handling, i18n
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // TRANSLATIONS
  // ============================================================
  const translations = {
    en: {
      // Nav
      nav_about: 'About',
      nav_services: 'Services',
      nav_investments: 'Investments',
      nav_markets: 'Markets',
      nav_cases: 'Track Record',
      nav_insights: 'Insights',
      nav_contact: 'Contact Us',

      // Hero
      hero_label: 'Agricultural Investment & Trade Advisory',
      hero_title: 'Bridging Continents,<br><em>Growing Value</em>',
      hero_desc: 'We connect Latin American agricultural and industrial producers with global buyers and investors — structuring deals that maximize returns, mitigate risk, and create lasting commercial partnerships across borders.',
      hero_cta1: 'Explore Opportunities <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      hero_cta2: 'Schedule a Meeting',
      stat_deals: 'Deals Structured (USD)',
      stat_countries: 'Countries Served',
      stat_retention: 'Client Retention',
      hero_scroll: 'Scroll',

      // About
      about_label: 'About the Firm',
      about_title: 'A Strategic Bridge Between <span class="text-gold">Producers</span> and <span class="text-gold">Global Markets</span>',
      about_p1: 'Austral Harvest Partners is a specialized advisory and brokerage firm focused on the agricultural and industrial sectors. We operate at the intersection of capital, commodities, and cross-border trade — connecting Latin American supply capacity with demand from Asia, the Middle East, and beyond.',
      about_p2: 'Our team combines deep sector expertise with institutional-grade deal structuring capabilities. We don\'t just facilitate transactions — we engineer commercial relationships designed for long-term value creation.',
      pillar1_title: 'Confidentiality',
      pillar1_desc: 'Every engagement is handled with strict discretion and information barriers.',
      pillar2_title: 'Execution Speed',
      pillar2_desc: 'Streamlined processes to move from opportunity identification to closing.',
      pillar3_title: 'Global Network',
      pillar3_desc: 'Direct access to verified buyers, producers, and institutional investors.',
      pillar4_title: 'Risk Mitigation',
      pillar4_desc: 'Rigorous due diligence and compliance frameworks for every transaction.',
      mission_title: 'Our Mission',
      mission_text: 'To bridge agricultural and industrial producers in Latin America with global buyers and investors, structuring transactions that maximize value, mitigate risk, and create lasting commercial relationships built on trust and operational excellence.',
      vision_title: 'Our Vision',
      vision_text: 'To be the preeminent advisory and brokerage firm connecting Latin American agroindustrial assets with international capital markets — setting the standard for integrity, execution precision, and cross-border deal structuring.',

      // Services
      services_label: 'Our Services',
      services_title: 'Comprehensive Solutions for <span class="text-gold">Complex Transactions</span>',
      services_subtitle: 'From sourcing to structuring, from due diligence to deal closing — we provide end-to-end capabilities that institutional clients demand.',
      svc1_title: 'Agricultural & Industrial Asset Brokerage',
      svc1_desc: 'We identify, evaluate, and execute the acquisition or divestiture of agricultural land, processing facilities, storage infrastructure, and industrial assets across Latin America — connecting sellers with qualified international buyers.',
      svc2_title: 'International Deal Structuring',
      svc2_desc: 'Complex cross-border transactions require meticulous structuring. We design deal architectures that address regulatory compliance, tax efficiency, currency risk, and counterparty protection — ensuring all parties are aligned.',
      svc3_title: 'Commodity Sourcing & Supply Chain',
      svc3_desc: 'Direct access to verified producers of soybeans, corn, wheat, beef, sugar, coffee, and specialty crops. We negotiate supply agreements, manage quality assurance protocols, and coordinate logistics for large-scale procurement.',
      svc4_title: 'Commercial Representation',
      svc4_desc: 'We serve as your trusted commercial representative in Latin American markets — protecting your interests, managing counterparty relationships, overseeing contract execution, and ensuring operational alignment with your strategic goals.',
      svc5_title: 'Investment Opportunity Evaluation',
      svc5_desc: 'Comprehensive assessment of agricultural and industrial investment targets, including financial modeling, market positioning analysis, operational due diligence, and risk-adjusted return projections tailored to your investment thesis.',
      svc6_title: 'Commercial Due Diligence',
      svc6_desc: 'Before you commit capital, we verify. Our due diligence process covers counterparty creditworthiness, regulatory standing, operational capacity, supply chain integrity, and market conditions — giving you clarity before every decision.',
      svc7_title: 'International Counterparty Management',
      svc7_desc: 'Managing relationships across cultures, time zones, and regulatory frameworks demands specialized expertise. We serve as the central coordination point between all parties — from initial introductions through contract negotiation, execution, performance monitoring, and dispute resolution. Our role ensures that commercial relationships not only close successfully but endure and compound value over time.',
      svc7_link: 'Discuss Your Requirements',
      learn_more: 'Learn More',

      // Investments
      inv_label: 'Investment Opportunities',
      inv_title: 'Curated, Pre-Vetted <span class="text-gold">Opportunities</span>',
      inv_subtitle: 'Access exclusive investment opportunities across the Latin American agroindustrial value chain — each rigorously evaluated by our team before presentation.',
      inv1_badge: 'Active — Q2 2026',
      inv1_title: 'Soybean Processing Facility Expansion',
      inv1_desc: 'Strategic equity participation in the expansion of a vertically-integrated soybean processing complex in the Argentine Pampas. The facility operates at 85% capacity with existing offtake agreements covering 70% of projected output.',
      inv1_horizon: '5 Years',
      inv2_badge: 'Pipeline — Q3 2026',
      inv2_title: 'Tropical Fruit Export Platform',
      inv2_desc: 'Acquisition and consolidation of premium tropical fruit farms in Colombia and Ecuador, coupled with cold-chain logistics infrastructure. Target markets include the Middle East and Southeast Asia premium retail segments.',
      inv2_horizon: '7 Years',
      inv3_badge: 'Under Review',
      inv3_title: 'Grain Storage & Logistics Network',
      inv3_desc: 'Development of a network of modern grain storage and conditioning facilities across Brazil\'s Cerrado region, strategically positioned along primary export corridors to serve both domestic processors and international buyers.',
      inv3_horizon: '8 Years',
      metric_irr: 'Projected IRR',
      metric_raise: 'Target Raise',
      metric_horizon: 'Time Horizon',
      metric_geo: 'Geography',
      inv_cta_text: 'All opportunities are presented under strict confidentiality agreements. Qualified investors may request detailed information memoranda.',
      inv_cta_btn: 'Request Investment Details <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',

      // Markets
      markets_label: 'Our Markets',
      markets_title: 'Operating Across <span class="text-gold">Three Continents</span>',
      markets_subtitle: 'We maintain active commercial relationships and operational capabilities across key agricultural and industrial markets worldwide.',
      market_latam_title: '<span>🌎</span> Latin America (Supply Origin)',
      market_latam_desc: 'Our primary supply base spans the most productive agricultural regions on Earth. We work directly with producers, cooperatives, and processing facilities across the Southern Cone, Andean region, and Central American corridors.',
      market_asia_title: '<span>🌏</span> Asia & Middle East (Demand Markets)',
      market_asia_desc: 'We serve institutional buyers, sovereign importers, food processors, and trading houses across high-growth demand markets — facilitating large-scale procurement and building long-term supply partnerships.',
      corridors_title: 'Key <span class="text-gold">Trade Corridors</span>',
      corridor1_title: 'Grains & Oilseeds',
      corridor1_desc: 'Southern Cone → East Asia & Middle East. Soybeans, corn, wheat, sorghum, and derivatives.',
      corridor2_title: 'Proteins & Livestock',
      corridor2_desc: 'Argentina, Brazil, Uruguay → Gulf States & Southeast Asia. Premium beef, poultry, and aquaculture.',
      corridor3_title: 'Industrial & Processing',
      corridor3_desc: 'Cross-border M&A and JVs in food processing, bio-energy, fertilizers, and agricultural technology.',

      // Partners
      partners_label: 'Strategic Partners',
      partners_title: 'An Ecosystem Built on <span class="text-gold">Trust & Expertise</span>',
      partners_subtitle: 'Our network extends beyond clients — we maintain strategic alliances with leading organizations across the agroindustrial value chain.',
      partner1_title: 'Financial Institutions',
      partner1_desc: 'Investment banks, development finance institutions, and private credit providers specialized in agricultural lending.',
      partner2_title: 'Legal & Compliance',
      partner2_desc: 'International law firms with expertise in cross-border agricultural transactions, trade law, and regulatory compliance.',
      partner3_title: 'Logistics & Trade',
      partner3_desc: 'Global commodity traders, shipping lines, port operators, and cold-chain logistics providers across key corridors.',
      partner4_title: 'Technical Advisors',
      partner4_desc: 'Agronomists, environmental consultants, quality certification bodies, and agri-tech specialists.',
      net_partners: 'Network Partners',
      net_countries: 'Countries Active',
      net_clients: 'Institutional Clients',
      net_years: 'Years of Operations',

      // Cases
      cases_label: 'Track Record',
      cases_title: 'Delivering Results <span class="text-gold">Across Borders</span>',
      cases_subtitle: 'Selected engagements that demonstrate our capacity to execute complex, high-value transactions in the agroindustrial space.',
      case1_tag: 'Commodity Sourcing',
      case1_title: 'Multi-Year Soybean Offtake Agreement',
      case1_desc: 'Structured a five-year supply agreement between a Brazilian soybean cooperative and a major Chinese crusher, including price hedging mechanisms, quality certification protocols, and logistics coordination through Santos port.',
      case_outcomes: 'Key Outcomes',
      case1_r1: 'USD 380M total contract value over 5 years',
      case1_r2: '200,000 MT annual volume commitment',
      case1_r3: 'Zero supply disruptions in 3 years of execution',
      case1_r4: 'Price mechanism saved buyer 8% vs. spot market average',
      case2_tag: 'M&A Advisory',
      case2_title: 'Cross-Border Fruit Processing Acquisition',
      case2_desc: 'Advised a Gulf-based food conglomerate on the acquisition of a citrus processing facility in Argentina. Managed the entire process from target identification through due diligence, valuation, and deal closing.',
      case2_r1: 'USD 67M enterprise value transaction',
      case2_r2: 'Completed in 14 months from mandate to close',
      case2_r3: 'Buyer achieved 2.3x EBITDA uplift in 24 months post-acquisition',
      case2_r4: 'Opened 3 new export markets for the facility',
      case3_tag: 'Investment Structuring',
      case3_title: 'Agricultural Land Portfolio Assembly',
      case3_desc: 'Assembled and structured a portfolio of premium agricultural parcels in Uruguay\'s Litoral region for a consortium of Middle Eastern institutional investors, including operating farm management and export logistics.',
      case3_r1: '12,000 hectares consolidated in 18 months',
      case3_r2: 'USD 95M total investment deployed',
      case3_r3: '21% IRR realized over the first 3 years',
      case3_r4: 'Full regulatory compliance across 3 jurisdictions',

      // CTA
      cta_title: 'Ready to Explore <span class="text-gold">New Opportunities</span>?',
      cta_desc: 'Whether you\'re looking to invest in Latin American agriculture, source commodities at scale, or structure a complex cross-border deal — we\'re ready to help.',
      cta_btn1: 'Start a Conversation <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      cta_btn2: 'View Opportunities',

      // Insights
      insights_label: 'Insights & Analysis',
      insights_title: 'Market <span class="text-gold">Intelligence</span>',
      insights_viewall: 'View All <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      insight1_cat: 'Market Report',
      insight1_title: 'Latin American Grain Exports: 2026 Outlook and Pricing Dynamics',
      insight1_desc: 'An in-depth analysis of projected harvest volumes, export capacity constraints, and pricing dynamics for soybeans, corn, and wheat across the Southern Cone.',
      insight1_date: 'April 2026',
      insight2_cat: 'Advisory Note',
      insight2_title: 'Navigating FX Risk in Agricultural Trade Between LATAM and the GCC',
      insight2_desc: 'Practical strategies for managing currency exposure in long-term commodity supply agreements between Latin American exporters and Gulf Cooperation Council buyers.',
      insight2_date: 'March 2026',
      insight3_cat: 'Industry Perspective',
      insight3_title: 'Cold-Chain Infrastructure: The Next Frontier for Agricultural Investment',
      insight3_desc: 'Why post-harvest logistics and cold-chain systems represent one of the highest-return investment opportunities in the Latin American agroindustrial sector.',
      insight3_date: 'February 2026',
      read_more: 'Read More',

      // Contact
      contact_label: 'Get in Touch',
      contact_title: 'Let\'s Discuss Your <span class="text-gold">Next Move</span>',
      contact_desc: 'Whether you\'re an investor seeking exposure to Latin American agriculture, a buyer looking for reliable commodity supply, or a producer seeking international market access — we\'re here to help structure the right solution.',
      contact_email_label: 'Email',
      contact_offices_label: 'Offices',
      contact_hours_label: 'Business Hours',
      contact_hours_value: 'Monday – Friday: 9:00 AM – 6:00 PM (GMT-3)<br>Available globally by appointment',
      form_title: 'Send an Inquiry',
      form_fname: 'First Name *',
      form_lname: 'Last Name *',
      form_email: 'Email Address *',
      form_phone: 'Phone Number',
      form_company: 'Company / Organization',
      form_interest: 'Area of Interest *',
      form_message: 'Message *',
      form_submit: 'Send Inquiry <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      form_note: 'All inquiries are treated with strict confidentiality. We typically respond within 24 business hours.',
      form_interest_default: 'Select your area of interest',
      form_opt_investment: 'Investment Opportunities',
      form_opt_sourcing: 'Commodity Sourcing',
      form_opt_brokerage: 'Asset Brokerage',
      form_opt_structuring: 'Deal Structuring',
      form_opt_representation: 'Commercial Representation',
      form_opt_dd: 'Due Diligence Services',
      form_opt_partnership: 'Strategic Partnership',
      form_opt_other: 'Other',
      form_fname_ph: 'John',
      form_lname_ph: 'Smith',
      form_company_ph: 'Your company name',
      form_message_ph: 'Tell us about your requirements, investment interest, or how we can assist you...',

      // Footer
      footer_desc: 'Bridging continents, growing value. Leading advisory and brokerage firm connecting Latin American agroindustrial assets with international capital and commodity markets.',
      footer_services: 'Services',
      footer_svc1: 'Asset Brokerage',
      footer_svc2: 'Deal Structuring',
      footer_svc3: 'Commodity Sourcing',
      footer_svc4: 'Commercial Representation',
      footer_svc5: 'Due Diligence',
      footer_company: 'Company',
      footer_about: 'About Us',
      footer_track: 'Track Record',
      footer_partners: 'Strategic Partners',
      footer_insights: 'Insights',
      footer_contact: 'Contact',
      footer_markets: 'Markets',
      footer_latam: 'Latin America',
      footer_asia: 'East Asia',
      footer_me: 'Middle East',
      footer_inv: 'Investment Opportunities',
      footer_rights: 'All rights reserved.',
      footer_privacy: 'Privacy Policy',
      footer_terms: 'Terms of Service',
      footer_disclaimer: 'Disclaimer',
    },

    es: {
      // Nav
      nav_about: 'Nosotros',
      nav_services: 'Servicios',
      nav_investments: 'Inversiones',
      nav_markets: 'Mercados',
      nav_cases: 'Trayectoria',
      nav_insights: 'Análisis',
      nav_contact: 'Contáctenos',

      // Hero
      hero_label: 'Asesoría en Inversión Agrícola y Comercio Internacional',
      hero_title: 'Conectando Continentes,<br><em>Generando Valor</em>',
      hero_desc: 'Conectamos productores agrícolas e industriales de América Latina con compradores e inversores globales — estructurando negocios que maximizan retornos, mitigan riesgos y crean alianzas comerciales duraderas a través de fronteras.',
      hero_cta1: 'Explorar Oportunidades <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      hero_cta2: 'Agendar Reunión',
      stat_deals: 'Negocios Estructurados (USD)',
      stat_countries: 'Países Atendidos',
      stat_retention: 'Retención de Clientes',
      hero_scroll: 'Desplazar',

      // About
      about_label: 'Sobre la Firma',
      about_title: 'Un Puente Estratégico entre <span class="text-gold">Productores</span> y <span class="text-gold">Mercados Globales</span>',
      about_p1: 'Austral Harvest Partners es una firma especializada en asesoría y corretaje enfocada en los sectores agrícola e industrial. Operamos en la intersección del capital, los commodities y el comercio transfronterizo — conectando la capacidad productiva de América Latina con la demanda de Asia, Medio Oriente y más allá.',
      about_p2: 'Nuestro equipo combina profunda experiencia sectorial con capacidades de estructuración de negocios de grado institucional. No solo facilitamos transacciones — diseñamos relaciones comerciales orientadas a la creación de valor a largo plazo.',
      pillar1_title: 'Confidencialidad',
      pillar1_desc: 'Cada operación se maneja con estricta discreción y barreras de información.',
      pillar2_title: 'Velocidad de Ejecución',
      pillar2_desc: 'Procesos optimizados para avanzar desde la identificación de oportunidades hasta el cierre.',
      pillar3_title: 'Red Global',
      pillar3_desc: 'Acceso directo a compradores, productores e inversores institucionales verificados.',
      pillar4_title: 'Mitigación de Riesgos',
      pillar4_desc: 'Marcos rigurosos de debida diligencia y cumplimiento para cada transacción.',
      mission_title: 'Nuestra Misión',
      mission_text: 'Conectar a los productores agrícolas e industriales de América Latina con compradores e inversores globales, estructurando transacciones que maximicen el valor, mitiguen riesgos y creen relaciones comerciales duraderas basadas en la confianza y la excelencia operativa.',
      vision_title: 'Nuestra Visión',
      vision_text: 'Ser la firma preeminente de asesoría y corretaje que conecta activos agroindustriales de América Latina con mercados de capitales internacionales — estableciendo el estándar en integridad, precisión en la ejecución y estructuración de negocios transfronterizos.',

      // Services
      services_label: 'Nuestros Servicios',
      services_title: 'Soluciones Integrales para <span class="text-gold">Transacciones Complejas</span>',
      services_subtitle: 'Desde el abastecimiento hasta la estructuración, desde la debida diligencia hasta el cierre — brindamos capacidades de extremo a extremo que los clientes institucionales demandan.',
      svc1_title: 'Corretaje de Activos Agrícolas e Industriales',
      svc1_desc: 'Identificamos, evaluamos y ejecutamos la adquisición o venta de tierras agrícolas, plantas de procesamiento, infraestructura de almacenamiento y activos industriales en toda América Latina — conectando vendedores con compradores internacionales calificados.',
      svc2_title: 'Estructuración de Negocios Internacionales',
      svc2_desc: 'Las transacciones transfronterizas complejas requieren una estructuración meticulosa. Diseñamos arquitecturas de negocios que abordan el cumplimiento regulatorio, la eficiencia fiscal, el riesgo cambiario y la protección de contrapartes — asegurando la alineación de todas las partes.',
      svc3_title: 'Abastecimiento de Commodities y Cadena de Suministro',
      svc3_desc: 'Acceso directo a productores verificados de soja, maíz, trigo, carne, azúcar, café y cultivos especializados. Negociamos acuerdos de suministro, gestionamos protocolos de aseguramiento de calidad y coordinamos logística para adquisiciones a gran escala.',
      svc4_title: 'Representación Comercial',
      svc4_desc: 'Servimos como su representante comercial de confianza en mercados latinoamericanos — protegiendo sus intereses, gestionando relaciones con contrapartes, supervisando la ejecución de contratos y asegurando la alineación operativa con sus objetivos estratégicos.',
      svc5_title: 'Evaluación de Oportunidades de Inversión',
      svc5_desc: 'Evaluación integral de objetivos de inversión agrícola e industrial, incluyendo modelado financiero, análisis de posicionamiento de mercado, debida diligencia operativa y proyecciones de retorno ajustadas por riesgo adaptadas a su tesis de inversión.',
      svc6_title: 'Debida Diligencia Comercial',
      svc6_desc: 'Antes de comprometer capital, verificamos. Nuestro proceso de debida diligencia cubre solvencia de contrapartes, situación regulatoria, capacidad operativa, integridad de la cadena de suministro y condiciones de mercado — brindándole claridad antes de cada decisión.',
      svc7_title: 'Gestión de Contrapartes Internacionales',
      svc7_desc: 'Gestionar relaciones entre culturas, husos horarios y marcos regulatorios exige experiencia especializada. Servimos como punto central de coordinación entre todas las partes — desde presentaciones iniciales hasta negociación de contratos, ejecución, monitoreo de desempeño y resolución de disputas. Nuestro rol asegura que las relaciones comerciales no solo se cierren exitosamente sino que perduren y generen valor compuesto en el tiempo.',
      svc7_link: 'Discuta Sus Requerimientos',
      learn_more: 'Más Información',

      // Investments
      inv_label: 'Oportunidades de Inversión',
      inv_title: 'Oportunidades Curadas y <span class="text-gold">Pre-Evaluadas</span>',
      inv_subtitle: 'Acceda a oportunidades de inversión exclusivas a lo largo de la cadena de valor agroindustrial de América Latina — cada una rigurosamente evaluada por nuestro equipo antes de su presentación.',
      inv1_badge: 'Activa — Q2 2026',
      inv1_title: 'Expansión de Planta de Procesamiento de Soja',
      inv1_desc: 'Participación estratégica en la expansión de un complejo de procesamiento de soja verticalmente integrado en la Pampa argentina. La planta opera al 85% de capacidad con acuerdos de compra existentes que cubren el 70% de la producción proyectada.',
      inv1_horizon: '5 Años',
      inv2_badge: 'Pipeline — Q3 2026',
      inv2_title: 'Plataforma de Exportación de Frutas Tropicales',
      inv2_desc: 'Adquisición y consolidación de fincas de frutas tropicales premium en Colombia y Ecuador, junto con infraestructura logística de cadena de frío. Los mercados objetivo incluyen segmentos retail premium de Medio Oriente y el Sudeste Asiático.',
      inv2_horizon: '7 Años',
      inv3_badge: 'En Revisión',
      inv3_title: 'Red de Almacenamiento y Logística de Granos',
      inv3_desc: 'Desarrollo de una red de instalaciones modernas de almacenamiento y acondicionamiento de granos en la región del Cerrado brasileño, estratégicamente posicionadas a lo largo de los principales corredores de exportación.',
      inv3_horizon: '8 Años',
      metric_irr: 'TIR Proyectada',
      metric_raise: 'Meta de Capital',
      metric_horizon: 'Horizonte',
      metric_geo: 'Geografía',
      inv_cta_text: 'Todas las oportunidades se presentan bajo estrictos acuerdos de confidencialidad. Los inversores calificados pueden solicitar memorandos de información detallados.',
      inv_cta_btn: 'Solicitar Detalles de Inversión <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',

      // Markets
      markets_label: 'Nuestros Mercados',
      markets_title: 'Operando en <span class="text-gold">Tres Continentes</span>',
      markets_subtitle: 'Mantenemos relaciones comerciales activas y capacidades operativas en los principales mercados agrícolas e industriales del mundo.',
      market_latam_title: '<span>🌎</span> América Latina (Origen de Suministro)',
      market_latam_desc: 'Nuestra base de suministro principal abarca las regiones agrícolas más productivas del mundo. Trabajamos directamente con productores, cooperativas y plantas de procesamiento en el Cono Sur, la región Andina y los corredores centroamericanos.',
      market_asia_title: '<span>🌏</span> Asia y Medio Oriente (Mercados de Demanda)',
      market_asia_desc: 'Atendemos compradores institucionales, importadores soberanos, procesadores de alimentos y casas de comercio en mercados de alto crecimiento — facilitando adquisiciones a gran escala y construyendo alianzas de suministro a largo plazo.',
      corridors_title: 'Principales <span class="text-gold">Corredores Comerciales</span>',
      corridor1_title: 'Granos y Oleaginosas',
      corridor1_desc: 'Cono Sur → Asia Oriental y Medio Oriente. Soja, maíz, trigo, sorgo y derivados.',
      corridor2_title: 'Proteínas y Ganadería',
      corridor2_desc: 'Argentina, Brasil, Uruguay → Estados del Golfo y Sudeste Asiático. Carne vacuna, avícola y acuicultura premium.',
      corridor3_title: 'Industrial y Procesamiento',
      corridor3_desc: 'M&A transfronterizo y Joint Ventures en procesamiento de alimentos, bioenergía, fertilizantes y tecnología agrícola.',

      // Partners
      partners_label: 'Socios Estratégicos',
      partners_title: 'Un Ecosistema Construido sobre <span class="text-gold">Confianza y Experiencia</span>',
      partners_subtitle: 'Nuestra red se extiende más allá de los clientes — mantenemos alianzas estratégicas con organizaciones líderes en toda la cadena de valor agroindustrial.',
      partner1_title: 'Instituciones Financieras',
      partner1_desc: 'Bancos de inversión, instituciones de financiamiento al desarrollo y proveedores de crédito privado especializados en financiamiento agrícola.',
      partner2_title: 'Legal y Cumplimiento',
      partner2_desc: 'Firmas de abogados internacionales con experiencia en transacciones agrícolas transfronterizas, derecho comercial y cumplimiento regulatorio.',
      partner3_title: 'Logística y Comercio',
      partner3_desc: 'Comercializadores globales de commodities, líneas navieras, operadores portuarios y proveedores de logística de cadena de frío.',
      partner4_title: 'Asesores Técnicos',
      partner4_desc: 'Agrónomos, consultores ambientales, organismos de certificación de calidad y especialistas en agro-tecnología.',
      net_partners: 'Socios de Red',
      net_countries: 'Países Activos',
      net_clients: 'Clientes Institucionales',
      net_years: 'Años de Operaciones',

      // Cases
      cases_label: 'Trayectoria',
      cases_title: 'Entregando Resultados <span class="text-gold">A Través de Fronteras</span>',
      cases_subtitle: 'Operaciones seleccionadas que demuestran nuestra capacidad para ejecutar transacciones complejas y de alto valor en el espacio agroindustrial.',
      case1_tag: 'Abastecimiento de Commodities',
      case1_title: 'Acuerdo de Compra de Soja Multi-Anual',
      case1_desc: 'Estructuramos un acuerdo de suministro a cinco años entre una cooperativa de soja brasileña y una importante trituradora china, incluyendo mecanismos de cobertura de precios, protocolos de certificación de calidad y coordinación logística a través del puerto de Santos.',
      case_outcomes: 'Resultados Clave',
      case1_r1: 'USD 380M valor total del contrato en 5 años',
      case1_r2: '200.000 TM de compromiso anual de volumen',
      case1_r3: 'Cero interrupciones de suministro en 3 años de ejecución',
      case1_r4: 'Mecanismo de precio ahorró al comprador 8% vs. promedio spot',
      case2_tag: 'Asesoría M&A',
      case2_title: 'Adquisición Transfronteriza de Planta de Procesamiento de Frutas',
      case2_desc: 'Asesoramos a un conglomerado alimenticio del Golfo en la adquisición de una planta de procesamiento de cítricos en Argentina. Gestionamos todo el proceso desde la identificación del objetivo hasta la debida diligencia, valoración y cierre.',
      case2_r1: 'Transacción de USD 67M de valor empresarial',
      case2_r2: 'Completada en 14 meses desde mandato hasta cierre',
      case2_r3: 'El comprador logró un aumento de 2.3x en EBITDA en 24 meses post-adquisición',
      case2_r4: 'Apertura de 3 nuevos mercados de exportación para la planta',
      case3_tag: 'Estructuración de Inversiones',
      case3_title: 'Ensamblaje de Portafolio de Tierras Agrícolas',
      case3_desc: 'Ensamblamos y estructuramos un portafolio de parcelas agrícolas premium en la región del Litoral de Uruguay para un consorcio de inversores institucionales del Medio Oriente, incluyendo gestión operativa de fincas y logística de exportación.',
      case3_r1: '12.000 hectáreas consolidadas en 18 meses',
      case3_r2: 'USD 95M de inversión total desplegada',
      case3_r3: '21% TIR realizada en los primeros 3 años',
      case3_r4: 'Pleno cumplimiento regulatorio en 3 jurisdicciones',

      // CTA
      cta_title: '¿Listo para Explorar <span class="text-gold">Nuevas Oportunidades</span>?',
      cta_desc: 'Ya sea que busque invertir en la agricultura latinoamericana, abastecerse de commodities a escala, o estructurar un negocio transfronterizo complejo — estamos listos para ayudar.',
      cta_btn1: 'Iniciar Conversación <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      cta_btn2: 'Ver Oportunidades',

      // Insights
      insights_label: 'Análisis e Informes',
      insights_title: 'Inteligencia de <span class="text-gold">Mercado</span>',
      insights_viewall: 'Ver Todo <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      insight1_cat: 'Reporte de Mercado',
      insight1_title: 'Exportaciones de Granos de América Latina: Perspectiva 2026 y Dinámica de Precios',
      insight1_desc: 'Un análisis profundo de los volúmenes de cosecha proyectados, restricciones de capacidad exportadora y dinámicas de precios para soja, maíz y trigo en el Cono Sur.',
      insight1_date: 'Abril 2026',
      insight2_cat: 'Nota de Asesoría',
      insight2_title: 'Navegando el Riesgo Cambiario en el Comercio Agrícola entre LATAM y el CCG',
      insight2_desc: 'Estrategias prácticas para gestionar la exposición cambiaria en acuerdos de suministro de commodities a largo plazo entre exportadores latinoamericanos y compradores del Consejo de Cooperación del Golfo.',
      insight2_date: 'Marzo 2026',
      insight3_cat: 'Perspectiva Industrial',
      insight3_title: 'Infraestructura de Cadena de Frío: La Próxima Frontera para la Inversión Agrícola',
      insight3_desc: 'Por qué la logística post-cosecha y los sistemas de cadena de frío representan una de las oportunidades de inversión de mayor retorno en el sector agroindustrial latinoamericano.',
      insight3_date: 'Febrero 2026',
      read_more: 'Leer Más',

      // Contact
      contact_label: 'Contáctenos',
      contact_title: 'Hablemos de Su <span class="text-gold">Próximo Movimiento</span>',
      contact_desc: 'Ya sea un inversor buscando exposición a la agricultura latinoamericana, un comprador buscando suministro confiable de commodities, o un productor buscando acceso a mercados internacionales — estamos aquí para estructurar la solución correcta.',
      contact_email_label: 'Correo Electrónico',
      contact_offices_label: 'Oficinas',
      contact_hours_label: 'Horario de Atención',
      contact_hours_value: 'Lunes – Viernes: 9:00 AM – 6:00 PM (GMT-3)<br>Disponibilidad global con cita previa',
      form_title: 'Enviar Consulta',
      form_fname: 'Nombre *',
      form_lname: 'Apellido *',
      form_email: 'Correo Electrónico *',
      form_phone: 'Teléfono',
      form_company: 'Empresa / Organización',
      form_interest: 'Área de Interés *',
      form_message: 'Mensaje *',
      form_submit: 'Enviar Consulta <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
      form_note: 'Todas las consultas se tratan con estricta confidencialidad. Respondemos habitualmente dentro de las 24 horas hábiles.',
      form_interest_default: 'Seleccione su área de interés',
      form_opt_investment: 'Oportunidades de Inversión',
      form_opt_sourcing: 'Abastecimiento de Commodities',
      form_opt_brokerage: 'Corretaje de Activos',
      form_opt_structuring: 'Estructuración de Negocios',
      form_opt_representation: 'Representación Comercial',
      form_opt_dd: 'Servicios de Debida Diligencia',
      form_opt_partnership: 'Alianza Estratégica',
      form_opt_other: 'Otro',
      form_fname_ph: 'Juan',
      form_lname_ph: 'Pérez',
      form_company_ph: 'Nombre de su empresa',
      form_message_ph: 'Cuéntenos sobre sus requerimientos, interés de inversión, o cómo podemos asistirle...',

      // Footer
      footer_desc: 'Conectando continentes, generando valor. Firma líder de asesoría y corretaje que conecta activos agroindustriales de América Latina con mercados internacionales de capital y commodities.',
      footer_services: 'Servicios',
      footer_svc1: 'Corretaje de Activos',
      footer_svc2: 'Estructuración de Negocios',
      footer_svc3: 'Abastecimiento de Commodities',
      footer_svc4: 'Representación Comercial',
      footer_svc5: 'Debida Diligencia',
      footer_company: 'Empresa',
      footer_about: 'Sobre Nosotros',
      footer_track: 'Trayectoria',
      footer_partners: 'Socios Estratégicos',
      footer_insights: 'Análisis',
      footer_contact: 'Contacto',
      footer_markets: 'Mercados',
      footer_latam: 'América Latina',
      footer_asia: 'Asia Oriental',
      footer_me: 'Medio Oriente',
      footer_inv: 'Oportunidades de Inversión',
      footer_rights: 'Todos los derechos reservados.',
      footer_privacy: 'Política de Privacidad',
      footer_terms: 'Términos de Servicio',
      footer_disclaimer: 'Aviso Legal',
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

    // Update active class on toggle options
    langOptions.forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    // Translate all elements with data-i18n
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

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const text = translations[lang][key];
      if (text !== undefined) {
        el.placeholder = text;
      }
    });

    // Update page title
    if (lang === 'es') {
      document.title = 'Austral Harvest Partners | Inversión Agrícola y Asesoría Comercial';
    } else {
      document.title = 'Austral Harvest Partners | Agricultural Investment & Trade Advisory';
    }

    // Store preference
    localStorage.setItem('ahp_lang', lang);
  }

  // Click handlers for toggle
  langToggle.addEventListener('click', () => {
    setLanguage(currentLang === 'en' ? 'es' : 'en');
  });

  // Load saved preference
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

  // Scroll-based navbar background
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });

  // Mobile menu toggle
  function toggleMobileMenu() {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    mobileOverlay.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  navToggle.addEventListener('click', toggleMobileMenu);
  mobileOverlay.addEventListener('click', toggleMobileMenu);

  // Close mobile menu on link click
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // Active link highlighting on scroll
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
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================================
  // SCROLL REVEAL ANIMATIONS (Intersection Observer)
  // ============================================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ============================================================
  // COUNTER ANIMATION
  // ============================================================
  const counters = document.querySelectorAll('.counter');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseFloat(counter.dataset.target);
        const duration = 2000;
        const startTime = performance.now();
        const isDecimal = target % 1 !== 0;

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Ease-out cubic
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          const current = target * easedProgress;

          if (isDecimal) {
            counter.textContent = current.toFixed(1);
          } else {
            counter.textContent = Math.floor(current);
          }

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = isDecimal ? target.toFixed(1) : target;
          }
        }

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(counter);
      }
    });
  }, {
    threshold: 0.5
  });

  counters.forEach(counter => counterObserver.observe(counter));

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

      // Basic validation
      const required = form.querySelectorAll('[required]');
      let isValid = true;

      required.forEach(field => {
        // Reset
        field.style.borderColor = '';

        if (!field.value.trim()) {
          field.style.borderColor = '#e74c3c';
          isValid = false;
        }

        // Email validation
        if (field.type === 'email' && field.value.trim()) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(field.value)) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
          }
        }
      });

      if (!isValid) {
        return;
      }

      // Simulate submission
      const successMsg = currentLang === 'es' ? '✓ Consulta Enviada Exitosamente' : '✓ Inquiry Sent Successfully';
      submitBtn.innerHTML = `<span style="display: inline-flex; align-items: center; gap: 0.5rem;">${successMsg}</span>`;
      submitBtn.style.background = 'linear-gradient(135deg, #3d7a55, #2d5a3f)';
      submitBtn.style.color = '#ffffff';
      submitBtn.disabled = true;

      // Reset form after delay
      setTimeout(() => {
        form.reset();
        // Restore button with the correct language
        const key = 'form_submit';
        submitBtn.innerHTML = translations[currentLang][key];
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        submitBtn.disabled = false;
      }, 4000);
    });

    // Live validation: clear error on input
    form.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.style.borderColor = '';
      });
    });
  }

  // ============================================================
  // TILT EFFECT ON SERVICE CARDS (Subtle)
  // ============================================================
  const serviceCards = document.querySelectorAll('.service-card, .investment-card');

  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -2;
      const rotateY = (x - centerX) / centerX * 2;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ============================================================
  // YEAR IN FOOTER
  // ============================================================
  const yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
