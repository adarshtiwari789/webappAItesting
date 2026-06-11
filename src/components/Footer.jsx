import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn, FaTwitter, FaHeart } from 'react-icons/fa'

const socialLinks = [
  { icon: FaGithub, href: 'https://github.com/vaibhav', label: 'GitHub' },
  { icon: FaLinkedinIn, href: 'https://linkedin.com/in/vaibhav', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com/vaibhav', label: 'Twitter' },
]

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-lg font-black text-white">V</span>
              </div>
              <span className="text-lg font-bold text-white">
                Vaibhav<span className="text-primary">.</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Full-stack developer & engineer crafting exceptional digital experiences with modern web technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  onClick={(e) => handleClick(e, href)}
                  className="text-sm text-slate-400 hover:text-primary transition-colors py-1"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-3 mb-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/30 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
            <p className="text-sm text-slate-400">vaibhav@developer.com</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Vaibhav. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            Crafted with <FaHeart className="text-red-400 text-[10px]" /> and lots of coffee
          </p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-xl glass shadow-lg shadow-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 z-50"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        aria-label="Back to top"
        id="back-to-top"
      >
        ↑
      </motion.button>
    </footer>
  )
}
