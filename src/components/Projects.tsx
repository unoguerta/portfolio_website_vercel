import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { projects } from '../data/portfolio'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-github-bg-secondary to-github-bg"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-center mb-16 text-github-text"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass depth-shadow rounded-2xl overflow-hidden hover-lift cursor-pointer"
              onClick={() => setSelectedProject(index)}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-github-text">
                    {project.title}
                  </h3>
                </div>
                <p className="text-sm text-primary-500 font-medium mb-3">
                  {project.type}
                </p>
                <p className="text-github-text-secondary mb-4 leading-relaxed">
                  {project.summary}
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-xs font-medium border border-primary-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-primary-500 text-sm font-medium mt-2">
                  Click to view details →
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-github-bg-secondary border border-github-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 depth-shadow"
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-3xl font-bold text-github-text">
                  {projects[selectedProject].title}
                </h3>
                <button
                  onClick={() => setSelectedProject(null)}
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
              <p className="text-primary-500 font-medium mb-4">
                {projects[selectedProject].type}
              </p>
              <p className="text-github-text-secondary mb-6 leading-relaxed">
                {projects[selectedProject].description}
              </p>
              <h4 className="font-semibold text-github-text mb-3">Details:</h4>
              <ul className="space-y-2 mb-6">
                {projects[selectedProject].details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="text-github-text-secondary leading-relaxed flex items-start"
                  >
                    <span className="text-primary-400 mr-2 mt-1.5">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {projects[selectedProject].tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-sm font-medium border border-primary-500/30"
                  >
                    {tag}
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

