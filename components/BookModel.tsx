
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BookConfig } from '../types';

interface BookModelProps {
  config: BookConfig;
}

const BookModel: React.FC<BookModelProps> = ({ config }) => {
  const meshRef = useRef<THREE.Group>(null);

  // Load textures
  const textureLoader = useMemo(() => new THREE.TextureLoader(), []);
  
  const frontTexture = useMemo(() => config.frontCover ? textureLoader.load(config.frontCover) : null, [config.frontCover, textureLoader]);
  const spineTexture = useMemo(() => config.spine ? textureLoader.load(config.spine) : null, [config.spine, textureLoader]);
  const backTexture = useMemo(() => config.backCover ? textureLoader.load(config.backCover) : null, [config.backCover, textureLoader]);

  // Rotation logic
  useFrame((state, delta) => {
    if (config.autoRotate && meshRef.current) {
      meshRef.current.rotation.y += delta * config.rotationSpeed;
    }
  });

  // Material setup
  const materials = useMemo(() => {
    const pageColor = '#fdfbf0'; // Creamy paper color
    const coverColor = '#1a1a1a'; // Default dark cover
    
    const commonProps = {
      roughness: config.roughness,
      metalness: config.metalness,
    };

    // Create a simple page edge texture
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = pageColor;
      ctx.fillRect(0, 0, 64, 64);
      ctx.strokeStyle = '#e5e0c9';
      ctx.lineWidth = 1;
      for (let i = 0; i < 64; i += 4) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(64, i);
        ctx.stroke();
      }
    }
    const pageTexture = new THREE.CanvasTexture(canvas);
    pageTexture.wrapS = pageTexture.wrapT = THREE.RepeatWrapping;
    pageTexture.repeat.set(1, 10);

    return {
      pages: new THREE.MeshStandardMaterial({ map: pageTexture, ...commonProps }),
      front: new THREE.MeshStandardMaterial({ 
        map: frontTexture, 
        color: frontTexture ? '#ffffff' : coverColor,
        ...commonProps
      }),
      spine: new THREE.MeshStandardMaterial({ 
        map: spineTexture, 
        color: spineTexture ? '#ffffff' : coverColor,
        ...commonProps
      }),
      back: new THREE.MeshStandardMaterial({ 
        map: backTexture || frontTexture, 
        color: (backTexture || frontTexture) ? '#ffffff' : coverColor,
        ...commonProps
      }),
    };
  }, [frontTexture, spineTexture, backTexture, config.roughness, config.metalness]);

  // Dimensions
  const { width, height, thickness } = config;
  const isHardcover = config.bookType === 'hardcover';
  const coverThickness = 0.02;
  const overhang = isHardcover ? 0.05 : 0;
  
  // Page block dimensions (slightly smaller than cover if hardcover)
  const pageWidth = width;
  const pageHeight = height;
  const pageThickness = thickness;

  return (
    <group ref={meshRef}>
      {/* 1. Page Block (The inner part) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[pageWidth, pageHeight, pageThickness]} />
        <primitive object={materials.pages} attach="material" />
      </mesh>

      {/* 2. Front Cover */}
      <mesh position={[0, 0, pageThickness / 2 + coverThickness / 2]}>
        <boxGeometry args={[pageWidth + overhang, pageHeight + overhang, coverThickness]} />
        <primitive object={materials.front} attach="material" />
      </mesh>

      {/* 3. Back Cover */}
      <mesh position={[0, 0, -(pageThickness / 2 + coverThickness / 2)]}>
        <boxGeometry args={[pageWidth + overhang, pageHeight + overhang, coverThickness]} />
        <primitive object={materials.back} attach="material" />
      </mesh>

      {/* 4. Spine (Realistic Spine) */}
      <group position={[-(pageWidth / 2 + overhang / 2), 0, 0]}>
        {/* Main Spine Plate */}
        <mesh position={[-coverThickness / 2, 0, 0]}>
          <boxGeometry args={[coverThickness, pageHeight + overhang, pageThickness + coverThickness * 2]} />
          <primitive object={materials.spine} attach="material" />
        </mesh>
        
        {/* Subtle Rounded Edge for Spine (Optional but adds realism) */}
        <mesh position={[-coverThickness, 0, 0]}>
          <cylinderGeometry 
            args={[
              (pageThickness / 2 + coverThickness), 
              (pageThickness / 2 + coverThickness), 
              pageHeight + overhang, 
              32, 1, true, 
              Math.PI / 2, Math.PI
            ]} 
          />
          <primitive object={materials.spine} attach="material" />
        </mesh>
      </group>
    </group>
  );
};

export default BookModel;
