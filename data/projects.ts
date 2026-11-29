export type ProjectMetric = {
  label: string;
  value: string;
};

export type ProjectStatus = "Completed" | "In progress";

export type ProjectGroupId = "network-tools";

export type ProjectGroup = {
  title: string;
  category: string;
  summary: string;
  demonstrates: string[];
};

export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  /** Short statements of what the project demonstrates (shown on compact cards). */
  demonstrates?: string[];
  /** Case study page. */
  href: string;
  /** Only set when a real repository URL exists. */
  repo?: string;
  /** Only set when completion status is verified. */
  status?: ProjectStatus;
  /** Retained from the previous data. Not displayed until each figure has context. */
  metrics?: ProjectMetric[];
  featured: boolean;
  /** Projects sharing a group are shown together on one card. */
  group?: ProjectGroupId;
};

export const projectGroups: Record<ProjectGroupId, ProjectGroup> = {
  "network-tools": {
    title: "Network Security Tools",
    category: "Network Security",
    summary:
      "Related Python tools for network reconnaissance and service enumeration.",
    demonstrates: [
      "Network reconnaissance and service identification",
      "Parsing scan output into structured storage",
      "Multithreaded TCP scanning and banner grabbing",
    ],
  },
};

export const projects: Project[] = [
  {
    number: "04",
    title: "KiroTrace",
    category: "SecOps / AI Security",
    description:
      "Local-first security monitoring and AI-assisted analysis. Collects and normalizes logs, applies detection and correlation, and grounds AI responses in retrieved evidence, with policy-checked tool execution and audit logging.",
    technologies: ["Python", "Streamlit", "Ollama", "RAG", "Docker"],
    metrics: [
      { label: "Pipeline", value: "7 Stages" },
      { label: "Log Sources", value: "3" },
      { label: "Analysis", value: "Evidence-Grounded" },
    ],
    href: "/projects/project-4",
    repo: "https://github.com/Saif2246/CyberSecurity-Portfolio",
    featured: true,
  },

  {
    number: "03",
    title: "Automated Firewall & ACL Rule Auditor",
    category: "Security Automation",
    description:
      "Analyzes firewall and ACL rules to flag risky and conflicting configurations, evaluate compliance, calculate risk, and generate reports.",
    technologies: ["Python", "JSON", "Tkinter", "HTML", "Kali Linux"],
    demonstrates: [
      "Rule analysis and conflict detection",
      "Risk identification and scoring",
      "Compliance evaluation and report generation",
    ],
    metrics: [
      { label: "Rules Audited", value: "20" },
      { label: "Findings", value: "12" },
      { label: "Risk Score", value: "110" },
    ],
    href: "/projects/project-3",
    featured: false,
  },

  {
    number: "01",
    title: "Network Reconnaissance & Database Analyzer",
    category: "Network Security",
    description:
      "Parses Nmap XML scan results, analyzes ports and services, and stores structured reconnaissance data in MariaDB.",
    technologies: ["Python", "Nmap", "XML Parsing", "MariaDB", "Linux"],
    metrics: [
      { label: "Workflow", value: "4 Stages" },
      { label: "Input", value: "Nmap XML" },
      { label: "Storage", value: "MariaDB" },
    ],
    href: "/projects/project-1",
    featured: false,
    group: "network-tools",
  },

  {
    number: "02",
    title: "Network Service Enumeration Tool",
    category: "Network Security",
    description:
      "Command-line tool for TCP port scanning, service identification, multithreaded enumeration, and banner grabbing.",
    technologies: ["Python", "Socket Programming", "Multithreading", "Kali Linux"],
    metrics: [
      { label: "Workflow", value: "6 Stages" },
      { label: "Scanning", value: "TCP" },
      { label: "Concurrency", value: "Multithreaded" },
    ],
    href: "/projects/project-2",
    featured: false,
    group: "network-tools",
  },
];