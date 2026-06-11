import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#030712]"
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Background glow */}
      <div className="absolute w-72 h-72 rounded-full bg-primary/20 blur-[100px] animate-pulse" />
      <div className="absolute w-52 h-52 rounded-full bg-accent/15 blur-[80px] animate-pulse delay-300" />
      
      <div className="relative flex flex-col items-center gap-8">
        {/* Logo mark */}
        <motion.div
          className="relative"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/30">
            <span className="text-3xl font-black text-white tracking-tighter">V</span>
          </div>
          {/* Orbiting dot */}
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent"
            animate={{ 
              rotate: 360,
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "linear"
            }}
            style={{ originX: "50%", originY: "150%" }}
          />
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col items-center gap-2"
        >
          <h1 className="text-2xl font-bold tracking-tight">
            <span className="gradient-text">Vaibhav</span>
          </h1>
          <div className="flex items-center gap-2">
            <motion.div 
              className="h-[2px] bg-gradient-to-r from-primary to-accent"
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            />
            <motion.span
              className="text-xs text-slate-500 font-mono uppercase tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.4 }}
            >
              Loading
            </motion.span>
            <motion.div 
              className="h-[2px] bg-gradient-to-r from-accent to-primary"
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            />
          </div>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="w-48 h-1 rounded-full bg-slate-800 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}
