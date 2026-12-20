import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, RefreshCw, Search, SearchX, Users, Wallet } from 'lucide-react'
import { Button, EmptyState, Input, PageHeader, useToast } from '../components/ui'
import PageContainer from '../components/layout/PageContainer'
import { getGroups } from '../api/groupsApi'
import { staggerContainer } from '../lib/motion'
import GroupCard from '../features/groups/GroupCard'
import GroupCardSkeleton from '../features/groups/GroupCardSkeleton'
import NewGroupTile from '../features/groups/NewGroupTile'
import CreateGroupModal from '../features/groups/CreateGroupModal'
import { pluralize } from '../features/groups/groupUtils'

/** All groups as a grid of cards, with a "New group" modal. */
export default function GroupsPage() {
  const toast = useToast()
  const [groups, setGroups] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let active = true
    getGroups()
      .then((data) => {
        if (!active) return
        setGroups(data)
        setStatus('ready')
      })
      .catch((err) => {
        if (!active) return
        setErrorMessage(err.message)
        setStatus('error')
        toast.error('Could not load groups', { description: err.message })
      })
    return () => {
      active = false
    }
  }, [reloadKey, toast])

  const retry = () => {
    setStatus('loading')
    setReloadKey((k) => k + 1)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return groups
    return groups.filter(
      (g) => g.name.toLowerCase().includes(q) || g.members.some((m) => m.name.toLowerCase().includes(q)),
    )
  }, [groups, query])

  const totalMembers = groups.reduce((sum, g) => sum + g.memberCount, 0)
  const openModal = () => setModalOpen(true)

  let subtitle = 'Trips, flatmates, dinners: every shared wallet in one place.'
  if (status === 'ready' && groups.length > 0) {
    subtitle = `${pluralize(groups.length, 'group')} · ${pluralize(totalMembers, 'member')} splitting costs`
  }

  return (
    <PageContainer>
      <PageHeader
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Groups' }]}
        title="Your groups"
        subtitle={subtitle}
        actions={
          <Button icon={Plus} onClick={openModal}>
            New group
          </Button>
        }
      />

      {status === 'loading' && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading groups">
          {Array.from({ length: 6 }, (_, i) => (
            <GroupCardSkeleton key={i} />
          ))}
        </div>
      )}

      {status === 'error' && (
        <EmptyState
          illustration="notfound"
          title="We could not load your groups"
          description={errorMessage}
          action={
            <Button icon={RefreshCw} onClick={retry}>
              Try again
            </Button>
          }
        />
      )}

      {status === 'ready' && groups.length === 0 && (
        <EmptyState
          illustration="groups"
          title="No groups yet"
          description="Create a group for your next trip or your flat, add everyone by name, and start splitting bills in seconds."
          action={
            <Button icon={Plus} size="lg" onClick={openModal}>
              Create your first group
            </Button>
          }
        />
      )}

      {status === 'ready' && groups.length > 0 && (
        <>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Input
              icon={Search}
              type="search"
              placeholder="Search groups or members"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search groups or members"
              className="w-full sm:max-w-xs"
            />
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Wallet size={16} className="text-brand-500" aria-hidden="true" />
                {pluralize(groups.length, 'group')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users size={16} className="text-accent-500" aria-hidden="true" />
                {pluralize(totalMembers, 'member')}
              </span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              compact
              illustration={
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <SearchX size={28} aria-hidden="true" />
                </div>
              }
              title={`No groups match “${query.trim()}”`}
              description="Try another name, or clear the search."
              action={
                <Button variant="secondary" onClick={() => setQuery('')}>
                  Clear search
                </Button>
              }
            />
          ) : (
            <motion.div
              key={query ? 'filtered' : 'all'}
              variants={staggerContainer(0.06)}
              initial="hidden"
              animate="show"
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
              {!query && <NewGroupTile onClick={openModal} />}
            </motion.div>
          )}
        </>
      )}

      <CreateGroupModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </PageContainer>
  )
}
