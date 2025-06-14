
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
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden px-2 sm:px-4 md:px-6">
      <div className="absolute inset-0 cyber-grid opacity-10 sm:opacity-20" />
      
      <div className="container mx-auto pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-12 md:pb-16">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8 md:space-y-10 text-center lg:text-left order-2 lg:order-1 px-2 sm:px-0"
          >
            <div className="space-y-3 sm:space-y-4 md:space-y-6">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-sm sm:text-base md:text-lg lg:text-xl text-primary font-mono tracking-wider"
              >
                Hello, I'm
              </motion.h2>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold cyber-text-glow leading-[1.1] sm:leading-tight break-words"
              >
                Ankit
                <br className="hidden sm:block" />
                <span className="sm:ml-2 lg:ml-0 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Chaudhary
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed px-2 sm:px-0"
              >
                Full-Stack Developer & AI/ML Engineer crafting the future of web experiences
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start px-2 sm:px-0"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 255, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gradient-to-r from-primary to-secondary text-background font-medium rounded-lg hover:shadow-lg transition-all duration-300 text-base sm:text-lg min-h-[48px] w-full sm:w-auto"
              >
                View Projects
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 border border-primary text-primary font-medium rounded-lg hover:bg-primary hover:text-background transition-all duration-300 text-base sm:text-lg min-h-[48px] w-full sm:w-auto"
              >
                Download CV
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex space-x-6 sm:space-x-8 justify-center lg:justify-start pt-4"
            >
              {['GitHub', 'LinkedIn', 'Twitter'].map((social, index) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.2, color: "#00ffff" }}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 text-base sm:text-lg font-medium min-h-[44px] min-w-[44px] flex items-center justify-center"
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
            className="h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] relative order-1 lg:order-2 mx-2 sm:mx-0"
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
