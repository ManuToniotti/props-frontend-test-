import { Button, Card, CardBody, Chip } from '@heroui/react'
import { CheckCheck, Copy, Link2 } from 'lucide-react'
import type { ClaimInvite } from '../../types'

type ClaimListProps = {
  invites: ClaimInvite[]
}

export function ClaimList({ invites }: ClaimListProps) {
  return (
    <Card className="border border-white/70 bg-white/90 shadow-card">
      <CardBody className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-ink">Pending props to claim</p>
          <Chip className="bg-dusk-900 text-xs font-semibold text-white">{invites.length} holding</Chip>
        </div>
        <div className="space-y-2">
          {invites.map((invite) => (
            <div
              key={invite.id}
              className="flex items-center justify-between rounded-2xl border border-ink/5 bg-ink/3 px-3 py-2"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-moss-700" />
                  <p className="text-sm font-semibold text-ink">{invite.link}</p>
                </div>
                <p className="text-xs text-dusk-500">{invite.note}</p>
              </div>
              <div className="flex items-center gap-2">
                <Chip size="sm" className="bg-moss-100 text-xs font-semibold text-moss-700">
                  {invite.source}
                </Chip>
                <Button size="sm" variant="flat" startContent={<Copy className="h-4 w-4" />}>
                  Copy
                </Button>
                <Button isIconOnly size="sm" variant="flat" className="bg-moss-600 text-white">
                  <CheckCheck className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  )
}
