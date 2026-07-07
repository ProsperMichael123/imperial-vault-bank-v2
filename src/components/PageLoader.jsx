import { motion } from 'framer-motion'

function PageLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed inset-0 z-50 bg-offwhite flex items-center justify-center"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-2 border-navy/5"></div>
          <div className="absolute inset-0 rounded-full border-2 border-gold/50 border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-navy font-bold text-sm">IV</span>
          </div>
        </div>
        <p className="text-navy/60 text-sm font-medium tracking-wide">Loading...</p>
      </div>
    </motion.div>
  )
}

export default PageLoader