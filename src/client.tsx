import { StartClient } from '@tanstack/react-start/client'
import { StrictMode, startTransition } from 'react'
import { hydrateRoot } from 'react-dom/client'

// Stands in for a slow client bundle: hydration starts 3 s after the document
// commits, which leaves time to press Back before it.
await new Promise((resolve) => setTimeout(resolve, 3000))

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <StartClient />
    </StrictMode>,
    {
      onRecoverableError: (error) =>
        console.error('[onRecoverableError]', error),
    },
  )
})
