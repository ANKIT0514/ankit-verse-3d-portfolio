
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Text } from '@react-three/drei';
import { useState } from 'react';

const Cube3D = ({ activeIndex }: { activeIndex: number }) => {
  const faces = [
    { text: 'Bachelor of Technology in Computer Science Engineering\nBMS College of Engineering (BMSCE) | Bengaluru, India\nCurrent CGPA: 9.2/10', color: '#00ffff' },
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
            fontSize={0.12}
            color={face.color}
            anchorX="center"
            anchorY="middle"
            maxWidth={1.8}
            textAlign="center"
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
      content: 'Pursuing a Bachelor of Technology in Computer Science Engineering, with specializations in Artificial Intelligence & Machine Learning, Blockchain, and Internet of Things (IoT). Currently enrolled at BMSCE, expected to graduate in 2027. Building a strong foundation in emerging technologies through hands-on projects, interdisciplinary coursework, and collaborative research.',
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
    <section id="about" className="py-16 sm:py-20 md:py-24 lg:py-32 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <h2 className="text-responsive-4xl sm:text-responsive-5xl lg:text-responsive-6xl font-bold mb-6 sm:mb-8 cyber-text-glow leading-tight">
            About <span className="text-primary">Me</span>
          </h2>
          <p className="text-responsive-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Passionate developer crafting innovative solutions at the intersection of 
            cutting-edge technology and human-centered design.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6 order-2 lg:order-1"
          >
            {cards.map((card, index) => (
              <motion.div
                key={index}
                className={`p-4 sm:p-6 lg:p-8 rounded-xl cursor-pointer transition-all duration-300 min-h-[140px] sm:min-h-[160px] flex items-center ${
                  activeCard === index 
                    ? 'hologram-card neon-glow' 
                    : 'bg-card/50 border border-border/50'
                }`}
                onClick={() => setActiveCard(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start space-x-4 sm:space-x-6 w-full">
                  <div className="text-responsive-3xl flex-shrink-0 min-w-[52px] min-h-[52px] flex items-center justify-center">
                    {card.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-responsive-xl font-semibold mb-3 text-primary">
                      {card.title}
                    </h3>
                    <p className="text-responsive-base text-muted-foreground leading-relaxed">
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
            className="h-[320px] sm:h-[450px] lg:h-[600px] relative order-1 lg:order-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl lg:rounded-2xl blur-xl" />
            <div className="relative h-full rounded-xl lg:rounded-2xl overflow-hidden border border-primary/20 bg-background/10 backdrop-blur-sm">
              <Cube3D activeIndex={activeCard} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
