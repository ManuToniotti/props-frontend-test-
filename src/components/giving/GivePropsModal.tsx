import {
  Button,
  Chip,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Select,
  SelectItem,
  Slider,
  Switch,
  Textarea,
} from '@heroui/react'
import { useMemo, useState } from 'react'
import { ChevronLeft, MessageSquarePlus, Send, Sparkles } from 'lucide-react'
import type { ValueTag } from '../../types'

type GivePropsModalProps = {
  isOpen: boolean
  onClose: () => void
  values: ValueTag[]
}

type FormState = {
  recipient: string
  valueId: string
  message: string
  visibility: 'public' | 'private'
}

const steps = [
  { id: 'recipient', title: 'Recipient', hint: 'Drop a handle, email, or props.to link' },
  { id: 'value', title: 'Value tag', hint: 'Anchor the praise to a shared value' },
  { id: 'message', title: 'Message', hint: 'Add the context that makes this land' },
]

export function GivePropsModal({ isOpen, onClose, values }: GivePropsModalProps) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState>({
    recipient: 'props.to/gmail/niachen@gmail.com',
    valueId: values[0]?.id ?? '',
    message: '',
    visibility: 'public',
  })

  const isLast = step === steps.length - 1

  const canContinue = useMemo(() => {
    if (step === 0) return form.recipient.trim().length > 3
    if (step === 1) return Boolean(form.valueId)
    return form.message.trim().length > 8
  }, [form.message, form.recipient, form.valueId, step])

  const handleBack = () => setStep((prev) => Math.max(prev - 1, 0))
  const handleNext = () => setStep((prev) => Math.min(prev + 1, steps.length - 1))

  const handleSend = () => {
    onClose()
    setStep(0)
    setForm((prev) => ({
      ...prev,
      recipient: prev.recipient,
      message: '',
    }))
  }

  return (
    <Modal
      size="2xl"
      isOpen={isOpen}
      onClose={onClose}
      className="bg-white/95 p-1 shadow-card"
      hideCloseButton
      scrollBehavior="inside"
    >
      <ModalContent>
        <ModalHeader className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-ink">Give props</p>
            <p className="text-xs text-dusk-500">Frictionless, tagged, and portable feedback</p>
          </div>
          <Chip
            className="bg-moss-100 text-xs font-semibold text-moss-700"
            startContent={<MessageSquarePlus className="h-4 w-4" />}
          >
            Holding area enabled
          </Chip>
        </ModalHeader>
        <ModalBody className="space-y-6">
          <div className="grid grid-cols-3 gap-2">
            {steps.map((item, index) => (
              <div
                key={item.id}
                className={`rounded-2xl border px-3 py-2 ${index === step ? 'border-ink bg-ink text-white' : 'border-ink/10 bg-ink/3 text-dusk-700'}`}
              >
                <p className="text-xs font-semibold">{item.title}</p>
                <p className={`text-[11px] ${index === step ? 'text-white/80' : 'text-dusk-500'}`}>{item.hint}</p>
              </div>
            ))}
          </div>

          {step === 0 ? (
            <div className="space-y-3">
              <Input
                label="Recipient"
                placeholder="props.to/twitter/handle or email@example.com"
                value={form.recipient}
                onValueChange={(recipient) => setForm((prev) => ({ ...prev, recipient }))}
              />
              <div className="flex flex-wrap gap-2 text-xs text-dusk-500">
                <Chip size="sm" variant="flat" className="bg-dusk-100 text-dusk-700">
                  props.to/instagram/username
                </Chip>
                <Chip size="sm" variant="flat" className="bg-dusk-100 text-dusk-700">
                  props.to/slack/nia.chen
                </Chip>
                <Chip size="sm" variant="flat" className="bg-dusk-100 text-dusk-700">
                  props.to/acme/john.doe
                </Chip>
              </div>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="space-y-3">
              <Select
                label="Value to tag"
                selectedKeys={[form.valueId]}
                onSelectionChange={(keys) => {
                  const [valueId] = Array.from(keys)
                  setForm((prev) => ({ ...prev, valueId: String(valueId) }))
                }}
              >
                {values.map((value) => (
                  <SelectItem key={value.id} textValue={value.label}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-ink">{value.label}</p>
                        <p className="text-xs text-dusk-500">{value.description}</p>
                      </div>
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: value.color, boxShadow: `0 0 0 6px ${value.color}20` }}
                      />
                    </div>
                  </SelectItem>
                ))}
              </Select>
              <Switch
                isSelected={form.visibility === 'public'}
                onValueChange={(selected) =>
                  setForm((prev) => ({ ...prev, visibility: selected ? 'public' : 'private' }))
                }
              >
                Publish to profile on send
              </Switch>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <Textarea
                label="Message"
                placeholder="Tell them what they did, why it mattered, and who felt the impact."
                minRows={4}
                value={form.message}
                onValueChange={(message) => setForm((prev) => ({ ...prev, message }))}
              />
              <div className="flex flex-wrap gap-2 text-xs text-dusk-500">
                <Chip size="sm" variant="flat" className="bg-white text-dusk-600">
                  Inspired by Slack thread? Paste it.
                </Chip>
                <Chip size="sm" variant="flat" className="bg-white text-dusk-600">
                  Add context for future readers.
                </Chip>
              </div>
            </div>
          ) : null}
        </ModalBody>
        <ModalFooter className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-dusk-500">
            <ChevronLeft className="h-4 w-4" />
            {step === 0 ? 'Claim flow auto-triggers if they are new.' : 'You can save as private then publish later.'}
          </div>
          <div className="flex items-center gap-2">
            {step > 0 ? (
              <Button variant="light" onPress={handleBack} startContent={<ChevronLeft className="h-4 w-4" />}>
                Back
              </Button>
            ) : null}
            <Button
              color="primary"
              className="bg-ink text-white shadow-soft"
              endContent={isLast ? <Send className="h-4 w-4" /> : undefined}
              isDisabled={!canContinue}
              onPress={isLast ? handleSend : handleNext}
            >
              {isLast ? 'Send props' : 'Continue'}
            </Button>
          </div>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
