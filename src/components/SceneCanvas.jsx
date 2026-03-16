import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Sculpture({ scrollProgress, pointer }) {
  const groupRef = useRef(null)
  const orbRef = useRef(null)
  const ringRef = useRef(null)

  useFrame((state, delta) => {
    if (!groupRef.current || !orbRef.current || !ringRef.current) {
      return
    }

    const targetX = pointer.y * 0.6 + scrollProgress * 1.4
    const targetY = pointer.x * 0.9 + scrollProgress * 2.8
    const targetZ = pointer.x * 0.35

    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetX,
      4,
      delta,
    )
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetY,
      4,
      delta,
    )
    groupRef.current.rotation.z = THREE.MathUtils.damp(
      groupRef.current.rotation.z,
      targetZ,
      4,
      delta,
    )

    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      -0.35 + scrollProgress * 0.85,
      3,
      delta,
    )

    orbRef.current.position.x = THREE.MathUtils.damp(
      orbRef.current.position.x,
      pointer.x * 0.9,
      2.5,
      delta,
    )

    ringRef.current.rotation.x += delta * 0.25
    ringRef.current.rotation.z += delta * 0.4

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      pointer.x * 0.8,
      3,
      delta,
    )
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      -pointer.y * 0.6,
      3,
      delta,
    )
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1.32, 2]} />
          <MeshTransmissionMaterial
            thickness={0.8}
            roughness={0.08}
            chromaticAberration={0.14}
            anisotropy={0.15}
            distortion={0.15}
            distortionScale={0.35}
            temporalDistortion={0.25}
            backside
            samples={4}
            resolution={256}
            color="#f7f3ea"
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} scale={1.75}>
        <torusGeometry args={[1.18, 0.05, 32, 200]} />
        <meshStandardMaterial
          color="#ff936a"
          emissive="#ff7a59"
          emissiveIntensity={0.5}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>

      <mesh ref={orbRef} position={[1.25, -0.75, 0.5]}>
        <sphereGeometry args={[0.34, 48, 48]} />
        <meshStandardMaterial
          color="#d7fff1"
          emissive="#7de2d1"
          emissiveIntensity={1.1}
          metalness={0.15}
          roughness={0.05}
        />
      </mesh>

      <mesh position={[-1.35, 0.95, -0.3]} scale={0.22}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#f1c6ff"
          emissive="#c966ff"
          emissiveIntensity={0.8}
          metalness={0.5}
          roughness={0.12}
        />
      </mesh>
    </group>
  )
}

export function SceneCanvas({ scrollProgress, pointer }) {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 35 }} dpr={[1, 1.8]}>
      <color attach="background" args={['#0b0f16']} />
      <fog attach="fog" args={['#0b0f16', 5, 12]} />
      <ambientLight intensity={0.75} />
      <directionalLight
        position={[3.5, 4, 4]}
        intensity={3.6}
        color="#ffe0cc"
      />
      <pointLight position={[-4, -2, 3]} intensity={22} color="#6ce2ff" />
      <pointLight position={[4, 2, -1]} intensity={18} color="#ff7d5d" />
      <Sculpture scrollProgress={scrollProgress} pointer={pointer} />
    </Canvas>
  )
}
