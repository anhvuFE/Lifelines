import { useState, useEffect, useCallback } from 'react';

type ARSessionStatus = 'idle' | 'requesting' | 'active' | 'unsupported' | 'denied';

interface UseARSessionReturn {
  status: ARSessionStatus;
  isSupported: boolean;
  error: string | null;
  requestSession: () => Promise<void>;
  endSession: () => void;
}

/**
 * Hook to manage WebXR AR session
 * Note: WebXR requires HTTPS in production (localhost is exempt)
 */
export function useARSession(): UseARSessionReturn {
  const [status, setStatus] = useState<ARSessionStatus>('idle');
  const [isSupported, setIsSupported] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check WebXR support
  useEffect(() => {
    const checkSupport = async () => {
      if (!navigator.xr) {
        setIsSupported(false);
        setStatus('unsupported');
        setError('WebXR không được hỗ trợ trên trình duyệt này');
        return;
      }

      try {
        const supported = await navigator.xr.isSessionSupported('immersive-ar');
        setIsSupported(supported);
        if (!supported) {
          setStatus('unsupported');
          setError('AR không được hỗ trợ trên thiết bị này');
        }
      } catch {
        setIsSupported(false);
        setStatus('unsupported');
        setError('Không thể kiểm tra hỗ trợ AR');
      }
    };

    checkSupport();
  }, []);

  const requestSession = useCallback(async () => {
    if (!isSupported || !navigator.xr) {
      return;
    }

    setStatus('requesting');
    setError(null);

    try {
      // Request AR session with required features
      const session = await navigator.xr.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test', 'dom-overlay'],
        domOverlay: { root: document.body },
      });

      session.addEventListener('end', () => {
        setStatus('idle');
      });

      setStatus('active');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'NotAllowedError') {
        setStatus('denied');
        setError('Quyền truy cập camera bị từ chối');
      } else {
        setStatus('idle');
        setError('Không thể khởi động AR session');
      }
    }
  }, [isSupported]);

  const endSession = useCallback(() => {
    setStatus('idle');
  }, []);

  return {
    status,
    isSupported,
    error,
    requestSession,
    endSession,
  };
}
