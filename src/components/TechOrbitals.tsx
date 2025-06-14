
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import { Group } from 'three';

const TechOrbitals = () => {
  const groupRef = useRef<Group>(null);
  
  const technologies = [
    { name: 'React', position: [3, 0, 0] as [number, number, number], color: '#61DAFB' },
    { name: 'Node.js', position: [0, 3, 0] as [number, number, number], color: '#339933' },
    { name: 'Python', position: [-3, 0, 0] as [number, number, number], color: '#3776AB' },
    { name: 'GitHub', position: [0, -3, 0] as [number, number, number], color: '#ffffff' },
    { name: 'AWS', position: [2, 2, 1] as [number, number, number], color: '#FF9900' },
    { name: 'Docker', position: [-2, -2, -1] as [number, number, number], color: '#2496ED' },
  ];

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {technologies.map((tech, index) => (
        <Float
          key={tech.name}
          speed={2 + index * 0.5}
          rotationIntensity={0.5}
          floatIntensity={1}
        >
          <group position={tech.position}>
            <mesh>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial
                color={tech.color}
                emissive={tech.color}
                emissiveIntensity={0.2}
              />
            </mesh>
            <Text
              position={[0, -0.5, 0]}
              fontSize={0.2}
              color={tech.color}
              anchorX="center"
              anchorY="middle"
            >
              {tech.name}
            </Text>
          </group>
        </Float>
      ))}
    </group>
  );
};

export default TechOrbitals;
