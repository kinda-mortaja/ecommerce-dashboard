import { useState, useEffect, useRef } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function LazyImage({ src, alt, className, style }: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '150px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
        backgroundColor: 'var(--bg)',
        ...style,
      }}
    >
      {/* Skeleton shown while loading */}
      {!loaded && <div className="img-skeleton" />}

      {/* Actual image — only rendered when in viewport */}
      {inView && (
        <img
          src={src}
          alt={alt}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.35s ease',
            display: 'block',
          }}
          onLoad={() => setLoaded(true)}
          onError={(e) => {
            // Fallback image on error
            (e.target as HTMLImageElement).src =
              `https://placehold.co/300x300/6366f1/ffffff?text=${encodeURIComponent(alt.slice(0, 2))}`;
            setLoaded(true);
          }}
        />
      )}
    </div>
  );
}
