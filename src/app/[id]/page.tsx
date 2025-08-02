// src/app/[id]/page.tsx

import { fetchCoinById } from '@/lib/api';


import Image from "next/image";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const {id} = await params; // Ya dentro del cuerpo async
  return {
    title: `${id.toUpperCase} | Crypto Info`
  };
}

export default async function CryptoPage({ params }: { params: Promise <{ id: string }> }) {
  const {id} = await params
  const data = await fetchCoinById(id);
  
  
  // console.log('Coin data:', data)
  

  if (!data) return <div className="text-center bg-[var--color-bg] text-[var(--color-text)]">No data found.</div>;

  return (
    <main className="p-6 max-w-4xl mx-auto bg-[var--color-bg] text-[var(--color-text)]">
      <section className="bg-[var(--color-card-bg)] rounded-2xl p-6 shadow-lg">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <Image
            src={data.image.large}
            alt={data.name}
            width={80}
            height={80}
            className="rounded-full border-2 bg-[var(--color-image-bg)] text-[var(--color-text)] border-[var(--color-primary)] shadow-lg"
          />
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold">{data.name}</h1>
            <p className="text-xl uppercase">{data.symbol}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="bg-[var(--color-input-bg)] border-[var(--color-input-border)] rounded-xl p-4">
            <p className="text-sm">Precio actual</p>
            <p className="text-2xl font-semibold">${data.market_data.current_price.usd.toLocaleString()}</p>
          </div>

          <div className="bg-[var(--color-input-bg)] border-[var(--color-input-border)] rounded-xl p-4">
            <p className="text-sm text-zinc-400">Market Cap</p>
            <p className="text-xl font-semibold">${data.market_data.market_cap.usd.toLocaleString()}</p>
          </div>

          <div className="bg-[var(--color-input-bg)] border-[var(--color-input-border)] rounded-xl p-4">
            <p className="text-sm text-zinc-400">Volumen 24h</p>
            <p className="text-xl font-semibold">${data.market_data.total_volume.usd.toLocaleString()}</p>
          </div>

          <div className="bg-[var(--color-input-bg)] border-[var(--color-input-border)] rounded-xl p-4">
            <p className="text-sm text-zinc-400">Ranking</p>
            <p className="text-xl font-semibold">#{data.market_cap_rank}</p>
          </div>
        </div>

        {data.description.en && (
          <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-2">Descripción</h2>
            <div
              className="prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: data.description.en }}
            />
          </div>
        )}
      </section>
    </main>
  );
}
