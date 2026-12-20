import { useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { HandCoins, Plus, Receipt, Scale, UserPlus, Users, Wallet, Zap } from 'lucide-react'
import { AvatarStack, Badge, Button, Card, PageHeader, StatCard, Tabs, useToast } from '../components/ui'
import PageContainer from '../components/layout/PageContainer'
import ExpensesTab from '../features/expenses/ExpensesTab'
import BalancesTab from '../features/balances/BalancesTab'
import SimplifyTab from '../features/simplify/SimplifyTab'
import SettleTab from '../features/settle/SettleTab'
import { staggerContainer } from '../lib/motion'

const TABS = [
  { id: 'expenses', label: 'Expenses', icon: Receipt, component: ExpensesTab },
  { id: 'balances', label: 'Balances', icon: Scale, component: BalancesTab },
  { id: 'simplify', label: 'Simplify', icon: Zap, component: SimplifyTab },
  { id: 'settle', label: 'Settle Up', icon: HandCoins, component: SettleTab },
]

/** Group detail shell: header card, stats and tabs. Each tab lives in src/features/<name>/. */
export default function GroupDetailPage() {
  const { groupId } = useParams()
  const [params, setParams] = useSearchParams()
  const toast = useToast()
  const active = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'expenses'
  const ActiveTab = TABS.find((t) => t.id === active).component

  // Placeholders until the groups feature loads real data.
  const groupName = `Group #${groupId}`
  const memberNames = []

  const setTab = (id) => setParams(id === 'expenses' ? {} : { tab: id }, { replace: true })

  return (
    <PageContainer>
      <PageHeader
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Groups', to: '/groups' },
          { label: groupName },
        ]}
        title={groupName}
        subtitle="Expenses, live balances and the fastest way to settle up."
        actions={
          <>
            <Button
              variant="secondary"
              icon={UserPlus}
              title="Add a member"
              onClick={() => toast.info('Adding members is coming next')}
            >
              Add member
            </Button>
            <Button to={`/groups/${groupId}/expenses/new`} icon={Plus}>
              Add expense
            </Button>
          </>
        }
      />

      {/* Header card */}
      <Card animate className="relative mb-6 overflow-hidden">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-brand-200/60 to-accent-200/60 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
              <Users size={24} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-xl font-bold text-slate-900">{groupName}</h2>
                <Badge tone="brand" dot size="xs">
                  Active
                </Badge>
              </div>
              <p className="mt-0.5 text-sm text-slate-500">
                {memberNames.length > 0 ? `${memberNames.length} members` : 'No members yet. Add people to start splitting.'}
              </p>
            </div>
          </div>
          {memberNames.length > 0 ? (
            <AvatarStack names={memberNames} max={5} size="md" />
          ) : (
            <div className="flex items-center -space-x-2" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-10 w-10 rounded-full border-2 border-dashed border-slate-300 bg-slate-50 ring-2 ring-white" />
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Stats */}
      <motion.div variants={staggerContainer(0.08)} initial="hidden" animate="show" className="mb-8 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total spent" value={0} icon={Wallet} tone="brand" trend="Across all expenses" />
        <StatCard label="Your group size" value={memberNames.length} money={false} icon={Users} tone="accent" trend="Members in this group" />
        <StatCard label="Open balances" value={0} money={false} icon={Scale} tone="neutral" trend="Members not yet settled" />
      </motion.div>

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
          <ActiveTab groupId={groupId} />
        </motion.div>
      </AnimatePresence>
    </PageContainer>
  )
}
