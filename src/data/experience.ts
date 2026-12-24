import type { ImageMetadata } from 'astro';
import fisLogo from '../assets/fisLogo.jpg';
import nycAcsLogo from '../assets/nyc-acs-logo.jpg';
import stonyBrookLogo from '../assets/SBU_logo.svg';
import hindustanLogo from '../assets/hitsLogo.png';

interface Appointment {
  organization: string;
  logo: ImageMetadata;
  role: string;
  dates: string;
  location: string;
  summary: string;
  contributions: string[];
  stack: string[];
}

export const appointments: Appointment[] = [
  {
    organization: 'Stony Brook University',
    logo: stonyBrookLogo,
    role: 'Research Assistant',
    dates: 'September 2026 – Present',
    location: 'Stony Brook, NY',
    summary: 'Research on GPU-accelerated spatial queries and geospatial data processing.',
    contributions: [],
    stack: ['Python', 'RAPIDS', 'cuSpatial', 'CUDA'],
  },
  {
    organization: 'NYC Administration for Children’s Services',
    logo: nycAcsLogo,
    role: 'Software Engineer Intern',
    dates: 'June 2026 – August 2026',
    location: 'New York, NY',
    summary: 'Worked on authentication modernization and deployment automation for municipal applications.',
    contributions: [
      'Modernized authentication for Java services using Kerberos, SPNEGO and JWT.',
      'Containerized services with Docker and automated AWS deployment workflows with Jenkins.',
    ],
    stack: ['Java', 'Spring Boot', 'Docker', 'AWS', 'Jenkins', 'Docker', 'CI/CD'],
  },
  {
    organization: 'NYC Administration for Children’s Services',
    logo: nycAcsLogo,
    role: 'Software Engineer Intern',
    dates: 'June 2025 – August 2025',
    location: 'New York, NY',
    summary: 'Worked on application performance, monitoring and AI-assisted information retrieval.',
    contributions: [
      'Introduced Redis caching with expiration and invalidation in Spring Boot services.',
      'Prototyped natural-language retrieval with the Claude API, MCP and RAG.',
      'Built WCAG 2.1 compliant UI components with React and TypeScript.',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'Redis', 'MCP'],
  },
  {
    organization: 'Stony Brook University',
    logo: stonyBrookLogo,
    role: 'Graduate Research Assistant',
    dates: 'January 2025 – May 2025',
    location: 'Stony Brook, NY',
    summary: 'Developed GPU workflows for spatial analysis and compared them with database-based processing.',
    contributions: [
      'Prepared spatial geometries and bulk-loaded datasets from IBM Db2.',
      'Developed GPU-accelerated spatial queries with cuDF (CUDA DataFrame) and cuSpatial.'],
    stack: ['Python', 'CUDA', 'RAPIDS', 'IBM Db2', "Geopandas", "Shapely"],
  },
  {
    organization: 'Fidelity National Information Services (FIS)',
    logo: fisLogo,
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

interface Degree {
  institution: string;
  title: string;
  dates: string;
  logo: ImageMetadata;
}

export const education: Degree[] = [
  {
    institution: 'Stony Brook University',
    title: 'Master of Science, Computer Science',
    dates: 'August 2024 – May 2026',
    logo: stonyBrookLogo,
  },
  {
    institution: 'Hindustan Institute of Technology and Science',
    title: 'Bachelor of Science, Computer Science',
    dates: 'July 2018 – May 2022',
    logo: hindustanLogo,
  },
];

export type { Appointment };
