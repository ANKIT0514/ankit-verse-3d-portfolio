
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';

const SkillLogo = ({ skill, position, color }: { 
  skill: { name: string; level: number; logo: string }; 
  position: [number, number, number]; 
  color: string;
}) => {
  const meshRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() + position[0]) * 0.1;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 2 + position[0]) * 0.2;
      
      // Scale on hover
      const targetScale = hovered ? 1.2 : 1;
      meshRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale } as any, 0.1);
    }
  });

  return (
    <group 
      ref={meshRef} 
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Html
        transform
        occlude
        position={[0, 0, 0]}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '60px',
          height: '60px',
          background: `linear-gradient(135deg, ${color}20, ${color}40)`,
          borderRadius: '50%',
          border: `2px solid ${color}`,
          boxShadow: `0 0 20px ${color}50`,
          fontSize: '24px',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          backdropFilter: 'blur(10px)',
        }}
      >
        {skill.logo}
      </Html>
      <Text
        position={[0, -0.8, 0]}
        fontSize={0.15}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
      <Text
        position={[0, -1.0, 0]}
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
    { name: 'React', level: 95, position: [0, 0, 0] as [number, number, number], color: '#61DAFB', logo: '⚛️' },
    { name: 'Node.js', level: 90, position: [2.5, 0.8, 0] as [number, number, number], color: '#339933', logo: '🟢' },
    { name: 'Python', level: 88, position: [-2.5, 0.8, 0] as [number, number, number], color: '#3776AB', logo: '🐍' },
    { name: 'TypeScript', level: 92, position: [1.2, -1.5, 0.8] as [number, number, number], color: '#3178C6', logo: '📘' },
    { name: 'AWS', level: 85, position: [-1.2, -1.5, 0.8] as [number, number, number], color: '#FF9900', logo: '☁️' },
    { name: 'Docker', level: 80, position: [0, 1.8, -1.5] as [number, number, number], color: '#2496ED', logo: '🐳' },
    { name: 'AI/ML', level: 87, position: [1.8, 0, -1.2] as [number, number, number], color: '#FF6B6B', logo: '🤖' },
    { name: 'GraphQL', level: 83, position: [-1.8, 0, -1.2] as [number, number, number], color: '#E10098', logo: '🔗' },
  ];

  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
      
      {skills.map((skill, index) => (
        <SkillLogo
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
              Interactive 3D Skills Visualization - Hover to interact
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
