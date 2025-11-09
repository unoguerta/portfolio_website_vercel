import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { experiences } from '../data/portfolio'

export default function Experience() {
  const [selectedExperience, setSelectedExperience] = useState<number | null>(null)
  return (
    <section
      id="experience"
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-github-bg-secondary"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-center mb-16 text-github-text"
        >
          Experience
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-700 via-primary-500 to-primary-700 transform md:-translate-x-0.5"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-github-bg-secondary shadow-lg z-10"></div>

                {/* Content card */}
                <div
                  className={`ml-12 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    className="glass depth-shadow rounded-xl p-6 hover-lift cursor-pointer"
                    onClick={() => setSelectedExperience(index)}
                  >
                    <h3 className="text-2xl font-bold text-github-text mb-2">
                      {exp.role}
                    </h3>
                    <p className="text-xl font-semibold text-primary-500 mb-1">
                      {exp.company}
                    </p>
                    <p className="text-sm text-github-text-secondary mb-4">{exp.period}</p>
                    <p className="text-github-text-secondary leading-relaxed mb-4">
                      {exp.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-xs font-medium border border-primary-500/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="text-primary-500 text-sm font-medium mt-2">
                      Click to view details →
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience Modal */}
        <AnimatePresence>
          {selectedExperience !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedExperience(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-github-bg-secondary border border-github-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 depth-shadow"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-github-text mb-2">
                      {experiences[selectedExperience].role}
                    </h3>
                    <p className="text-2xl font-semibold text-primary-500 mb-1">
                      {experiences[selectedExperience].company}
                    </p>
                    <p className="text-sm text-github-text-secondary">
                      {experiences[selectedExperience].period}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedExperience(null)}
                    className="text-github-text-muted hover:text-github-text transition-colors"
                    aria-label="Close"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                <h4 className="font-semibold text-github-text mb-3">Key Responsibilities & Achievements:</h4>
                <ul className="space-y-3 mb-6">
                  {experiences[selectedExperience].description.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-github-text-secondary leading-relaxed flex items-start"
                    >
                      <span className="text-primary-400 mr-2 mt-1.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {experiences[selectedExperience].skills?.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-sm font-medium border border-primary-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

