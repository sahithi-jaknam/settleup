import { useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button, EmptyState, PageHeader } from '../components/ui'
import PageContainer from '../components/layout/PageContainer'

/** Add-expense form. Placeholder until the expenses feature is built. */
export default function AddExpensePage() {
  const { groupId } = useParams()

  return (
    <PageContainer size="narrow">
      <PageHeader
        breadcrumb={[
          { label: 'Groups', to: '/groups' },
          { label: `Group #${groupId}`, to: `/groups/${groupId}` },
          { label: 'New expense' },
        ]}
        title="Add an expense"
        subtitle="Who paid, how much, and how to split it: equally, by exact amounts or by percentage."
        actions={
          <Button to={`/groups/${groupId}`} variant="ghost" icon={ArrowLeft}>
            Back to group
          </Button>
        }
      />
      <EmptyState
        illustration="expenses"
        title="The expense form lands here"
        description="This page is wired up and ready. Once the expenses feature is built you will add bills and pick a split mode right here."
        action={
          <Button to={`/groups/${groupId}`} variant="secondary" icon={ArrowLeft}>
            Back to group
          </Button>
        }
      />
    </PageContainer>
  )
}
