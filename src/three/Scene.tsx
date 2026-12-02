import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MeshDistortMaterial, Float, AdaptiveDpr } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches

function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  return max > 0 ? window.scrollY / max : 0
}

/* ---------- Spiral galaxy of particles with a custom shader ---------- */
const galaxyVert = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;
  void main() {
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    float angle = atan(modelPosition.x, modelPosition.z);
    float dist = length(modelPosition.xz);
    float offset = (1.0 / max(dist, 0.3)) * uTime * 0.12;
    angle += offset;
    modelPosition.x = cos(angle) * dist;
    modelPosition.z = sin(angle) * dist;
    modelPosition.y += sin(uTime * 0.6 + dist * 2.0) * 0.04;
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = uSize * aScale * (1.0 / -viewPosition.z);
    vColor = aColor;
  }
`
const galaxyFrag = /* glsl */ `
  varying vec3 vColor;
  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float strength = pow(1.0 - d, 8.0);
    gl_FragColor = vec4(vColor * strength * 1.6, strength);
  }
`

function Galaxy() {
  const ref = useRef<THREE.Points>(null)
  const count = isMobile ? 9000 : 26000
  const { positions, colors, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const inside = new THREE.Color('#ffc65c')
    const mid = new THREE.Color('#22e8ff')
    const outside = new THREE.Color('#a855ff')
    const branches = 4
    const radius = 9
    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 1.6) * radius
      const branch = ((i % branches) / branches) * Math.PI * 2
      const spin = r * 0.9
      const rnd = (p: number) => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * p * r * 0.35
      positions[i * 3] = Math.cos(branch + spin) * r + rnd(1)
      positions[i * 3 + 1] = rnd(0.4)
      positions[i * 3 + 2] = Math.sin(branch + spin) * r + rnd(1)
      const t = r / radius
      const c = t < 0.35 ? inside.clone().lerp(mid, t / 0.35) : mid.clone().lerp(outside, (t - 0.35) / 0.65)
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
      scales[i] = Math.random()
    }
    return { positions, colors, scales }
  }, [count])

  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uSize: { value: 60 * Math.min(window.devicePixelRatio, 2) } }), [])

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime
    if (ref.current) {
      const p = scrollProgress()
      ref.current.rotation.x = -0.5 + p * 1.1
      ref.current.position.y = -1.6 + p * 2.8
      ref.current.position.x = isMobile ? 0 : 1.4 - p * 1.4
    }
  })

  return (
    <points ref={ref} position={[0, -1.2, -2]} rotation={[-0.5, 0, 0.2]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={galaxyVert}
        fragmentShader={galaxyFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ---------- Distant starfield ---------- */
function Stars() {
  const count = isMobile ? 800 : 2000
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 20 + Math.random() * 40
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      a[i * 3] = r * Math.sin(ph) * Math.cos(th)
      a[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th)
      a[i * 3 + 2] = r * Math.cos(ph)
    }
    return a
  }, [count])
  const ref = useRef<THREE.Points>(null)
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.01
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#9fdcff" transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/* ---------- Holographic core: distorted orb + wireframe shell + rings ---------- */
function Core() {
  const group = useRef<THREE.Group>(null)
  const shell = useRef<THREE.Mesh>(null)
  const ring1 = useRef<THREE.Mesh>(null)
  const ring2 = useRef<THREE.Mesh>(null)
  useFrame((state, d) => {
    const g = group.current
    if (g) {
      // Orb drifts up, right & far away as the user scrolls past the hero
      const heroP = THREE.MathUtils.smoothstep(window.scrollY / window.innerHeight, 0, 1.2)
      g.position.x = THREE.MathUtils.lerp(isMobile ? 0 : 2.4, isMobile ? 2 : 6, heroP)
      g.position.y = THREE.MathUtils.lerp(isMobile ? 1.2 : 0.2, 4, heroP)
      g.position.z = THREE.MathUtils.lerp(0, -12, heroP)
      g.rotation.y += d * 0.15
    }
    if (shell.current) {
      shell.current.rotation.x += d * 0.2
      shell.current.rotation.z -= d * 0.1
    }
    const t = state.clock.elapsedTime
    if (ring1.current) ring1.current.rotation.set(Math.PI / 2.3 + Math.sin(t * 0.3) * 0.2, t * 0.4, 0)
    if (ring2.current) ring2.current.rotation.set(Math.PI / 1.7, -t * 0.3, Math.cos(t * 0.2) * 0.3)
  })
  const scale = isMobile ? 0.75 : 1
  return (
    <group ref={group} scale={scale}>
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1, 24]} />
          <MeshDistortMaterial color="#0b1440" emissive="#3a1a8a" emissiveIntensity={0.6} roughness={0.15} metalness={0.9} distort={0.42} speed={2.2} />
        </mesh>
        <mesh ref={shell} scale={1.45}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#22e8ff" wireframe transparent opacity={0.35} />
        </mesh>
        <mesh ref={ring1}>
          <torusGeometry args={[2.1, 0.012, 16, 160]} />
          <meshBasicMaterial color="#22e8ff" toneMapped={false} />
        </mesh>
        <mesh ref={ring2}>
          <torusGeometry args={[2.5, 0.008, 16, 160]} />
          <meshBasicMaterial color="#a855ff" toneMapped={false} />
        </mesh>
      </Float>
    </group>
  )
}

/* ---------- Mouse + scroll driven camera ---------- */
function Rig() {
  const { camera, pointer } = useThree()
  useFrame(() => {
    const p = scrollProgress()
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.6, 0.04)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.4 + 0.3 - p * 1.5, 0.04)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7 - p * 2.5, 0.05)
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function Scene() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0.3, 7], fov: 55 }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
        onCreated={({ gl }) => gl.setClearColor('#04050d')}
      >
        <fog attach="fog" args={['#04050d', 10, 40]} />
        <ambientLight intensity={0.3} />
        <pointLight position={[4, 3, 4]} intensity={40} color="#22e8ff" />
        <pointLight position={[-4, -2, 2]} intensity={30} color="#a855ff" />
        <Stars />
        <Galaxy />
        <Core />
        <Rig />
        <AdaptiveDpr pixelated />
        <EffectComposer multisampling={0}>
          <Bloom intensity={1.1} luminanceThreshold={0.15} luminanceSmoothing={0.6} mipmapBlur />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={new THREE.Vector2(0.0009, 0.0012)}
            radialModulation={false}
            modulationOffset={0}
          />
          <Vignette eskil={false} offset={0.25} darkness={0.85} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
