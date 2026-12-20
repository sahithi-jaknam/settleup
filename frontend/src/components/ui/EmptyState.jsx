import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { EASE_OUT } from '../../lib/motion'
import {
  BalanceIllustration,
  GroupsIllustration,
  NotFoundIllustration,
  ReceiptIllustration,
  SettledIllustration,
  SimplifyIllustration,
} from './Illustrations'

const ILLUSTRATIONS = {
  groups: GroupsIllustration,
  expenses: ReceiptIllustration,
  balances: BalanceIllustration,
  simplify: SimplifyIllustration,
  settled: SettledIllustration,
  notfound: NotFoundIllustration,
}

/**
 * Friendly empty state: illustration, title, text and a call to action.
 * `illustration`: groups | expenses | balances | simplify | settled | notfound, or a React node.
 * `action`: any node (usually a <Button>). `titleAs`: heading tag (default h3).
 */
export default function EmptyState({
  illustration = 'groups',
  title,
  titleAs: TitleTag = 'h3',
  description,
  action,
  secondaryAction,
  compact = false,
  bordered = true,
  className,
}) {
  const Art = typeof illustration === 'string' ? ILLUSTRATIONS[illustration] : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className={cn(
        'flex flex-col items-center justify-center text-center',
        bordered && 'rounded-2xl border border-dashed border-slate-300 bg-white/60',
        compact ? 'px-6 py-8' : 'px-6 py-12 sm:py-16',
        className,
      )}
    >
      <div className={cn('mb-5', compact ? 'w-32' : 'w-44 sm:w-52')}>
        {Art ? <Art className="h-auto w-full" /> : illustration}
      </div>
      {title && <TitleTag className="text-lg font-bold text-slate-900 sm:text-xl">{title}</TitleTag>}
      {description && <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">{description}</p>}
      {(action || secondaryAction) && (
        <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row">
          {action}
          {secondaryAction}
        </div>
      )}
    </motion.div>
  )
}
