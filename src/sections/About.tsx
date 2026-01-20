import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Code, Globe } from 'lucide-react';

export default function About() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
        opacity: 1, 
        y: 0,
        transition: { type: "spring", stiffness: 50 } 
    },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-primary">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-surface/30 skew-x-12 transform origin-top-right"></div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center md:text-left"
        >
          <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-2">My Story</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">About Me.</h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative group perspective-1000"
          >
             <div className="absolute -inset-1 bg-gradient-to-r from-brand to-accent-rose rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
             <div className="relative aspect-square rounded-2xl bg-surface overflow-hidden border border-border group-hover:border-brand/30 transition-colors shadow-2xl">
                <img 
                  src="/assets/foto.webp" 
                  alt="Ghazy Nabil Alghifari - Profile" 
                  className="object-cover w-full h-full opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500" 
                />
             </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.p variants={item} className="text-lg text-slate-300 leading-relaxed font-light">
              I am a passionate <span className="text-brand font-semibold">Frontend Developer</span> dedicated to building modern, responsive, and user-friendly web applications. With a strong foundation in React and Next.js, I strive to create digital experiences that are not only functional but also visually stunning.
            </motion.p>
            
            <motion.p variants={item} className="text-lg text-slate-300 leading-relaxed font-light">
              My journey involves exploring the latest web technologies, from crafting smooth animations with Framer Motion to building robust backends with Laravel and Prisma. I believe in writing clean, maintainable code and solving real-world problems through technology.
            </motion.p>

            <motion.div variants={item} className="grid grid-cols-2 gap-4 mt-8">
                <div className="relative group p-6 bg-surface rounded-xl border border-border hover:border-brand/40 transition-all duration-300 hover:shadow-lg hover:shadow-brand/5">
                    <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                    <Code className="text-accent-teal mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <h4 className="font-semibold text-slate-100 text-lg mb-1">Clean Code</h4>
                    <p className="text-sm text-slate-500">Maintainable & Scalable</p>
                </div>
                <div className="relative group p-6 bg-surface rounded-xl border border-border hover:border-accent-rose/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent-rose/5">
                    <div className="absolute inset-0 bg-accent-rose/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                    <Globe className="text-accent-rose mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <h4 className="font-semibold text-slate-100 text-lg mb-1">Modern Web</h4>
                    <p className="text-sm text-slate-500">Latest Technologies</p>
                </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
