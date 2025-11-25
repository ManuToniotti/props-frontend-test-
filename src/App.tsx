import { useState, useEffect } from 'react'
import { AppLayout } from './components/layout/AppLayout'
import { WalletView } from './components/wallet/WalletView'
import { IdentityConnect } from './components/onboarding/IdentityConnect'
import { GivePropsModal } from './components/giving/GivePropsModal'
import { LandingPage } from './components/landing/LandingPage'
import { feed, values } from './data/mockData'

function App() {
  // For demo: toggle between landing and app with ?app query param
  const [showApp, setShowApp] = useState(() => {
    return window.location.search.includes('app')
  })
  const [isGivePropsOpen, setIsGivePropsOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = 'light'
    root.classList.add('light')
  }, [])

  const openGiveProps = () => setIsGivePropsOpen(true)
  const closeGiveProps = () => setIsGivePropsOpen(false)

  // Show landing page by default
  if (!showApp) {
    return <LandingPage />
  }

  return (
    <AppLayout onGiveProps={openGiveProps}>
      <div className="space-y-12 pb-20">
        {/* Primary Action: Claim/Connect Identity */}
        <IdentityConnect />
        
        {/* Main View: The Wallet */}
        <WalletView items={feed} values={values} onGiveProps={openGiveProps} />
      </div>

      <GivePropsModal isOpen={isGivePropsOpen} onClose={closeGiveProps} values={values} />
    </AppLayout>
  )
}

export default App
