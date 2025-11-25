import { Button } from '@heroui/react'
import { Wallet, History, Share2, Plus } from 'lucide-react'

type BottomNavProps = {
  onGiveProps: () => void
}

export function BottomNav({ onGiveProps }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-dusk-200/50 bg-white/90 pb-safe pt-2 backdrop-blur-xl md:hidden">
      <Button isIconOnly variant="light" className="h-10 w-10 text-moss-700">
        <Wallet size={20} />
      </Button>
      <Button isIconOnly variant="light" className="h-10 w-10 text-dusk-400">
        <History size={20} />
      </Button>
      <div className="relative -top-6">
        <Button
          isIconOnly
          color="primary"
          className="h-12 w-12 rounded-full bg-ink text-white shadow-lg shadow-ink/20"
          onPress={onGiveProps}
        >
          <Plus size={24} />
        </Button>
      </div>
      <Button isIconOnly variant="light" className="h-10 w-10 text-dusk-400">
        <Share2 size={20} />
      </Button>
    </div>
  )
}
