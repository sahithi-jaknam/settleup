import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { cn } from '../../lib/cn'
import { EASE_OUT } from '../../lib/motion'

/**
 * Page title block.
 * `breadcrumb`: [{label, to?}]; the last item is the current page.
 * `actions`: buttons shown on the right (stacked below on phones).
 */
export default function PageHeader({ title, subtitle, breadcrumb, actions, eyebrow, className }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      className={cn('mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}
    >
      <div className="min-w-0">
        {breadcrumb?.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
              {breadcrumb.map((item, i) => {
                const last = i === breadcrumb.length - 1
                return (
                  <Fragment key={`${item.label}-${i}`}>
                    <li>
                      {item.to && !last ? (
                        <Link to={item.to} className="rounded transition-colors hover:text-brand-600">
                          {item.label}
                        </Link>
                      ) : (
                        <span aria-current={last ? 'page' : undefined} className={cn(last && 'font-medium text-slate-700')}>
                          {item.label}
                        </span>
                      )}
                    </li>
                    {!last && (
                      <li aria-hidden="true">
                        <ChevronRight size={14} className="text-slate-400" />
                      </li>
                    )}
                  </Fragment>
                )
              })}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>}
        <h1 className="truncate text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1.5 max-w-2xl text-sm text-slate-500 sm:text-base">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </motion.header>
  )
}
