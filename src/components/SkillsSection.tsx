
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
    { name: 'Python', level: 90, position: [0, 0, 0] as [number, number, number], color: '#3776AB' },
    { name: 'React.js', level: 88, position: [2.5, 0.8, 0] as [number, number, number], color: '#61DAFB' },
    { name: 'Node.js', level: 85, position: [-2.5, 0.8, 0] as [number, number, number], color: '#339933' },
    { name: 'JavaScript', level: 87, position: [1.2, -1.5, 0.8] as [number, number, number], color: '#F7DF1E' },
    { name: 'MongoDB', level: 80, position: [-1.2, -1.5, 0.8] as [number, number, number], color: '#47A248' },
    { name: 'Git', level: 85, position: [0, 1.8, -1.5] as [number, number, number], color: '#F05032' },
    { name: 'ESP32', level: 75, position: [1.8, 0, -1.2] as [number, number, number], color: '#FF6B6B' },
    { name: 'Firebase', level: 78, position: [-1.8, 0, -1.2] as [number, number, number], color: '#FFCA28' },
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
      title: 'Languages',
      skills: ['Python', 'C++', 'C', 'JavaScript'],
      icon: '💻'
    },
    {
      title: 'Web Technologies',
      skills: ['React.js', 'Node.js', 'Express.js', 'Django', 'HTML', 'CSS'],
      icon: '🌐'
    },
    {
      title: 'Databases',
      skills: ['MongoDB', 'SQL', 'PostgreSQL'],
      icon: '🗄️'
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma', 'Firebase', 'Linux'],
      icon: '🛠️'
    },
    {
      title: 'Hardware & IoT',
      skills: ['ESP32', 'Raspberry Pi', 'Arduino UNO'],
      icon: '⚡'
    }
  ];

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 xl:py-32 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold mb-6 cyber-text-glow">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <p className="text-responsive-lg text-muted-foreground max-w-3xl mx-auto">
            Mastering cutting-edge technologies to build scalable, intelligent, 
            and user-centric solutions for tomorrow's challenges.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 lg:space-y-8"
          >
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="hologram-card p-6 sm:p-8 rounded-xl hover:neon-glow transition-all duration-300"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-responsive-3xl">{category.icon}</div>
                  <h3 className="text-responsive-xl font-bold text-primary">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: skillIndex * 0.05 }}
                      viewport={{ once: true }}
                      className="px-3 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full text-responsive-sm font-medium hover:bg-primary/30 transition-all duration-300 cursor-pointer"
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
            className="h-[400px] sm:h-[500px] lg:h-[600px] relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl lg:rounded-2xl blur-xl animate-pulse" />
            <div className="relative h-full rounded-xl lg:rounded-2xl overflow-hidden border border-primary/20">
              <Skills3D />
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-center text-responsive-sm text-muted-foreground">
              Interactive 3D Skills Visualization
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
