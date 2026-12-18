'use client';

import { cn } from '@/lib/utils';
import React, { useEffect, useRef } from 'react';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  intensity?: number;
}

const FLAT = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';

export function TiltCard({
  children,
  className,
  intensity = 15,
  style,
  ...props
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  // The tilt is written straight to the element instead of going through
  // React state: a re-render on every mouse move redraws the icons and
  // tooltips inside the card, which made them flicker while it moved.
  const setTilt = (transform: string) => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      if (cardRef.current) cardRef.current.style.transform = transform;
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((e.clientY - rect.top - centerY) / centerY) * -intensity;
    const rotateY = ((e.clientX - rect.left - centerX) / centerX) * intensity;

    setTilt(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
    );
  };

  const handleMouseLeave = () => setTilt(FLAT);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Flatten immediately when a link is clicked so the tilt doesn't fight the view transition.
    const handleClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a')) setTilt(FLAT);
    };

    card.addEventListener('click', handleClick, true);
    return () => {
      card.removeEventListener('click', handleClick, true);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={cn('transition-transform duration-300 ease-out', className)}
      // No preserve-3d: the card is one flat surface. With it, children that
      // animate (icons, hover overlays) became separate 3D layers and dropped
      // behind the card while it rotated.
      style={{ transform: FLAT, ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </div>
  );
}
