import { Plus } from 'lucide-react'
import { Button, EmptyState } from '../../components/ui'

/** Expenses list for a group. Placeholder until the expenses feature is built. */
export default function ExpensesTab({ groupId }) {
  return (
    <EmptyState
      illustration="expenses"
      title="No expenses yet"
      description="Add the first bill and SettleUp will instantly work out who owes whom."
      action={
        <Button to={`/groups/${groupId}/expenses/new`} icon={Plus}>
          Add expense
        </Button>
      }
    />
  )
}
