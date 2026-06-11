import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaReact, FaNodeJs, FaPython, FaDocker, FaGitAlt, FaFigma, FaAws } from 'react-icons/fa'
import { SiTypescript, SiJavascript, SiNextdotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiRedis, SiGraphql, SiFirebase, SiVercel } from 'react-icons/si'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'tools', label: 'Tools & DevOps' },
]

const skills = [
  { name: 'React', icon: FaReact, level: 95, category: 'frontend', color: '#61DAFB' },
  { name: 'TypeScript', icon: SiTypescript, level: 90, category: 'frontend', color: '#3178C6' },
  { name: 'JavaScript', icon: SiJavascript, level: 95, category: 'frontend', color: '#F7DF1E' },
  { name: 'Next.js', icon: SiNextdotjs, level: 88, category: 'frontend', color: '#FFFFFF' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, level: 92, category: 'frontend', color: '#06B6D4' },
  { name: 'Node.js', icon: FaNodeJs, level: 90, category: 'backend', color: '#339933' },
  { name: 'Python', icon: FaPython, level: 80, category: 'backend', color: '#3776AB' },
  { name: 'MongoDB', icon: SiMongodb, level: 85, category: 'backend', color: '#47A248' },
  { name: 'PostgreSQL', icon: SiPostgresql, level: 82, category: 'backend', color: '#4169E1' },
  { name: 'GraphQL', icon: SiGraphql, level: 78, category: 'backend', color: '#E10098' },
  { name: 'Redis', icon: SiRedis, level: 75, category: 'backend', color: '#DC382D' },
  { name: 'Firebase', icon: SiFirebase, level: 82, category: 'tools', color: '#FFCA28' },
  { name: 'Docker', icon: FaDocker, level: 78, category: 'tools', color: '#2496ED' },
  { name: 'Git', icon: FaGitAlt, level: 92, category: 'tools', color: '#F05032' },
  { name: 'AWS', icon: FaAws, level: 75, category: 'tools', color: '#FF9900' },
  { name: 'Figma', icon: FaFigma, level: 80, category: 'tools', color: '#F24E1E' },
  { name: 'Vercel', icon: SiVercel, level: 88, category: 'tools', color: '#FFFFFF' },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredSkills = activeCategory === 'all'
    ? skills
    : skills.filter(s => s.category === activeCategory)

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">My Arsenal</span>
          <h2 className="section-heading mt-3">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-lg">
            The tools and technologies I use to bring ideas to life
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-2 mb-12 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'glass text-slate-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {filteredSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.04 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="glass rounded-2xl p-5 flex flex-col items-center gap-3 group cursor-default card-hover"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${skill.color}15, ${skill.color}08)`,
                }}
              >
                <skill.icon
                  size={28}
                  style={{ color: skill.color }}
                  className="transition-all duration-300 group-hover:drop-shadow-[0_0_8px_var(--tw-shadow-color)]"
                />
              </div>
              <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                {skill.name}
              </span>
              {/* Skill Level Bar */}
              <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}80)` }}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.05, ease: [0.4, 0, 0.2, 1] }}
                />
              </div>
              <span className="text-[10px] font-mono text-slate-500">{skill.level}%</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
