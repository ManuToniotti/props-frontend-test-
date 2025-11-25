import { Card, CardBody, Chip } from '@heroui/react'
import { HeartHandshake } from 'lucide-react'
import type { ValueTag } from '../../types'

type ValueLegendProps = {
  values: ValueTag[]
  focus: string[]
}

export function ValueLegend({ values, focus }: ValueLegendProps) {
  return (
    <Card className="border-none bg-white/80 shadow-card">
      <CardBody className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-moss-50 to-moss-100 text-moss-700">
            <HeartHandshake className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-ink">Core Values</h3>
            <p className="text-xs text-dusk-500">Shared language for feedback</p>
          </div>
        </div>
        <div className="space-y-2">
          {values.map((value) => {
             const isFocused = focus.includes(value.id)
             return (
              <div
                key={value.id}
                className={`group flex items-start justify-between rounded-xl border px-3 py-2.5 transition-all ${isFocused ? 'bg-white border-moss-200 shadow-sm' : 'bg-transparent border-transparent hover:bg-white hover:shadow-sm'}`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: value.color }} />
                    <p className="text-sm font-semibold text-ink">{value.label}</p>
                  </div>
                  <p className="text-xs text-dusk-500 pl-4 leading-relaxed">{value.description}</p>
                </div>
                {isFocused && (
                  <Chip size="sm" variant="flat" className="bg-moss-50 text-[10px] font-bold text-moss-700 h-5">
                    FOCUS
                  </Chip>
                )}
              </div>
            )
          })}
        </div>
      </CardBody>
    </Card>
  )
}
