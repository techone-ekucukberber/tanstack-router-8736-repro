import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/a')({
  component: () => <h1 id="page">Page A</h1>,
})
