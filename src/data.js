// Static fallback data. Used whenever the API is unavailable or returns empty.
export const profile = {
  name: 'Your Name',
  image: '',
  role: 'Full Stack Developer',
  tagline: 'I build fast, scalable web products — from polished React interfaces to payments, real-time systems and LLM-powered features.',
  about: [
    "I'm a full stack developer with 1.3 years of experience shipping complete features — responsive interfaces in React and Next.js, APIs, SQL and NoSQL databases, and the integrations that make products real.",
    'I focus on payment gateways, real-time communication with Socket.IO, and AI features using LLMs and retrieval-augmented generation (RAG).',
  ],
  experienceYears: '1.3',
  email: 'you@example.com',
  phone: '',
  github: 'https://github.com/yourname',
  linkedin: 'https://linkedin.com/in/yourname',
  available: true,
}

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { group: 'Backend & Data', items: ['Node.js', 'SQL', 'NoSQL', 'PostgreSQL', 'MongoDB', 'Prisma', 'Mongoose', 'pgvector'] },
  { group: 'Real-time & Payments', items: ['Socket.IO', 'Stripe', 'Razorpay', 'Webhooks', 'Subscriptions'] },
  { group: 'AI', items: ['AI Integration', 'OpenAI', 'LLM', 'RAG', 'Speech-to-Text', 'Vector Search'] },
]

export const services = [
  { title: 'Full Stack Web Apps', text: 'End-to-end products with Next.js, Prisma and PostgreSQL or MongoDB.', icon: 'layers' },
  { title: 'Payment Integration', text: 'Secure checkout, subscriptions, renewals and webhook handling with Stripe and other gateways.', icon: 'card' },
  { title: 'Real-time Features', text: 'Chat, live agent–customer communication and notifications powered by Socket.IO.', icon: 'radio' },
  { title: 'RAG & LLM Apps', text: 'Document Q&A, chatbots and AI assistants grounded in your own data.', icon: 'cpu' },
]

export const projects = [
  {
    title: 'Engage AI',
    text: 'AI customer-engagement platform with Stripe subscriptions (purchase, auto-renewal, cancellation), webhook-driven billing, and role-based access. Includes RAG with OpenAI models, speech-to-text via LLM, and real-time communication between agents and humans.',
    tags: ['Stripe', 'PostgreSQL', 'Prisma', 'Webhooks', 'RAG', 'OpenAI', 'Speech-to-Text', 'Socket.IO', 'RBAC'],
    link: '', repo: '',
  },
  {
    title: 'Gir Organic',
    text: 'Full CRM with a sales management team module. Global search lets users find answers with AI; unanswered questions are logged as unanswered queries and answered later by the sales support team. Admin-managed user permission module.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'pgvector', 'RAG', 'LLM'],
    link: '', repo: '',
  },
]

export const experience = [
  {
    role: 'Full Stack Developer',
    org: 'Tecocraft Infusion',
    period: '2025 — Present',
    text: 'Building Engage AI and Gir Organic end to end: React/TypeScript UIs, Prisma + PostgreSQL data layers, Stripe billing, real-time features and RAG/LLM integrations.',
  },
]
