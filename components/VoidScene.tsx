'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function VoidParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();
  
  const count = 3000;
  
  const [positions, velocities, sizes, opacities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    const opa = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Spiral distribution
      const angle = (i / count) * Math.PI * 20;
      const radius = Math.random() * 8 + 0.5;
      
      pos[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 2;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * 2;
      
      vel[i * 3] = (Math.random() - 0.5) * 0.002;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.002;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
      
      siz[i] = Math.random() * 3 + 0.5;
      opa[i] = Math.random() * 0.6 + 0.1;
    }
    return [pos, vel, siz, opa];
  }, []);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const geometry = meshRef.current.geometry;
    const posAttr = geometry.getAttribute('position');
    const posArray = posAttr.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const iy = i * 3 + 1;
      const iz = i * 3 + 2;
      
      // Gravitational pull toward center
      const dx = posArray[ix];
      const dy = posArray[iy];
      const dz = posArray[iz];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      
      // Spiral rotation
      const angle = Math.atan2(dz, dx);
      const newAngle = angle + 0.001 + (1 / (dist + 1)) * 0.005;
      const radius = dist + Math.sin(time * 0.5 + i) * 0.003;
      
      posArray[ix] = Math.cos(newAngle) * radius;
      posArray[iz] = Math.sin(newAngle) * radius;
      posArray[iy] += Math.sin(time * 0.3 + i * 0.01) * 0.003;
      
      // Mouse influence
      posArray[ix] += mouseRef.current.x * 0.002;
      posArray[iy] += mouseRef.current.y * 0.002;
    }
    
    posAttr.needsUpdate = true;
    meshRef.current.rotation.y = time * 0.02;
    meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
  });
  
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
          count={count}
        />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={`
          attribute float size;
          varying float vOpacity;
          void main() {
            vOpacity = size / 3.5;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = size * (200.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          varying float vOpacity;
          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float alpha = smoothstep(0.5, 0.0, dist) * vOpacity * 0.4;
            gl_FragColor = vec4(1.0, 1.0, 1.0, alpha);
          }
        `}
      />
    </points>
  );
}

function VoidRing() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.PI / 2 + Math.sin(time * 0.2) * 0.15;
    meshRef.current.rotation.z = time * 0.05;
    meshRef.current.scale.setScalar(1 + Math.sin(time * 0.5) * 0.05);
  });
  
  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[3.5, 0.015, 64, 200]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.15} />
    </mesh>
  );
}

function InnerGlow() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const material = meshRef.current.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = time;
  });
  
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.2, 64, 64]} />
      <shaderMaterial
        transparent
        side={THREE.BackSide}
        uniforms={{
          uTime: { value: 0 },
        }}
        vertexShader={`
          varying vec3 vNormal;
          varying vec3 vPosition;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vPosition = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec3 vNormal;
          varying vec3 vPosition;
          uniform float uTime;
          void main() {
            float intensity = pow(0.6 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
            float pulse = sin(uTime * 0.5) * 0.1 + 0.9;
            gl_FragColor = vec4(1.0, 1.0, 1.0, intensity * 0.08 * pulse);
          }
        `}
      />
    </mesh>
  );
}

export default function VoidScene() {
  return (
    <div className="webgl-container">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ 
          antialias: false, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        style={{ background: 'transparent' }}
      >
        <VoidParticles />
        <VoidRing />
        <InnerGlow />
      </Canvas>
    </div>
  );
}
