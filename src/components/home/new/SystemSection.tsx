import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';

const SYSTEM_CARDS = [
  {
    image: '/images/tour-pure-men-open-steep-square__e4fb9a62.webp',
    title: 'THE TOUR PURE GOLF TRAINING SYSTEM',
    text: 'A weighted, 5-in-1 golf training system: putting, full swing, chipping, weighted system and molded grip training. It also teaches swing path, swing plane and clubface position - the crossbar shows you on every rep: TOUR reads the clubface, PURE reads the plane.'
  },
  {
    image: '/images/book-master-edition__c87c548e.webp',
    title: 'THE ULTIMATE GUIDE TO MASTER THE GAME',
    text: 'A 90-day, step-by-step training program, free with every Tour Pure, that takes the guesswork out of building your path, plane, clubface position and consistency.'
  },
  {
    image: '/images/05e7c204-d2a6-4a57-bd3e-b27b347a8ccb__e06f2841.webp',
    title: 'TRAINING THAT TELLS YOU WHAT’S WRONG',
    text: 'Every rep is designed to give immediate feedback so you can self-correct without guessing. Transitions seamlessly from full-swing mechanics onto the putting green to lock in short-game precision.'
  }
];

export const SystemSection = () => {
  return (
    <section className="py-20 sm:py-24 bg-background text-foreground">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 font-serif uppercase text-accent"
          >
            THE TOUR PURE SYSTEM
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground font-sans uppercase tracking-[0.3em] font-medium"
          >
            One system. 5-in-1 training. One purpose. Build a swing you can trust under pressure.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-10 mb-12">
          {SYSTEM_CARDS.map((card, index) => (
            <motion.div 
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col h-full bg-card p-10 border border-white/10 group hover:border-white/20 transition-colors rounded-sm overflow-visible"
            >
              <div className="aspect-square overflow-hidden bg-white border border-white/10 mb-10 rounded-sm group relative flex items-center justify-center p-8">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-6 tracking-tight font-serif uppercase leading-tight text-accent">{card.title}</h3>
              <p className="text-muted-foreground font-sans leading-relaxed flex-grow text-sm md:text-lg">{card.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/shop/$category" params={{ category: 'training-system' }} 
              className="inline-block px-10 py-4 bg-white text-black font-bold tracking-widest uppercase hover:bg-accent hover:text-white transition-colors text-xs shadow-xl"
            >
              BUILD YOUR SYSTEM
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
