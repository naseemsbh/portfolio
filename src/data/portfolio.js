'use strict';

const portfolioData = {
  profile: {
    name: 'Naseem Sabah A P',
    role: 'Application Developer',
    tagline:
      'B.Tech Information Technology (2026) graduate building cross-platform mobile applications and full-stack web platforms with Flutter, Firebase, Node.js, Python Flask, and PostgreSQL.',
    location: 'Palakkad, Kerala, India',
    email: 'naseemsabah808@gmail.com',
    github: 'https://github.com/naseemsbh',
    linkedin: 'https://linkedin.com/in/naseem-sabah-ap',
    liveUrl: 'https://naseem-portfolio.onrender.com/',
    resumeUrl: '/Naseem_DevOps.pdf',
    availability: 'Open to Application Developer & Software Engineer roles',
  },

  summary:
    'Focused on clean modular architecture, responsive user interfaces, secure authentication flows, and reliable backend APIs backed by hands-on experience in Git workflows, Docker, and cloud fundamentals.',

  highlights: [
    { value: '4', label: 'Featured Projects', detail: 'Mobile, Full-Stack Web & Systems' },
    { value: '6', label: 'App Feature Modules', detail: 'Expense Tracker Pro Clean Architecture' },
    { value: 'Full-Stack', label: 'Core Engineering', detail: 'Flutter, Node.js, Flask & Firebase' },
    { value: '2026', label: 'B.Tech IT · CUSAT', detail: 'Software Intern & Builder' },
  ],

  focusAreas: [
    {
      title: 'Cross-Platform Mobile Apps',
      stack: 'Flutter · Dart · Material 3',
      detail: 'Modular multi-screen apps with responsive dark UIs, local persistence, and native device integrations.',
    },
    {
      title: 'Backend & Cloud Data',
      stack: 'Firebase · Node.js · Flask · PostgreSQL',
      detail: 'REST APIs, real-time Firestore collections, authentication gates, and persistent relational storage.',
    },
    {
      title: 'Clean Delivery & Deployment',
      stack: 'Git · Docker · Nginx · Render',
      detail: 'Structured repositories, automated checks, and containerized hosting for reliable production releases.',
    },
  ],

  featuredProject: {
    id: 'expense-tracker',
    name: 'Expense Tracker Pro',
    subtitle: 'Cross-Platform Personal Finance Application',
    repoUrl: 'https://github.com/naseemsbh/expense-tracker',
    stack: [
      'Flutter',
      'Dart (>=3.0)',
      'Firebase Auth',
      'Cloud Firestore',
      'SharedPreferences',
      'Material 3',
    ],
    overview:
      'A personal finance management mobile application built with Flutter and Firebase. Designed with a modular feature-first architecture supporting multiple bank accounts, MPIN-verified money transfers, contact-based payments, and goal-oriented Savings Pots.',
    highlights: [
      'Firebase Authentication paired with local phone persistence (SharedPreferences) and MPIN verification gates.',
      'Real-time Cloud Firestore synchronization for user profiles, linked bank accounts, transactions, and savings pots.',
      'Complete money movement workflows: Expense & Income logging, Pay Anyone with device contacts, and Self-Transfers.',
      'Dark-themed Material 3 UI (#000000 canvas with #FFD700 gold accents), native splash video, and adaptive launcher icons.',
    ],
    screenshots: [
      {
        src: '/screenshots/01-welcome.png',
        label: 'Welcome',
        title: 'Trackor — Welcome & Onboarding',
        caption: 'Gold-accented dark splash & entry screen with Get Started and Login actions.',
      },
      {
        src: '/screenshots/02-home.png',
        label: 'Dashboard',
        title: 'Home Dashboard & Balance Overview',
        caption: 'Privacy-masked total balance, quick actions (Add, Expense, Pots, Analysis), and recent ledger.',
      },
      {
        src: '/screenshots/03-add-bank.png',
        label: 'Bank Setup',
        title: 'Link Bank Account & Card Preview',
        caption: 'Custom bank card styling, last-4 digits, and opening balance setup synced to Firestore.',
      },
      {
        src: '/screenshots/04-mpin-lock.png',
        label: 'MPIN Gate',
        title: 'MPIN Verification Security Screen',
        caption: '4-digit MPIN lock protecting payment settings and money movement workflows.',
      },
      {
        src: '/screenshots/05-transactions.png',
        label: 'Ledger',
        title: 'All Transactions & Cashflow Filters',
        caption: 'Per-account transaction filters, monthly cashflow overview, and categorized history.',
      },
      {
        src: '/screenshots/06-payments.png',
        label: 'Payments',
        title: 'Payments & Transfers Hub',
        caption: 'Pay to Contacts, Add Expense, Self Transfer, Savings Pots, Split Collections, and Auto Pay.',
      },
      {
        src: '/screenshots/07-pots-categories.png',
        label: 'Pot Goals',
        title: 'Savings Pots — Category Picker',
        caption: 'Themed goal categories including Custom, Holiday, Emergency, Gift, Education, and Gadget.',
      },
      {
        src: '/screenshots/08-savings-pot.png',
        label: 'Pot Detail',
        title: 'Active Savings Pot Management',
        caption: 'Deposit, withdraw, inspect pot history, set a goal target, or safely close the pot.',
      },
    ],
    architecture: {
      pattern: 'Feature-First Clean Modular Architecture (lib/features/)',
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

  projects: [
    {
      id: 'gamevault',
      name: 'GameVault – Full-Stack Gaming Catalog',
      category: 'Web Application & REST API',
      repoUrl: 'https://github.com/naseemsbh',
      stack: ['HTML/CSS/JS', 'Python Flask', 'PostgreSQL', 'Nginx', 'Docker', 'Kubernetes'],
      summary:
        'Multi-tier gaming catalog web application pairing an interactive HTML/CSS/JavaScript frontend with a Python Flask REST API and PostgreSQL database.',
      highlights: [
        'Designed REST API endpoints for catalog management backed by persistent PostgreSQL storage.',
        'Configured Nginx to serve the frontend and reverse-proxy API requests cleanly.',
        'Packaged for repeatable deployment with Docker Compose and Kubernetes manifests.',
      ],
    },
    {
      id: 'linux-monitoring',
      name: 'Server Telemetry & Alerting Dashboard',
      category: 'Systems & Observability',
      repoUrl: 'https://github.com/naseemsbh',
      stack: ['Ubuntu', 'Prometheus', 'Node Exporter', 'Grafana', 'PromQL', 'systemd'],
      summary:
        'Infrastructure monitoring setup on Ubuntu VM collecting CPU, memory, disk, and network metrics into visual Grafana dashboards.',
      highlights: [
        'Built PromQL queries and alert rules for host availability and resource utilization thresholds.',
        'Configured Prometheus, Node Exporter, and Grafana as systemd services with automatic reboot recovery.',
      ],
    },
    {
      id: 'nginx-resume',
      name: 'Static Resume Site & Virtual Host Routing',
      category: 'Web Delivery',
      repoUrl: 'https://github.com/naseemsbh',
      stack: ['Nginx', 'HTML/CSS', 'Ubuntu WSL2', 'HTTP', 'curl'],
      summary:
        'Static portfolio/resume site served through an Nginx virtual host server block under a custom local domain.',
      highlights: [
        'Configured custom domain resolution and Nginx server block routing on Ubuntu (WSL2).',
        'Validated configuration syntax and HTTP responses using nginx -t and curl.',
      ],
    },
  ],

  skills: [
    {
      group: 'Mobile & Frontend',
      items: ['Flutter', 'Dart', 'JavaScript', 'HTML5', 'CSS3', 'Material 3 UI'],
    },
    {
      group: 'Backend & APIs',
      items: ['Node.js', 'Python', 'Flask', 'PHP', 'REST APIs'],
    },
    {
      group: 'Databases & Cloud Services',
      items: ['Firebase Auth', 'Cloud Firestore', 'PostgreSQL', 'SharedPreferences', 'Microsoft Azure (Fundamentals)'],
    },
    {
      group: 'Version Control & Testing',
      items: ['Git (Branching, Merging, PRs)', 'GitHub', 'GitHub Actions', 'Node Test Runner'],
    },
    {
      group: 'Containers & Web Servers',
      items: ['Docker', 'Docker Compose', 'Kubernetes', 'Minikube', 'Nginx'],
    },
    {
      group: 'Operating Systems & Monitoring',
      items: ['Ubuntu', 'Linux CLI', 'Bash', 'Prometheus', 'Grafana'],
    },
  ],

  experience: [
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
    {
      title: 'Cloud and DevOps Engineering Training',
      organization: 'Akumen',
      period: 'Ongoing',
      type: 'Technical Training',
      bullets: [
        'Hands-on training in Linux administration, networking fundamentals, Nginx, Docker, Kubernetes, and GitHub Actions workflows.',
        'Practical labs with Prometheus, Grafana, logging tools, and cloud platform fundamentals.',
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
};

module.exports = { portfolioData };
