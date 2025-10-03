import React, { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  Code2, Database, Cloud, Palette, Briefcase, Mail, Linkedin,
  ExternalLink, ArrowRight, Sparkles, Zap, Target, TrendingUp,
  Coffee, Award, Users, Star, ChevronDown, Menu, X, GraduationCap,
  BookOpen, Lightbulb, Rocket, Terminal, Heart, Download
} from 'lucide-react'
import Timeline from './components/Timeline'

const projects = [
  {
    id: 1,
    title: 'AI Stock Prediction Platform',
    abbr: 'AI',
    role: 'Frontend & Database',
    tags: ['React', 'Ionic', 'SQL', 'Python', 'AWS', 'LLMs'],
    short: 'Ever wonder if AI could predict stock trends? Me too. Built this dashboard that processes 50-125 articles/hour using LLM sentiment analysis. Spoiler: the market is still chaos, but at least it\'s organized chaos now.',
    achievements: [
      'Cross-platform React/Ionic interface that doesn\'t break on mobile (finally)',
      'SQL database optimized for high-frequency queries without melting servers',
      'Wrangled Finnhub and Yahoo Finance APIs into submission',
      'Added authentication because apparently not everyone should access stock data'
    ],
    icon: TrendingUp,
    color: 'from-blue-500 to-cyan-500',
    status: 'In Development'
  },
  {
    id: 2,
    title: 'Language Learning Games',
    abbr: 'LL',
    role: 'Full-Stack',
    tags: ['Angular', 'TypeScript', 'AWS', 'HTML/CSS/JS'],
    short: 'Who says learning can\'t be fun? Built Scrabble, Family Feud, and 4 Pics One Word as educational tools. Turns out, people learn faster when they\'re having a good time.',
    achievements: [
      'Angular components that actually make sense (clean code is possible)',
      'Deployed on AWS—survived the traffic spike when it went viral in class',
      'Wrote tests before my professor forced me to (growth)',
      'Open-sourced it so other devs could build on it'
    ],
    icon: BookOpen,
    color: 'from-purple-500 to-pink-500',
    status: 'Live'
  },
  {
    id: 3,
    title: 'Card Game Engine',
    abbr: 'CG',
    role: 'Backend',
    tags: ['Java', 'Python', 'Unity', 'Version Control', 'RESTful APIs'],
    short: 'Built a full card game system from scratch. MVC architecture, REST APIs, the works. Also learned that debugging game logic at 2am is its own special kind of hell.',
    achievements: [
      'Implemented MVC in both Java and Python (because why use one language?)',
      'RESTful APIs that don\'t mysteriously break on Tuesdays',
      'Survived Waterfall methodology and somehow came out with clean code',
      'Test coverage so thorough my professor thought I was showing off'
    ],
    icon: Target,
    color: 'from-green-500 to-emerald-500',
    status: 'Completed'
  },
  {
    id: 4,
    title: 'Client Websites',
    abbr: 'WP',
    role: 'Web Dev & Designer',
    tags: ['HTML', 'CSS', 'JavaScript', 'Angular', 'Responsive Design'],
    short: 'Real clients, real deadlines, real revisions. Built custom sites that work on everything from a 4K monitor to your grandma\'s ancient tablet.',
    achievements: [
      'Delivered sites that clients actually liked (rare win)',
      'Documentation so detailed even I could understand it months later',
      'Responsive design that truly works on all screens',
      'Angular magic for those smooth interactions everyone expects now'
    ],
    icon: Palette,
    color: 'from-orange-500 to-red-500',
    status: 'Completed'
  }
]

const experiences = [
  {
    id: 1,
    title: 'Programmer & UI Designer',
    company: 'Picnic Game Labs Inc',
    period: 'May 2025 - August 2025',
    location: 'Toronto, ON (Remote)',
    description: 'Got to work on a real puzzle game, which basically means I spent my summer in Unity making things interactive and trying to keep memory usage from exploding.',
    achievements: [
      'Built a complete journal/tutorial system with 15+ components (players actually use it!)',
      'Cut memory usage by 20% by refactoring some admittedly messy code',
      'Set up automated testing because manual testing was driving me insane',
      'Created UI components so reusable they ended up in 3 different features'
    ],
    skills: ['Unity', 'C#', 'Version Control', 'Unity Test Framework', 'UI Design'],
    icon: Rocket,
    type: 'internship'
  },
  {
    id: 2,
    title: 'Full Stack Developer Intern',
    company: 'Sheridan College',
    period: 'Sept 2024 - Dec 2024',
    location: 'Oakville, ON',
    description: 'Turned educational concepts into actual games people wanted to play. Found out that "gamifying learning" is harder than it sounds, but way more rewarding.',
    achievements: [
      'Deployed apps on AWS and learned what "scalable" really means (the hard way)',
      'Documented architecture decisions so future devs wouldn\'t curse my name',
      'Tested on every device I could find—turns out responsive design is never finished'
    ],
    skills: ['Angular', 'AWS', 'HTML/CSS/JS', 'UI/UX Design'],
    icon: Code2,
    type: 'internship'
  },
  {
    id: 3,
    title: 'IT Intern',
    company: 'Veritas Technologies',
    period: 'Feb 2024 - Apr 2024',
    location: 'Remote',
    description: 'First real internship! Dove into data analysis and infrastructure support. Learned that enterprise tech moves different—but the problem-solving skills transfer.',
    achievements: [
      'Analyzed data with Veritas Data Insight (made sense of terabytes somehow)',
      'Built dashboards that actually helped people make decisions',
      'Worked with network techs fixing issues I didn\'t even know existed',
      'Became the go-to person for hardware support tickets'
    ],
    skills: ['Veritas Data Insight', 'PowerBI', 'Network Support', 'Data Analysis'],
    icon: Database,
    type: 'internship'
  },
  {
    id: 4,
    title: 'Computer Science Student',
    company: 'Sheridan College',
    period: '2022 - Present',
    location: 'Oakville, ON',
    description: 'Learning everything from low-level algorithms to cloud architecture. Also discovering that coffee is essential and sleep is optional (kidding—mostly).',
    achievements: [
      '95% in AI & ML (yes, I\'m slightly obsessed with neural networks)',
      '94% in Data Structures (trees and graphs are actually fun)',
      '93% in Network Security (now I know why passwords matter)',
      '92% in Computer Math (proof that math and code go together)'
    ],
    skills: ['Java', 'Python', 'C++', 'C#', 'Data Structures', 'AI/ML'],
    icon: GraduationCap,
    type: 'education'
  }
]

const skills = [
  {
    name: 'Game Development',
    icon: Rocket,
    items: ['Unity & C#', 'Gameplay Mechanics', 'Performance Optimization'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    name: 'Full-Stack Web',
    icon: Code2,
    items: ['React & Angular', 'Java Spring Boot', 'Python & .NET'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    name: 'Data & AI',
    icon: Database,
    items: ['Machine Learning', 'SQL & MongoDB', 'LLM Integration'],
    color: 'from-green-500 to-emerald-500'
  },
  {
    name: 'Cloud & DevOps',
    icon: Cloud,
    items: ['AWS Deployment', 'Version Control', 'CI/CD Pipelines'],
    color: 'from-orange-500 to-red-500'
  },
  {
    name: 'UI/UX Design',
    icon: Palette,
    items: ['Figma & Adobe', 'Responsive Design', 'User Testing'],
    color: 'from-pink-500 to-rose-500'
  },
  {
    name: 'Soft Skills',
    icon: Users,
    items: ['Agile/Scrum', 'Team Collaboration', 'Problem Solving'],
    color: 'from-indigo-500 to-purple-500'
  }
]

const stats = [
  { label: 'Current GPA', value: '3.55', icon: GraduationCap },
  { label: 'Projects Completed', value: '15+', icon: Rocket },
  { label: 'AI/ML Grade', value: '95%', icon: Award },
  { label: 'Code Projects', value: '25+', icon: Code2 }
]

const academicAchievements = [
  { score: '95%', subject: 'AI & ML' },
  { score: '94%', subject: 'Data Structures' },
  { score: '93%', subject: 'Network Security' },
  { score: '92%', subject: 'Computer Math' }
]

export default function App(){
  const [theme, setTheme] = useState('warm')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'warm') {
      root.removeAttribute('data-theme')
    } else {
      root.setAttribute('data-theme', theme)
    }
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'work', 'experience', 'about', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--accent)] to-[#7c3aed] origin-left z-50"
        style={{ scaleX }}
      />

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="page-padding max-w-6xl mx-auto py-6 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md bg-[var(--bg)]/80 border-b border-[var(--border)]"
      >
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[#7c3aed] flex items-center justify-center text-white font-bold text-lg shadow-lg">
            WS
          </div>
          <div>
            <h1 className="text-xl font-semibold text-[var(--text-primary)]">Wajiha Siddiqui</h1>
            <p className="text-sm text-[var(--text-secondary)]">Full-Stack Developer</p>
          </div>
        </motion.div>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex gap-6 text-sm">
            {['work', 'experience', 'about', 'contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`capitalize transition-colors relative ${
                  activeSection === item
                    ? 'text-[var(--accent)] font-medium'
                    : 'text-[var(--text-secondary)] hover:text-[var(--accent)]'
                }`}
              >
                {item}
                {activeSection === item && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent)]"
                  />
                )}
              </motion.a>
            ))}
          </nav>

          <motion.select
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            value={theme}
            onChange={e=>setTheme(e.target.value)}
            className="bg-[var(--card)] text-[var(--text-primary)] border border-[var(--border)] px-3 py-2 rounded-lg hover:border-[var(--accent)] transition-all"
          >
            <option value="warm">🔥 Warm</option>
            <option value="teal">🌊 Teal</option>
            <option value="purple">💜 Purple</option>
          </motion.select>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[var(--text-primary)]"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden fixed top-20 left-0 right-0 bg-[var(--card)] border-b border-[var(--border)] z-30 backdrop-blur-md"
        >
          <nav className="flex flex-col gap-4 p-6">
            {['work', 'experience', 'about', 'contact'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors capitalize"
              >
                {item}
              </a>
            ))}
          </nav>
        </motion.div>
      )}

      {/* Hero */}
      <section id="home" className="min-h-screen page-padding flex items-center py-20 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, var(--accent) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, var(--accent) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, var(--accent) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 text-[var(--accent)] font-semibold"
            >
              <Sparkles className="w-4 h-4" />
              <span className="uppercase tracking-wider text-xs">Available for Co-op Winter 2026</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl font-playfair leading-tight text-[var(--text-primary)]"
            >
              I build things that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[#7c3aed]">
                people actually enjoy using.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed"
            >
              Hey! I'm a CS student who codes games at{' '}
              <span className="text-[var(--accent)] font-semibold">Picnic Labs</span> and occasionally pulls all-nighters debugging (totally worth it when it works).
              Between juggling a{' '}
              <span className="text-[var(--accent)] font-semibold">3.55 GPA</span> and building AI platforms,
              I've learned that the best tech doesn't just work—it clicks.
            </motion.p>


            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-4 pt-8"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-4 hover:border-[var(--accent)] transition-all"
                  >
                    <Icon className="w-5 h-5 text-[var(--accent)] mb-2" />
                    <div className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{stat.label}</div>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-4 pt-4"
            >
              {[
                { icon: Linkedin, href: 'https://linkedin.com/in/wajihasiddiqui', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:siddwaji@sheridancollege.ca', label: 'Email' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-[var(--card)] border border-[var(--border)] rounded-lg hover:border-[var(--accent)] transition-all group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              className="bg-[var(--card)] rounded-2xl p-8 shadow-2xl border border-[var(--border)] grain-overlay relative overflow-hidden"
              whileHover={{ y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {/* Animated accent corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[var(--accent)]/20 to-transparent rounded-bl-full" />

              <h3 className="text-xl font-semibold mb-6 text-[var(--text-primary)] flex items-center gap-2 relative z-10">
                <Zap className="w-5 h-5 text-[var(--accent)]" />
                What I Work With
              </h3>
              <div className="bento-grid relative z-10">
                {skills.map((skill, index) => {
                  const Icon = skill.icon
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`bento-item-${index + 1} rounded-xl bg-gradient-to-br ${skill.color} bg-opacity-10 border border-[var(--border)] flex flex-col justify-between p-4 hover:shadow-2xl hover:border-[var(--accent)] transition-all group relative overflow-hidden`}
                    >
                      {/* Hover glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/0 to-[var(--accent)]/0 group-hover:from-[var(--accent)]/10 group-hover:to-transparent transition-all duration-300" />

                      <Icon className="w-7 h-7 text-[var(--text-primary)] group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 relative z-10" />
                      <div className="relative z-10">
                        <p className="text-sm font-bold text-[var(--text-primary)] mb-1">{skill.name}</p>
                        <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{skill.items.join(' · ')}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Academic Excellence */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="mt-6 p-5 bg-gradient-to-r from-[var(--accent)]/10 via-[#7c3aed]/10 to-[var(--accent)]/10 rounded-xl border-2 border-[var(--accent)]/30 relative z-10 animated-border"
                style={{ padding: '2px' }}
              >
                <div className="bg-[var(--card)] rounded-xl p-4">
                  <h4 className="text-sm font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-[var(--accent)]" />
                    Top Grades (Yeah, I Study Too)
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {academicAchievements.map((achievement, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.1 }}
                        className="text-center p-2 rounded-lg bg-[var(--bg)]/50 border border-[var(--border)] hover:border-[var(--accent)] transition-all"
                      >
                        <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[#7c3aed]">{achievement.score}</div>
                        <div className="text-xs text-[var(--text-secondary)] font-medium">{achievement.subject}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-[var(--text-secondary)]" />
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="work" className="py-20">
        <div className="max-w-6xl mx-auto page-padding">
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
              <Rocket className="w-4 h-4" />
              <span className="text-sm font-semibold uppercase tracking-wider">Featured Projects</span>
            </motion.div>
            <h3 className="text-4xl font-playfair text-[var(--text-primary)] mb-4">Stuff I've Built</h3>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              These aren't just school projects—they're problems I wanted to solve. Some are live, some are still cooking.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const Icon = project.icon
              const isEven = index % 2 === 0
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 50, rotate: isEven ? -2 : 2 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: 'spring' }}
                  whileHover={{ y: -10, scale: 1.02, rotate: isEven ? 1 : -1 }}
                  className="bg-[var(--card)] rounded-2xl overflow-hidden shadow-lg border border-[var(--border)] hover:border-[var(--accent)] transition-all hover:shadow-2xl group brutalist-border-left relative"
                >
                  {/* Unique corner accent */}
                  <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl ${project.color} opacity-20 group-hover:opacity-40 transition-opacity`} />
                  <div className={`h-3 bg-gradient-to-r ${project.color} relative overflow-hidden`}>
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: '-100%' }}
                      whileInView={{ x: '100%' }}
                      transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4 flex-1">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className={`w-14 h-14 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center text-white shadow-lg flex-shrink-0`}
                        >
                          <Icon className="w-7 h-7" />
                        </motion.div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors mb-1">
                            {project.title}
                          </h4>
                          <p className="text-[var(--accent)] text-sm font-medium">{project.role}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        project.status === 'Live' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                        project.status === 'In Development' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                        'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                      }`}>
                        {project.status}
                      </span>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                      {project.short}
                    </p>

                    <div className="space-y-2 mb-4">
                      {project.achievements.map((achievement, j) => (
                        <div key={j} className="flex items-start gap-2">
                          <ArrowRight className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                          <span className="text-xs text-[var(--text-secondary)]">{achievement}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-[var(--card)]/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--accent)]/5 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--accent)]/5 rounded-full filter blur-3xl" />

        <div className="max-w-6xl mx-auto page-padding relative z-10">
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
              <Briefcase className="w-4 h-4" />
              <span className="text-sm font-semibold uppercase tracking-wider">Professional Journey</span>
            </motion.div>
            <h3 className="text-4xl font-playfair text-[var(--text-primary)] mb-4">Where I've Learned & Shipped</h3>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              From internships to classrooms—turns out the best education happens when you're solving real problems
            </p>
          </motion.div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {experiences.map((exp, index) => {
              const Icon = exp.icon
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="bg-[var(--card)] rounded-xl p-6 border border-[var(--border)] hover:border-[var(--accent)] transition-all shadow-lg group"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[#7c3aed] flex items-center justify-center text-white shadow-lg"
                      >
                        <Icon className="w-6 h-6" />
                      </motion.div>
                      <div>
                        <h4 className="text-xl font-semibold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent)] transition-colors">
                          {exp.title}
                        </h4>
                        <p className="text-[var(--accent)] font-medium">{exp.company}</p>
                        <p className="text-sm text-[var(--text-secondary)]">{exp.location}</p>
                      </div>
                    </div>
                    <div className="text-[var(--text-secondary)] text-sm bg-[var(--accent)]/10 px-4 py-2 rounded-lg border border-[var(--accent)]/20 whitespace-nowrap">
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                        <ArrowRight className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map(skill => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="px-3 py-1 text-xs bg-[var(--bg)] text-[var(--text-secondary)] border border-[var(--border)] rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="about">
        <Timeline />
      </section>

      {/* Contact */}
      <footer id="contact" className="page-padding py-20 bg-[var(--card)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--accent)] rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[var(--accent)] rounded-full filter blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-[var(--accent)] mb-4"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-semibold uppercase tracking-wider">Get In Touch</span>
            </motion.div>
            <h3 className="text-4xl font-playfair text-[var(--text-primary)] mb-4">Let's Make Something Cool</h3>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              Looking for co-op starting Winter 2026. If you're building something interesting and need someone who actually cares about the details, let's talk.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-2xl mx-auto">
            {[
              { icon: Mail, label: 'Email', value: 'siddwaji@sheridancollege.ca', href: 'mailto:siddwaji@sheridancollege.ca' },
              { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/wajihasiddiqui', href: 'https://linkedin.com/in/wajihasiddiqui' }
            ].map((contact, index) => {
              const Icon = contact.icon
              return (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="text-center p-6 bg-[var(--bg)] rounded-xl border border-[var(--border)] hover:border-[var(--accent)] transition-all group"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-[var(--accent)] to-[#7c3aed] mb-4"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <h4 className="font-semibold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                    {contact.label}
                  </h4>
                  <p className="text-[var(--accent)] hover:underline text-sm">
                    {contact.value}
                  </p>
                </motion.a>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-sm text-[var(--text-secondary)] border-t border-[var(--border)] pt-8"
          >
            <p className="mb-2">© 2025 Wajiha Siddiqui. Built with React, Tailwind CSS, and Framer Motion.</p>
            <p className="flex items-center justify-center gap-4 flex-wrap">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Designed with passion
              </span>
              <span className="flex items-center gap-1">
                <Code2 className="w-3 h-3" /> Built with precision
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3 h-3" /> Creating experiences that captivate
              </span>
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
