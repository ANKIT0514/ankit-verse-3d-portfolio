
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Text } from '@react-three/drei';
import { useState } from 'react';

const Cube3D = ({ activeIndex }: { activeIndex: number }) => {
  const faces = [
    { text: 'Education', color: '#00ffff' },
    { text: 'Experience', color: '#ff00ff' },
    { text: 'Skills', color: '#ffff00' },
    { text: 'Achievements', color: '#ff0080' },
  ];

  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      
      <group rotation={[0, activeIndex * Math.PI / 2, 0]}>
        <RoundedBox args={[2, 2, 2]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color="#1a1a2e"
            transparent
            opacity={0.8}
            wireframe={false}
          />
        </RoundedBox>
        
        {faces.map((face, index) => (
          <Text
            key={index}
            position={[
              index === 0 ? 1.1 : index === 2 ? -1.1 : 0,
              index === 1 ? 1.1 : index === 3 ? -1.1 : 0,
              index < 2 ? 0 : index === 2 ? 0 : 1.1
            ]}
            rotation={[
              0,
              index === 0 ? Math.PI / 2 : index === 2 ? -Math.PI / 2 : 0,
              0
            ]}
            fontSize={0.25}
            color={face.color}
            anchorX="center"
            anchorY="middle"
          >
            {face.text}
          </Text>
        ))}
      </group>
      
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
    </Canvas>
  );
};

const AboutSection = () => {
  const [activeCard, setActiveCard] = useState(0);
  
  const cards = [
    {
      title: 'Education',
      content: 'Computer Science Engineer with specialization in AI/ML and Full-Stack Development. Graduated with honors from top-tier university.',
      icon: '🎓'
    },
    {
      title: 'Experience',
      content: '5+ years building scalable web applications, AI solutions, and contributing to open-source projects used by thousands.',
      icon: '💼'
    },
    {
      title: 'Skills',
      content: 'Expert in React, Node.js, Python, AWS, Docker, and modern AI/ML frameworks. Passionate about clean code and innovation.',
      icon: '⚡'
    },
    {
      title: 'Achievements',
      content: 'Led 10+ successful projects, contributed to 50+ open-source repositories, and mentored junior developers worldwide.',
      icon: '🏆'
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 relative">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 lg:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 lg:mb-6 cyber-text-glow">
            About <span className="text-primary">Me</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4 sm:px-6 md:px-0">
            Passionate developer crafting innovative solutions at the intersection of 
            cutting-edge technology and human-centered design.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-3 sm:space-y-4 lg:space-y-6 order-2 lg:order-1"
          >
            {cards.map((card, index) => (
              <motion.div
                key={index}
                className={`p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl cursor-pointer transition-all duration-300 ${
                  activeCard === index 
                    ? 'hologram-card neon-glow' 
                    : 'bg-card/50 border border-border/50'
                }`}
                onClick={() => setActiveCard(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start space-x-2 sm:space-x-3 md:space-x-4">
                  <div className="text-xl sm:text-2xl md:text-3xl flex-shrink-0">{card.icon}</div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-1 sm:mb-2 text-primary">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
                      {card.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px] relative order-1 lg:order-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg sm:rounded-xl lg:rounded-2xl blur-xl" />
            <div className="relative h-full rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden border border-primary/20">
              <Cube3D activeIndex={activeCard} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
