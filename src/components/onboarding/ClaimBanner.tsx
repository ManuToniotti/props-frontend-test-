import { Button, Card, CardBody, Chip } from '@heroui/react'
import { MailCheck, ShieldCheck, Sparkles } from 'lucide-react'
import type { ClaimInvite } from '../../types'

type ClaimBannerProps = {
  invites: ClaimInvite[]
}

export function ClaimBanner({ invites }: ClaimBannerProps) {
  return (
    <Card className="border border-white/70 bg-gradient-to-br from-white/90 via-white to-moss-50 shadow-card">
      <CardBody className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-moss-100 text-moss-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-ink">Claimed handles</p>
              <Chip size="sm" className="bg-ink text-xs font-semibold text-white">
                Ownership locked
              </Chip>
            </div>
            <p className="text-sm text-dusk-600">
              Props.to holds your kudos even before you sign up. Authenticate a handle to merge the
              waiting praise into your wallet.
            </p>
            <div className="flex flex-wrap gap-2">
              {invites.slice(0, 2).map((invite) => (
                <Chip
                  key={invite.id}
                  size="sm"
                  className="bg-white text-xs font-medium text-ink shadow-soft"
                  startContent={<Sparkles className="h-3.5 w-3.5 text-moss-600" />}
                >
                  {invite.link}
                </Chip>
              ))}
            </div>
          </div>
        </div>
        <Button
          color="primary"
          className="bg-moss-600 text-white shadow-soft"
          endContent={<MailCheck className="h-4 w-4" />}
        >
          Send me claim links
        </Button>
      </CardBody>
    </Card>
  )
}
