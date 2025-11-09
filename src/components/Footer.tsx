import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-github-bg-tertiary border-t border-github-border text-github-text-secondary py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm mb-4 md:mb-0"
          >
            © {currentYear} Uno Guerta. All rights reserved.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center space-x-2 text-sm"
          >
            <span>Built with</span>
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="text-red-500"
            >
              ❤️
            </motion.span>
            <span>using React & Tailwind CSS</span>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

