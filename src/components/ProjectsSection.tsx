
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-96 rounded-2xl overflow-hidden hologram-card hover:neon-glow transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative h-full p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-primary">{project.title}</h3>
              <div className="flex space-x-3">
                <motion.a
                  href={project.github}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className="p-2 rounded-full bg-primary/20 text-primary hover:bg-primary hover:text-background transition-all duration-300"
                >
                  <Github size={20} />
                </motion.a>
                <motion.a
                  href={project.demo}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className="p-2 rounded-full bg-secondary/20 text-secondary hover:bg-secondary hover:text-background transition-all duration-300"
                >
                  <ExternalLink size={20} />
                </motion.a>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech: string, techIndex: number) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: techIndex * 0.1 }}
                  className="px-3 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full text-sm font-medium"
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            <motion.div
              animate={{ 
                scale: isHovered ? 1.05 : 1,
                y: isHovered ? -10 : 0 
              }}
              className="w-full h-2 bg-gradient-to-r from-primary to-secondary rounded-full opacity-50"
            />
          </div>
        </div>

        <div className="absolute inset-0 border border-primary/30 rounded-2xl pointer-events-none" />
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: 'AI-Powered E-Commerce',
      description: 'Full-stack e-commerce platform with AI-driven product recommendations, real-time chat support, and advanced analytics dashboard.',
      technologies: ['React', 'Node.js', 'Python', 'TensorFlow', 'MongoDB', 'Socket.io'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Smart City Dashboard',
      description: 'IoT data visualization platform for smart city management with real-time monitoring, predictive analytics, and citizen engagement tools.',
      technologies: ['Vue.js', 'Express', 'PostgreSQL', 'D3.js', 'AWS IoT', 'Docker'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Neural Network Visualizer',
      description: 'Interactive 3D visualization tool for neural networks with real-time training monitoring and architecture exploration.',
      technologies: ['React', 'Three.js', 'Python', 'PyTorch', 'WebGL', 'FastAPI'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Blockchain Voting System',
      description: 'Secure, transparent voting platform built on blockchain with smart contracts and mobile-first design.',
      technologies: ['Solidity', 'Web3.js', 'React Native', 'Ethereum', 'IPFS', 'Truffle'],
      github: '#',
      demo: '#',
    },
    {
      title: 'OpenSource DevTools',
      description: 'Collection of developer productivity tools with 10k+ GitHub stars, including CLI utilities and VS Code extensions.',
      technologies: ['TypeScript', 'Node.js', 'Electron', 'CLI', 'VS Code API', 'Jest'],
      github: '#',
      demo: '#',
    },
    {
      title: 'AR Learning Platform',
      description: 'Augmented reality educational platform for STEM subjects with interactive 3D models and collaborative learning.',
      technologies: ['Unity', 'C#', 'ARCore', 'WebRTC', 'Firebase', 'Blender'],
      github: '#',
      demo: '#',
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 cyber-text-glow">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing innovative solutions that push the boundaries of technology 
            and create meaningful impact in the digital world.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 255, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-background font-medium rounded-lg hover:shadow-lg transition-all duration-300"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
