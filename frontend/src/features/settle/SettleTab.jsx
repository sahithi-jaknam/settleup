import { EmptyState } from '../../components/ui'

/** Record and list settlements. Placeholder until the settle-up feature is built. */
export default function SettleTab() {
  return (
    <EmptyState
      illustration="settled"
      title="All settled up"
      description="When someone pays a friend back, record it here and the balances update instantly."
    />
  )
}
