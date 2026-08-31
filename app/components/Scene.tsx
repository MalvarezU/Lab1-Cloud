'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls, Environment } from '@react-three/drei'
import * as THREE from 'three'

function TextSign() {
  const meshRef = useRef<THREE.Group>(null!)

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5
    }
  })

  return (
    <group ref={meshRef}>
      <Text
        fontSize={1}
        color="#4f46e5"
        anchorX="center"
        anchorY="middle"
        position={[0, 0, 0.01]}
      >
        Laboratorio 1 - Cloud Computing 🚀
        <meshStandardMaterial color="#4f46e5" metalness={0.3} roughness={0.4} />
      </Text>
      <Text
        fontSize={1}
        color="#4f46e5"
        anchorX="center"
        anchorY="middle"
        position={[0, 0, -0.01]}
        rotation={[0, Math.PI, 0]}
      >
        Laboratorio 1 - Cloud Computing 🚀
        <meshStandardMaterial color="#4f46e5" metalness={0.3} roughness={0.4} />
      </Text>
    </group>
  )
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      style={{ width: '100%', height: '100vh' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />
      <TextSign />
      <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />
      <Environment preset="city" />
    </Canvas>
  )
}
