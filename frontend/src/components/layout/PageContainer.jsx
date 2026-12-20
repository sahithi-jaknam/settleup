import { cn } from '../../lib/cn'

/** Standard width and padding for app pages. */
export default function PageContainer({ className, children, size = 'default' }) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8',
        size === 'narrow' ? 'max-w-3xl' : 'max-w-6xl',
        className,
      )}
    >
      {children}
    </div>
  )
}
