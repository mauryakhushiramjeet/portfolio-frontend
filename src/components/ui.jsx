import { motion } from 'framer-motion'

export const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
}

export const Reveal = ({ children, i = 0, className = '' }) => (
  <motion.div variants={fade} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className={className}>
    {children}
  </motion.div>
)

export const Section = ({ id, label, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-6 py-24">
    <Reveal>
      <p className="font-mono text-xs uppercase tracking-widest text-accent">{label}</p>
      <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
    </Reveal>
    <div className="mt-12">{children}</div>
  </section>
)

export const Tag = ({ children }) => (
  <span className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-400">{children}</span>
)
