import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Animext',
    description: 'A dynamic anime streaming platform featuring a vast library, real-time updates, and a responsive user interface.',
    tech: ['Next.js', 'Tailwind', 'API'],
    link: 'https://animext-flame.vercel.app/',
    github: '#', // Placeholder if not provided
    image: '/assets/animext.png',
    color: 'from-orange-500 to-red-600'
  },
  {
    title: 'React Movie App',
    description: 'Comprehensive movie database application allowing users to search, view details, and save their favorite films.',
    tech: ['React', 'TMDB API', 'CSS'],
    link: 'https://react-movie-app-beta-orcin.vercel.app/',
    github: '#',
    image: '/assets/react-movie.png',
    color: 'from-blue-500 to-cyan-400'
  },
  {
    title: 'Annpundung',
    description: 'Smart city information system providing real-time data and services for the Annpundung region.',
    tech: ['Laravel', 'MySQL', 'Bootstrap'],
    link: 'https://annpundung.sisteminformasikotacerdas.id',
    github: '#',
    image: '/assets/anpundung.png',
    color: 'from-green-500 to-teal-400'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-primary relative">
        {/* Subtle dot pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
        >
          <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-2">Portfolio</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">Selected Works.</h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-surface rounded-2xl overflow-hidden border border-border hover:border-brand/30 shadow-lg hover:shadow-2xl hover:shadow-brand/10 transition-all duration-500 group"
            >
              {/* Image Container with Overlay */}
              <div className="relative h-56 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-40 group-hover:opacity-20 transition-opacity duration-500`}></div>
                <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px]">
                    <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3 bg-white text-black rounded-full hover:bg-brand hover:text-white transition-all cursor-pointer transform scale-0 group-hover:scale-100 delay-100 duration-300"
                        title="View Live"
                    >
                        <ExternalLink size={20} />
                    </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-100 mb-3 group-hover:text-brand transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed border-l-2 border-border pl-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-semibold px-3 py-1 bg-primary border border-border text-slate-300 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-border/50">
                    <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-slate-300 hover:text-brand flex items-center gap-2 group/link transition-colors"
                    >
                        LIVE DEMO <ExternalLink size={14} className="transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                    {/* Placeholder for Github link if available */}
                    <a href={project.github} className="text-slate-500 hover:text-white transition-colors">
                        <Github size={20} />
                    </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
