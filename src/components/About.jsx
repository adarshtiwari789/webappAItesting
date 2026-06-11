import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiCode, HiLightningBolt, HiCube, HiSparkles } from 'react-icons/hi'

const highlights = [
  {
    icon: HiCode,
    title: 'Clean Code',
    desc: 'Writing maintainable, scalable code that stands the test of time.',
  },
  {
    icon: HiLightningBolt,
    title: 'Performance',
    desc: 'Optimizing every millisecond for blazing-fast user experiences.',
  },
  {
    icon: HiCube,
    title: 'Architecture',
    desc: 'Designing robust systems that scale to millions of users.',
  },
  {
    icon: HiSparkles,
    title: 'Innovation',
    desc: 'Staying ahead with cutting-edge technologies and best practices.',
  },
]

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Delivered' },
  { value: '15+', label: 'Happy Clients' },
  { value: '99%', label: 'Code Quality' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">About Me</span>
          <h2 className="section-heading mt-3">
            Crafting <span className="gradient-text">Digital Excellence</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-lg">
            A developer driven by curiosity and powered by passion
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left — About Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-8 space-y-4 card-hover">
              <p className="text-slate-300 leading-relaxed text-lg">
                I'm <span className="text-white font-semibold">Vaibhav</span>, a full-stack developer and
                software engineer who loves turning ideas into reality through code. With a deep understanding
                of modern web technologies, I create applications that are not just functional, but
                <span className="text-primary font-medium"> exceptional</span>.
              </p>
              <p className="text-slate-400 leading-relaxed">
                From building pixel-perfect frontends with React and Next.js to designing scalable
                backend architectures with Node.js and cloud services — I bring the complete package.
                I believe in writing code that's clean, tested, and built to last.
              </p>
              <p className="text-slate-400 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open source,
                or sharing knowledge with the developer community. I'm always looking for new challenges
                that push me to grow as an engineer.
              </p>
            </div>
          </motion.div>

          {/* Right — Highlights */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass rounded-2xl p-6 card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                  <Icon className="text-xl text-primary group-hover:text-accent transition-colors duration-300" />
                </div>
                <h3 className="text-white font-semibold mb-1">{title}</h3>
                <p className="text-sm text-slate-400">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass rounded-3xl p-8 sm:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl sm:text-5xl font-black gradient-text mb-2">{value}</div>
                <div className="text-sm text-slate-400 font-medium">{label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
