import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowLeft, UserPlus } from 'lucide-react'
import { Button, EmptyState, PageHeader, useToast } from '../components/ui'
import PageContainer from '../components/layout/PageContainer'
import { getGroup } from '../api/groupsApi'
import GroupUnavailable from '../features/groups/GroupUnavailable'
import AddExpenseForm from '../features/expenses/AddExpenseForm'
import AddExpenseSkeleton from '../features/expenses/AddExpenseSkeleton'

/** /groups/:groupId/expenses/new: loads the group, then shows the add-expense form. */
export default function AddExpensePage() {
  const { groupId } = useParams()
  const toast = useToast()
  const [group, setGroup] = useState(null)
  const [status, setStatus] = useState('loading') // loading | ready | notfound | error
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let alive = true
    getGroup(groupId)
      .then((data) => {
        if (!alive) return
        setGroup(data)
        setStatus('ready')
      })
      .catch((err) => {
        if (!alive) return
        if (err.status === 404 || err.status === 400) {
          setStatus('notfound')
        } else {
          setErrorMessage(err.message)
          setStatus('error')
          toast.error('Could not load the group', { description: err.message })
        }
      })
    return () => {
      alive = false
    }
  }, [groupId, reloadKey, toast])

  const retry = () => {
    setStatus('loading')
    setReloadKey((k) => k + 1)
  }

  if (status === 'notfound' || status === 'error') {
    return (
      <PageContainer>
        <GroupUnavailable notFound={status === 'notfound'} groupId={groupId} message={errorMessage} onRetry={retry} />
      </PageContainer>
    )
  }

  if (status === 'loading') {
    return (
      <PageContainer>
        <AddExpenseSkeleton />
      </PageContainer>
    )
  }

  const backTo = `/groups/${group.id}?tab=expenses`

  return (
    <PageContainer>
      <PageHeader
        breadcrumb={[
          { label: 'Groups', to: '/groups' },
          { label: group.name, to: backTo },
          { label: 'New expense' },
        ]}
        eyebrow={group.name}
        title="Add an expense"
        subtitle="Who paid, how much, and how to split it: equally, by exact amounts or by percentage."
        actions={
          <Button to={backTo} variant="ghost" icon={ArrowLeft}>
            Back to group
          </Button>
        }
      />

      {group.members.length === 0 ? (
        <EmptyState
          illustration="groups"
          title="Add members first"
          description={`${group.name} has no members yet. Add the people who share costs, then come back to split a bill.`}
          action={
            <Button to={`/groups/${group.id}`} icon={UserPlus}>
              Add members
            </Button>
          }
        />
      ) : (
        <AddExpenseForm group={group} />
      )}
    </PageContainer>
  )
}
