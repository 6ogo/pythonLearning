export interface Exercise {
  prompt: string;
  solution: string;
  explanation?: string;
}

export interface Resource {
  type: 'video' | 'course' | 'interactive' | 'docs' | 'article';
  title: string;
  url: string;
  platform: string;
  duration?: string;
}

export interface CodeExample {
  title: string;
  description: string;
  code: string;
  output: string;
}

export interface Module {
  id: string;
  phase: string;
  title: string;
  icon: string;
  difficulty: string;
  estimatedTime: string;
  summary: string;
  deepExplanation?: string;
  keyTakeaways: string[];
  codeExample: CodeExample;
  resources: Resource[];
  exercises: Exercise[];
}

export interface PathDefinition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  moduleIds: string[];
}

export interface Phase {
  key: string;
  label: string;
  color: string;
}
