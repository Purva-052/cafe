import React from 'react';

type Grade = 'cold' | 'warm' | 'hot' | 'night';
type Wipe = 'up' | 'down' | 'left' | 'right' | 'none';

interface PlateProps {
  /** Base name in /images, without size suffix. */
  name: string;
  alt: string;
  /** CSS aspect-ratio. Source material is square, so crops are honest. */
  ratio?: string;
  grade?: Grade;
  wipe?: Wipe;
  sizes?: string;
  priority?: boolean;
  className?: string;
  objectPosition?: string;
  grain?: boolean;
  children?: React.ReactNode;
}

/**
 * A photograph, presented as a survey specimen: hard edges, graded to the
 * ground it sits on, opened with a wipe. Deliberately no border radius,
 * no shadow and no hover zoom anywhere in the system.
 */
export const Plate: React.FC<PlateProps> = ({
  name,
  alt,
  ratio,
  grade = 'cold',
  wipe = 'down',
  sizes = '(max-width: 768px) 92vw, 45vw',
  priority = false,
  className = '',
  objectPosition,
  grain = true,
  children,
}) => (
  <figure
    className={`plate plate-${grade} ${grain ? 'grain' : ''} ${className}`}
    style={ratio ? { aspectRatio: ratio } : undefined}
    {...(wipe !== 'none' ? { 'data-wipe': wipe } : {})}
  >
    <img
      src={`/images/${name}-1024.jpg`}
      srcSet={`/images/${name}-512.jpg 512w, /images/${name}-1024.jpg 1024w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchPriority: 'high' as const } : {})}
      style={objectPosition ? { objectPosition } : undefined}
      width={1024}
      height={1024}
    />
    {children}
  </figure>
);
