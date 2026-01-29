import { useState, useCallback, useRef, useEffect } from 'react';

interface TrackedImage {
  id: string;
  name: string;
  isTracking: boolean;
  confidence: number;
}

interface UseImageTrackingReturn {
  trackedImages: TrackedImage[];
  isScanning: boolean;
  startScanning: () => void;
  stopScanning: () => void;
  onImageDetected: (callback: (imageId: string) => void) => void;
}

/**
 * Hook for image tracking in AR
 * In a real implementation, this would use WebXR Image Tracking API
 * or a computer vision library like AR.js or MindAR
 */
export function useImageTracking(): UseImageTrackingReturn {
  const [trackedImages, setTrackedImages] = useState<TrackedImage[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const callbackRef = useRef<((imageId: string) => void) | null>(null);
  const simulationTimeoutRef = useRef<number | null>(null);

  const startScanning = useCallback(() => {
    setIsScanning(true);

    // Simulate image detection for demo purposes
    // In production, this would use actual image tracking
    simulationTimeoutRef.current = window.setTimeout(() => {
      const simulatedDetection: TrackedImage = {
        id: 'memory-1',
        name: 'Ảnh tuổi thơ',
        isTracking: true,
        confidence: 0.95,
      };

      setTrackedImages([simulatedDetection]);

      if (callbackRef.current) {
        callbackRef.current(simulatedDetection.id);
      }
    }, 2000);
  }, []);

  const stopScanning = useCallback(() => {
    setIsScanning(false);
    setTrackedImages([]);

    if (simulationTimeoutRef.current) {
      clearTimeout(simulationTimeoutRef.current);
      simulationTimeoutRef.current = null;
    }
  }, []);

  const onImageDetected = useCallback((callback: (imageId: string) => void) => {
    callbackRef.current = callback;
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (simulationTimeoutRef.current) {
        clearTimeout(simulationTimeoutRef.current);
      }
    };
  }, []);

  return {
    trackedImages,
    isScanning,
    startScanning,
    stopScanning,
    onImageDetected,
  };
}
