import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import type { Mesh } from 'three';

interface ImageMarkerProps {
  position?: [number, number, number];
  isDetected: boolean;
  onTap?: () => void;
  label?: string;
}

/**
 * 3D marker that appears when an image is detected
 * Shows a visual indicator with optional label
 */
export const ImageMarker: React.FC<ImageMarkerProps> = ({
  position = [0, 0, 0],
  isDetected,
  onTap,
  label,
}) => {
  const meshRef = useRef<Mesh>(null);

  // Animate the marker
  useFrame((_state, delta) => {
    if (meshRef.current && isDetected) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  if (!isDetected) return null;

  return (
    <group position={position}>
      {/* Marker ring */}
      <mesh ref={meshRef} onClick={onTap}>
        <torusGeometry args={[0.5, 0.05, 16, 100]} />
        <meshStandardMaterial color="#8B7355" />
      </mesh>

      {/* Pulsing indicator */}
      <mesh>
        <circleGeometry args={[0.3, 32]} />
        <meshStandardMaterial color="#8B7355" transparent opacity={0.3} />
      </mesh>

      {/* Label */}
      {label && (
        <Html position={[0, 0.8, 0]} center>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-2 bg-warm-gray-900/80 text-beige-100 rounded-full text-sm whitespace-nowrap backdrop-blur-sm"
          >
            {label}
          </motion.div>
        </Html>
      )}
    </group>
  );
};
