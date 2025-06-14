
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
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
      
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 pt-12 sm:pt-16 md:pt-20">
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 sm:space-y-6 lg:space-y-8 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="space-y-2 sm:space-y-3 lg:space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xs sm:text-sm md:text-base lg:text-lg text-primary font-mono"
              >
                Hello, I'm
              </motion.h2>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold cyber-text-glow leading-tight"
              >
                Ankit
                <br />
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Chaudhary
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 px-2 sm:px-0"
              >
                Full-Stack Developer & AI/ML Engineer crafting the future of web experiences
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-4 sm:px-0"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 255, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-primary to-secondary text-background font-medium rounded-lg hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
              >
                View Projects
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 border border-primary text-primary font-medium rounded-lg hover:bg-primary hover:text-background transition-all duration-300 text-sm sm:text-base"
              >
                Download CV
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex space-x-4 sm:space-x-6 justify-center lg:justify-start"
            >
              {['GitHub', 'LinkedIn', 'Twitter'].map((social, index) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.2, color: "#00ffff" }}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 text-xs sm:text-sm md:text-base"
                >
                  {social}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px] relative order-1 lg:order-2"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/15 sm:from-primary/20 to-secondary/15 sm:to-secondary/20 rounded-xl lg:rounded-2xl xl:rounded-3xl blur-2xl sm:blur-3xl animate-pulse" />
            <div className="relative h-full rounded-xl lg:rounded-2xl xl:rounded-3xl overflow-hidden border border-primary/20 sm:border-primary/30">
              <Hero3DScene />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-3 sm:bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-3 sm:w-4 md:w-6 h-6 sm:h-8 md:h-10 border-2 border-primary rounded-full flex justify-center"
          >
            <div className="w-0.5 sm:w-1 h-1.5 sm:h-2 md:h-3 bg-primary rounded-full mt-1 sm:mt-1.5 md:mt-2" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
