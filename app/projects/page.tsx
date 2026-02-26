'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Projects() {
  const projects = [
    {
      title: 'Portfolio V2',
      desc: 'Modern portfolio with smooth animations and responsive design',
      tech: ['Next.js', 'Tailwind', 'Framer Motion'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'E-Commerce Platform',
      desc: 'Full-featured online store with payment integration',
      tech: ['React', 'Node.js', 'Stripe'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Task Management App',
      desc: 'Collaborative productivity tool with real-time updates',
      tech: ['TypeScript', 'PostgreSQL', 'WebSocket'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'AI Chat Interface',
      desc: 'Modern chat UI with natural language processing',
      tech: ['OpenAI API', 'Next.js', 'WebSocket'],
      color: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="container mx-auto px-4 py-16"
      >
        <nav className="flex justify-between items-center mb-16">
          <Link href="/" className="text-3xl font-bold text-white">
            Lofi.dev
          </Link>
          <div className="flex gap-6">
            <Link href="/about" className="text-gray-300 hover:text-white transition">About</Link>
            <Link href="/projects" className="text-white font-semibold">Projects</Link>
            <Link href="/contact" className="text-gray-300 hover:text-white transition">Contact</Link>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-white mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            My Projects
          </motion.h1>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all group"
              >
                <div className={`h-2 w-20 mb-6 bg-gradient-to-r ${project.color} rounded-full`} />
                <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                <p className="text-gray-300 mb-6">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white/20 rounded-full text-sm text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
