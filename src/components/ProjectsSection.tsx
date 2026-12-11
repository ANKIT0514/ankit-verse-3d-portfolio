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
      <div className="relative h-96 sm:h-[420px] rounded-xl overflow-hidden hologram-card hover:neon-glow transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative h-full p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-responsive-xl font-bold text-primary pr-4 leading-tight">
                {project.title}
              </h3>
              <div className="flex space-x-3 flex-shrink-0">
                {project.github && (
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="p-2 rounded-full bg-primary/20 text-primary hover:bg-primary hover:text-background transition-all duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <Github size={20} />
                  </motion.a>
                )}
                {project.demo && (
                  <motion.a
                    href={project.demo}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    className="p-2 rounded-full bg-secondary/20 text-secondary hover:bg-secondary hover:text-background transition-all duration-300 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <ExternalLink size={20} />
                  </motion.a>
                )}
              </div>
            </div>
            
            <p className="text-responsive-base text-muted-foreground mb-6 leading-relaxed">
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
                  className="px-3 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full text-responsive-sm font-medium"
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

        <div className="absolute inset-0 border border-primary/30 rounded-xl pointer-events-none" />
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const [showAll, setShowAll] = useState(false);
  
  const projects = [
    {
      title: 'SkillSwap – Peer-to-Peer Skill Exchange Platform',
      description: 'A modern web platform enabling students to exchange skills and knowledge with real-time chat and AI-powered matchmaking to suggest ideal learning partners.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
      github: 'https://github.com/ANKIT0514/SkillSwap-Platform',
    },
    {
      title: 'Dormly – Full-Stack Hostel Marketplace Web App',
      description: 'A scalable web platform enabling hostel students to buy/sell used items, with features like authentication, product listing, and real-time filtering.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    },
    {
      title: 'Smart Inventory Management System – IoT + Web Integration',
      description: 'Engineered a real-time inventory tracker using ESP32 and sensors to monitor stock quantity and weight, syncing data with a backend server for automated logging.',
      technologies: ['ESP32', 'C++', 'Load Sensor', 'Ultrasonic Sensor', 'REST APIs'],
    },
    {
      title: 'ExNote – Scalable Notes Sharing Platform',
      description: 'A responsive notes-sharing website for engineering students, used by 3500+ users across branches and semesters, with search, filtering, and dynamic routing.',
      technologies: ['React.js', 'TypeScript', 'Firebase', 'CSS Modules', 'GitHub', 'Vercel'],
      demo: 'https://exnote.vercel.app',
    },
    {
      title: 'Chronos– Distributed Job Scheduling Execution Platform',
      description: 'A  distributed job Scheduler to efficiently distribute workloads across worker nodes ',
      technologies: ['C++', 'Muktithreading', 'Kafka', 'Redis'],
      github: 'https://github.com/ANKIT0514/Chronos-Job_Scheduling',
    }
    
  ];

  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 xl:py-32 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold mb-6 cyber-text-glow">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-responsive-lg text-muted-foreground max-w-3xl mx-auto">
            Showcasing innovative solutions that push the boundaries of technology 
            and create meaningful impact in the digital world.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayedProjects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        {projects.length > 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.button
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 255, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-background font-medium rounded-lg hover:shadow-lg transition-all duration-300 text-responsive-base min-h-[52px]"
            >
              {showAll ? 'Show Less' : 'View All Projects'}
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
