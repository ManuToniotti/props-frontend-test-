import { Button, User } from '@heroui/react'
import { Plus, Wallet, Share2, Settings, History } from 'lucide-react'

type SidebarProps = {
  onGiveProps: () => void
}

export function Sidebar({ onGiveProps }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-dusk-200/50 bg-white/60 px-4 py-6 backdrop-blur-xl md:flex">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-white shadow-md">
          <span className="font-display text-lg font-bold">P</span>
        </div>
        <div className="flex flex-col">
          <span className="font-display text-base font-bold text-ink">Props.to</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        <Button
          variant="light"
          className="h-10 w-full justify-start gap-3 px-3 text-sm font-medium text-ink bg-moss-50/50"
          startContent={<Wallet className="text-moss-700" size={18} />}
        >
          My Wallet
        </Button>
        <Button
          variant="light"
          className="h-10 w-full justify-start gap-3 px-3 text-sm font-medium text-dusk-600 hover:text-ink hover:bg-white/50"
          startContent={<History className="text-dusk-400" size={18} />}
        >
          History
        </Button>
        <Button
          variant="light"
          className="h-10 w-full justify-start gap-3 px-3 text-sm font-medium text-dusk-600 hover:text-ink hover:bg-white/50"
          startContent={<Share2 className="text-dusk-400" size={18} />}
        >
          Connections
        </Button>
      </nav>

      <div className="space-y-4">
        <Button
          color="primary"
          className="w-full bg-ink py-2 text-sm font-medium text-white shadow-md shadow-ink/10 h-10"
          startContent={<Plus size={16} />}
          onPress={onGiveProps}
        >
          Give Props
        </Button>

        <div className="flex items-center justify-between px-2 py-2">
           <div className="flex items-center gap-2">
             <div className="h-7 w-7 rounded-full bg-gradient-to-br from-moss-200 to-dusk-200" />
             <div className="flex flex-col">
               <span className="text-xs font-semibold text-ink">Nia Chen</span>
               <span className="text-[10px] text-dusk-500">Free Tier</span>
             </div>
           </div>
           <Button isIconOnly variant="light" size="sm" className="h-7 w-7 text-dusk-400 min-w-0">
             <Settings size={14} />
           </Button>
        </div>
      </div>
    </aside>
  )
}
