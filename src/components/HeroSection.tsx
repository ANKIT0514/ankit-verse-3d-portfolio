
import { motion } from 'framer-motion';
import { Code, Linkedin, Github } from 'lucide-react';

const HeroSection = () => {
  const greeting = "Hello, I'm";
  const name = "Ankit Chaudhary";
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 200
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-10 sm:opacity-20" />
      
      <div className="container mx-auto pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 md:pb-20">
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] sm:min-h-[calc(100vh-8rem)]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8 lg:space-y-10 text-center"
          >
            <div className="space-y-4 sm:space-y-6">
              {/* Animated "Hello, I'm" */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="text-responsive-base text-primary font-mono tracking-wider flex justify-center flex-wrap"
              >
                {greeting.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={letterVariants}
                    className={char === " " ? "mr-2" : ""}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.div>
              
              {/* Animated "Ankit Chaudhary" */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold cyber-text-glow leading-tight flex justify-center flex-wrap"
              >
                {name.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={letterVariants}
                    className={`${char === " " ? "mr-4" : ""} ${index >= 6 ? "bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" : ""}`}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="text-responsive-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              >
                Aspiring Developer | AI/ML Enthusiast
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 255, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  const projectsSection = document.getElementById('projects');
                  if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="px-6 sm:px-8 py-4 bg-gradient-to-r from-primary to-secondary text-background font-medium rounded-lg hover:shadow-lg transition-all duration-300 text-responsive-base min-h-[52px] w-full sm:w-auto cursor-pointer z-10 relative"
              >
                View Projects
              </motion.button>
              
              <motion.a
                href="/__l5e/assets-v1/a1abe53e-41c0-49b1-8fcd-dce0d2b96afd/Ankit_resume.pdf"
                download="Ankit_Chaudhary_Resume.png"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-4 border border-primary text-primary font-medium rounded-lg hover:bg-primary hover:text-background transition-all duration-300 text-responsive-base min-h-[52px] w-full sm:w-auto text-center cursor-pointer z-10 relative"
              >
                Download CV
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="flex space-x-8 sm:space-x-12 justify-center pt-4"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center space-y-2"
              >
                <motion.a
                  href="https://leetcode.com/u/reddragoadap/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, color: "#00ffff" }}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 min-h-[48px] min-w-[48px] flex items-center justify-center cursor-pointer z-10 relative"
                >
                  <Code size={24} />
                </motion.a>
                <span className="text-xs text-muted-foreground">LeetCode</span>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center space-y-2"
              >
                <motion.a
                  href="https://www.linkedin.com/in/ankit-chaudhary-a10520249/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, color: "#00ffff" }}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 min-h-[48px] min-w-[48px] flex items-center justify-center cursor-pointer z-10 relative"
                >
                  <Linkedin size={24} />
                </motion.a>
                <span className="text-xs text-muted-foreground">LinkedIn</span>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center space-y-2"
              >
                <motion.a
                  href="https://github.com/ANKIT0514"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, color: "#00ffff" }}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 min-h-[48px] min-w-[48px] flex items-center justify-center cursor-pointer z-10 relative"
                >
                  <Github size={24} />
                </motion.a>
                <span className="text-xs text-muted-foreground">GitHub</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-6 sm:bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 sm:w-8 sm:h-12 border-2 border-primary rounded-full flex justify-center p-1"
          >
            <div className="w-1 h-3 sm:w-1.5 sm:h-4 bg-primary rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
