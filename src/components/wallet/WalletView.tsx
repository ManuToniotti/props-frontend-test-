import { Button, Card, CardBody, Chip, Tab, Tabs } from '@heroui/react'
import { ArrowRight, Globe2, Plus, Share2, Shield, Wallet } from 'lucide-react'
import { useState } from 'react'
import type { PropFeedback, ValueTag } from '../../types'
import { PropCard } from '../feed/PropCard'

type WalletViewProps = {
  items: PropFeedback[]
  values: ValueTag[]
  onGiveProps: () => void
}

export function WalletView({ items, values, onGiveProps }: WalletViewProps) {
  const [activeTab, setActiveTab] = useState('collected')
  const valueMap = new Map(values.map((value) => [value.id, value]))

  // Filter for public/profile showcase vs private vault
  const showcaseItems = items.filter(i => i.visibility === 'public')
  const vaultItems = items.filter(i => i.visibility === 'private')

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header Section: The "Wallet" Identity */}
      <div className="flex flex-col items-center text-center space-y-4 py-8">
        <div className="relative">
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-moss-200 to-dusk-200 opacity-50 blur-xl" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-xl ring-4 ring-white">
            <span className="font-display text-4xl font-bold text-ink">NC</span>
          </div>
          <div className="absolute -bottom-2 -right-2 rounded-full bg-moss-600 p-1.5 text-white shadow-lg">
            <Shield className="h-4 w-4" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold text-ink">Nia Chen</h1>
          <p className="text-lg text-dusk-600 max-w-lg mx-auto leading-relaxed">
            Design systems lead @ Atelier. crafting humane tools.
            <br />
            <span className="text-sm text-dusk-400">Collecting props since 2023</span>
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button 
            className="bg-ink text-white font-medium shadow-lg shadow-ink/20"
            startContent={<Share2 size={16} />}
          >
            Share Profile
          </Button>
          <Button 
            variant="flat" 
            className="bg-white text-ink border border-dusk-200"
            startContent={<Plus size={16} />}
            onPress={onGiveProps}
          >
            Add Props
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid gap-8">
        {/* Navigation Tabs - Centered and Minimal */}
        <div className="flex justify-center border-b border-dusk-200/50 pb-1">
          <Tabs 
            aria-label="Wallet sections" 
            selectedKey={activeTab}
            onSelectionChange={(key) => setActiveTab(key as string)}
            variant="underlined"
            classNames={{
              cursor: "w-full bg-ink h-[2px]",
              tab: "h-12 px-8",
              tabContent: "text-lg font-display text-dusk-500 group-data-[selected=true]:text-ink font-medium"
            }}
          >
            <Tab key="collected" title="Showcase" />
            <Tab key="vault" title="Vault" />
          </Tabs>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeTab === 'collected' ? (
            showcaseItems.map((item) => (
              <PropCard key={item.id} item={item} value={valueMap.get(item.valueId)!} />
            ))
          ) : (
             vaultItems.length > 0 ? (
               vaultItems.map((item) => (
                <PropCard key={item.id} item={item} value={valueMap.get(item.valueId)!} />
              ))
             ) : (
               <div className="col-span-full flex flex-col items-center justify-center py-20 text-center text-dusk-400">
                 <Wallet className="h-12 w-12 mb-4 opacity-50" />
                 <p className="text-lg font-medium">Your vault is empty</p>
                 <p className="text-sm">Private feedback you receive will appear here.</p>
               </div>
             )
          )}
        </div>
      </div>
    </div>
  )
}

