import { motion } from 'framer-motion';

export const PrincipleSection = () => {
  return (
    <section className="py-20 sm:py-24 bg-card text-foreground overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto bg-muted text-foreground p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row gap-10 items-center"
        >
          <div className="relative z-10 flex-1">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-10 font-serif uppercase leading-[1.1] text-accent"
            >
              BUILT ON A SINGLE PRINCIPLE
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg sm:text-xl text-muted-foreground font-sans leading-relaxed italic"
            >
              "Golfers improve faster when every swing provides feedback. This eliminates guesswork and accelerates the development of repeatable mechanics."
            </motion.p>
          </div>
          
          {/* The "10X / Acceleration / Feedback loop" stat was removed (Jay,
              12 Dec 2026): no source backs the number, and an unsupported
              performance figure is an advertising-claims risk. */}

          {/* Depth elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 -mr-64 -mt-64 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/10 -ml-64 -mb-64 rounded-full blur-[120px]" />
        </motion.div>
      </div>
    </section>
  );
};
