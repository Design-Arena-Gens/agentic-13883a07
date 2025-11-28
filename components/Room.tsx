'use client'

import { useRef } from 'react'
import { Mesh } from 'three'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'

export function Room() {
  const monitorRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (monitorRef.current) {
      const t = state.clock.getElapsedTime()
      monitorRef.current.rotation.y = Math.sin(t * 0.2) * 0.02
    }
  })

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 5, -8]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-10, 5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Right Wall */}
      <mesh position={[10, 5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 10, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0d0d0d" />
      </mesh>

      {/* Desk */}
      <group position={[0, 0, 0]}>
        {/* Desktop */}
        <mesh position={[0, 0.75, 0]} castShadow>
          <boxGeometry args={[4, 0.1, 2]} />
          <meshStandardMaterial color="#4a4a4a" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* Legs */}
        <mesh position={[-1.8, 0.35, 0.8]} castShadow>
          <boxGeometry args={[0.1, 0.7, 0.1]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
        <mesh position={[1.8, 0.35, 0.8]} castShadow>
          <boxGeometry args={[0.1, 0.7, 0.1]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
        <mesh position={[-1.8, 0.35, -0.8]} castShadow>
          <boxGeometry args={[0.1, 0.7, 0.1]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
        <mesh position={[1.8, 0.35, -0.8]} castShadow>
          <boxGeometry args={[0.1, 0.7, 0.1]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
      </group>

      {/* Monitor */}
      <group position={[0, 0.8, -0.4]}>
        <mesh ref={monitorRef} position={[0, 1.2, 0]} castShadow>
          <boxGeometry args={[2.5, 1.5, 0.1]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        {/* Screen */}
        <mesh position={[0, 1.2, 0.051]}>
          <planeGeometry args={[2.3, 1.3]} />
          <meshStandardMaterial color="#0a0a0a" emissive="#1a4d6f" emissiveIntensity={0.5} />
        </mesh>
        {/* Stand */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 1, 16]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
        {/* Base */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.05, 16]} />
          <meshStandardMaterial color="#2a2a2a" />
        </mesh>
      </group>

      {/* Keyboard */}
      <mesh position={[0, 0.81, 0.6]} castShadow>
        <boxGeometry args={[0.8, 0.03, 0.3]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Mouse */}
      <mesh position={[0.6, 0.82, 0.6]} castShadow>
        <boxGeometry args={[0.08, 0.04, 0.12]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* Coffee Cup */}
      <group position={[-1.5, 0.8, 0.5]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.06, 0.15, 16]} />
          <meshStandardMaterial color="#8b4513" />
        </mesh>
      </group>

      {/* Bookshelf */}
      <group position={[-4, 0, -7]}>
        {/* Frame */}
        <mesh position={[0, 2, 0]} castShadow>
          <boxGeometry args={[2.5, 4, 0.4]} />
          <meshStandardMaterial color="#3a2a1a" />
        </mesh>
        {/* Books */}
        {[0, 1, 2, 3].map((i) => (
          <group key={i}>
            <mesh position={[-0.8 + i * 0.15, 1 + Math.random() * 0.1, 0.1]} castShadow>
              <boxGeometry args={[0.12, 0.3, 0.2]} />
              <meshStandardMaterial
                color={`hsl(${i * 60}, 70%, ${40 + i * 10}%)`}
              />
            </mesh>
            <mesh position={[-0.8 + i * 0.15, 2.5 + Math.random() * 0.1, 0.1]} castShadow>
              <boxGeometry args={[0.12, 0.25, 0.2]} />
              <meshStandardMaterial
                color={`hsl(${(i + 2) * 60}, 70%, ${40 + i * 10}%)`}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Wall Art Frames */}
      <group position={[0, 3, -7.9]}>
        <mesh position={[-3, 0, 0]} castShadow>
          <boxGeometry args={[1.2, 1.6, 0.05]} />
          <meshStandardMaterial color="#8b7355" />
        </mesh>
        <mesh position={[-3, 0, 0.03]}>
          <planeGeometry args={[1.1, 1.5]} />
          <meshStandardMaterial color="#2a4a5a" />
        </mesh>

        <mesh position={[3, 0, 0]} castShadow>
          <boxGeometry args={[1.6, 1.2, 0.05]} />
          <meshStandardMaterial color="#8b7355" />
        </mesh>
        <mesh position={[3, 0, 0.03]}>
          <planeGeometry args={[1.5, 1.1]} />
          <meshStandardMaterial color="#5a3a2a" />
        </mesh>
      </group>

      {/* Floor Lamp */}
      <group position={[4, 0, 2]}>
        <mesh position={[0, 2.5, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 5, 8]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
        </mesh>
        <mesh position={[0, 5, 0]}>
          <coneGeometry args={[0.4, 0.6, 16]} />
          <meshStandardMaterial
            color="#f4e4c1"
            emissive="#ffa500"
            emissiveIntensity={0.3}
            transparent
            opacity={0.8}
          />
        </mesh>
        <pointLight position={[0, 4.5, 0]} intensity={0.5} color="#ffa500" />
      </group>

      {/* Desk Lamp */}
      <group position={[-1.2, 0.8, -0.6]}>
        <mesh position={[0, 0.4, 0]} rotation={[0, 0, Math.PI / 6]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.8} />
        </mesh>
        <mesh position={[0.3, 0.8, 0]} rotation={[0, 0, Math.PI / 4]}>
          <coneGeometry args={[0.15, 0.25, 16]} />
          <meshStandardMaterial
            color="#ffd700"
            emissive="#ffaa00"
            emissiveIntensity={0.4}
          />
        </mesh>
        <pointLight position={[0.4, 0.9, 0]} intensity={0.3} color="#ffaa00" />
      </group>

      {/* Chair */}
      <group position={[0, 0, 2.5]}>
        {/* Seat */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[0.6, 0.1, 0.6]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        {/* Backrest */}
        <mesh position={[0, 1, -0.25]} castShadow>
          <boxGeometry args={[0.6, 1, 0.1]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        {/* Legs */}
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.5, 8]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.8} />
        </mesh>
      </group>

      {/* Floating Text */}
      <Text
        position={[0, 6, -7.8]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        CREATIVE DIRECTOR
      </Text>

      {/* Potted Plant */}
      <group position={[1.8, 0.8, -0.7]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.12, 0.15, 0.2, 16]} />
          <meshStandardMaterial color="#8b4513" />
        </mesh>
        <mesh position={[0, 0.3, 0]} castShadow>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#2d5016" />
        </mesh>
      </group>

      {/* Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1]} receiveShadow>
        <planeGeometry args={[6, 4]} />
        <meshStandardMaterial color="#4a3a2a" roughness={0.9} />
      </mesh>

      {/* Window (fake) */}
      <group position={[9.9, 4, 0]}>
        <mesh rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[3, 3]} />
          <meshStandardMaterial
            color="#87ceeb"
            emissive="#4a90b8"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>
    </group>
  )
}
