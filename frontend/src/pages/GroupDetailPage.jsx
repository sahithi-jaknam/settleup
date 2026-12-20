import { useCallback, useEffect, useRef, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { HandCoins, Plus, Receipt, Scale, UserPlus, Users, Wallet, Zap } from 'lucide-react'
import { Button, PageHeader, StatCard, Tabs, useToast } from '../components/ui'
import PageContainer from '../components/layout/PageContainer'
import ExpensesTab from '../features/expenses/ExpensesTab'
import BalancesTab from '../features/balances/BalancesTab'
import SimplifyTab from '../features/simplify/SimplifyTab'
import SettleTab from '../features/settle/SettleTab'
import { getGroup } from '../api/groupsApi'
import { getExpenses } from '../api/expensesApi'
import { getBalances } from '../api/balancesApi'
import { moneySign, toNumber } from '../lib/money'
import GroupHeaderCard from '../features/groups/GroupHeaderCard'
import GroupDetailSkeleton from '../features/groups/GroupDetailSkeleton'
import GroupUnavailable from '../features/groups/GroupUnavailable'
import MembersCard from '../features/groups/MembersCard'
import { staggerContainer } from '../lib/motion'

const TABS = [
  { id: 'expenses', label: 'Expenses', icon: Receipt, component: ExpensesTab },
  { id: 'balances', label: 'Balances', icon: Scale, component: BalancesTab },
  { id: 'simplify', label: 'Simplify', icon: Zap, component: SimplifyTab },
  { id: 'settle', label: 'Settle Up', icon: HandCoins, component: SettleTab },
]

/** Group detail: header card, stats, members and tabs. Each tab lives in src/features/<name>/. */
export default function GroupDetailPage() {
  const { groupId } = useParams()
  const [params, setParams] = useSearchParams()
  const toast = useToast()
  const active = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'expenses'
  const ActiveTab = TABS.find((t) => t.id === active).component

  // ---- Group data
  const [group, setGroup] = useState(null)
  const [status, setStatus] = useState('loading') // loading | ready | notfound | error
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const memberInputRef = useRef(null)

  // ---- Stats + shared refresh for the tabs
  const [refreshKey, setRefreshKey] = useState(0)
  const [stats, setStats] = useState({ total: 0, expenseCount: 0, open: 0, loaded: false })

  useEffect(() => {
    let alive = true
    Promise.all([getExpenses(groupId), getBalances(groupId)])
      .then(([expenses, balances]) => {
        if (!alive) return
        setStats({
          total: expenses.reduce((s, e) => s + toNumber(e.amount), 0),
          expenseCount: expenses.length,
          open: balances.filter((b) => moneySign(b.net) !== 0).length,
          loaded: true,
        })
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [groupId, refreshKey])

  const onDataChanged = useCallback(() => setRefreshKey((k) => k + 1), [])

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
        // 404 = no such group; 400 = an id that is not a number. Both mean "not found" to a person.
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

  const onMemberAdded = (member) =>
    setGroup((g) => ({ ...g, members: [...g.members, member], memberCount: g.memberCount + 1 }))

  const focusAddMember = () => {
    document.getElementById('members')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setTimeout(() => memberInputRef.current?.focus({ preventScroll: true }), 300)
  }

  const setTab = (id) => setParams(id === 'expenses' ? {} : { tab: id }, { replace: true })

  if (status === 'notfound' || status === 'error') {
    return (
      <PageContainer>
        <GroupUnavailable notFound={status === 'notfound'} groupId={groupId} message={errorMessage} onRetry={retry} />
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      {status === 'loading' || !group ? (
        <GroupDetailSkeleton />
      ) : (
        <>
          <PageHeader
            breadcrumb={[
              { label: 'Home', to: '/' },
              { label: 'Groups', to: '/groups' },
              { label: group.name },
            ]}
            title={group.name}
            subtitle="Expenses, live balances and the fastest way to settle up."
            actions={
              <>
                <Button variant="secondary" icon={UserPlus} title="Add a member" onClick={focusAddMember}>
                  Add member
                </Button>
                <Button to={`/groups/${groupId}/expenses/new`} icon={Plus}>
                  Add expense
                </Button>
              </>
            }
          />

          <GroupHeaderCard group={group} />

          {/* Stats */}
          <motion.div variants={staggerContainer(0.08)} initial="hidden" animate="show" className="mb-6 grid gap-4 sm:grid-cols-3">
            <StatCard
              label="Total spent"
              value={stats.total}
              icon={Wallet}
              tone="brand"
              trend={`Across ${stats.expenseCount} ${stats.expenseCount === 1 ? 'expense' : 'expenses'}`}
            />
            <StatCard
              label="Your group size"
              value={group.memberCount}
              money={false}
              icon={Users}
              tone="accent"
              trend={group.memberCount > 0 ? `${group.memberCount === 1 ? '1 person' : `${group.memberCount} people`} splitting costs` : 'Add members to start'}
            />
            <StatCard
              label="Open balances"
              value={stats.loaded && stats.open === 0 ? 'All settled' : stats.open}
              money={false}
              format={stats.loaded && stats.open === 0 ? () => 'All settled' : undefined}
              icon={Scale}
              tone={stats.open > 0 ? 'debt' : 'neutral'}
              trend={stats.open > 0 ? `${stats.open === 1 ? 'Member' : 'Members'} not yet settled` : 'Nobody owes anything'}
            />
          </motion.div>

          <MembersCard group={group} onMemberAdded={onMemberAdded} inputRef={memberInputRef} />
        </>
      )}

      {/* Tabs */}
      <Tabs tabs={TABS} value={active} onChange={setTab} idPrefix="group-tabs" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          role="tabpanel"
          id={`group-tabs-panel-${active}`}
          aria-labelledby={`group-tabs-tab-${active}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
          className="pt-6"
        >
          <ActiveTab groupId={groupId} group={group} refreshKey={refreshKey} onDataChanged={onDataChanged} />
        </motion.div>
      </AnimatePresence>
    </PageContainer>
  )
}
