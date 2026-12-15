/* Extended SEO content for each service page (shown under the intro on /services/<slug>).
   Based only on the company's existing content: no invented clients, results or figures.
   Marketing should review the wording before launch. */
import type { Faq } from './services';

export type ContentBlock = { title: string; paragraphs?: string[]; points?: string[] };

export const STEPS = [
  { t: 'Discovery call', d: 'We learn about your goals, volumes, channels, languages and quality standards in a complimentary consultation.' },
  { t: 'Solution design', d: 'We propose the right team structure, workflows, tools and reporting, tailored to your business.' },
  { t: 'Recruitment & training', d: 'Our HR and operations teams recruit, train and onboard talent on your products, processes and tone of voice.' },
  { t: 'Launch & continuous improvement', d: 'We go live, monitor performance in real time and keep improving quality, accuracy and efficiency.' },
];

export const MORE: Record<string, { blocks: ContentBlock[]; faqs: Faq[] }> = {
  healthcare: {
    blocks: [
      {
        title: 'Who our healthcare outsourcing is for',
        paragraphs: [
          'Our healthcare and pharmaceutical support is designed for medical practices, clinics, hospitals, home care agencies, care management programs and healthcare technology companies that want to reduce administrative workload without compromising patient experience.',
          'Whether you need a single virtual medical assistant, a team of live medical scribes, or a full revenue cycle management operation, we build the team around your specialty, systems and compliance requirements.',
        ],
      },
      {
        title: 'Why outsource healthcare operations to Egypt',
        paragraphs: [
          'Egypt offers a young, highly educated workforce with strong English and multilingual skills, strong time-zone coverage for the USA and Europe, and a compelling cost-to-quality ratio. Operating from Egypt can lower operational costs by up to 60% compared with global averages, so providers can invest more in patient care.',
          'With HIPAA-compliant processes and ISO 27001 certified information security, our healthcare teams handle patient information with the care it requires, from medical billing and coding to eligibility verification, prior authorizations and chronic care management.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you provide live (real-time) medical scribes?', a: 'Yes. Our scribing services include live scribing, medical scribes, medical transcription and EHR auditing, so practitioners can focus on patients instead of documentation.' },
      { q: 'Can you support our revenue cycle end to end?', a: 'Yes. Our RCM teams handle medical billing, medical coding, pre-authorizations, accounts receivable (A/R) management, credentialing and claims submission.' },
    ],
  },
  'customer-support': {
    blocks: [
      {
        title: 'Who our customer support outsourcing is for',
        paragraphs: [
          'We support brands that want reliable, friendly and consistent customer service without the cost and complexity of building an in-house contact center, from fast-growing startups to established companies expanding into new markets.',
          'Our teams handle customer inquiries, complaints, order and account questions, technical troubleshooting and proactive outbound follow-ups across voice, email, live chat and social media.',
        ],
      },
      {
        title: 'Why choose a multilingual call center in Egypt',
        paragraphs: [
          'From a single hub in Cairo, our agents support customers in 9+ languages. Egypt sits at the crossroads of Europe, Africa, Asia and the Middle East, giving strong time-zone coverage for real-time support across markets.',
          'Combined with a deep talent pool that scales quickly and operational costs up to 60% lower than global averages, outsourcing customer support to Egypt lets you deliver better service while controlling costs.',
        ],
      },
    ],
    faqs: [
      { q: 'How quickly can you scale the team?', a: 'Egypt offers a deep and continuously expanding talent pool, so we can add agents quickly for seasonal peaks, product launches or new markets.' },
      { q: 'How do you keep service quality consistent?', a: 'Agents are trained on your products, processes and tone of voice, and our customer experience management focuses on service quality, customer satisfaction and consistent brand experiences.' },
    ],
  },
  'back-office': {
    blocks: [
      {
        title: 'Who our back-office services are for',
        paragraphs: [
          'Our back-office operations support businesses that handle large volumes of data, documents, forms or digital content, including healthcare providers, e-commerce platforms, financial services, insurance, real estate and online platforms that need content moderation.',
          'We take over repetitive, time-consuming tasks so your internal team can focus on customers, strategy and growth.',
        ],
      },
      {
        title: 'Why outsource back-office work to Egypt',
        paragraphs: [
          'Outsourcing data entry, document processing and digitization to Egypt gives you access to skilled, detail-oriented teams at operational costs up to 60% lower than global averages.',
          'Our ISO 27001 certified information security, structured workflows, workforce management and real-time performance monitoring keep your operations accurate, secure and transparent.',
        ],
      },
    ],
    faqs: [
      { q: 'Can you digitize our paper documents and archives?', a: 'Yes. We transform physical documents and records into organized digital formats for easier access, management and storage.' },
      { q: 'Do you provide content moderation?', a: 'Yes. We review and manage digital content to help businesses maintain platform standards and appropriate online environments.' },
    ],
  },
  'sales-business-support': {
    blocks: [
      {
        title: 'Who our sales outsourcing is for',
        paragraphs: [
          'Our sales and business support teams help companies that need more qualified opportunities without growing their in-house sales headcount, including businesses in healthcare, solar, real estate, insurance and other industries.',
          'From outbound telemarketing campaigns and lead generation to appointment setting and dedicated remote sales teams, we plug into your sales process and CRM.',
        ],
      },
      {
        title: 'Why outsource lead generation and tele-sales to Egypt',
        paragraphs: [
          'Egypt offers multilingual, customer-facing talent and strong time-zone coverage for the USA, Europe and the Middle East, so your prospects are contacted at the right time in their language.',
          'With operational costs up to 60% lower than global averages, you can run larger campaigns, follow up faster and keep your sales team focused on closing deals.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the difference between telemarketing and tele-sales?', a: 'Telemarketing campaigns promote products and generate interest; tele-sales teams engage potential customers, present products and services and support sales conversion.' },
      { q: 'Can you book meetings directly in our sales team calendars?', a: 'Yes. Our appointment setting service coordinates and schedules qualified meetings between prospective customers and your business representatives.' },
    ],
  },
  'business-solutions-it': {
    blocks: [
      {
        title: 'Who our business and IT solutions are for',
        paragraphs: [
          'These services are built for organizations that want capable teams and reliable technology without the time and cost of building everything in-house, from companies setting up an offshore team for the first time to businesses scaling an existing operation.',
          'We support the full talent lifecycle (recruitment, onboarding, workforce support and staff development) alongside software development and HR outsourcing.',
        ],
      },
      {
        title: 'Why build your team in Egypt',
        paragraphs: [
          'Egypt has a young, highly educated and multilingual workforce and a deep talent pool that keeps growing, making it a strong destination for dedicated teams in operations, customer experience and technology.',
          'Our people-first culture focuses on engagement, wellbeing, continuous learning and growth, helping us recruit and retain the talent that delivers for our clients, at operational costs up to 60% lower than global averages.',
        ],
      },
    ],
    faqs: [
      { q: 'Can you recruit specialized roles for us?', a: 'Yes. We identify, attract and recruit qualified professionals who match your requirements, and support their onboarding and ongoing development.' },
      { q: 'What does Human Resources Outsourcing (HRO) include?', a: 'Flexible HR outsourcing solutions that support essential human resource functions and workforce administration.' },
    ],
  },
};
