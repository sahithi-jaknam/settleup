import { Receipt } from 'lucide-react'
import { Button, EmptyState } from '../../components/ui'

/** Per-member balances. Placeholder until the balances feature is built. */
export default function BalancesTab({ groupId }) {
  return (
    <EmptyState
      illustration="balances"
      title="Everyone is even, for now"
      description="Balances are calculated live from expenses and settlements. Add an expense to see who is up and who is down."
      action={
        <Button to={`/groups/${groupId}/expenses/new`} variant="secondary" icon={Receipt}>
          Add an expense
        </Button>
      }
    />
  )
}
