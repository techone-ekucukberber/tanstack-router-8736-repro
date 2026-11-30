import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/b')({
  component: () => <h1 id="page">Page B</h1>,
})
