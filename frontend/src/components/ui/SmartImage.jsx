import { useState } from 'react'
import { cn } from '../../lib/cn'

const FALLBACKS = {
  brand: 'linear-gradient(135deg, #34D399 0%, #059669 55%, #0B1220 100%)',
  accent: 'linear-gradient(135deg, #A5B4FC 0%, #6366F1 55%, #111A2E 100%)',
  navy: 'linear-gradient(135deg, #243152 0%, #111A2E 50%, #0B1220 100%)',
}

/**
 * Lazy-loaded photo that fades in once loaded and shows a branded gradient
 * while loading or if the image fails (e.g. offline).
 */
export default function SmartImage({ src, alt = '', className, imgClassName, fallback = 'navy', eager = false, children }) {
  const [status, setStatus] = useState('loading')

  return (
    <div
      className={cn(!/\b(absolute|fixed|sticky)\b/.test(className ?? '') && 'relative', 'overflow-hidden', className)}
      style={{ backgroundImage: FALLBACKS[fallback] ?? fallback }}
    >
      {status !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-700',
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      )}
      {children}
    </div>
  )
}
