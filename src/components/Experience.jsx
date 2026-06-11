import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiBriefcase, HiAcademicCap } from 'react-icons/hi'

const experiences = [
  {
    type: 'work',
    title: 'Senior Full-Stack Developer',
    company: 'TechNova Solutions',
    period: '2024 — Present',
    description: 'Leading the development of cloud-native applications, mentoring junior developers, and driving architecture decisions for products serving 100k+ users.',
    achievements: [
      'Reduced page load time by 40% through performance optimization',
      'Architected microservices handling 50k+ RPM',
      'Led a team of 5 developers on critical projects',
    ],
    tags: ['React', 'Node.js', 'AWS', 'Microservices'],
  },
  {
    type: 'work',
    title: 'Full-Stack Developer',
    company: 'InnovateTech',
    period: '2023 — 2024',
    description: 'Built and maintained multiple client-facing applications, implemented CI/CD pipelines, and contributed to the company\'s component library.',
    achievements: [
      'Delivered 8 projects on time and under budget',
      'Built reusable component library used across 5 projects',
      'Implemented automated testing with 90% coverage',
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
  },
  {
    type: 'education',
    title: 'Bachelor of Technology',
    company: 'Computer Science & Engineering',
    period: '2020 — 2024',
    description: 'Graduated with distinction. Specialized in web technologies, algorithms, and system design. Active member of the coding club and hackathon organizer.',
    achievements: [
      'Dean\'s List for Academic Excellence',
      'Won 3 national-level hackathons',
      'Published research on web performance optimization',
    ],
    tags: ['DSA', 'System Design', 'Web Technologies'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">Journey</span>
          <h2 className="section-heading mt-3">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-lg">
            My professional journey and academic background
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-accent to-primary/20" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.2 }}
              className={`relative flex items-start gap-8 mb-12 last:mb-0 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  className="w-12 h-12 rounded-full bg-surface flex items-center justify-center border-2 border-primary shadow-lg shadow-primary/20"
                  whileHover={{ scale: 1.2 }}
                >
                  {exp.type === 'work' ? (
                    <HiBriefcase className="text-primary text-lg" />
                  ) : (
                    <HiAcademicCap className="text-accent text-lg" />
                  )}
                </motion.div>
              </div>

              {/* Content Card */}
              <div className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] ${i % 2 === 0 ? 'md:pr-0' : 'md:pl-0'}`}>
                <div className="glass rounded-2xl p-6 card-hover group">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono text-primary uppercase tracking-wider">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-accent font-medium mb-3">{exp.company}</p>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{exp.description}</p>
                  
                  {/* Achievements */}
                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="text-primary mt-1 text-xs">▹</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
