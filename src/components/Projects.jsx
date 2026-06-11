import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { HiExternalLink, HiCode } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'

const projectCategories = ['All', 'Full-Stack', 'Frontend', 'Backend']

const projects = [
  {
    title: 'NexCommerce',
    description: 'A modern e-commerce platform with real-time inventory, AI-powered recommendations, and seamless checkout experience. Built for scale with microservices architecture.',
    longDesc: 'Features include real-time stock tracking, dynamic pricing, user behavior analytics, and a recommendation engine powered by collaborative filtering.',
    image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    tags: ['React', 'Node.js', 'MongoDB', 'Redis', 'Stripe'],
    category: 'Full-Stack',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'DevSync',
    description: 'Real-time collaborative code editor with video chat, syntax highlighting for 30+ languages, and integrated terminal. Like Google Docs for developers.',
    longDesc: 'Uses WebRTC for peer-to-peer connections, operational transform for conflict resolution, and WebSocket for real-time sync.',
    image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    tags: ['Next.js', 'WebRTC', 'Socket.io', 'Monaco Editor'],
    category: 'Full-Stack',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'CloudBoard',
    description: 'A stunning dashboard for monitoring cloud infrastructure with real-time metrics, alerts, and beautiful data visualizations.',
    longDesc: 'Custom charting library with WebGL rendering for handling millions of data points smoothly.',
    image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    tags: ['React', 'D3.js', 'TypeScript', 'GraphQL'],
    category: 'Frontend',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'TaskFlow API',
    description: 'A high-performance REST API for project management with real-time notifications, role-based access, and automated workflows.',
    longDesc: 'Handles 10k+ requests/second with Redis caching, PostgreSQL for persistence, and Bull for job queues.',
    image: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    category: 'Backend',
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'PixelCraft',
    description: 'An interactive design tool in the browser with layer management, filters, export options, and real-time collaboration.',
    longDesc: 'Canvas-based rendering with WebGL shaders for real-time filter processing.',
    image: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    tags: ['React', 'Canvas API', 'WebGL', 'Tailwind'],
    category: 'Frontend',
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'AuthGuard',
    description: 'A complete authentication microservice with OAuth2, MFA, session management, and comprehensive audit logging.',
    longDesc: 'Built with security-first approach: rate limiting, IP blocking, anomaly detection, and encrypted token rotation.',
    image: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    tags: ['Node.js', 'JWT', 'OAuth2', 'PostgreSQL'],
    category: 'Backend',
    github: '#',
    live: '#',
    featured: false,
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeFilter, setActiveFilter] = useState('All')
  const [hoveredProject, setHoveredProject] = useState(null)

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">Portfolio</span>
          <h2 className="section-heading mt-3">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-lg">
            A showcase of my best work and side projects
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-2 mb-12 flex-wrap"
        >
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'glass text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              onHoverStart={() => setHoveredProject(project.title)}
              onHoverEnd={() => setHoveredProject(null)}
              className="group relative glass rounded-2xl overflow-hidden card-hover"
            >
              {/* Project Image / Gradient */}
              <div
                className="h-48 relative overflow-hidden"
                style={{ background: project.image }}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500" />
                
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-black/40 backdrop-blur-sm text-xs font-semibold text-white">
                    ⭐ Featured
                  </div>
                )}

                {/* Overlay Links */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredProject === project.title ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaGithub size={20} />
                  </motion.a>
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <HiExternalLink size={20} />
                  </motion.a>
                </motion.div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <HiCode className="text-slate-500 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/vaibhav"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl glass text-slate-300 font-semibold hover:text-white hover:border-primary/30 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
