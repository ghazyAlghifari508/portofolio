import { TypeAnimation } from 'react-type-animation';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, 100]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(10,10,30,0),_rgba(10,10,10,1))]"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full mix-blend-screen filter blur-[120px] opacity-30"></div>
      </motion.div>

      <div className="container mx-auto px-6 text-center z-10">
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <h2 className="text-xl md:text-2xl text-accent-teal font-medium mb-4 tracking-wide">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Ghazy Nabil Alghifari
            </h1>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-2xl md:text-4xl text-slate-400 mb-8 h-16 md:h-20"
        >
          <TypeAnimation
            sequence={[
              'Frontend Developer',
              2000,
              'React Specialist',
              2000,
              'Problem Solver',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-gradient text-3xl md:text-5xl font-bold"
          />
        </motion.div>

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
        >
            <a 
                href="#projects"
                className="group relative inline-flex px-8 py-4 rounded-full bg-surface text-slate-200 font-semibold text-lg overflow-hidden border border-border hover:border-brand/50 hover:text-white transition-all duration-300"
            >
                <span className="absolute inset-0 w-full h-full bg-brand/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
                <span className="relative z-10">View My Work</span>
            </a>
        </motion.div>
      </div>
      
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer text-slate-500 hover:text-brand transition-colors"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-2 opacity-60">
            <div className="w-1 h-2 bg-current rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}
