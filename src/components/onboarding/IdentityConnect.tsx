import { Button, Card, CardBody } from '@heroui/react'
import { ArrowRight, Link, Mail, MessageCircle } from 'lucide-react'

export function IdentityConnect() {
  return (
    <Card className="overflow-hidden border-none bg-ink text-white shadow-2xl">
      <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/4 rounded-full bg-gradient-to-br from-moss-500/20 to-dusk-500/20 blur-3xl" />
      
      <CardBody className="relative p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-lg">
            <h2 className="font-display text-xl font-bold">Claim your reputation</h2>
            <p className="text-dusk-200 leading-relaxed text-sm">
              You have feedback waiting in other apps. Connect your accounts to import your history into your permanent wallet.
            </p>
            
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
                <MessageCircle size={14} />
                <span>Slack connected</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-dusk-300 border border-white/10">
                <Mail size={14} />
                <span>Gmail pending</span>
              </div>
            </div>
          </div>

          <Button 
            size="lg"
            className="bg-white text-ink font-semibold shadow-lg shrink-0"
            endContent={<ArrowRight size={18} />}
          >
            Connect Sources
          </Button>
        </div>
      </CardBody>
    </Card>
  )
}

