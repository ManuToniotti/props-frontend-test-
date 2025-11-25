import { Badge, Card, CardBody, Chip } from '@heroui/react'
import { AtSign, Github, Mail, MessageCircle, Shield, Zap } from 'lucide-react'
import type { ComponentType } from 'react'
import type { Alias } from '../../types'

type IdentityListProps = {
  aliases: Alias[]
}

const typeIcon: Record<Alias['type'], { label: string; icon: ComponentType<{ className?: string }> }> = {
  email: { label: 'Work email', icon: Mail },
  gmail: { label: 'Personal email', icon: Mail },
  slack: { label: 'Slack', icon: MessageCircle },
  instagram: { label: 'Instagram', icon: Zap },
  twitter: { label: 'Twitter / X', icon: AtSign },
  github: { label: 'GitHub', icon: Github },
  teams: { label: 'Microsoft Teams', icon: MessageCircle },
}

export function IdentityList({ aliases }: IdentityListProps) {
  return (
    <Card className="border-none bg-white/80 shadow-card">
      <CardBody className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-ink">Identities</h3>
          <Chip size="sm" variant="flat" className="bg-moss-100 text-moss-800 font-semibold">
            {aliases.length} linked
          </Chip>
        </div>
        <div className="space-y-2">
          {aliases.map((alias) => {
            const Icon = typeIcon[alias.type].icon
            return (
              <div
                key={alias.handle + alias.type}
                className="group flex items-center justify-between rounded-xl border border-transparent bg-white px-3 py-2.5 shadow-sm transition-all hover:border-dusk-200"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-dusk-50 text-dusk-600 group-hover:bg-moss-50 group-hover:text-moss-600 transition-colors">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{alias.handle}</p>
                    <p className="text-[11px] font-medium text-dusk-500 uppercase tracking-wide">{typeIcon[alias.type].label}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {alias.primary && (
                    <Chip size="sm" className="bg-ink text-[10px] font-bold text-white h-5">
                      PRIMARY
                    </Chip>
                  )}
                  {alias.pending ? (
                     <Chip size="sm" variant="dot" color="warning" className="border-none pl-1">
                      Pending
                     </Chip>
                  ) : alias.verified ? (
                     <Shield className="h-4 w-4 text-moss-600" />
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
      </CardBody>
    </Card>
  )
}
