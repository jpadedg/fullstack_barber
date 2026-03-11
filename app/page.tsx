import { Button } from "./_components/ui/button"

export default function Home() {
  const name = "test"
  return (
    <div className="space-x-3 p-6">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <div className="bg-primary text-primary-foreground border-border mt-6 inline-block rounded-lg border px-4 py-2">
        Teste direto
      </div>
    </div>
  )
}
