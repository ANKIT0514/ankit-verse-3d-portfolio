
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
import { Code, Linkedin, Github } from 'lucide-react';
import TechOrbitals from './TechOrbitals';
import Avatar3D from './Avatar3D';

const Hero3DScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
      <pointLight position={[0, 10, 5]} intensity={0.8} color="#ffffff" />
      
      <Suspense fallback={null}>
        <Avatar3D />
        <TechOrbitals />
      </Suspense>
      
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
};

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-10 sm:opacity-20" />
      
      <div className="container mx-auto pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 md:pb-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center min-h-[calc(100vh-10rem)] sm:min-h-[calc(100vh-8rem)]">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8 lg:space-y-10 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="space-y-4 sm:space-y-6">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-responsive-base text-primary font-mono tracking-wider"
              >
                Hello, I'm
              </motion.h2>
              
              <div className="flex flex-col lg:flex-row items-center lg:items-end gap-6 lg:gap-8">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold cyber-text-glow leading-tight text-center lg:text-left"
                >
                  Ankit
                  <br className="sm:hidden" />
                  <span className="sm:ml-2 lg:ml-0 block sm:inline bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Chaudhary
                  </span>
                </motion.h1>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <img 
                    src="/lovable-uploads/b07c3677-468d-4090-8a7e-78cfb41c62b4.png" 
                    alt="Ankit Chaudhary" 
                    className="w-24 h-32 sm:w-28 sm:h-36 lg:w-32 lg:h-40 object-cover rounded-lg"
                  />
                </motion.div>
              </div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-responsive-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Aspiring Developer | AI/ML Enthusiast
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 255, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  console.log('View Projects clicked');
                  const projectsSection = document.getElementById('projects');
                  console.log('Projects section found:', projectsSection);
                  if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="px-6 sm:px-8 py-4 bg-gradient-to-r from-primary to-secondary text-background font-medium rounded-lg hover:shadow-lg transition-all duration-300 text-responsive-base min-h-[52px] w-full sm:w-auto cursor-pointer z-10 relative"
              >
                View Projects
              </motion.button>
              
              <motion.a
                href="/lovable-uploads/9a9e2e55-b13e-4106-b689-a45e879d1d67.png"
                download="Ankit_Chaudhary_Resume.png"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => console.log('Download CV clicked')}
                className="px-6 sm:px-8 py-4 border border-primary text-primary font-medium rounded-lg hover:bg-primary hover:text-background transition-all duration-300 text-responsive-base min-h-[52px] w-full sm:w-auto text-center cursor-pointer z-10 relative"
              >
                Download CV
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex space-x-8 sm:space-x-12 justify-center lg:justify-start pt-4"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center space-y-2"
              >
                <motion.a
                  href="https://leetcode.com/u/reddragoadap/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => console.log('LeetCode clicked')}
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
                  onClick={() => console.log('LinkedIn clicked')}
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
                  onClick={() => console.log('GitHub clicked')}
                  whileHover={{ scale: 1.2, color: "#00ffff" }}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 min-h-[48px] min-w-[48px] flex items-center justify-center cursor-pointer z-10 relative"
                >
                  <Github size={24} />
                </motion.a>
                <span className="text-xs text-muted-foreground">GitHub</span>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-[280px] sm:h-[400px] md:h-[500px] lg:h-[600px] relative order-1 lg:order-2"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-3xl animate-pulse" />
            <div className="relative h-full rounded-2xl overflow-hidden border border-primary/30 bg-background/10 backdrop-blur-sm">
              <Hero3DScene />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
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
