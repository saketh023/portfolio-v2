interface Appointment {
  organization: string;
  role: string;
  dates: string;
  location: string;
  summary: string;
  contributions: string[];
  stack: string[];
}

export const employment: Appointment[] = [
  {
    organization: 'NYC Administration for Children’s Services',
    role: 'Software Engineer Intern',
    dates: 'June 2026 – August 2026',
    location: 'New York, NY',
    summary: 'Worked on authentication modernization and deployment automation for municipal applications.',
    contributions: [
      'Modernized authentication for Java services using Kerberos, SPNEGO and JWT.',
      'Containerized services with Docker and automated AWS deployment workflows with Jenkins.',
    ],
    stack: ['Java', 'Spring Boot', 'Docker', 'AWS', 'Jenkins'],
  },
  {
    organization: 'NYC Administration for Children’s Services',
    role: 'Software Engineer Intern',
    dates: 'June 2025 – August 2025',
    location: 'New York, NY',
    summary: 'Worked on application performance, monitoring and AI-assisted information retrieval.',
    contributions: [
      'Introduced Redis caching with expiration and invalidation in Spring Boot services.',
      'Prototyped natural-language retrieval with the Claude API, MCP and RAG.',
    ],
    stack: ['Java', 'Spring Boot', 'Redis', 'MCP'],
  },
  {
    organization: 'Fidelity National Information Services (FIS)',
    role: 'Software Engineer',
    dates: 'February 2022 – June 2024',
    location: 'Bengaluru, India',
    summary: 'Developed payment processing and retail lending services.',
    contributions: [
      'Refactored Java payment workflows into extensible modules.',
      'Developed transaction reversal and backdated correction APIs with an emphasis on idempotency.',
      'Diagnosed nightly batch bottlenecks and optimized Oracle SQL queries.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Batch', 'Kafka', 'Oracle'],
  },
];

export const research: Appointment[] = [
  {
    organization: 'Stony Brook University',
    role: 'Visiting Scholar',
    dates: '2026',
    location: 'Stony Brook, NY',
    summary: 'Research on GPU-accelerated spatial queries and geospatial data processing.',
    contributions: [],
    stack: ['Python', 'RAPIDS', 'cuSpatial', 'cuDF'],
  },
  {
    organization: 'Stony Brook University',
    role: 'Graduate Research Assistant',
    dates: 'January 2025 – May 2025',
    location: 'Stony Brook, NY',
    summary: 'Developed GPU workflows for spatial analysis and compared them with database-based processing.',
    contributions: ['Prepared spatial geometries and bulk-loaded datasets into IBM Db2.'],
    stack: ['Python', 'CUDA', 'RAPIDS', 'IBM Db2'],
  },
];

interface Degree {
  institution: string;
  title: string;
  dates: string;
}

export const education: Degree[] = [
  { institution: 'Stony Brook University', title: 'MS in Computer Science', dates: 'August 2024 – May 2026' },
  { institution: 'Hindustan Institute of Technology and Science', title: 'BTech in Computer Science and Engineering', dates: 'July 2018 – May 2022' },
];

export type { Appointment };
