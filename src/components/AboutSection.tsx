
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 lg:py-32 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <h2 className="text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold mb-6 sm:mb-8 cyber-text-glow leading-tight">
            About <span className="text-primary">Me</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="bg-card/50 border border-border/50 rounded-xl p-8 sm:p-12 lg:p-16">
            <p className="text-responsive-lg text-foreground leading-relaxed">
              Hi, I'm a 3rd-year Computer Science student at BMSCE specializing in IoT and Cybersecurity. With a CGPA of 9.13, I love diving into how devices communicate, how systems stay secure, and how ideas turn into real-world applications.
            </p>
            <br />
            <p className="text-responsive-lg text-foreground leading-relaxed">
              Outside academics, I enjoy exploring creative projects, experimenting with new tools, and challenging myself to think differently. My goal is to work on technologies that not only solve problems but also inspire innovation for the future.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
