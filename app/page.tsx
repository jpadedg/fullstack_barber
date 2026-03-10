import { Button } from "./_components/ui/button";

export default function Home() {
  return (
    <div className="p-6 space-x-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <div className="mt-6 bg-primary text-primary-foreground border border-border rounded-lg px-4 py-2 inline-block">
        Teste direto
      </div>
    </div>
  );
}