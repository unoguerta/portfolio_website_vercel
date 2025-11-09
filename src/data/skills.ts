export interface SkillCategory {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'SQL', 'JavaScript', 'C++'],
  },
  {
    title: 'Frameworks & Tools',
    skills: [
      'Java Spring Boot',
      'Node.js',
      'Databricks',
      'Delta Lake',
      'Unity Catalog',
      'Agile/Scrum',
      'Git/GitHub',
      'Tableau',
    ],
  },
  {
    title: 'Specializations',
    skills: [
      'Data Engineering',
      'ETL Pipelines',
      'Machine Learning',
      'Natural Language Processing',
      'Data Analytics',
      'Full-Stack Development',
    ],
  },
]

