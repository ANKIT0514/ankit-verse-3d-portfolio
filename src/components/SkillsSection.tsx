
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

const SkillSphere = ({ skill, position, color }: { 
  skill: { name: string; level: number }; 
  position: [number, number, number]; 
  color: string;
}) => {
  const meshRef = useRef<Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() + position[0]) * 0.1;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 2 + position[0]) * 0.2;
    }
  });

  const radius = 0.25 + (skill.level / 100) * 0.4;

  return (
    <group ref={meshRef} position={position}>
      <mesh>
        <sphereGeometry args={[radius, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.8}
        />
      </mesh>
      <Text
        position={[0, -radius - 0.4, 0]}
        fontSize={0.15}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
      <Text
        position={[0, -radius - 0.6, 0]}
        fontSize={0.12}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {skill.level}%
      </Text>
    </group>
  );
};

const Skills3D = () => {
  const skills = [
    { name: 'React', level: 95, position: [0, 0, 0] as [number, number, number], color: '#61DAFB' },
    { name: 'Node.js', level: 90, position: [2.5, 0.8, 0] as [number, number, number], color: '#339933' },
    { name: 'Python', level: 88, position: [-2.5, 0.8, 0] as [number, number, number], color: '#3776AB' },
    { name: 'TypeScript', level: 92, position: [1.2, -1.5, 0.8] as [number, number, number], color: '#3178C6' },
    { name: 'AWS', level: 85, position: [-1.2, -1.5, 0.8] as [number, number, number], color: '#FF9900' },
    { name: 'Docker', level: 80, position: [0, 1.8, -1.5] as [number, number, number], color: '#2496ED' },
    { name: 'AI/ML', level: 87, position: [1.8, 0, -1.2] as [number, number, number], color: '#FF6B6B' },
    { name: 'GraphQL', level: 83, position: [-1.8, 0, -1.2] as [number, number, number], color: '#E10098' },
  ];

  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
      
      {skills.map((skill, index) => (
        <SkillSphere
          key={skill.name}
          skill={skill}
          position={skill.position}
          color={skill.color}
        />
      ))}
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        autoRotate 
        autoRotateSpeed={1} 
      />
    </Canvas>
  );
};

const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'Vue.js', 'TypeScript', 'Next.js', 'Tailwind CSS'],
      icon: '🎨'
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Python', 'Express', 'Django', 'GraphQL'],
      icon: '⚙️'
    },
    {
      title: 'AI/ML',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV', 'Hugging Face'],
      icon: '🤖'
    },
    {
      title: 'DevOps',
      skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
      icon: '☁️'
    }
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 relative">
      <div className="container mx-auto px-3 sm:px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 cyber-text-glow">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4 sm:px-6 md:px-0">
            Mastering cutting-edge technologies to build scalable, intelligent, 
            and user-centric solutions for tomorrow's challenges.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6 md:space-y-8"
          >
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="hologram-card p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl hover:neon-glow transition-all duration-300"
              >
                <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
                  <div className="text-2xl sm:text-3xl">{category.icon}</div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-primary">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: skillIndex * 0.05 }}
                      viewport={{ once: true }}
                      className="px-2 sm:px-3 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full text-xs sm:text-sm font-medium hover:bg-primary/30 transition-all duration-300 cursor-pointer"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg sm:rounded-xl lg:rounded-2xl blur-xl animate-pulse" />
            <div className="relative h-full rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden border border-primary/20">
              <Skills3D />
            </div>
            <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 text-center text-xs sm:text-sm text-muted-foreground">
              Interactive 3D Skills Visualization
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
