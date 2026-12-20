import { EmptyState } from '../../components/ui'

/** Simplified debts (fewest payments). Placeholder until the simplify feature is built. */
export default function SimplifyTab() {
  return (
    <EmptyState
      illustration="simplify"
      title="Nothing to simplify yet"
      description="Once there are debts in the group, SettleUp will collapse them into the fewest possible payments."
    />
  )
}
