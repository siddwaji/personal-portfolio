import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GraduationCap, Code2, Briefcase, Trophy, Rocket, Award } from 'lucide-react'

export default function Timeline(){
  const { scrollYProgress } = useScroll()
  const pathProgress = useTransform(scrollYProgress, [0.6, 0.85], [0, 1])

  const milestones = [
    {
      year: '2022',
      title: 'Dove into CS at Sheridan',
      description: 'Started the program thinking I\'d just learn to code. Ended up discovering Unity, building my first buggy game, and realizing this is what I want to do forever.',
      icon: GraduationCap
    },
    {
      year: '2024',
      title: 'Internship Season',
      description: 'Jumped between Veritas (enterprise IT vibes) and Sheridan (education tech). Learned that adapting to different codebases is a superpower worth having.',
      icon: Briefcase
    },
    {
      year: '2025',
      title: 'Summer at Picnic Labs',
      description: 'Finally got to work on a real game! Built systems players actually interact with. Also learned that optimization isn\'t just a buzzword—it\'s survival.',
      icon: Rocket
    },
    {
      year: 'Future',
      title: 'Co-op Winter 2026',
      description: 'Ready to join a team that\'s building something worth talking about. Whether it\'s games, full-stack apps, or AI experiments—I\'m in.',
      icon: Trophy
    }
  ]

  return (
    <section className="py-24 bg-[var(--bg)] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-[var(--accent)]/5 rounded-full filter blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-[var(--accent)]/5 rounded-full filter blur-3xl" />

      <div className="max-w-4xl mx-auto page-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[var(--accent)] mb-4"
          >
            <Award className="w-4 h-4" />
            <span className="text-sm font-semibold uppercase tracking-wider">Timeline</span>
          </motion.div>
          <h3 className="text-4xl font-playfair mb-4 text-[var(--text-primary)]">The Journey So Far</h3>
          <p className="text-[var(--text-secondary)]">
            Three years, four internships, too many bugs fixed to count. Here's how it's been going.
          </p>
        </motion.div>

        <div className="relative">
          {/* Animated SVG Path */}
          <motion.svg viewBox="0 0 800 120" className="w-full block mb-12">
            <motion.path
              d="M40 80 C 160 10, 320 10, 440 80 C 560 150, 700 150, 760 80"
              stroke="var(--accent)"
              strokeWidth="3"
              fill="none"
              style={{ pathLength: pathProgress }}
            />
          </motion.svg>

          {/* Timeline Items */}
          <div className="grid md:grid-cols-2 gap-6">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-[var(--card)] p-6 rounded-xl border border-[var(--border)] hover:border-[var(--accent)] transition-all shadow-lg group"
                >
                  <div className="flex items-start gap-4 mb-3">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent)] to-[#7c3aed] flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0"
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[var(--accent)] text-lg font-bold">{milestone.year}</span>
                        <div className="h-px flex-1 bg-[var(--border)] group-hover:bg-[var(--accent)] transition-colors" />
                      </div>
                      <h4 className="text-[var(--text-primary)] font-semibold text-lg group-hover:text-[var(--accent)] transition-colors">
                        {milestone.title}
                      </h4>
                    </div>
                  </div>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed pl-16">
                    {milestone.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* What Drives Me */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-[var(--accent)]/10 via-[var(--card)] to-[var(--accent)]/10 rounded-xl p-8 border border-[var(--border)]">
            <h4 className="text-2xl font-playfair text-[var(--text-primary)] mb-4 text-center">
              What Actually Motivates Me
            </h4>
            <p className="text-[var(--text-secondary)] leading-relaxed text-center max-w-2xl mx-auto">
              I don't just want to write code that works—I want to build things people <span className="text-[var(--accent)] font-semibold">actually enjoy using</span>.
              There's something addicting about seeing someone interact with a UI you designed or watching
              players use a system you built. That's the sweet spot: where{' '}
              <span className="text-[var(--accent)] font-semibold">clean engineering meets genuine user delight</span>.
              Complex problems are fun, but solving them in a way that makes people smile? That's the goal.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
