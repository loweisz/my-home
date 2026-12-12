import { useEffect, useRef, useState } from 'react';

export default function useDelayedAnimation(delay: number): boolean {
  const [showAnimation, setShowAnimation] = useState(false);
  const delayTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    delayTimeout.current = setTimeout(() => setShowAnimation(true), delay);
    return () => {
      if (delayTimeout.current) clearTimeout(delayTimeout.current);
    };
  }, [delay]);

  return showAnimation;
}
