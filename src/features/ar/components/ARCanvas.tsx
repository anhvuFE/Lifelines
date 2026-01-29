import { Suspense, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { cn } from '@/utils/cn';

interface ARCanvasProps {
  children: ReactNode;
  className?: string;
}

/**
 * AR Canvas wrapper using React Three Fiber
 * Provides the 3D rendering context for AR experiences
 */
export const ARCanvas: React.FC<ARCanvasProps> = ({ children, className }) => {
  return (
    <div className={cn('absolute inset-0', className)}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />

          {children}
        </Suspense>
      </Canvas>
    </div>
  );
};
