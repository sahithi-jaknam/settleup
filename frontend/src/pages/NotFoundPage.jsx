import { ArrowLeft, Users } from 'lucide-react'
import { Button, EmptyState } from '../components/ui'
import PageContainer from '../components/layout/PageContainer'

export default function NotFoundPage() {
  return (
    <PageContainer size="narrow" className="py-16 sm:py-24">
      <p className="mb-2 text-center font-display text-sm font-bold uppercase tracking-widest text-brand-600">Error 404</p>
      <EmptyState
        illustration="notfound"
        bordered={false}
        titleAs="h1"
        title="This page went off the map"
        description="The page you are looking for does not exist or has moved. Let us get you back to splitting bills."
        action={
          <Button to="/" icon={ArrowLeft}>
            Back to home
          </Button>
        }
        secondaryAction={
          <Button to="/groups" variant="secondary" icon={Users}>
            Go to groups
          </Button>
        }
      />
    </PageContainer>
  )
}
