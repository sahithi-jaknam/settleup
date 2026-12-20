import { Eye, Plus } from 'lucide-react'
import { Button, EmptyState, PageHeader, useToast } from '../components/ui'
import PageContainer from '../components/layout/PageContainer'

/** Groups list. Placeholder until the groups feature is built. */
export default function GroupsPage() {
  const toast = useToast()

  return (
    <PageContainer>
      <PageHeader
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Groups' }]}
        title="Your groups"
        subtitle="Trips, flatmates, dinners: every shared wallet in one place."
        actions={
          <Button icon={Plus} onClick={() => toast.info('Group creation is coming next', { description: 'This page is ready for the groups feature.' })}>
            New group
          </Button>
        }
      />
      <EmptyState
        illustration="groups"
        title="No groups yet"
        description="Create a group for your next trip or your flat, add everyone by name, and start splitting bills."
        action={
          <Button icon={Plus} onClick={() => toast.info('Group creation is coming next')}>
            Create your first group
          </Button>
        }
        secondaryAction={
          <Button to="/groups/1" variant="ghost" icon={Eye}>
            Preview a group page
          </Button>
        }
      />
    </PageContainer>
  )
}
