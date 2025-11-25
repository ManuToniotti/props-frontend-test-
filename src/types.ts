export type IdentityType =
  | 'email'
  | 'gmail'
  | 'slack'
  | 'instagram'
  | 'twitter'
  | 'github'
  | 'teams'

export type Visibility = 'public' | 'private'

export interface Alias {
  type: IdentityType
  handle: string
  verified?: boolean
  primary?: boolean
  pending?: boolean
}

export interface ValueTag {
  id: string
  label: string
  description: string
  color: string
}

export interface PropFeedback {
  id: string
  sender: string
  recipientHandle: string
  org?: string
  valueId: string
  message: string
  source: 'Slack' | 'Email' | 'Teams' | 'Direct'
  timestamp: string
  visibility: Visibility
  media?: string
  highlighted?: boolean
}

export interface ClaimInvite {
  id: string
  link: string
  source: string
  note?: string
}

export interface UserProfile {
  id: string
  name: string
  username: string
  headline: string
  avatar: string
  location: string
  company?: string
  stats: {
    received: number
    given: number
    orgs: number
  }
  aliases: Alias[]
  focusValues: string[]
}
