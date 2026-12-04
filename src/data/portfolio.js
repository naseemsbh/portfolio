'use strict';

const portfolioData = {
  profile: {
    name: 'Naseem Sabah A P',
    role: 'DevOps Trainee & Application Delivery Engineer',
    tagline:
      'B.Tech Information Technology (2026) graduate building reliable containerized deployments, CI/CD workflows, observability stacks, and full-stack applications.',
    location: 'Palakkad, Kerala, India',
    email: 'naseemsabah808@gmail.com',
    phone: '+91 9207927343',
    github: 'https://github.com/naseemsbh',
    linkedin: 'https://linkedin.com/in/naseem-sabah-ap',
    liveUrl: 'https://devops-portfolio-rm6d.onrender.com/',
    resumeUrl: '/Naseem_DevOps.pdf',
    availability: 'Open to DevOps Trainee & Cloud Operations roles',
  },

  summary:
    'Strong foundation in Linux administration, TCP/IP/DNS/HTTP networking, and containerized deployments using Docker, Kubernetes (Minikube), Nginx, and Prometheus/Grafana. Experienced in bridging application development (Flutter/Firebase, Flask, Node.js) with production-style application delivery, automation, and observability.',

  featuredProject: {
    id: 'expense-tracker',
    name: 'Expense Tracker Pro',
    subtitle: 'Flagship Mobile Application & Cloud-Backed Finance Platform',
    repoUrl: 'https://github.com/naseemsbh/expense-tracker',
    stack: [
      'Flutter',
      'Dart (>=3.0)',
      'Firebase Auth',
      'Cloud Firestore',
      'SharedPreferences',
      'Material 3 Dark UI',
    ],
    overview:
      'A full-featured personal finance management mobile application built with Flutter and Firebase. Engineered with a modular feature-based architecture for multi-account tracking, MPIN-verified money movement, contact-based payments, and goal-oriented Savings Pots.',
    highlights: [
      'Firebase Authentication paired with local phone persistence (SharedPreferences) and MPIN verification gates.',
      'Real-time Cloud Firestore synchronization for user profiles, linked bank accounts, transactions, and savings pots.',
      'Complete money movement workflows: Expense/Income logging, Pay Anyone with device contacts, and Self-Transfers.',
      'Dark-themed Material 3 UI (#000000 canvas with #FFD700 gold accents), native splash video, and custom adaptive launcher icons.',
    ],
    architecture: {
      pattern: 'Feature-First Clean Modular Architecture (lib/features/)',
      client: 'Flutter / Dart Cross-Platform Client (Android, iOS, Web, Desktop targets)',
      authLayer: 'FirebaseAuth + AuthService + MPIN Verification Gate',
      dataLayer: 'Cloud Firestore (users, accounts, transactions, pots) + SharedPreferences',
      modules: [
        {
          name: 'auth',
          path: 'lib/features/auth/',
          role: 'Authentication, OTP, MPIN & Onboarding',
          files: [
            'auth_service.dart',
            'local_storage_service.dart',
            'auth_gate_page.dart',
            'login_page.dart',
            'otp_verification_page.dart',
            'mpin_setup_page.dart',
            'mpin_verification_page.dart',
            'profile_setup_page.dart',
            'home_page.dart',
          ],
          summary:
            'Handles phone-mapped Firebase Auth registration/login, local phone caching, MPIN setup/validation, and account setup gating.',
        },
        {
          name: 'account',
          path: 'lib/features/account/',
          role: 'Multi-Bank Account Management',
          files: [
            'add_first_account_page.dart',
            'add_bank_account_page.dart',
            'account_settings_page.dart',
          ],
          summary:
            'Enables onboarding the first bank account, linking additional accounts, and configuring per-account settings.',
        },
        {
          name: 'money',
          path: 'lib/features/money/',
          role: 'Unified Balance & Money Dashboard',
          files: ['money_page.dart'],
          summary:
            'Central financial overview aggregating balances, quick actions, and navigation into transfers and pots.',
        },
        {
          name: 'transactions',
          path: 'lib/features/transactions/',
          role: 'Expenses, Income, P2P & Self-Transfers',
          files: [
            'add_expense_page.dart',
            'add_income_page.dart',
            'all_transactions_page.dart',
            'pay_anyone_page.dart',
            'pay_amount_page.dart',
            'contact_history_page.dart',
            'self_transfer_page.dart',
            'self_transfer_amount_page.dart',
            'transfers_page.dart',
            'transaction_details_page.dart',
            'payment_security_widgets.dart',
          ],
          summary:
            'Drives income/expense categorization, Pay Anyone via device contacts, account-to-account self-transfers, and MPIN security prompts.',
        },
        {
          name: 'pots',
          path: 'lib/features/pots/',
          role: 'Goal-Based Savings Pots',
          files: [
            'pots_dashboard_page.dart',
            'create_pot_category_page.dart',
            'name_pot_page.dart',
            'pot_detail_page.dart',
            'pot_transfer_page.dart',
            'pot_history_page.dart',
            'close_pot_page.dart',
          ],
          summary:
            'Supports categorized savings goals, fund deposits/withdrawals, per-pot ledger history, and controlled pot closure.',
        },
        {
          name: 'profile',
          path: 'lib/features/profile/',
          role: 'User Profile & Linked Banks',
          files: ['profile_page.dart', 'bank_account_screen.dart'],
          summary:
            'Displays user identity details, linked bank accounts, and account management shortcuts.',
        },
      ],
    },
  },

  devopsProjects: [
    {
      id: 'gamevault',
      name: 'GameVault – Containerized Gaming Catalog',
      category: 'Containers & Kubernetes',
      repoUrl: 'https://github.com/naseemsbh',
      stack: ['Docker', 'Docker Compose', 'Kubernetes', 'Minikube', 'Nginx', 'Flask', 'PostgreSQL', 'YAML'],
      summary:
        'Multi-tier gaming catalog featuring an HTML/CSS/JS frontend, Python Flask REST API, and PostgreSQL database orchestrated across Docker Compose and Kubernetes.',
      highlights: [
        'Containerized with Docker Compose using named volumes for persistent PostgreSQL state and Nginx reverse proxy for frontend + API routing.',
        'Deployed to Minikube using Deployments, Services, PostgreSQL StatefulSet with PVC, ConfigMap, Secret, and Ingress.',
        'Configured readiness/liveness probes and verified zero data loss across pod recreation.',
      ],
    },
    {
      id: 'linux-monitoring',
      name: 'Linux Server Monitoring System',
      category: 'Observability & Reliability',
      repoUrl: 'https://github.com/naseemsbh',
      stack: ['Ubuntu', 'Prometheus', 'Node Exporter', 'Grafana', 'PromQL', 'systemd'],
      summary:
        'End-to-end infrastructure telemetry pipeline built on Ubuntu VM to scrape, visualize, and alert on host-level CPU, memory, disk, and network health.',
      highlights: [
        'Configured Prometheus, Node Exporter, and Grafana to collect and visualize real-time system metrics.',
        'Authored PromQL dashboards and alert rules for exporter availability and resource saturation thresholds.',
        'Managed all three components as systemd services and verified automatic recovery across VM reboots.',
      ],
    },
    {
      id: 'nginx-resume',
      name: 'Nginx Resume Website with Custom Local Domain',
      category: 'Networking & Web Delivery',
      repoUrl: 'https://github.com/naseemsbh',
      stack: ['Nginx', 'Ubuntu', 'WSL2', 'HTTP', 'DNS/hosts', 'curl'],
      summary:
        'Configured an Nginx virtual host (server block) on Ubuntu (WSL2) to deliver a static resume site under a custom local domain mapped via Windows hosts.',
      highlights: [
        'Built custom Nginx server block routing and verified syntax and HTTP responses using nginx -t, curl, and browser testing.',
        'Demonstrated DNS/hosts name resolution across Windows host and WSL2 Linux networking.',
      ],
    },
  ],

  skills: [
    {
      group: 'Linux & Scripting',
      items: ['Ubuntu', 'Linux CLI', 'systemd', 'File Permissions', 'Users & Groups', 'cron', 'journalctl', 'Bash', 'Python'],
    },
    {
      group: 'Containers & Kubernetes',
      items: ['Docker', 'Dockerfile', 'Docker Compose', 'Kubernetes', 'Minikube', 'kubectl', 'StatefulSets & PVCs'],
    },
    {
      group: 'Networking & Web Delivery',
      items: ['TCP/IP', 'DNS', 'HTTP/HTTPS', 'Nginx Reverse Proxy', 'Virtual Hosts', 'Ingress'],
    },
    {
      group: 'CI/CD & Cloud',
      items: ['Git (Branching, PRs)', 'GitHub Actions', 'Microsoft Azure (Fundamentals)', 'Firebase'],
    },
    {
      group: 'Monitoring & Databases',
      items: ['Prometheus', 'Grafana', 'Node Exporter', 'PromQL', 'PostgreSQL', 'Cloud Firestore'],
    },
    {
      group: 'Application Development',
      items: ['Flutter', 'Dart', 'Node.js', 'Flask', 'JavaScript', 'PHP'],
    },
  ],

  experience: [
    {
      title: 'Cloud and DevOps Engineering Training',
      organization: 'Akumen',
      period: 'Ongoing',
      type: 'Technical Training',
      bullets: [
        'Hands-on labs in Linux system administration, networking fundamentals, Nginx, Docker, Kubernetes, and GitHub Actions CI/CD workflows.',
        'Monitoring and logging labs with Prometheus, Grafana, Netdata, rsyslog, journalctl, and logrotate, alongside cloud platform fundamentals.',
      ],
    },
    {
      title: 'Software Development Intern',
      organization: 'TOUCHQ Software Solutions Pvt. Ltd.',
      period: 'May 2025 – June 2025',
      type: 'Internship',
      bullets: [
        'Developed frontend and backend features for the company web platform using JavaScript, Node.js, and PHP.',
        'Collaborated with the engineering team on UI design, backend workflows, and Git-based version control.',
      ],
    },
  ],

  education: [
    {
      credential: 'B.Tech in Information Technology',
      institution: 'CUSAT – Cochin University College of Engineering Kuttanad',
      period: '2022 – 2026',
      detail: 'CGPA: 7.0 / 10',
    },
    {
      credential: 'Cisco Networking Academy – Completed Courses',
      institution: 'Cisco Networking Academy',
      period: 'June 2026',
      detail: 'Getting Started with Cisco Packet Tracer; Introduction to IoT and Digital Transformation; Introduction to Cybersecurity',
    },
  ],

  deliveryPipeline: [
    {
      stage: '01 · Source & Modular App',
      artifact: 'src/server.js + public/',
      detail: 'Zero-dependency Node.js 22 service serving the portfolio SPA, live JSON API, and Expense Tracker Pro explorer.',
    },
    {
      stage: '02 · Automated CI Gate',
      artifact: '.github/workflows/ci-cd.yml',
      detail: 'Runs node --test integration assertions, Docker image build, and live container /health smoke verification.',
    },
    {
      stage: '03 · Hardened Container',
      artifact: 'Dockerfile',
      detail: 'Alpine-based image running as a non-root user with built-in HEALTHCHECK probing /health.',
    },
    {
      stage: '04 · Edge Proxy & Compose',
      artifact: 'nginx/default.conf + docker-compose.yml',
      detail: 'Nginx reverse proxy fronts the Node app while Prometheus scrapes /metrics and Grafana visualizes runtime telemetry.',
    },
    {
      stage: '05 · Kubernetes Rollout',
      artifact: 'k8s/*.yaml',
      detail: 'Namespace, ConfigMap, Deployment (readiness/liveness probes, resource limits), ClusterIP Service, and Ingress.',
    },
  ],
};

module.exports = { portfolioData };
