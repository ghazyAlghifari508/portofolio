import { motion } from 'framer-motion';
import Marquee from '../components/Marquee';

const skillsMarquee = [
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', invert: true },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Prisma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg', invert: true },
  { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
];

const skillsProgress = [
    { name: 'React', level: 90, color: 'bg-blue-500' },
    { name: 'TypeScript', level: 85, color: 'bg-blue-400' },
    { name: 'Next.js', level: 80, color: 'bg-slate-300' },
    { name: 'Tailwind CSS', level: 95, color: 'bg-sky-400' },
    { name: 'Laravel', level: 75, color: 'bg-red-500' },
    { name: 'PHP', level: 80, color: 'bg-indigo-500' },
    { name: 'SQL', level: 75, color: 'bg-teal-500' },
];

export default function Skills() {
    const row1 = skillsMarquee.slice(0, 5);
    const row2 = skillsMarquee.slice(5, 10);

  return (
    <section id="skills" className="py-24 bg-surface border-y border-border/50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5 }}
             className="mb-16 text-center"
        >
          <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-2">Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">Tools & Technologies.</h3>
        </motion.div>

        {/* --- Marquee Section --- */}
        <div className="mb-20 space-y-8">
             {/* Row 1 - Left */}
            <div className="relative">
                 <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none"></div>
                 <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none"></div>
                <Marquee direction="left" speed={30}>
                    {row1.map((skill) => (
                        <div key={skill.name} className="mx-4 group cursor-pointer">
                            <div className="flex items-center gap-4 px-6 py-3 rounded-2xl bg-surface/40 backdrop-blur-md border border-white/5 hover:border-brand/50 hover:bg-surface/80 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300">
                                <div className="w-10 h-10 flex items-center justify-center">
                                    <img 
                                        src={skill.icon} 
                                        alt={skill.name} 
                                        className={`w-full h-full object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${skill.invert ? 'dark:invert' : ''}`} 
                                    />
                                </div>
                                <span className="text-slate-300 font-medium text-base tracking-wide group-hover:text-white transition-colors">{skill.name}</span>
                            </div>
                        </div>
                    ))}
                </Marquee>
            </div>

            {/* Row 2 - Right */}
            <div className="relative">
                 <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none"></div>
                 <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none"></div>
                <Marquee direction="right" speed={30}>
                    {row2.map((skill) => (
                        <div key={skill.name} className="mx-4 group cursor-pointer">
                             <div className="flex items-center gap-4 px-6 py-3 rounded-2xl bg-surface/40 backdrop-blur-md border border-white/5 hover:border-accent-teal/50 hover:bg-surface/80 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300">
                                <div className="w-10 h-10 flex items-center justify-center">
                                     <img 
                                        src={skill.icon} 
                                        alt={skill.name} 
                                        className={`w-full h-full object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${skill.invert ? 'dark:invert' : ''}`} 
                                    />
                                </div>
                                <span className="text-slate-300 font-medium text-base tracking-wide group-hover:text-white transition-colors">{skill.name}</span>
                            </div>
                        </div>
                    ))}
                </Marquee>
            </div>
        </div>

        {/* --- Progress Bars Section --- */}
        <div className="max-w-4xl mx-auto">
             <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="grid md:grid-cols-2 gap-x-12 gap-y-8"
            >
                {skillsProgress.map((skill, index) => (
                    <div key={skill.name} className="space-y-3">
                        <div className="flex justify-between items-end">
                            <h4 className="font-semibold text-slate-200 text-lg">{skill.name}</h4>
                            <span className="text-brand font-mono text-sm">{skill.level}%</span>
                        </div>
                        <div className="h-3 bg-primary rounded-full overflow-hidden border border-border/50">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
                                className={`h-full rounded-full ${skill.color} relative overflow-hidden`}
                            >
                                <div className="absolute inset-0 bg-white/20 opacity-0 animate-pulse"></div>
                            </motion.div>
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
      </div>
    </section>
  );
}
