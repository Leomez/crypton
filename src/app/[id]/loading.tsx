export default function Loading() {
  return (
    <main className="p-6 max-w-4xl mx-auto text-white">
      <section className="bg-zinc-900 rounded-2xl p-6 shadow-lg text-center">
        <div className="animate-pulse space-y-4">
          <div className="w-20 h-20 bg-zinc-800 rounded-full mx-auto" />
          <div className="h-6 bg-zinc-800 rounded w-1/2 mx-auto" />
          <div className="h-4 bg-zinc-700 rounded w-1/3 mx-auto" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="h-20 bg-zinc-800 rounded-xl" />
            <div className="h-20 bg-zinc-800 rounded-xl" />
            <div className="h-20 bg-zinc-800 rounded-xl" />
            <div className="h-20 bg-zinc-800 rounded-xl" />
          </div>
          <div className="h-32 bg-zinc-800 rounded-xl mt-6" />
        </div>
        <p className="mt-6 text-zinc-400">Cargando datos de la criptomoneda...</p>
      </section>
    </main>
  );
}
