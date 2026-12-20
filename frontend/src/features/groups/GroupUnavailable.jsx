import { ArrowLeft, RefreshCw, Users } from 'lucide-react'
import { Button, EmptyState } from '../../components/ui'

/** Friendly full-page state for a missing group (404) or a failed load. */
export default function GroupUnavailable({ notFound, groupId, message, onRetry }) {
  if (notFound) {
    return (
      <EmptyState
        illustration="notfound"
        titleAs="h1"
        title="We could not find that group"
        description={`There is no group with id “${groupId}”. It may have been a mistyped link.`}
        action={
          <Button to="/groups" icon={ArrowLeft}>
            Back to your groups
          </Button>
        }
      />
    )
  }
  return (
    <EmptyState
      illustration="groups"
      titleAs="h1"
      title="This group did not load"
      description={message}
      action={
        <Button icon={RefreshCw} onClick={onRetry}>
          Try again
        </Button>
      }
      secondaryAction={
        <Button to="/groups" variant="ghost" icon={Users}>
          All groups
        </Button>
      }
    />
  )
}
