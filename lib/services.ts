/* Service catalogue (from the team's content document).
   To add a new service category: add one object to SERVICES. Every grid, menu, page,
   sitemap entry and structured-data block is generated from this list automatically. */

export type IconName =
  | 'heartPlus' | 'heart' | 'phone' | 'folder' | 'trend' | 'code' | 'headset' | 'globe' | 'users'
  | 'bulb' | 'hand' | 'shield' | 'lock' | 'coins' | 'lang' | 'star' | 'zap' | 'brief' | 'cal';

export type ServiceItem = { name: string; desc?: string };
export type ServiceGroup = { title: string; text?: string; items?: string[]; sub?: ServiceGroup[] };
export type Faq = { q: string; a: string };

export type ServiceCategory = {
  slug: string;
  title: string;
  short: string;           // card text
  icon: IconName;
  keywords: string[];      // SEO focus keywords
  intro: string[];         // long-form intro paragraphs (SEO content)
  items?: ServiceItem[];   // flat list with descriptions
  groups?: ServiceGroup[]; // nested list (healthcare)
  benefits: string[];
  faqs: Faq[];
};

export const SERVICES: ServiceCategory[] = [
  {
    slug: 'healthcare',
    title: 'Healthcare & Pharmaceutical Support',
    short:
      'Specialized healthcare operations, patient support, and administrative solutions designed to help healthcare organizations operate efficiently and improve service delivery.',
    icon: 'heartPlus',
    keywords: ['healthcare BPO', 'medical scribe services', 'revenue cycle management outsourcing', 'chronic care management support'],
    intro: [
      'Healthcare organizations need reliable partners who understand clinical workflows, patient communication and strict data-protection requirements. Innovative Work Solutions provides end-to-end healthcare and pharmaceutical support from Cairo, Egypt, with teams trained to work inside your systems and processes.',
      'From medical scribing and care management to scheduling and revenue cycle management, our HIPAA-compliant operations help providers reduce administrative workload, improve patient experience and keep revenue flowing.',
    ],
    groups: [
      { title: 'A. Customer Experience (CX)', items: ['Omnichannel Support', 'Voice Support', 'Email Support', 'Live Chat', 'Social Media Support'] },
      {
        title: 'B. Healthcare Operations',
        sub: [
          { title: '1. Scribing Services', items: ['Medical Scribes', 'Medical Transcription', 'Live Scribing', 'EHR Auditing'] },
          {
            title: '2. Care & Case Management',
            items: ['Intake Coordination', 'Chronic Care Management (CCM)', 'Collaborative Care Management (COCM)', 'Behavioral Health Integration (BHI)', 'Principal Care Management (PCM)', 'Transitional Care Management (TCM)', 'Remote Patient Monitoring (RPM)', 'Home Care Support', 'Eligibility Verification', 'Authorization', 'Attendance Management', 'Case Acceptance', 'On-Call Coordination'],
          },
          { title: '3. Scheduling', text: 'Centralized and automated scheduling solutions for patients, providers, and caregivers, ensuring efficient appointment management, reduced no-shows, and optimized resource utilization.' },
          {
            title: '4. Revenue Cycle Management (RCM)',
            text: 'End-to-end revenue cycle support to help healthcare organizations manage billing processes and financial operations.',
            items: ['Medical Billing', 'Medical Coding', 'Pre-Authorizations', 'Accounts Receivable (A/R) Management', 'Credentialing', 'Claims Submission'],
          },
          { title: '5. Other Healthcare Services', items: ['Healthcare Staffing', 'HR Compliance', 'Medical Virtual Assistance'] },
        ],
      },
      { title: 'C. Back-Office Support', items: ['Data Entry', 'Form Processing', 'Digitization'] },
      { title: 'D. Tele-Sales & Telemarketing', items: ['Healthcare', 'Solar', 'Real Estate', 'Insurance', 'Other Industries'] },
      { title: 'E. Technology & Business Support', items: ['Software Development', 'Human Resources Outsourcing (HRO)'] },
      { title: 'F. Outsourcing Roles', items: ['Graphic Designers', 'Project Managers', 'Architects', 'Bookkeeping Professionals'] },
    ],
    benefits: ['HIPAA-compliant processes', 'Less administrative workload for clinical staff', 'Fewer no-shows and faster scheduling', 'Cleaner claims and steadier cash flow'],
    faqs: [
      { q: 'Are your healthcare operations HIPAA compliant?', a: 'Yes. Our healthcare operations follow HIPAA compliance requirements, and our information-security management is ISO 27001 certified.' },
      { q: 'What healthcare services can you outsource to Innovative?', a: 'Medical scribing and transcription, care and case management programs (CCM, PCM, TCM, BHI, RPM and more), scheduling, revenue cycle management, healthcare back-office work, staffing support and medical virtual assistance.' },
      { q: 'Can your team work inside our EHR and billing systems?', a: 'Yes. Our teams are trained on your workflows and tools so they can operate inside your existing EHR, scheduling and billing platforms.' },
    ],
  },
  {
    slug: 'customer-support',
    title: 'Inbound & Outbound Customer Support',
    short:
      'Multichannel customer experience solutions that help businesses connect with customers, strengthen relationships, and deliver consistent support.',
    icon: 'phone',
    keywords: ['call center outsourcing', 'customer support outsourcing', 'multilingual call center Egypt', 'inbound customer service'],
    intro: [
      'Every customer conversation shapes how people feel about your brand. Our multilingual contact center teams in Egypt handle voice, email, live chat and social media support so your customers get fast, accurate and friendly help on every channel.',
      'We recruit, train and coach agents around your products, tone of voice and quality standards, then scale the team up or down as your volumes change.',
    ],
    items: [
      { name: 'Voice Support', desc: 'Professional inbound and outbound voice services designed to manage customer inquiries, provide assistance, and maintain meaningful customer interactions.' },
      { name: 'Email Support', desc: 'Efficient email management and response services that ensure timely communication and professional customer assistance.' },
      { name: 'Live Chat', desc: 'Real-time customer assistance through live chat, providing quick responses and seamless online support.' },
      { name: 'Social Media Support', desc: 'Managing customer inquiries, messages, and interactions across social media platforms to strengthen engagement and brand experience.' },
      { name: 'Multilingual Contact Center Services', desc: 'Customer support delivered in multiple languages to help businesses serve diverse international markets.' },
      { name: 'Technical Support', desc: 'Dedicated technical assistance to help customers troubleshoot issues, resolve technical inquiries, and navigate products and services.' },
      { name: 'Customer Experience Management', desc: 'End-to-end customer interaction management focused on service quality, customer satisfaction, and consistent brand experiences.' },
    ],
    benefits: ['Support in 9+ languages', 'Omnichannel: voice, email, chat and social', 'Flexible scaling for peaks and new markets', 'Quality monitoring on every interaction'],
    faqs: [
      { q: 'Which languages can your customer support team handle?', a: 'Our teams support 9+ languages from a single hub in Egypt, including Arabic, English, Spanish, French, German, Dutch and Italian.' },
      { q: 'Do you provide both inbound and outbound support?', a: 'Yes. We handle inbound customer service and technical support as well as outbound calling, follow-ups and customer-retention campaigns.' },
      { q: 'Which channels do you cover?', a: 'Voice, email, live chat and social media, managed as one consistent customer experience.' },
    ],
  },
  {
    slug: 'back-office',
    title: 'Back-Office Operations',
    short:
      'Reliable operational support that streamlines internal processes, improves accuracy, and allows businesses to focus on their core objectives.',
    icon: 'folder',
    keywords: ['back office outsourcing', 'data entry services', 'document processing outsourcing', 'content moderation services'],
    intro: [
      'Back-office work keeps your business running, but it shouldn’t take your team’s focus away from growth. We take over data entry, data processing, document handling, digitization, content moderation and administrative tasks with clear accuracy targets and real-time performance reporting.',
      'Our structured processes, quality checks and workforce management give you dependable output while lowering operating costs.',
    ],
    items: [
      { name: 'Data Entry', desc: 'Accurate and structured data entry services that help businesses maintain organized, accessible, and reliable information.' },
      { name: 'Data Processing', desc: 'Efficient collection, organization, validation, and processing of business data to support daily operations.' },
      { name: 'Document & Form Processing', desc: 'Managing, reviewing, and processing business documents and forms while maintaining accuracy and consistency.' },
      { name: 'Digitization', desc: 'Transforming physical documents and records into organized digital formats for easier access, management, and storage.' },
      { name: 'Content Moderation', desc: 'Reviewing and managing digital content to help businesses maintain platform standards and appropriate online environments.' },
      { name: 'Administrative Support', desc: 'Handling essential administrative tasks to improve workflow efficiency and reduce internal operational workloads.' },
      { name: 'Workforce Management', desc: 'Supporting workforce planning, scheduling, and resource allocation to maintain operational efficiency.' },
      { name: 'Real-Time Performance Monitoring', desc: 'Monitoring operational performance and productivity through real-time tracking and reporting.' },
    ],
    benefits: ['Accuracy-focused processes with quality checks', 'Secure handling of business data (ISO 27001)', 'Real-time performance reporting', 'Lower operating costs'],
    faqs: [
      { q: 'What back-office tasks can we outsource?', a: 'Data entry, data processing, document and form processing, digitization, content moderation, administrative support, workforce management and real-time performance monitoring.' },
      { q: 'How do you keep our data secure?', a: 'Our information-security management is ISO 27001 certified, and access to client systems and data is controlled and monitored.' },
    ],
  },
  {
    slug: 'sales-business-support',
    title: 'Sales & Business Support',
    short:
      'Scalable sales and business development solutions designed to generate opportunities, strengthen customer acquisition, and support business growth.',
    icon: 'trend',
    keywords: ['outbound telemarketing services', 'lead generation outsourcing', 'appointment setting services', 'tele-sales outsourcing'],
    intro: [
      'Growth needs a steady pipeline. Our sales and business support teams generate and qualify leads, run tele-sales and telemarketing campaigns, and book qualified appointments for your sales team.',
      'Whether you need a short campaign or a dedicated remote team, we build it around your targets, scripts and CRM, and report on results you can measure.',
    ],
    items: [
      { name: 'Lead Generation', desc: 'Identifying and qualifying potential customers to help businesses build stronger sales pipelines and discover new opportunities.' },
      { name: 'Tele-Sales', desc: 'Dedicated outbound sales teams that engage potential customers, present products and services, and support sales conversion.' },
      { name: 'Telemarketing', desc: 'Targeted outbound communication campaigns designed to promote products, generate interest, and strengthen customer engagement.' },
      { name: 'Appointment Setting', desc: 'Coordinating and scheduling qualified meetings between prospective customers and business representatives.' },
      { name: 'Business Development Support', desc: 'Providing operational and administrative assistance to support business development activities, client engagement, and growth initiatives.' },
      { name: 'Dedicated Remote Teams', desc: 'Building dedicated remote teams tailored to specific business requirements, providing flexible resources and ongoing operational support.' },
    ],
    benefits: ['Qualified leads and booked meetings', 'Campaigns built around your targets and CRM', 'Experience across healthcare, solar, real estate and insurance', 'Dedicated remote teams that scale with you'],
    faqs: [
      { q: 'Which industries do your sales teams support?', a: 'Our tele-sales and telemarketing teams support industries including healthcare, solar, real estate and insurance, among others.' },
      { q: 'Can you work inside our CRM?', a: 'Yes. Our teams work in your CRM and follow your sales process, scripts and reporting requirements.' },
    ],
  },
  {
    slug: 'business-solutions-it',
    title: 'Business Solutions & IT Services',
    short:
      'Integrated talent, workforce, and technology solutions that help businesses build capable teams and strengthen their operations.',
    icon: 'code',
    keywords: ['IT outsourcing Egypt', 'software development outsourcing', 'HR outsourcing', 'dedicated remote teams'],
    intro: [
      'Building the right team is one of the hardest parts of growing a business. We help you recruit, onboard and develop talent, build dedicated teams and deliver software development and HR outsourcing, all from one partner.',
      'Our integrated talent and technology solutions give you capable people and reliable systems without the cost and delay of building everything in-house.',
    ],
    items: [
      { name: 'Recruitment & Talent Acquisition', desc: 'Identifying, attracting, and recruiting qualified professionals who match business requirements and organizational goals.' },
      { name: 'Employee Onboarding', desc: 'Supporting the onboarding process to help new employees integrate smoothly into their roles and organizations.' },
      { name: 'Workforce Support', desc: 'Providing ongoing workforce coordination and operational assistance to maintain effective team performance.' },
      { name: 'Staff Development', desc: 'Supporting employee growth through continuous learning, training, and professional development initiatives.' },
      { name: 'Dedicated Team Building', desc: 'Creating dedicated teams tailored to specific business needs, ensuring the right talent and resources are in place.' },
      { name: 'Software Development', desc: 'Technology support and software development services designed to help businesses build, maintain, and improve their digital solutions.' },
      { name: 'Human Resources Outsourcing (HRO)', desc: 'Flexible HR outsourcing solutions that support essential human resource functions and workforce administration.' },
    ],
    benefits: ['Access to a deep, multilingual talent pool', 'Dedicated teams built around your needs', 'Software development and technology support', 'Flexible HR outsourcing'],
    faqs: [
      { q: 'Can you build a dedicated team for us?', a: 'Yes. We recruit, onboard and manage dedicated teams tailored to your requirements, and support their ongoing development.' },
      { q: 'Do you offer software development?', a: 'Yes. We provide software development and technology support to help you build, maintain and improve your digital solutions.' },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/* Card colours come from the brand palette (same as the Our Values page). Each service keeps the same
   colour everywhere on the website: cards, lists and links. */
export const TONES = ['blue', 'aqua', 'navy', 'amber', 'light'] as const;
export type Tone = (typeof TONES)[number];
export const toneOf = (slug: string): Tone => TONES[Math.max(0, SERVICES.findIndex((s) => s.slug === slug)) % TONES.length];

/* Photos for each service. Every photo is used once on the whole site:
   - card: the photo at the top of the service's card on the Services page
   - banner: the photo behind the banner of the service's own page
   pos = which part of the photo stays in view when it is cropped (x% y%). */
type Photo = { src: string; pos?: string };
export const SERVICE_PHOTO: Record<string, { card: Photo; banner: Photo }> = {
  healthcare: {
    card: { src: '/images/agent-care.jpg', pos: '50% 14%' },
    banner: { src: '/images/team-workstations.jpg', pos: '50% 45%' },
  },
  'customer-support': {
    card: { src: '/images/agent-phone.jpg', pos: '50% 38%' },
    banner: { src: '/images/together-floor.jpg', pos: '50% 60%' },
  },
  'back-office': {
    card: { src: '/images/operations-room.jpg', pos: '50% 55%' },
    banner: { src: '/images/floor-innovators.jpg', pos: '50% 45%' },
  },
  'sales-business-support': {
    card: { src: '/images/team-keep-growing.jpg', pos: '50% 30%' },
    banner: { src: '/images/agent-typing.jpg', pos: '50% 30%' },
  },
  'business-solutions-it': {
    card: { src: '/images/meeting-room.jpg', pos: '50% 50%' },
    banner: { src: '/images/lead-grow-innovate.jpg', pos: '50% 45%' },
  },
};
