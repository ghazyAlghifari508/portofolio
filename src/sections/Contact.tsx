import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, MapPin,  Github, Linkedin, Instagram } from 'lucide-react';
import clsx from 'clsx';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{[key: string]: boolean}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: {[key: string]: boolean} = {};
    if (!formData.name) newErrors.name = true;
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = true;
    if (!formData.message) newErrors.message = true;
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        // Reset success message after 3 seconds
        setTimeout(() => setIsSubmitted(false), 3000);
      }, 1500);
    }
  };

  const shakeAnimation = {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  };

  return (
    <section id="contact" className="py-24 bg-surface relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand/30 rounded-full filter blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-rose/20 rounded-full filter blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
        >
          <h2 className="text-sm font-bold text-brand uppercase tracking-widest mb-2">Next Step</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">Get In Touch.</h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-10">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h3 className="text-2xl font-bold text-white mb-6">Let's work together!</h3>
                    <p className="text-slate-400 text-lg leading-relaxed mb-10">
                        I am currently available for freelance projects and open to full-time opportunities. If you have a project that needs some creative touch, let's talk.
                    </p>
                    
                    <div className="space-y-6">
                        <div className="flex items-center space-x-5 text-slate-300 group cursor-pointer">
                            <div className="p-4 bg-primary rounded-xl text-brand group-hover:scale-110 transition-transform border border-border">
                                <Mail size={24} />
                            </div>
                            <span className="text-lg font-medium group-hover:text-white transition-colors">alghifarighazy508@gmail.com</span>
                        </div>
                        <div className="flex items-center space-x-5 text-slate-300 group">
                             <div className="p-4 bg-primary rounded-xl text-accent-rose group-hover:scale-110 transition-transform border border-border">
                                <MapPin size={24} />
                            </div>
                            <span className="text-lg font-medium group-hover:text-white transition-colors">Bandung, Indonesia</span>
                        </div>
                    </div>

                    <div className="flex space-x-4 mt-12">
                        {[Github, Linkedin, Instagram].map((Icon, idx) => (
                            <a 
                                key={idx} 
                                href="#" 
                                className="p-4 bg-primary rounded-xl text-slate-400 hover:text-white hover:bg-brand transition-all duration-300 transform hover:-translate-y-2 border border-border hover:border-brand/50 shadow-lg"
                            >
                                <Icon size={22} />
                            </a>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Form */}
            <motion.form 
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6 bg-primary p-8 rounded-3xl border border-border shadow-2xl"
            >
                <div>
                     <motion.div animate={errors.name ? shakeAnimation : {}}>
                        <input
                            type="text"
                            placeholder="Your Name"
                            className={clsx(
                                "w-full px-6 py-4 bg-surface rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all border",
                                errors.name ? "border-red-500 focus:ring-red-500" : "border-border focus:border-brand focus:ring-brand/20"
                            )}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                     </motion.div>
                </div>
                
                <div>
                    <motion.div animate={errors.email ? shakeAnimation : {}}>
                        <input
                            type="email"
                            placeholder="Your Email"
                            className={clsx(
                                "w-full px-6 py-4 bg-surface rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all border",
                                errors.email ? "border-red-500 focus:ring-red-500" : "border-border focus:border-brand focus:ring-brand/20"
                            )}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </motion.div>
                </div>

                <div>
                    <motion.div animate={errors.message ? shakeAnimation : {}}>
                        <textarea
                            rows={4}
                            placeholder="Tell me about your project..."
                            className={clsx(
                                "w-full px-6 py-4 bg-surface rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all border resize-none",
                                errors.message ? "border-red-500 focus:ring-red-500" : "border-border focus:border-brand focus:ring-brand/20"
                            )}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                    </motion.div>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-brand hover:bg-brand-hover text-white font-bold rounded-xl shadow-lg shadow-brand/25 hover:shadow-brand/40 hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                    {isSubmitting ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                        <>
                            <span>Send Message</span>
                            <Send size={18} />
                        </>
                    )}
                </button>
            </motion.form>
        </div>
      </div>
      
      {/* Success Modal/Toast */}
      <AnimatePresence>
        {isSubmitted && (
             <motion.div
                initial={{ opacity: 0, y: 50, x: "-50%" }}
                animate={{ opacity: 1, y: 0, x: "-50%" }}
                exit={{ opacity: 0, y: 50, x: "-50%" }}
                className="fixed bottom-10 left-1/2 transform -translate-x-1/2 p-4 bg-green-500/90 backdrop-blur-md text-white rounded-xl shadow-2xl z-50 flex items-center gap-3 border border-green-400/50"
             >
                <div className="p-1 bg-white/20 rounded-full">
                    <Send size={16} />
                </div>
                <div>
                    <h4 className="font-bold text-sm">Message Sent!</h4>
                    <p className="text-xs text-green-50">I'll get back to you soon.</p>
                </div>
             </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
