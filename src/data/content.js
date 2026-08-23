export const profile = {
  name: 'Barkha Pandey',
  roles: [
    'Data Analytics & Business Intelligence',
    'Data Visualisation & Reporting',
    'Predictive Analytics & Machine Learning',
    'Statistical Analysis & Modelling',
    'Data Management & Transformation',
    'Process & Operational Analytics',
    'Dashboard Development',
    'Data-Driven Decision Making',
  ],
  location: 'Sydney, NSW',
  email: 'pan.barkha@gmail.com',
  phone: '+61 481 848 732',
  linkedin: 'https://www.linkedin.com/in/barkha-pandey',
  tagline:
    'Translating complex healthcare data into clear, actionable insight — from the lab bench to the boardroom.',
};

export const stats = [
  { label: 'Years in data & research', value: 4, suffix: '+' },
  { label: 'M.S. Health & Data Science', value: 1, suffix: '', display: 'UNIVERSITY OF NEW SOUTH WALES' },
];

export const skillGroups = [
  {
    title: 'Languages & Analytics',
    color: 'cyan',
    skills: [
      { name: 'Python',  level: 92, note: 'Pandas · NumPy · Scikit-learn · Matplotlib' },
      { name: 'SQL',     level: 90, note: 'Window functions · CTEs · Performance tuning' },
      { name: 'R',       level: 78, note: 'tidyverse · ggplot2 · Shiny' },
      { name: 'Excel',   level: 88, note: 'Power Query · Pivot · Advanced formulas' },
    ],
  },
  {
    title: 'Visualization & BI',
    color: 'violet',
    skills: [
      { name: 'Power BI',   level: 90, note: 'DAX · Power Query · Row-level security' },
      { name: 'Tableau',    level: 75, note: 'LOD expressions · Storyboards' },
      { name: 'R Shiny',    level: 72, note: 'Reactive UIs · Geospatial maps' },
      { name: 'Streamlit',  level: 80, note: 'ML model demos · Dashboards' },
    ],
  },
  {
    title: 'ML & Statistics',
    color: 'pink',
    skills: [
      { name: 'Logistic Regression / XGBoost', level: 85, note: 'Classification · Hyperparameter tuning' },
      { name: 'Time Series (ARIMA, Prophet)',  level: 80, note: 'Forecasting · Seasonality decomp' },
      { name: 'Explainable AI (SHAP)',         level: 78, note: 'Feature attribution · Stakeholder trust' },
      { name: 'Biostatistics',                 level: 82, note: 'Hypothesis testing · Survival analysis' },
    ],
  },
  {
    title: 'Data Engineering & Tools',
    color: 'emerald',
    skills: [
      { name: 'ETL pipeline design', level: 80, note: 'Data cleaning · Integration' },
      { name: 'Git / GitHub',        level: 85, note: 'Branching · PR workflows' },
      { name: 'HubSpot CRM',         level: 75, note: 'Pipelines · Reporting' },
      { name: 'BSL-2 Lab methods',   level: 88, note: 'ELISA · PCR · gel electrophoresis' },
    ],
  },
];

export const projects = [
  {
    id: 'ecommerce',
    title: 'Checkout Funnel Drop-off Analysis',
    short: 'Identifying why customers abandon carts and where the biggest revenue leaks hide in the checkout flow.',
    stack: ['Python', 'SQL', 'Power BI', 'GA4'],
    metrics: [
      { label: 'Sessions analyzed', value: '340K' },
      { label: 'Cart abandon rate', value: '68.4%' },
      { label: 'Revenue recovered', value: '$1.2M' },
    ],
    impact:
      'Identified that 41% of drop-offs occurred at the shipping cost reveal. A/B testing a transparent pricing approach recovered an estimated $1.2M in quarterly revenue.',
    method:
      'SQL funnel analysis on GA4 event stream, segmented by device and acquisition channel. Power BI dashboard with drill-through by checkout stage, device type, and region.',
    color: 'cyan',
    icon: 'ShoppingCart',
  },
  {
    id: 'marketing',
    title: 'Marketing Campaign ROI & Attribution',
    short: 'Multi-channel attribution model revealing which ad spend actually drives conversions — not just clicks.',
    stack: ['SQL', 'Python', 'Power BI', 'Google Ads'],
    metrics: [
      { label: 'Channels tracked', value: '5' },
      { label: 'Ad spend analyzed', value: '$2.4M' },
      { label: 'ROAS improvement', value: '+28%' },
    ],
    impact:
      'Revealed 40% of budget flowed to channels with sub-1x ROAS. Reallocation recommendation projected a 28% blended ROAS improvement, adopted by marketing leadership.',
    method:
      'Position-based multi-touch attribution in Python, channel-level ROAS and CAC vs. LTV analysis. Power BI dashboard with toggleable channel views and monthly trend overlays.',
    color: 'violet',
    icon: 'TrendingUp',
  },
  {
    id: 'inequality',
    title: 'Health Inequality Explorer',
    short: 'Interactive geospatial dashboard surfacing healthcare access disparities.',
    stack: ['R Shiny', 'Streamlit', 'ABS Data', 'leaflet'],
    metrics: [
      { label: 'NSW LGAs covered', value: '128' },
      { label: 'Indicators',       value: '14' },
      { label: 'Interactive layers', value: '6' },
    ],
    impact:
      'Made disparities in GP access and hospital distance visible to policy stakeholders — used in a public-health briefing on remote-area service gaps.',
    method:
      'ABS SEIFA + AIHW MyHospitals data joined to LGA boundaries; Shiny app with synced map + filter panels; Streamlit mirror for non-R users.',
    color: 'pink',
    icon: 'Map',
  },
  {
    id: 'finance',
    title: 'Revenue Forecast & Scenario Modeler',
    short: 'Three-scenario revenue forecasting giving leadership early visibility into quarterly performance.',
    stack: ['Python', 'Prophet', 'Power BI', 'DAX'],
    metrics: [
      { label: 'Revenue streams', value: '4' },
      { label: 'Forecast MAPE', value: '5.8%' },
      { label: 'Scenarios modeled', value: '3' },
    ],
    impact:
      'Delivered bear/base/bull scenarios 6 weeks before quarter close, enabling proactive cost adjustments that preserved operating margin by 3.2 percentage points.',
    method:
      'Prophet model on 3 years of monthly revenue by business unit. Scenario bands from adjustable growth-rate assumptions. Power BI executive dashboard with DAX-driven KPI tiles.',
    color: 'emerald',
    icon: 'DollarSign',
  },
  {
    id: 'supplychain',
    title: 'Delivery Performance Root-Cause Analysis',
    short: 'Diagnosing why deliveries are late and quantifying operational improvements over 12 months.',
    stack: ['SQL', 'dbt', 'Power BI', 'Python'],
    metrics: [
      { label: 'Shipments analyzed', value: '84K' },
      { label: 'Routes covered', value: '36' },
      { label: 'On-time improvement', value: '78→91%' },
    ],
    impact:
      'Root-cause analysis revealed 62% of delays originated from just 2 warehouse hubs. Targeted operational changes improved on-time delivery from 78% to 91% over two quarters.',
    method:
      'SQL window functions for lead-time calculation, dbt models for warehouse and carrier scorecards. Power BI dashboard with drill-through by hub, carrier, and delay category.',
    color: 'amber',
    icon: 'Truck',
  },
  {
    id: 'saas',
    title: 'User Journey & Friction Mapper',
    short: 'Mapping where users get stuck in a SaaS product to prioritize UX improvements and activation nudges.',
    stack: ['SQL', 'Python', 'Streamlit', 'Mixpanel'],
    metrics: [
      { label: 'Sessions mapped', value: '52K' },
      { label: 'Journey steps', value: '5' },
      { label: 'Biggest drop-off', value: '34%' },
    ],
    impact:
      'Pinpointed a 34% drop-off between onboarding and first value action. Informed a UX redesign and targeted email nudge campaign that improved activation by 18%.',
    method:
      'SQL event sequencing with window functions on Mixpanel export. Funnel and time-to-complete analysis in Python. Streamlit dashboard for product team self-serve exploration.',
    color: 'cyan',
    icon: 'MousePointer',
  },
];

export const experience = [
  {
    role: 'Data and Operations Assistant',
    org: 'Keeler Hardware',
    location: 'Wetherill Park, NSW',
    period: 'Recent',
    color: 'cyan',
    bullets: [
      'Audited and reconciled order records, shipment logs, and invoices across digital systems to improve data accuracy and operational integrity.',
      'Streamlined cross-departmental communication workflows, reducing dispatch errors and enabling timely business reporting.',
      'Maintained and validated datasets in shared business systems to support reliable day-to-day decision-making.',
    ],
  },
  {
    role: 'Inventory Support Crew',
    org: 'Peppermayo',
    location: 'Lidcombe, NSW',
    color: 'violet',
    bullets: [
      'Conducted multi-site inventory audits using real-time data capture tools, maintaining accuracy across retail locations.',
      'Identified and resolved data discrepancies, ensuring consistency and reliability of stock records across all sites.',
      'Improved cross-site reporting workflows, enhancing audit efficiency and data quality for business stakeholders.',
    ],
  },
  {
    role: 'Operations & CRM Analyst',
    org: 'Austimpex',
    location: 'Minto, NSW',
    color: 'pink',
    bullets: [
      'Managed order pipelines and stakeholder communication via HubSpot CRM, improving end-to-end order tracking and visibility.',
      'Monitored delivery timelines and carrier performance metrics, providing actionable insights into supply chain operations.',
      'Compiled weekly business reports on stock levels and order metrics to inform data-driven procurement and operations decisions.',
    ],
  },
  {
    role: 'Laboratory Research Intern',
    org: 'National Centre for Disease Control',
    location: 'New Delhi, India · Government of India',
    color: 'emerald',
    bullets: [
      'Analyzed blood and serum samples for viral hepatitis diagnostics using ELISA, PCR, and gel electrophoresis in BSL-2 conditions.',
      'Prepared DNA templates for genomic sequencing and contributed to downstream sequence interpretation.',
      'Optimized molecular workflows by calibrating reagents, validating assay conditions, and ensuring biosafety compliance.',
      'Compiled technical summaries and diagnostic reports for senior researchers.',
    ],
  },
];

export const education = {
  school: 'University of New South Wales (UNSW)',
  location: 'Sydney, NSW',
  degree: 'M.S. Health and Data Science',
  coursework: [
    'Data Analytics',
    'Machine Learning',
    'Statistical Modelling',
    'Data Visualisation',
    'Predictive Analytics',
    'Data Management',
  ],
};
