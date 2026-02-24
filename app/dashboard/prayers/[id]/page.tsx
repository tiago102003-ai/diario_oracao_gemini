export default function PrayerDetailPage({ params }: { params: { id: string } }) {
  return (
    <main className="flex flex-col gap-6 p-6">
      <h1 className="text-xl font-medium">Petição</h1>
      <p className="text-muted-foreground">ID: {params.id} — sub-eventos e mídia — em implementação</p>
    </main>
  );
}
