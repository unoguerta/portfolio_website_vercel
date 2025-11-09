// Portfolio Data
// Add, edit, or delete experiences and projects here
// The components will automatically display any changes you make

export interface Experience {
  company: string
  role: string
  period: string
  summary: string
  description: string[]
  skills: string[]
}

export interface Project {
  title: string
  type: string
  summary: string
  description: string
  details: string[]
  tags: string[]
}

// ============================================
// EXPERIENCES
// ============================================
// To add a new experience, copy the structure below and fill in your details
// To edit, modify the fields of any existing experience
// To delete, remove the entire experience object

export const experiences: Experience[] = [
  {
    company: 'NCS Pte Ltd',
    role: 'Software Engineer',
    period: 'May 2025 - Present',
    summary: 'Developing and maintaining large-scale data pipelines on Databricks (AWS) for aviation datasets, implementing automated deployment solutions and Delta Lakehouse architectures.',
    description: [
      'Developing and maintaining large-scale data pipelines on Databricks (AWS) for aviation datasets including flight plans (FPL/CNL/CHG), FR24, Aireon ADS-B, and Cirium.',
      'Implemented Databricks Asset Bundles (DAB) for automated deployment and environment management across dev, staging, and production.',
      'Built a Delta Lakehouse (Bronze → Silver → Gold) architecture with PySpark and Delta Change Data Feed for scalable, incremental processing.',
      'Designed and monitored AWS-based ingestion pipelines (ECS, Firehose, and S3) to ensure data reliability, completeness, and performance.',
      'Collaborating with CAAS and internal stakeholders to enhance observability, audit compliance, and long-term monitoring through Prometheus/Grafana.',
    ],
    skills: ['Python', 'Databricks', 'AWS', 'PySpark', 'Delta Lake', 'ECS', 'S3', 'Prometheus', 'Grafana'],
  },
  {
    company: 'Advanced Micro Devices, Inc',
    role: 'Product Engineering Intern',
    period: 'Jan 2023 - May 2023',
    summary: 'Enhanced system stability and performance on AMD CPUs by fine-tuning AVFS Guardband and automating performance reports, boosting productivity by 40%.',
    description: [
      'Enhanced system stability and performance on AMD CPUs by fine-tuning AVFS Guardband, automating performance reports, and advancing data analysis processes, boosting productivity by 40%.',
      'Actively contributed to cross-functional performance optimizations and collaborated with teams during CPU introductions.',
    ],
    skills: ['C++', 'Performance Optimization', 'Data Analysis', 'Automation', 'Python'],
  },
]

// ============================================
// PROJECTS
// ============================================
// To add a new project, copy the structure below and fill in your details
// To edit, modify the fields of any existing project
// To delete, remove the entire project object

export const projects: Project[] = [
  {
    title: 'NLP: Discovering Latent Relationships of Electric Vehicle Attributes',
    type: 'Final Year Project',
    summary:
      'Applied NLP and Latent Dirichlet Allocation to analyze Electric Vehicle research papers, identifying key trends and interdisciplinary connections.',
    description:
      'Applied Natural Language Processing and Latent Dirichlet Allocation to analyze Electric Vehicle research papers, identifying key trends and interdisciplinary connections. This project involved extensive data preprocessing, topic modeling, and statistical validation to extract meaningful insights from academic literature.',
    details: [
      'Conducted topic distribution analysis with a topic coherence score of 0.68, indicating meaningful clustering of topics.',
      'Validated model effectiveness by cross-referencing identified topics with domain-specific keywords in EV research.',
      'Processed and analyzed thousands of research papers using Python, scikit-learn, and Gensim libraries.',
      'Developed visualization techniques to represent topic distributions and relationships between research domains.',
    ],
    tags: ['NLP', 'Machine Learning', 'Data Analysis', 'Python'],
  },
]

