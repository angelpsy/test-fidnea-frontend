import { useState, useEffect, useRef } from 'react';

export function useDelayedSkeleton(isLoading: boolean, showDelay: number = 100, minDisplayTime: number = 300) {
  const [showSkeleton, setShowSkeleton] = useState(false);
  const loadingStartTime = useRef(Date.now());
  const skeletonTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isSkeletonVisible = useRef(false);

  useEffect(() => {
    if (isLoading) {
      loadingStartTime.current = Date.now();
      isSkeletonVisible.current = false;
      setShowSkeleton(false);
      
      skeletonTimeoutRef.current = setTimeout(() => {
        isSkeletonVisible.current = true;
        setShowSkeleton(true);
      }, showDelay);
    } else {
      if (skeletonTimeoutRef.current) clearTimeout(skeletonTimeoutRef.current);
      
      if (isSkeletonVisible.current) {
        const timeElapsed = Date.now() - loadingStartTime.current;
        const remainingTime = Math.max(0, minDisplayTime - timeElapsed);
        skeletonTimeoutRef.current = setTimeout(() => {
          isSkeletonVisible.current = false;
          setShowSkeleton(false);
        }, remainingTime);
      } else {
        setShowSkeleton(false);
      }
    }

    return () => {
      if (skeletonTimeoutRef.current) {
        clearTimeout(skeletonTimeoutRef.current);
      }
    };
  }, [isLoading, showDelay, minDisplayTime]);

  return showSkeleton;
}
