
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
        {/* Head - skin tone */}
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial
            color="#d4a574"
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        {/* Hair - dark black */}
        <mesh position={[0, 0.9, -0.1]}>
          <sphereGeometry args={[0.65, 32, 32]} />
          <meshStandardMaterial
            color="#1a1a1a"
            metalness={0.3}
            roughness={0.7}
          />
        </mesh>

        {/* Hair front part */}
        <mesh position={[0, 0.8, 0.3]}>
          <boxGeometry args={[1, 0.3, 0.4]} />
          <meshStandardMaterial
            color="#1a1a1a"
            metalness={0.3}
            roughness={0.7}
          />
        </mesh>

        {/* Body - shirt (light colored) */}
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 1.2, 8]} />
          <meshStandardMaterial
            color="#e8e8e8"
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        {/* Tie */}
        <mesh position={[0, -0.3, 0.45]}>
          <boxGeometry args={[0.15, 0.8, 0.05]} />
          <meshStandardMaterial
            color="#2c3e50"
            metalness={0.2}
            roughness={0.6}
          />
        </mesh>

        {/* Arms */}
        <mesh position={[-0.7, -0.3, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
          <meshStandardMaterial
            color="#e8e8e8"
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>
        
        <mesh position={[0.7, -0.3, 0]} rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
          <meshStandardMaterial
            color="#e8e8e8"
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        {/* Eyes */}
        <mesh position={[-0.2, 0.6, 0.5]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
          />
        </mesh>
        
        <mesh position={[0.2, 0.6, 0.5]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
          />
        </mesh>

        {/* Eye pupils */}
        <mesh position={[-0.2, 0.6, 0.57]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial
            color="#2c3e50"
          />
        </mesh>
        
        <mesh position={[0.2, 0.6, 0.57]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial
            color="#2c3e50"
          />
        </mesh>

        {/* Eyebrows */}
        <mesh position={[-0.2, 0.7, 0.5]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.15, 0.05, 0.05]} />
          <meshStandardMaterial
            color="#1a1a1a"
          />
        </mesh>
        
        <mesh position={[0.2, 0.7, 0.5]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.15, 0.05, 0.05]} />
          <meshStandardMaterial
            color="#1a1a1a"
          />
        </mesh>

        {/* Nose */}
        <mesh position={[0, 0.4, 0.55]}>
          <coneGeometry args={[0.08, 0.15, 8]} />
          <meshStandardMaterial
            color="#d4a574"
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        {/* Mouth */}
        <mesh position={[0, 0.2, 0.52]}>
          <boxGeometry args={[0.2, 0.05, 0.05]} />
          <meshStandardMaterial
            color="#8b4513"
          />
        </mesh>

        {/* Professional aura particles */}
        {Array.from({ length: 6 }, (_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const radius = 1.8;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * radius,
                Math.sin(angle) * radius + 0.5,
                Math.sin(angle * 2) * 0.3
              ]}
            >
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshStandardMaterial
                color="#3498db"
                emissive="#3498db"
                emissiveIntensity={0.5}
                transparent
                opacity={0.7}
              />
            </mesh>
          );
        })}

        {/* Professional ring around avatar */}
        <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.2, 0.03, 8, 32]} />
          <meshStandardMaterial
            color="#3498db"
            emissive="#3498db"
            emissiveIntensity={0.6}
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>
    </Float>
  );
};

export default Avatar3D;
