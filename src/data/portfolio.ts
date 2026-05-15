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
  date?: string;
  category: 'Certification' | 'Credential' | 'Recognition';
  verificationUrl?: string;
  accent: 'cyan' | 'emerald' | 'amber';
};

export type TechnologyGroup = {
  title: string;
  items: string[];
};

export const siteConfig = {
  name: 'David Abdallah',
  role: 'Senior Cloud & DevOps Technical Lead',
  email: 'dav.abdallah@outlook.com',
  location: 'Giza, Egypt | Remote / EMEA consulting',
  githubUrl: 'https://github.com/davabdallah',
  linkedinUrl: 'https://www.linkedin.com/in/david-abdallah-b6b46092/',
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
  { value: '12+', label: 'Years across infrastructure, cloud & DevOps' },
  { value: '87%', label: 'CloudWatch recurring cost reduction' },
  { value: '10', label: 'Cloud, DevOps, Terraform, FinOps & architecture credentials' }
];

export const executiveHighlights = [
  '12+ years designing, migrating, and operating enterprise-grade cloud platforms across AWS and GCP.',
  'Reduced recurring CloudWatch monitoring cost from $1,200 to $150 per month, approximately 87%.',
  'Led penetration testing remediation, GTOM compliance checks, and cloud governance work with security and engineering teams.',
  'Delivered AWS and DevOps training, led a 4-session internal knowledge-sharing series, and coached 10 engineers.'
];

export const expertiseAreas: ExpertiseArea[] = [
  {
    title: 'Cloud Platforms',
    description: 'Designing secure AWS and GCP architectures from customer requirements, governance standards, and operational constraints.',
    capabilities: ['AWS', 'GCP', 'Cloud Architecture', 'Cloud Governance', 'FinOps'],
    accent: 'cyan'
  },
  {
    title: 'Platform Engineering',
    description: 'Building Terraform-managed infrastructure, container platforms, and dedicated secured environments for delivery teams.',
    capabilities: ['Terraform', 'Kubernetes', 'OpenShift', 'EKS', 'GKE'],
    accent: 'emerald'
  },
  {
    title: 'DevSecOps Delivery',
    description: 'Implementing CI/CD and security controls for microservices, mobile applications, ERP, and CRM delivery models.',
    capabilities: ['Jenkins', 'GitHub Actions', 'SonarQube', 'Nexus', 'Fortify WebInspect'],
    accent: 'amber'
  },
  {
    title: 'Production Operations',
    description: 'Operating cloud and infrastructure services with monitoring, technical support, administration, and governance discipline.',
    capabilities: ['CloudWatch', 'Linux', 'Windows Server', 'SCOM', 'Technical Support'],
    accent: 'cyan'
  }
];

export const timeline: TimelineItem[] = [
  {
    year: 'May 2024 - Present',
    title: 'Cloud DevOps Tech Lead, Deloitte',
    description:
      'AWS/GCP architecture, GCP platform migration, DevSecOps, compliance, penetration testing coordination, CloudWatch cost optimization, technical leadership, training, and coaching.'
  },
  {
    year: 'Jun 2023 - Apr 2024',
    title: 'Cloud DevOps Lead, Atos',
    description:
      'Terraform-based AWS/GCP infrastructure, DevSecOps toolchains, Jenkins pipelines, Docker, Kubernetes, OpenShift, SonarQube, Nexus, Fortify WebInspect, and GitHub Enterprise.'
  },
  {
    year: 'Mar 2020 - Jun 2023',
    title: 'Cloud DevOps Lead, _VOIS / Vodafone Intelligent Solutions',
    description:
      'AWS, Azure CSP, GCP reseller onboarding, customer migrations, CI/CD tooling, Amazon SES support, and multi-market cloud operations across UK, Germany, Ireland, Italy, and Spain.'
  },
  {
    year: 'Jun 2015 - Mar 2020',
    title: 'Supervisor, Automation and Cloud Engineer, Orange Egypt',
    description:
      'Private cloud, proxy, Windows Server, Exchange, SCOM, SSO, system management, and 2nd/3rd level support.'
  },
  {
    year: 'Apr 2013 - May 2015',
    title: 'Associate, IT Service Desk, Orange Egypt',
    description:
      'Active Directory, Exchange mailbox administration, and end-user technical support.'
  }
];

export const featuredProjects: Project[] = [
  {
    title: 'AWS CloudWatch Cost Optimization',
    summary: 'Optimized AWS CloudWatch monitoring configuration for an enterprise environment.',
    problem:
      'Recurring monitoring cost was too high and needed to be reduced without losing operational visibility.',
    solution:
      'Reviewed CloudWatch metrics, logs, alarms, retention, and monitoring configuration. Adjusted monitoring scope and optimized configuration to reduce unnecessary recurring cost.',
    technologies: ['AWS', 'CloudWatch', 'Cloud Monitoring', 'FinOps', 'Observability'],
    architecture: [
      'CloudWatch metrics, logs, alarms, and retention review',
      'Monitoring scope tuned to operational needs',
      'Cost optimization balanced with observability coverage',
      'FinOps feedback loop for recurring spend'
    ],
    impact:
      'Reduced recurring monthly CloudWatch cost from $1,200 to $150, approximately 87% reduction.'
  },
  {
    title: 'Secure GCP Platform Foundation for Agentic AI Workloads',
    summary: 'Designed and delivered a dedicated GCP and DevOps environment for the Agentic AI Blueprint initiative.',
    problem:
      'Development and production environments were running in a shared sandbox model that was not ideal for enterprise-grade isolation and governance.',
    solution:
      'Designed a dedicated secured GCP project structure for development and production workloads, including environment separation, governance, and DevOps readiness.',
    technologies: ['GCP', 'DevOps', 'Terraform', 'IAM', 'Cloud Architecture', 'CI/CD'],
    architecture: [
      'Dedicated secured GCP foundation',
      'Separated development and production workloads',
      'IAM and governance-aware project structure',
      'DevOps-ready environment design'
    ],
    impact:
      'Migrated development and production environments from shared sandbox to a dedicated secured GCP foundation.'
  },
  {
    title: 'Enterprise DevSecOps Toolchain',
    summary: 'Designed and supported DevSecOps tooling for microservices, mobile applications, ERP, and CRM platforms.',
    problem:
      'Teams needed integrated CI/CD, code quality, artifact management, security scanning, and release controls.',
    solution:
      'Integrated Jenkins, GitHub Enterprise, SonarQube, Nexus, Fortify WebInspect, Ansible Tower, JIRA, and Confluence into delivery workflows.',
    technologies: ['Jenkins', 'GitHub Enterprise', 'SonarQube', 'Nexus', 'Fortify WebInspect', 'Ansible Tower', 'Docker', 'Kubernetes', 'OpenShift'],
    architecture: [
      'Jenkins and GitHub Enterprise delivery workflows',
      'Code quality and security scanning controls',
      'Artifact management and release support through Nexus',
      'Container delivery across Docker, Kubernetes, and OpenShift'
    ],
    impact:
      'Enabled secure, repeatable software delivery workflows across application types and platforms.'
  },
  {
    title: 'Multi-Cloud Customer Migration and Reseller Onboarding',
    summary: 'Supported customer onboarding and migrations across AWS, Azure, and GCP.',
    problem:
      'Customers needed to migrate cloud accounts and resources under Vodafone-managed reseller and CSP models.',
    solution:
      'Supported AWS reseller migrations, Azure PAYG/EA to Microsoft CSP migrations, and GCP project migrations to Vodafone-managed reseller models.',
    technologies: ['AWS', 'Azure', 'GCP', 'Microsoft CSP', 'Cloud Reseller Operations', 'CI/CD', 'Amazon SES'],
    architecture: [
      'AWS reseller migration support',
      'Azure PAYG and EA to Microsoft CSP migration paths',
      'GCP project migration to managed reseller models',
      'CI/CD and Amazon SES operational support'
    ],
    impact:
      'Supported multi-market customer cloud operations across UK, Germany, Ireland, Italy, and Spain.'
  },
  {
    title: 'Cloud & DevOps Training Enablement',
    summary: 'Delivered cloud and DevOps training across recorded courses, live bootcamps, and internal enablement sessions.',
    problem:
      'Learners and engineers needed practical cloud and DevOps enablement aligned with real-world industry use cases.',
    solution:
      'Delivered AWS cloud training, Docker, Terraform, Jenkins, GitHub Actions, hands-on labs, Q&A sessions, and internal DevOps knowledge-sharing.',
    technologies: ['AWS', 'Docker', 'Terraform', 'Jenkins', 'GitHub Actions', 'Training Labs'],
    architecture: [
      'Recorded AWS course content',
      'Live bootcamp delivery across multiple cohorts',
      'Hands-on labs and Q&A support',
      'Internal DevOps knowledge-sharing and coaching'
    ],
    impact:
      'Delivered training across 4 cohorts, recorded a comprehensive AWS course, and coached 10 engineers.'
  }
];

export const certifications: Certification[] = [
  {
    name: 'FinOps Certified Practitioner',
    issuer: 'FinOps Foundation',
    date: 'Sep 2025',
    category: 'Certification',
    accent: 'emerald'
  },
  {
    name: 'Deloitte Technical Architect Certification',
    issuer: 'Deloitte',
    date: 'May 2025',
    category: 'Credential',
    accent: 'amber'
  },
  {
    name: 'GCP Professional DevOps Certification',
    issuer: 'Google Cloud',
    date: 'Jan 2025',
    category: 'Certification',
    accent: 'cyan'
  },
  {
    name: 'GCP Professional Cloud Architect Certification',
    issuer: 'Google Cloud',
    date: 'Jul 2024',
    category: 'Certification',
    accent: 'emerald'
  },
  {
    name: 'AWS Certified DevOps Engineer - Professional',
    issuer: 'Amazon Web Services',
    date: 'Apr 2024',
    category: 'Certification',
    accent: 'amber'
  },
  {
    name: 'AWS Certified SysOps Administrator',
    issuer: 'Amazon Web Services',
    date: 'Jun 2023',
    category: 'Certification',
    accent: 'cyan'
  },
  {
    name: 'HashiCorp Certified: Terraform Associate',
    issuer: 'HashiCorp',
    date: 'Mar 2023',
    category: 'Certification',
    accent: 'cyan'
  },
  {
    name: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Mar 2023',
    category: 'Certification',
    accent: 'emerald'
  },
  {
    name: 'Google Associate Cloud Engineer',
    issuer: 'Google Cloud',
    date: 'Oct 2022',
    category: 'Certification',
    accent: 'amber'
  },
  {
    name: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services',
    date: 'Jul 2020',
    category: 'Certification',
    accent: 'cyan'
  },
  {
    name: 'AWS Community Builder',
    issuer: 'Amazon Web Services',
    category: 'Recognition',
    accent: 'amber'
  }
];

export const technologyGroups: TechnologyGroup[] = [
  {
    title: 'Cloud',
    items: ['AWS', 'GCP', 'CloudWatch', 'AWS DevOps', 'GCP Admin Portal', 'Cloud Governance']
  },
  {
    title: 'Containers',
    items: ['Docker', 'Kubernetes', 'OpenShift', 'EKS', 'GKE']
  },
  {
    title: 'DevOps & IaC',
    items: ['Terraform', 'Jenkins', 'Git', 'GitLab', 'GitHub Actions', 'GitHub Enterprise']
  },
  {
    title: 'Security & Quality',
    items: ['DevSecOps', 'Penetration Testing', 'GTOM Compliance', 'SonarQube', 'Fortify WebInspect', 'Nexus']
  },
  {
    title: 'Operating Systems',
    items: ['Linux', 'Windows Server', 'Microsoft Exchange 2013', 'SCOM', 'Forcepoint Websense', 'Single Sign-On']
  },
  {
    title: 'Delivery Systems',
    items: ['Ansible Tower', 'JIRA', 'Confluence', 'Cloud Automation Engine', 'Amazon SES', 'CI/CD']
  }
];

export const mentorshipTracks = [
  {
    title: 'Cloud DevOps Bootcamp Instruction',
    description: 'Delivered and recorded a comprehensive AWS Cloud Computing course for a Cloud DevOps Bootcamp.'
  },
  {
    title: 'Live Cohort Enablement',
    description: 'Delivered live online training across 4 cohorts with hands-on labs, Q&A, and real-world use cases.'
  },
  {
    title: 'Engineering Coaching',
    description: 'Led a 4-session internal DevOps knowledge-sharing series and coached 10 engineers on technical and career growth.'
  }
];
