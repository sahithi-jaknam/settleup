import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, RefreshCw, Search, SearchX, Users, Wallet, X } from 'lucide-react'
import { Button, EmptyState, Input, PageHeader, useToast } from '../components/ui'
import PageContainer from '../components/layout/PageContainer'
import { getGroups } from '../api/groupsApi'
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
            <div className="relative w-full sm:max-w-xs">
              <Input
                icon={Search}
                type="search"
                placeholder="Search groups or members"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && query) {
                    e.preventDefault()
                    setQuery('')
                  }
                }}
                aria-label="Search groups or members"
                aria-describedby="group-search-status"
                inputClassName="pr-10 [&::-webkit-search-cancel-button]:hidden"
              />
              <AnimatePresence>
                {query && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    onClick={() => setQuery('')}
                    title="Clear search (Esc)"
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X size={16} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
            <p id="group-search-status" aria-live="polite" className="flex items-center gap-4 text-sm text-slate-500">
              {query ? (
                <span>
                  Showing <strong className="font-semibold text-slate-700">{filtered.length}</strong> of {pluralize(groups.length, 'group')}
                </span>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <Wallet size={16} className="text-brand-500" aria-hidden="true" />
                    {pluralize(groups.length, 'group')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users size={16} className="text-accent-500" aria-hidden="true" />
                    {pluralize(totalMembers, 'member')}
                  </span>
                </>
              )}
            </p>
          </div>

          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((group, i) => (
                <GroupCard key={group.id} group={group} index={i} highlight={query} />
              ))}
              {!query && <NewGroupTile key="new-group-tile" index={filtered.length} onClick={openModal} />}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>
            {filtered.length === 0 && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <EmptyState
                  compact
                  illustration={
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                      <SearchX size={28} aria-hidden="true" />
                    </div>
                  }
                  title={`No groups match “${query.trim()}”`}
                  description="Try another group or member name, or clear the search."
                  action={
                    <Button variant="secondary" icon={X} onClick={() => setQuery('')}>
                      Clear search
                    </Button>
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      <CreateGroupModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </PageContainer>
  )
}
