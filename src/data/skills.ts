interface FocusArea {
  title: string;
  summary: string;
  stack: string[];
}

export const technicalFocus: FocusArea[] = [
  { title: 'Distributed systems', summary: 'Consensus, replication, messaging and fault tolerance.', stack: ['Go', 'Kafka', 'gRPC', 'Multi-Paxos'] },
  { title: 'Full-stack engineering', summary: 'Backend services, data models and accessible web interfaces.', stack: ['Java', 'Spring Boot', 'React', 'TypeScript'] },
  { title: 'Applied AI', summary: 'Document retrieval and language-model integration for practical workflows.', stack: ['Python', 'FastAPI', 'RAG', 'pgvector'] },
];
