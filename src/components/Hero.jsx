import { motion } from 'framer-motion'
import { HiArrowDown, HiDownload } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn, FaTwitter } from 'react-icons/fa'

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/vaibhav', label: 'GitHub' },
  { icon: FaLinkedinIn, href: 'https://linkedin.com/in/vaibhav', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com/vaibhav', label: 'Twitter' },
]

const codeSnippet = `const vaibhav = {
  role: "Full-Stack Engineer",
  passion: "Building the Web",
  skills: ["React", "Node.js",
    "TypeScript", "Cloud"],
  motto: "Code with purpose"
};`

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-[1px] w-12 bg-gradient-to-r from-primary to-transparent" />
              <span className="text-primary font-mono text-sm tracking-wider uppercase">
                Welcome to my world
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6"
            >
              Hi, I'm{' '}
              <span className="gradient-text">Vaibhav</span>
              <br />
              <span className="text-slate-300">I build things</span>
              <br />
              <span className="text-slate-300">for the </span>
              <span className="relative inline-block">
                <span className="text-white">web</span>
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-primary via-accent to-primary"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-slate-400 max-w-lg mb-8 leading-relaxed"
            >
              A passionate <span className="text-white font-medium">full-stack developer</span> and{' '}
              <span className="text-white font-medium">software engineer</span> with deep expertise
              in crafting exceptional digital experiences. I turn complex problems into elegant solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <motion.a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
                <HiArrowDown className="group-hover:translate-y-1 transition-transform" />
              </motion.a>

              <motion.a
                href="#"
                className="group flex items-center gap-2 px-7 py-3.5 rounded-2xl glass text-slate-300 font-semibold hover:text-white hover:border-primary/30 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <HiDownload className="group-hover:-translate-y-0.5 transition-transform" />
                Resume
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex items-center gap-4"
            >
              <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">Find me on</span>
              <div className="h-[1px] w-8 bg-slate-700" />
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/30 transition-all duration-300"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right — Code Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative hidden lg:block"
          >
            {/* Glow behind card */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 blur-[80px] rounded-full" />
            
            <div className="relative glass rounded-3xl p-1 shadow-2xl shadow-primary/10">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-3 text-xs text-slate-500 font-mono">vaibhav.js</span>
              </div>
              
              <div className="p-6">
                <pre className="text-sm font-mono leading-relaxed">
                  {codeSnippet.split('\n').map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      className="flex"
                    >
                      <span className="text-slate-600 mr-4 select-none w-5 text-right">{i + 1}</span>
                      <span className="text-slate-300">
                        {colorCodeLine(line)}
                      </span>
                    </motion.div>
                  ))}
                </pre>
              </div>

              {/* Terminal output */}
              <div className="mx-6 mb-6 p-4 rounded-xl bg-black/40 border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-green-400 font-mono text-xs">❯</span>
                  <motion.span
                    className="text-slate-400 font-mono text-xs"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8 }}
                  >
                    console.log(vaibhav.motto)
                  </motion.span>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.2 }}
                  className="text-accent font-mono text-xs"
                >
                  → "Code with purpose" ✨
                </motion.div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              className="absolute -top-4 -right-4 px-4 py-2 rounded-xl glass shadow-lg shadow-primary/10"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-xs font-semibold text-primary">⚡ 3+ Years</span>
            </motion.div>

            <motion.div
              className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl glass shadow-lg shadow-accent/10"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <span className="text-xs font-semibold text-accent">🚀 20+ Projects</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-slate-700 flex justify-center pt-2">
            <motion.div
              className="w-1 h-2 rounded-full bg-primary"
              animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

function colorCodeLine(line) {
  // Simple syntax highlighting
  return line
    .replace(/(const|let|var)/g, '§keyword§$1§/keyword§')
    .replace(/(".*?")/g, '§string§$1§/string§')
    .replace(/(\/\/.*)/g, '§comment§$1§/comment§')
    .split(/§(keyword|string|comment|\/keyword|\/string|\/comment)§/)
    .reduce((acc, part, i, arr) => {
      if (part === 'keyword') {
        acc.push(<span key={i} className="text-purple-400">{arr[i + 1]}</span>)
      } else if (part === 'string') {
        acc.push(<span key={i} className="text-green-400">{arr[i + 1]}</span>)
      } else if (part === 'comment') {
        acc.push(<span key={i} className="text-slate-600">{arr[i + 1]}</span>)
      } else if (!['keyword', 'string', 'comment', '/keyword', '/string', '/comment'].includes(part) && arr[i - 1] !== 'keyword' && arr[i - 1] !== 'string' && arr[i - 1] !== 'comment') {
        acc.push(<span key={i}>{part}</span>)
      }
      return acc
    }, [])
}
