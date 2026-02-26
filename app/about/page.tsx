'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function About() {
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
            <Link href="/about" className="text-white font-semibold">About</Link>
            <Link href="/projects" className="text-gray-300 hover:text-white transition">Projects</Link>
            <Link href="/contact" className="text-gray-300 hover:text-white transition">Contact</Link>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-12"
          >
            <h1 className="text-5xl font-bold text-white mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Me
            </h1>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
                <h2 className="text-2xl font-semibold text-white mb-4">Who I Am</h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  I'm a passionate full-stack developer who loves creating beautiful, 
                  functional web applications. With expertise in modern frameworks and 
                  a keen eye for design, I bring ideas to life through code.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  My journey in tech started with curiosity and has evolved into 
                  a commitment to continuous learning and innovation. Every project is 
                  an opportunity to push boundaries and create something meaningful.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              {[
                { title: '5+ Years', desc: 'Professional Development Experience' },
                { title: '50+ Projects', desc: 'Successfully Delivered' },
                { title: '100% Client', desc: 'Satisfaction Rate' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-6 backdrop-blur-lg"
                >
                  <div className="text-3xl font-bold text-white mb-2">{stat.title}</div>
                  <div className="text-gray-300">{stat.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
