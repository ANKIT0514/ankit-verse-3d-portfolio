import { motion } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success("Message sent successfully! I'll get back to you soon.");
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 xl:py-32 relative">
      <div className="container mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold mb-6 cyber-text-glow">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-responsive-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to bring your next project to life? Let's discuss how we can 
            create something extraordinary together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="hologram-card p-6 sm:p-8 rounded-2xl">
              <h3 className="text-responsive-2xl font-bold text-primary mb-6">Get In Touch</h3>
              
              <div className="flex flex-col space-y-6">
                {/* Email */}
                <motion.div
                  whileHover={{ x: 10, scale: 1.02, boxShadow: "0 0 20px rgba(0, 255, 255, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl"
                >
                  <a
                    href="mailto:ankitchauhan1248@gmail.com"
                    className="flex items-center space-x-4 cursor-pointer p-2 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-background font-bold text-xl leading-none">@</span>
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="font-medium text-responsive-base">Email</p>
                      <p className="text-muted-foreground text-responsive-sm hover:text-primary transition-colors">
                        ankitchauhan1248@gmail.com
                      </p>
                    </div>
                  </a>
                </motion.div>

                {/* Phone */}
                <motion.div
                  whileHover={{ x: 10, scale: 1.02, boxShadow: "0 0 20px rgba(0, 255, 255, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl"
                >
                  <a
                    href="tel:+916360871437"
                    className="flex items-center space-x-4 cursor-pointer p-2 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-background font-bold text-xl leading-none">📱</span>
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="font-medium text-responsive-base">Phone</p>
                      <p className="text-muted-foreground text-responsive-sm hover:text-primary transition-colors">
                        +91 6360871437
                      </p>
                    </div>
                  </a>
                </motion.div>

                {/* Location */}
                <motion.div
                  whileHover={{ x: 10, scale: 1.02, boxShadow: "0 0 20px rgba(0, 255, 255, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl"
                >
                  <a
                    href="https://maps.app.goo.gl/L9dzFpkqEadPzDJq9?g_st=aw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 cursor-pointer p-2 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-background font-bold text-xl leading-none">📍</span>
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="font-medium text-responsive-base">Location</p>
                      <p className="text-muted-foreground text-responsive-sm hover:text-primary transition-colors">
                         Bengaluru, India
                      </p>
                    </div>
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="hologram-card p-6 sm:p-8 rounded-2xl space-y-6">
              <h3 className="text-responsive-2xl font-bold text-primary mb-6">Send Message</h3>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-responsive-base font-medium mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 bg-background/50 border border-primary/30 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 text-responsive-base min-h-[52px]"
                    placeholder="Your Name"
                  />
                </div>
                
                <div>
                  <label className="block text-responsive-base font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 bg-background/50 border border-primary/30 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 text-responsive-base min-h-[52px]"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-responsive-base font-medium mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 bg-background/50 border border-primary/30 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 text-responsive-base min-h-[52px]"
                  placeholder="Project Discussion"
                />
              </div>

              <div>
                <label className="block text-responsive-base font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-4 bg-background/50 border border-primary/30 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 resize-none text-responsive-base"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(0, 255, 255, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-background font-medium rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-responsive-base min-h-[52px]"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                    <span>Sending...</span>
                  </div>
                ) : (
                  'Send Message'
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
