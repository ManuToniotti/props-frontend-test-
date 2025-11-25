import { Avatar, Card, CardBody, CardFooter, CardHeader, Chip } from '@heroui/react'
import { Quote } from 'lucide-react'
import type { ComponentType } from 'react'
import type { PropFeedback, ValueTag } from '../../types'

type PropCardProps = {
  item: PropFeedback
  value: ValueTag
}

export function PropCard({ item, value }: PropCardProps) {
  return (
    <Card className="group relative overflow-visible border border-dusk-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-card">
      {/* Decorative "Certificate" Accent */}
      <div 
        className="absolute left-0 top-0 h-full w-1" 
        style={{ backgroundColor: value.color }} 
      />

      <div className="mb-6 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar
            src={`https://ui-avatars.com/api/?name=${item.sender}&background=random`}
            className="h-10 w-10 ring-2 ring-white"
          />
          <div>
            <p className="font-display font-bold text-ink">{item.sender}</p>
            <p className="text-xs text-dusk-500">{item.org ?? 'Verified Peer'}</p>
          </div>
        </div>
        <Chip 
          variant="flat" 
          className="bg-moss-50 text-xs font-bold uppercase tracking-wider text-moss-800"
        >
          {value.label}
        </Chip>
      </div>

      <div className="relative">
        <Quote className="absolute -left-2 -top-2 h-8 w-8 rotate-180 text-dusk-100 opacity-50" />
        <p className="relative z-10 font-display text-lg leading-relaxed text-ink/90 italic">
          "{item.message}"
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-dusk-100 pt-4 text-xs text-dusk-400">
        <div className="flex items-center gap-2">
          <span>{item.timestamp}</span>
          <span>•</span>
          <span className="font-medium text-dusk-600">via {item.source}</span>
        </div>
        {item.highlighted && (
          <span className="flex items-center gap-1 font-medium text-amber-600">
            ★ Featured
          </span>
        )}
      </div>
    </Card>
  )
}
