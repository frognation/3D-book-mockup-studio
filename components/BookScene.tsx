
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float } from '@react-three/drei';
import BookModel from './BookModel';
import { BookConfig } from '../types';

interface BookSceneProps {
  config: BookConfig;
}

const BookScene: React.FC<BookSceneProps> = ({ config }) => {
  return (
    <div className="w-full h-full bg-black">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
        
        {/* Dynamic Lighting */}
        <ambientLight intensity={config.ambientIntensity} />
        
        {/* Main Key Light */}
        <directionalLight
          position={[5, 5, 5]}
          intensity={config.lightIntensity * 2}
          color={config.lightColor}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />

        {/* Fill Light */}
        <pointLight 
          position={[-5, 2, -5]} 
          intensity={config.lightIntensity * 0.5} 
          color={config.lightColor}
        />

        {/* Rim Light */}
        <spotLight
          position={[0, 10, 0]}
          angle={0.3}
          penumbra={1}
          intensity={config.lightIntensity}
          color="#ffffff"
        />

        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <BookModel config={config} />
          </Float>
          
          <Environment preset="studio" environmentIntensity={0.4} />
          
          <ContactShadows 
            position={[0, -1.5, 0]} 
            opacity={0.6} 
            scale={10} 
            blur={2} 
            far={4} 
          />
        </Suspense>

        <OrbitControls 
          enablePan={false}
          minDistance={2}
          maxDistance={10}
          makeDefault
        />
      </Canvas>
    </div>
  );
};

export default BookScene;
