# Saif Ali — Cloud Security & GRC Portfolio

Professional portfolio of Saif Ali, a BS Information Technology student focused on Cloud Security, GRC, Security Operations, Security Engineering, automation, and AI-assisted security systems.

**Live site:** https://saif-portfolio-gamma.vercel.app

## About

I’m Saif Ali, a BS Information Technology student building practical security-focused systems while developing toward a career in Cloud Security and GRC.

My work focuses on turning security concepts into demonstrable implementations across:

- Cloud Security (currently learning)
- Governance, Risk & Compliance (GRC) (currently learning)
- Security Operations
- Security Engineering
- Security Automation
- AI-Assisted Security Analysis

This repository contains the source code for my personal portfolio website and showcases selected security projects.

## Featured Project

### KiroTrace

Local-First SecOps Monitoring & AI-Assisted Security Analysis

KiroTrace is a local-first SecOps monitoring and AI-assisted security analysis system designed around local telemetry processing, evidence grounding, controlled tool execution, Docker sandboxing, audit logging, and session-aware security assistance.

Users provide local `.log` and `.json` files for analysis. KiroTrace does not perform automatic live log ingestion and does not depend on external AI APIs.

Key capabilities:

- Security log aggregation
- CloudTrail analysis
- Linux SSH log analysis
- Firewall log analysis
- Log normalization
- Threat detection
- Event correlation
- Evidence-grounded RAG
- Local Ollama LLM
- Controlled security tools
- Docker sandbox execution
- Assistant audit logging
- Session and context management
- Local vector memory

Technologies:

Python, Streamlit, Ollama, RAG, Docker

KiroTrace Repository:
https://github.com/Saif2246/CyberSecurity-Portfolio/tree/main/Cloud_SecOps_Log_Monitoring

## Projects

### 01 — Network Reconnaissance & Database Analyzer

A Python-based network security project focused on automating reconnaissance workflows, parsing Nmap XML results, analyzing discovered ports and services, and storing structured scan data in MariaDB.

Technologies:

Python, Nmap, XML Parsing, MariaDB, Linux

Repository:
https://github.com/Saif2246/CyberSecurity-Portfolio/tree/main/Project_1_Network_Reconnaissance_Database_Analyzer

### 02 — Network Service Enumeration Tool

A Python command-line security tool focused on TCP port scanning, service identification, multithreaded enumeration, and banner grabbing.

Technologies:

Python, Socket Programming, Multithreading, Kali Linux

Repository:
https://github.com/Saif2246/CyberSecurity-Portfolio/tree/main/Project_2_Service_Enumeration

### 03 — Automated Firewall & ACL Rule Auditor

An automated security auditing system designed to analyze firewall and ACL configurations, identify risky and conflicting rules, evaluate compliance considerations, calculate risk, and generate security reports.

Technologies:

Python, JSON, Tkinter, HTML, Kali Linux

Repository:
https://github.com/Saif2246/CyberSecurity-Portfolio/tree/main/Project_3_Automated_Firewall_ACL_Auditor

### 04 — KiroTrace — SecOps Log Aggregation & Threat Monitoring

A local-first SecOps monitoring and AI-assisted security analysis system combining security telemetry processing, threat detection, event correlation, evidence-grounded RAG, controlled security tools, Docker sandboxing, and audit logging.

Users provide local `.log` and `.json` files for analysis. KiroTrace does not perform automatic live log ingestion and does not depend on external AI APIs.

Technologies:

Python, Streamlit, Ollama, RAG, Docker

Repository:
https://github.com/Saif2246/CyberSecurity-Portfolio/tree/main/Cloud_SecOps_Log_Monitoring

## Technical Focus

Skills marked "used in projects" appear in the technology lists of the four projects above. Skills marked "additional knowledge" are not part of those project technology lists. Cloud Security and GRC are current learning areas, not professional experience.

### Programming

- Python (used in projects)
- C++ (additional knowledge)
- Java (additional knowledge)

### Databases

- MariaDB (used in Project 01)
- MySQL (additional knowledge)

### Security

- Security Operations
- Threat Detection
- Security Monitoring
- Security Automation

### Infrastructure

- Linux
- Networking
- Access Control

### AI Security

- RAG
- Local LLMs
- Evidence Grounding
- AI-Assisted Security Analysis

### Currently Learning

- Cloud Security (AWS security, cloud IAM)
- GRC (Risk Management, Security Controls, Compliance, Security Governance)

## Homepage Structure

The homepage (`/`) renders these components in this order:

| # | Component | Role |
|---|-----------|------|
| 1 | `Navbar` | Site navigation with links to About, Projects, Skills and Education, a GitHub link, and a Contact button that links to the contact section |
| 2 | `Hero` | Headline, short introduction, and the *Explore Projects* and *Download Resume* actions |
| 3 | `SecurityFocus` | Introductory background and focus summary; the section is visibly labelled "About" and uses the `about` section ID |
| 4 | `FeaturedProject` | KiroTrace, the flagship project |
| 5 | `Projects` | Remaining projects: Automated Firewall & ACL Rule Auditor, and the network tools (Projects 01 and 02) |
| 6 | `EngineeringApproach` | Evidence First, Least Privilege, Defense in Depth, Automation with Guardrails |
| 7 | `SecurityLab` | Security Telemetry, Threat Detection, Security Automation, Evidence-Grounded AI |
| 8 | `Skills` | Skills used in projects, and topics currently being learned |
| 9 | `Education` | BS Information Technology, University of Layyah |
| 10 | `Certifications` | Certification, virtual internship, workshops and recognition |
| 11 | `CareerFocus` | Cloud Security, Security Operations, GRC & Risk interests |
| 12 | `Contact` | Email, LinkedIn and GitHub |
| 13 | `Footer` | Identity line and links |

The navbar does not link to every section. It contains About, Projects, Skills, Education, GitHub and a Contact button; it does not link directly to Engineering Approach, Security Lab, Certifications or Career Focus.

## Portfolio Architecture

The portfolio is built as a Next.js application using the App Router and a component-based architecture.

```text
saif-portfolio/
├── app/
│   ├── projects/
│   │   ├── project-1/
│   │   ├── project-2/
│   │   ├── project-3/
│   │   └── project-4/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── CareerFocus.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   ├── Education.tsx
│   ├── EngineeringApproach.tsx
│   ├── FeaturedProject.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   ├── SecurityFocus.tsx
│   ├── SecurityLab.tsx
│   └── Skills.tsx
│
├── data/
│   ├── projects.ts
│   └── skills.ts
│
├── hooks/
├── public/
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Built With

Versions are taken from `package.json`.

| Technology | Version |
|------------|---------|
| Next.js | 16.3.3 |
| React / React DOM | 19.2.8 |
| TypeScript | ^5 |
| Tailwind CSS (`@tailwindcss/postcss`) | ^4 |
| GSAP | ^3.15.1 |
| Motion | ^14.14.0 |
| three.js | ^0.187.0 |
| lucide-react | ^1.75.0 |
| ESLint (`eslint-config-next` 16.3.3) | ^9 |

Fonts: Geist and Geist Mono, loaded through `next/font/google` in `app/layout.tsx`. They are not listed as npm dependencies in `package.json`.

## Security Headers

Configured in `next.config.ts` and applied to all routes:

| Header | Value |
|--------|-------|
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` |
| `Content-Security-Policy` | See directives below |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` (added in production only) |

Content Security Policy directives:

```text
default-src 'self'
script-src 'self' 'unsafe-inline'   (plus 'unsafe-eval' outside production)
style-src 'self' 'unsafe-inline'
img-src 'self' data: blob: https:
font-src 'self' data:
connect-src 'self'
frame-ancestors 'none'
base-uri 'self'
form-action 'self'
object-src 'none'
```

The `X-Powered-By` header is disabled (`poweredByHeader: false`).

## Local Development

Clone the repository:

```bash
git clone https://github.com/Saif2246/saif-portfolio.git
cd saif-portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build (`next build --webpack`) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with `tsc --noEmit` |

## Routes

```text
/
/projects/project-1
/projects/project-2
/projects/project-3
/projects/project-4
/sitemap.xml
```

## Education

BS Information Technology

University of Layyah

Currently pursuing

Current direction:

- Cloud Security
- GRC
- Security Engineering
- Security Operations

## Development Philosophy

### Evidence First

Security decisions should be grounded in observable telemetry, documented context, and traceable evidence.

### Least Privilege

Access and execution should be restricted to what is actually required.

### Defense in Depth

Security should rely on multiple complementary controls rather than a single defensive mechanism.

### Automation with Guardrails

Automation should include explicit execution boundaries, validation, policy controls, and auditability.

## Contact

For security engineering, Cloud Security, GRC, internship, collaboration, or professional opportunities:

Email:
saifaliikundi@gmail.com

GitHub:
https://github.com/Saif2246

LinkedIn:
https://www.linkedin.com/in/saif-ali-a22230409/

## Repository

GitHub:
https://github.com/Saif2246/saif-portfolio

© 2026 Saif Ali