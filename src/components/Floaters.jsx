import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Capsule, Torus, Sphere, Icosahedron } from '@react-three/drei';
import { useMousePosition } from '../lib/useMouse';
import { useRef } from 'react';

function Scene() {
  const mouse = useMousePosition();
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      const targetX = mouse.x.get() * 2;
      const targetY = mouse.y.get() * -2;
      group.current.position.x += (targetX - group.current.position.x) * 0.05;
      group.current.position.y += (targetY - group.current.position.y) * 0.05;
    }
  });

  return (
    <group ref={group}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 10, 10]} intensity={2} />
      
      {/* Left side Capsule */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Capsule args={[0.4, 0.8, 4, 16]} position={[-4.5, 1, -2]} rotation={[0.4, 0.2, -0.4]}>
          <meshStandardMaterial color="#ff8fab" roughness={0.2} metalness={0.3} />
        </Capsule>
      </Float>

      {/* Middle/Left Star (Icosahedron) */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
        <Icosahedron args={[0.3, 0]} position={[-1.5, 2.5, -4]}>
          <meshStandardMaterial color="#ffd23f" roughness={0.3} metalness={0.5} flatShading />
        </Icosahedron>
      </Float>

      {/* Right side Torus */}
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.5}>
        <Torus args={[0.4, 0.15, 16, 32]} position={[4, -1, -2]} rotation={[1, 0.5, 0]}>
          <meshStandardMaterial color="#ff7a2e" roughness={0.2} metalness={0.2} />
        </Torus>
      </Float>

      {/* Middle/Right Sphere */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
        <Sphere args={[0.5, 32, 32]} position={[1.5, -2, -3]}>
          <meshStandardMaterial color="#9fe5c8" roughness={0.1} metalness={0.1} />
        </Sphere>
      </Float>

      <Environment preset="city" />
    </group>
  );
}

export default function Floaters() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <Scene />
      </Canvas>
    </div>
  );
}
