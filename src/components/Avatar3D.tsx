
import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { Group, Vector3 } from 'three';
import * as THREE from 'three';

const Avatar3D = () => {
  const avatarRef = useRef<Group>(null);
  const { mouse, viewport } = useThree();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (avatarRef.current) {
      // Smooth mouse following animation
      const target = new Vector3(
        (mouse.x * viewport.width) / 8,
        (mouse.y * viewport.height) / 8,
        0
      );
      
      avatarRef.current.rotation.y = THREE.MathUtils.lerp(
        avatarRef.current.rotation.y,
        target.x * 0.3,
        0.1
      );
      
      avatarRef.current.rotation.x = THREE.MathUtils.lerp(
        avatarRef.current.rotation.x,
        target.y * 0.3,
        0.1
      );

      // Idle animation
      avatarRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      
      // Scale on hover
      const targetScale = hovered ? 1.1 : 1;
      avatarRef.current.scale.setScalar(
        THREE.MathUtils.lerp(avatarRef.current.scale.x, targetScale, 0.1)
      );
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group
        ref={avatarRef}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* Head */}
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial
            color="#00ffff"
            emissive="#004444"
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Body */}
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 1.2, 8]} />
          <meshStandardMaterial
            color="#0088aa"
            emissive="#002244"
            emissiveIntensity={0.2}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Arms */}
        <mesh position={[-0.7, -0.3, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
          <meshStandardMaterial
            color="#00ccdd"
            emissive="#003344"
            emissiveIntensity={0.2}
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
        
        <mesh position={[0.7, -0.3, 0]} rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
          <meshStandardMaterial
            color="#00ccdd"
            emissive="#003344"
            emissiveIntensity={0.2}
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>

        {/* Eyes */}
        <mesh position={[-0.2, 0.6, 0.5]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#00ffff"
            emissiveIntensity={0.5}
          />
        </mesh>
        
        <mesh position={[0.2, 0.6, 0.5]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#00ffff"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Halo/Ring around head */}
        <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.9, 0.05, 8, 32]} />
          <meshStandardMaterial
            color="#ff00ff"
            emissive="#ff00ff"
            emissiveIntensity={0.8}
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Floating particles around avatar */}
        {Array.from({ length: 8 }, (_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const radius = 1.5;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * radius,
                Math.sin(angle) * radius + 0.5,
                Math.sin(angle * 2) * 0.3
              ]}
            >
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial
                color="#00ffff"
                emissive="#00ffff"
                emissiveIntensity={1}
                transparent
                opacity={0.8}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
};

export default Avatar3D;
