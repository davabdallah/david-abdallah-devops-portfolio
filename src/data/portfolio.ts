export type NavItem = {
  label: string;
  href: string;
};

export type Metric = {
  value: string;
  label: string;
};

export type ExpertiseArea = {
  title: string;
  description: string;
  capabilities: string[];
  accent: 'cyan' | 'emerald' | 'amber';
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type Project = {
  title: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  architecture: string[];
  impact: string;
};

export type Certification = {
  name: string;
  issuer: string;
  status: string;
  accent: 'cyan' | 'emerald' | 'amber';
};

export type TechnologyGroup = {
  title: string;
  items: string[];
};

export const siteConfig = {
  name: 'David Abdallah',
  role: 'Senior Cloud & DevOps Technical Lead',
  email: 'contact@davidabdallah.dev',
  location: 'Remote consulting and enterprise delivery',
  githubUrl: 'https://github.com/davidabdallah',
  linkedinUrl: 'https://www.linkedin.com/in/davidabdallah',
  cvUrl: '/David-Abdallah-CV.pdf'
};

export const navItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Stack', href: '#stack' },
  { label: 'Mentorship', href: '#mentorship' },
  { label: 'Contact', href: '#contact' }
];

export const heroMetrics: Metric[] = [
  { value: '12+', label: 'Years shipping production infrastructure' },
  { value: '3x', label: 'Cloud and DevOps certifications' },
  { value: '24/7', label: 'Reliability mindset for critical systems' }
];

export const executiveHighlights = [
  'AWS Community Builder with hands-on enterprise delivery experience.',
  'Led cloud migrations, platform modernization, and production recovery programs.',
  'Built secure CI/CD, infrastructure-as-code, and observability foundations.',
  'Coached engineers on DevOps practices, cloud operations, and ownership culture.'
];

export const expertiseAreas: ExpertiseArea[] = [
  {
    title: 'Cloud Platforms',
    description: 'Designing AWS and GCP platforms for secure growth, multi-account governance, resilience, and operational clarity.',
    capabilities: ['AWS Landing Zones', 'GCP Architecture', 'Network Baselines', 'Cloud Security', 'FinOps'],
    accent: 'cyan'
  },
  {
    title: 'Platform Engineering',
    description: 'Creating paved roads for teams through reusable modules, golden paths, automated guardrails, and self-service delivery.',
    capabilities: ['Terraform Modules', 'Kubernetes Platforms', 'EKS', 'OpenShift', 'Developer Experience'],
    accent: 'emerald'
  },
  {
    title: 'DevSecOps Delivery',
    description: 'Embedding security, quality gates, and release controls directly into the software delivery lifecycle.',
    capabilities: ['Jenkins', 'GitHub Actions', 'Policy as Code', 'Secret Hygiene', 'CI/CD Governance'],
    accent: 'amber'
  },
  {
    title: 'Production Operations',
    description: 'Stabilizing critical services with Linux administration, monitoring, incident readiness, and pragmatic automation.',
    capabilities: ['Linux', 'Observability', 'Incident Response', 'Backup Strategy', 'Hardening'],
    accent: 'cyan'
  }
];

export const timeline: TimelineItem[] = [
  {
    year: '2012+',
    title: 'Infrastructure and Linux foundations',
    description: 'Built deep operations experience across Linux systems, networking, service reliability, automation, and production support.'
  },
  {
    year: '2016+',
    title: 'CI/CD and release engineering',
    description: 'Modernized delivery pipelines, Jenkins estates, branching strategies, artifact workflows, and deployment governance.'
  },
  {
    year: '2019+',
    title: 'Cloud platform leadership',
    description: 'Led AWS and GCP initiatives spanning migrations, multi-account designs, Kubernetes, Terraform, and enterprise guardrails.'
  },
  {
    year: '2022+',
    title: 'Security, observability, and FinOps',
    description: 'Integrated security hardening, monitoring standards, cost controls, and platform accountability into daily engineering work.'
  },
  {
    year: 'Now',
    title: 'Agentic cloud and platform strategy',
    description: 'Combining cloud-native architecture with AI-assisted operations, secure automation, and scalable platform patterns.'
  }
];

export const featuredProjects: Project[] = [
  {
    title: 'Enterprise Jenkins Migration',
    summary: 'Modernized a legacy Jenkins estate into a governed, scalable, and auditable CI/CD platform.',
    problem:
      'Build reliability was constrained by controller sprawl, inconsistent plugins, limited traceability, and manual release steps across teams.',
    solution:
      'Designed a phased migration with standardized Jenkins controllers, shared libraries, hardened agents, pipeline templates, and release governance.',
    technologies: ['Jenkins', 'Docker', 'Kubernetes', 'Terraform', 'AWS', 'GitHub', 'SonarQube'],
    architecture: [
      'Controller and ephemeral agent separation',
      'Reusable pipeline libraries for repeatable delivery',
      'Secrets and credentials isolated by environment',
      'Artifact promotion and quality gates'
    ],
    impact:
      'Reduced operational friction, improved release confidence, and created a foundation for consistent CI/CD across business-critical services.'
  },
  {
    title: 'AWS Multi-Account Platform',
    summary: 'Built a secure AWS platform model for enterprise workloads, governance, and team autonomy.',
    problem:
      'Teams needed stronger account isolation, consistent baselines, and safer cloud access without slowing delivery.',
    solution:
      'Implemented a multi-account platform with landing zone patterns, Terraform modules, network segmentation, IAM guardrails, and account vending workflows.',
    technologies: ['AWS Organizations', 'Terraform', 'IAM Identity Center', 'VPC', 'CloudTrail', 'GuardDuty'],
    architecture: [
      'Separate workload, security, shared services, and logging accounts',
      'Centralized audit trails and security telemetry',
      'Reusable network and account baseline modules',
      'Preventive controls through service control policies'
    ],
    impact:
      'Improved security posture, enabled accountable ownership, and gave delivery teams a governed path to launch production workloads faster.'
  },
  {
    title: 'DevSecOps Platform',
    summary: 'Integrated security controls into delivery workflows without turning pipelines into bottlenecks.',
    problem:
      'Security checks were inconsistent, late in the release cycle, and difficult for engineers to interpret or remediate.',
    solution:
      'Built CI/CD templates with dependency scanning, container checks, infrastructure validation, policy gates, and evidence collection.',
    technologies: ['GitHub Actions', 'Jenkins', 'Trivy', 'Terraform', 'OPA', 'Docker', 'Kubernetes'],
    architecture: [
      'Shift-left checks for code, containers, and infrastructure',
      'Policy-as-code gates with clear remediation output',
      'Pipeline evidence attached to release workflows',
      'Environment-specific approval controls'
    ],
    impact:
      'Improved release governance, shortened security feedback cycles, and helped engineering teams own secure delivery practices.'
  },
  {
    title: 'GeoServer Infrastructure Recovery',
    summary: 'Recovered and stabilized a critical geospatial service by rebuilding its infrastructure and operational model.',
    problem:
      'A production GeoServer environment suffered from configuration drift, weak backup posture, and limited observability during incidents.',
    solution:
      'Reconstructed the service baseline, codified deployment steps, hardened the Linux host layer, and added backup, monitoring, and recovery procedures.',
    technologies: ['GeoServer', 'Linux', 'Docker', 'Nginx', 'PostgreSQL', 'Monitoring', 'Bash'],
    architecture: [
      'Documented recovery workflow and service dependencies',
      'Containerized application boundary for cleaner operations',
      'Reverse proxy and TLS hardening',
      'Backup validation and restoration runbooks'
    ],
    impact:
      'Restored service continuity, reduced operational ambiguity, and created a repeatable recovery path for future incidents.'
  },
  {
    title: 'AWS Cost Optimization Initiative',
    summary: 'Established FinOps practices to make cloud spend visible, explainable, and actionable.',
    problem:
      'Cloud costs were growing without enough ownership, usage visibility, or automated controls for waste reduction.',
    solution:
      'Introduced tagging standards, budget alerts, rightsizing reviews, savings plan analysis, and usage dashboards for engineering and leadership.',
    technologies: ['AWS Cost Explorer', 'Budgets', 'CUR', 'CloudWatch', 'Terraform', 'Grafana', 'FinOps'],
    architecture: [
      'Cost allocation tags mapped to teams and products',
      'Budget thresholds with escalation paths',
      'Usage dashboards for recurring optimization reviews',
      'Infrastructure policies that reduce avoidable spend'
    ],
    impact:
      'Improved cost accountability, identified optimization opportunities, and aligned engineering decisions with business priorities.'
  },
  {
    title: 'Agentic AI Cloud Platform',
    summary: 'Designed a secure cloud foundation for AI-assisted workflows, automation, and platform operations.',
    problem:
      'Teams wanted to explore agentic AI use cases while keeping cloud access, secrets, data boundaries, and observability under control.',
    solution:
      'Defined an AI-ready platform architecture with workload isolation, identity controls, secure runtime patterns, event-driven automation, and monitoring.',
    technologies: ['AWS', 'GCP', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Vector Stores', 'Observability'],
    architecture: [
      'Isolated environments for agents and automation workers',
      'Least-privilege access to cloud and platform APIs',
      'Auditable event pipelines for autonomous workflows',
      'Monitoring for cost, reliability, and security signals'
    ],
    impact:
      'Created a pragmatic path for AI-enabled cloud operations while preserving enterprise controls and production readiness.'
  }
];

export const certifications: Certification[] = [
  {
    name: 'AWS Community Builder',
    issuer: 'Amazon Web Services',
    status: 'Community recognition',
    accent: 'amber'
  },
  {
    name: 'AWS Certified DevOps Engineer - Professional',
    issuer: 'Amazon Web Services',
    status: 'Professional certification',
    accent: 'cyan'
  },
  {
    name: 'Google Cloud Professional Cloud Architect',
    issuer: 'Google Cloud',
    status: 'Professional certification',
    accent: 'emerald'
  },
  {
    name: 'HashiCorp Terraform Associate',
    issuer: 'HashiCorp',
    status: 'Associate certification',
    accent: 'cyan'
  }
];

export const technologyGroups: TechnologyGroup[] = [
  {
    title: 'Cloud',
    items: ['AWS', 'GCP', 'Landing Zones', 'IAM', 'VPC', 'CloudTrail', 'GuardDuty']
  },
  {
    title: 'Infrastructure as Code',
    items: ['Terraform', 'Reusable Modules', 'State Strategy', 'Policy as Code', 'Automation']
  },
  {
    title: 'Containers',
    items: ['Kubernetes', 'EKS', 'OpenShift', 'Docker', 'Helm', 'Ingress']
  },
  {
    title: 'CI/CD',
    items: ['Jenkins', 'GitHub Actions', 'Pipeline Libraries', 'Release Gates', 'Artifact Promotion']
  },
  {
    title: 'Security',
    items: ['DevSecOps', 'Cloud Security', 'Secrets', 'Hardening', 'Vulnerability Scanning']
  },
  {
    title: 'Operations',
    items: ['Linux', 'Monitoring', 'Observability', 'Grafana', 'CloudWatch', 'Incident Response']
  }
];

export const mentorshipTracks = [
  {
    title: 'Cloud Engineering Enablement',
    description: 'Practical sessions on AWS, GCP, Terraform, account strategy, and production-ready cloud design.'
  },
  {
    title: 'DevOps Delivery Coaching',
    description: 'Hands-on mentoring for CI/CD design, release hygiene, branching models, and pipeline ownership.'
  },
  {
    title: 'Security and Reliability Culture',
    description: 'Guidance that turns security, observability, cost, and incident learning into everyday engineering habits.'
  }
];
