// Temporary UI-kit preview. Replaced by the real router skeleton in stage 3.
import { useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Receipt, Scale, Users, Wallet, Search } from 'lucide-react'
import {
  AmountText,
  AvatarChip,
  AvatarStack,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Modal,
  PageHeader,
  Select,
  SkeletonCard,
  StatCard,
  Tabs,
  ToastProvider,
  useToast,
} from './components/ui'
import { staggerContainer } from './lib/motion'

const TABS = [
  { id: 'expenses', label: 'Expenses', icon: Receipt, count: 3 },
  { id: 'balances', label: 'Balances', icon: Scale },
  { id: 'simplify', label: 'Simplify', icon: Wallet },
]

function Preview() {
  const toast = useToast()
  const [tab, setTab] = useState('expenses')
  const [open, setOpen] = useState(false)

  return (
    <main className="app-backdrop min-h-dvh">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <PageHeader
          breadcrumb={[{ label: 'Home', to: '/' }, { label: 'UI kit' }]}
          title="SettleUp UI kit"
          subtitle="Shared components preview. The real pages arrive in stage 3."
          actions={
            <>
              <Button variant="secondary" icon={Users} onClick={() => toast.info('Heads up', { description: 'This is an info toast.' })}>
                Info toast
              </Button>
              <Button icon={Plus} onClick={() => setOpen(true)}>
                Open modal
              </Button>
            </>
          }
        />

        <motion.div variants={staggerContainer()} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Total spent" value={48250.5} icon={Wallet} trend="Across 12 expenses" />
          <StatCard label="Group size" value={5} money={false} icon={Users} tone="accent" trend="Members" />
          <StatCard label="Open balances" value={3} money={false} icon={Scale} tone="debt" trend="Need settling" />
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <Tabs tabs={TABS} value={tab} onChange={setTab} />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <AvatarStack names={['Asha', 'Rahul Mehta', 'Kiran', 'Zoya Khan', 'Dev', 'Meera']} />
              <AvatarChip name="Rahul Mehta" />
              <Badge tone="brand" dot>Settled</Badge>
              <Badge tone="debt" dot>Owes</Badge>
              <Badge tone="accent">EQUAL</Badge>
            </div>
            <div className="mt-6 flex flex-wrap gap-6">
              <AmountText value={1250} size="lg" animate />
              <AmountText value={-830.4} size="lg" />
              <AmountText value={0} size="lg" />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button onClick={() => toast.success('Expense added', { description: 'Dinner at Toit · ₹3,600' })}>Success</Button>
              <Button variant="danger" onClick={() => toast.error('Percentages must add up to 100')}>Error</Button>
              <Button variant="ghost">Ghost</Button>
              <Button loading>Saving</Button>
              <Button variant="secondary" iconOnly icon={Search} title="Search" />
            </div>
          </Card>
          <SkeletonCard rows={3} />
        </div>

        <div className="mt-6">
          <EmptyState
            illustration="expenses"
            title="No expenses yet"
            description="Add the first bill and SettleUp will work out who owes whom."
            action={<Button icon={Plus}>Add expense</Button>}
          />
        </div>

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          icon={Users}
          title="Create a group"
          description="Give it a name your friends will recognise."
          footer={
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={() => { setOpen(false); toast.success('Group created') }}>Create group</Button>
            </>
          }
        >
          <div className="flex flex-col gap-4">
            <Input label="Group name" placeholder="Goa trip" required />
            <Select label="Split type" options={['EQUAL', 'EXACT', 'PERCENT']} defaultValue="EQUAL" />
          </div>
        </Modal>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Preview />
      </ToastProvider>
    </BrowserRouter>
  )
}
