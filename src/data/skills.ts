interface FocusArea {
  title: string;
  summary: string;
  stack: string[];
}

export const technicalFocus: FocusArea[] = [
  { title: 'Distributed systems', summary: 'Consensus, replication, messaging and fault tolerance.', stack: ['Go', 'Kafka', 'gRPC', 'Multi-Paxos', 'Docker', 'AWS'] },
  { title: 'Full-stack engineering', summary: 'Backend services, data models and accessible web interfaces.', stack: ['Java', 'Spring Boot', 'TypeScript', 'React', 'PostgreSQL', 'Redis'] },
  { title: 'Applied AI', summary: 'Document retrieval and language-model integration for practical workflows.', stack: ['Python', 'FastAPI', 'RAG', 'pgvector', 'MCP', 'Pydantic'] },
];
