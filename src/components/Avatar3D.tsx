
import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import { Group, Vector3 } from 'three';
import * as THREE from 'three';

const Avatar3D = () => {
  const cubeRef = useRef<Group>(null);
  const { mouse, viewport } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (cubeRef.current) {
      // Smooth mouse following animation
      const target = new Vector3(
        (mouse.x * viewport.width) / 10,
        (mouse.y * viewport.height) / 10,
        0
      );
      
      cubeRef.current.rotation.y = THREE.MathUtils.lerp(
        cubeRef.current.rotation.y,
        target.x * 0.2 + state.clock.elapsedTime * 0.5,
        0.1
      );
      
      cubeRef.current.rotation.x = THREE.MathUtils.lerp(
        cubeRef.current.rotation.x,
        target.y * 0.2 + state.clock.elapsedTime * 0.3,
        0.1
      );

      // Continuous rotation
      cubeRef.current.rotation.z = state.clock.elapsedTime * 0.2;
      
      // Scale on hover
      const targetScale = hovered ? 1.2 : 1;
      cubeRef.current.scale.setScalar(
        THREE.MathUtils.lerp(cubeRef.current.scale.x, targetScale, 0.1)
      );
    }
  });

  const codeSnippets = [
    'const dev = true;',
    'function code()',
    '{ return magic; }',
    'npm install',
    'git commit -m',
    'console.log();',
    'React.render()',
    'async/await'
  ];

  const techLogos = [
    { name: 'JS', color: '#f7df1e', position: [3, 1, 0] as [number, number, number] },
    { name: 'TS', color: '#3178c6', position: [-3, 1, 0] as [number, number, number] },
    { name: 'React', color: '#61dafb', position: [0, 3, 1] as [number, number, number] },
    { name: 'Node', color: '#339933', position: [0, -3, 1] as [number, number, number] },
    { name: 'Git', color: '#f05032', position: [2, -2, -1] as [number, number, number] },
    { name: 'AWS', color: '#ff9900', position: [-2, 2, -1] as [number, number, number] }
  ];

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group
        ref={cubeRef}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* Main rotating cube */}
        <mesh>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshStandardMaterial
            color="#1a1a1a"
            metalness={0.8}
            roughness={0.2}
            emissive="#00ffff"
            emissiveIntensity={0.1}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Cube wireframe overlay */}
        <mesh>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshBasicMaterial
            color="#00ffff"
            wireframe
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Inner glowing sphere */}
        <mesh>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial
            color="#00ffff"
            emissive="#00ffff"
            emissiveIntensity={0.8}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Code snippets orbiting around */}
        {codeSnippets.map((snippet, index) => {
          const angle = (index / codeSnippets.length) * Math.PI * 2;
          const radius = 2.5;
          const height = Math.sin(angle * 2) * 0.8;
          
          return (
            <Float
              key={index}
              speed={3 + index * 0.2}
              rotationIntensity={0.5}
              floatIntensity={0.8}
            >
              <group
                position={[
                  Math.cos(angle) * radius,
                  height,
                  Math.sin(angle) * radius
                ]}
                rotation={[0, -angle, 0]}
              >
                <Text
                  fontSize={0.15}
                  color="#00ffff"
                  anchorX="center"
                  anchorY="middle"
                  font="/fonts/mono.woff"
                >
                  {snippet}
                </Text>
                
                {/* Background for text */}
                <mesh position={[0, 0, -0.1]}>
                  <planeGeometry args={[snippet.length * 0.08, 0.25]} />
                  <meshBasicMaterial
                    color="#000000"
                    transparent
                    opacity={0.8}
                  />
                </mesh>
              </group>
            </Float>
          );
        })}

        {/* Tech logo spheres */}
        {techLogos.map((tech, index) => (
          <Float
            key={tech.name}
            speed={2 + index * 0.3}
            rotationIntensity={1}
            floatIntensity={1.2}
          >
            <group position={tech.position}>
              <mesh>
                <sphereGeometry args={[0.3, 16, 16]} />
                <meshStandardMaterial
                  color={tech.color}
                  emissive={tech.color}
                  emissiveIntensity={0.3}
                  metalness={0.1}
                  roughness={0.8}
                />
              </mesh>
              <Text
                position={[0, -0.6, 0]}
                fontSize={0.2}
                color={tech.color}
                anchorX="center"
                anchorY="middle"
                font="/fonts/mono.woff"
              >
                {tech.name}
              </Text>
            </group>
          </Float>
        ))}

        {/* Circuit board lines connecting elements */}
        {techLogos.map((tech, index) => {
          const nextIndex = (index + 1) % techLogos.length;
          const currentPos = tech.position;
          const nextPos = techLogos[nextIndex].position;
          
          const midPoint = [
            (currentPos[0] + nextPos[0]) / 2,
            (currentPos[1] + nextPos[1]) / 2,
            (currentPos[2] + nextPos[2]) / 2
          ] as [number, number, number];
          
          return (
            <mesh key={`line-${index}`} position={midPoint}>
              <boxGeometry args={[0.02, 0.02, 
                Math.sqrt(
                  Math.pow(nextPos[0] - currentPos[0], 2) +
                  Math.pow(nextPos[1] - currentPos[1], 2) +
                  Math.pow(nextPos[2] - currentPos[2], 2)
                )
              ]} />
              <meshStandardMaterial
                color="#00ffff"
                emissive="#00ffff"
                emissiveIntensity={0.5}
                transparent
                opacity={0.6}
              />
            </mesh>
          );
        })}

        {/* Holographic grid around the cube */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2, 2.2, 32]} />
          <meshBasicMaterial
            color="#00ffff"
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>

        <mesh position={[0, 0, 0]} rotation={[0, 0, 0]}>
          <ringGeometry args={[2, 2.2, 32]} />
          <meshBasicMaterial
            color="#ff00ff"
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Data streams */}
        {Array.from({ length: 8 }, (_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const radius = 1.8;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * radius,
                Math.sin(angle) * radius,
                0
              ]}
            >
              <sphereGeometry args={[0.03, 8, 8]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.8}
                transparent
                opacity={0.9}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
};

export default Avatar3D;
