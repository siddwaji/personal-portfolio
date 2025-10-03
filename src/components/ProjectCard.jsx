import React from 'react'
import { motion } from 'framer-motion'

export default function ProjectCard({ project, index = 0 }){
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-[var(--card)] rounded-2xl p-6 shadow-lg border border-[var(--border)] hover:border-[var(--accent)] transition-all hover:shadow-2xl group"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[#7c3aed] flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
          {project.abbr}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
            {project.title}
          </h4>
        </div>
      </div>
      <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
        {project.short}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map(t=> (
          <span
            key={t}
            className="px-3 py-1 text-xs bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 rounded-full"
          >
            {t}
          </span>
        ))}
      </div>
      <a
        href="#"
        className="text-sm text-[var(--accent)] hover:underline inline-flex items-center gap-1"
      >
        View Project →
      </a>
    </motion.article>
  )
}
