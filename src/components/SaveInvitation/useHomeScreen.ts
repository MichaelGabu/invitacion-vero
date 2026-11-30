import { useEffect, useRef, useState } from 'react'

interface InstallPrompt extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function useHomeScreen() {
  const prompt = useRef<InstallPrompt | null>(null)
  const [installed, setInstalled] = useState(() =>
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true,
  )

  // Chrome puede ofrecer la instalación mientras el sobre sigue cerrado.
  useEffect(() => {
    function onPrompt(event: Event) {
      event.preventDefault()
      prompt.current = event as InstallPrompt
    }
    function onInstalled() {
      prompt.current = null
      setInstalled(true)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  async function requestInstall() {
    const event = prompt.current
    if (!event) return false
    prompt.current = null
    try {
      await event.prompt()
      const choice = await event.userChoice
      if (choice.outcome === 'accepted') setInstalled(true)
      return true
    } catch {
      return false
    }
  }

  return { installed, requestInstall }
}
