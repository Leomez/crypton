// src/components/CryptoCard.tsx

'use client';

import Link from 'next/link';

type Props = {
  coin: {
    id: string;
    name: string;
    symbol: string;
    image: string;
    current_price: number;
    price_change_percentage_24h: number;
  };
};

export default function CryptoCard({ coin }: Props) {
  return (
    <Link href={`/${coin.id}`}>
      <div className="bg-[var(--color-card-bg)] text-[var(--color-text)] rounded-lg shadow-md p-4">
        <div className="flex items-center gap-4">
          <img src={coin.image} alt={coin.name} className="w-10 h-10" />
          <div>
            <h2 className="font-semibold text-lg">{coin.name}</h2>
            <p className="text-sm text-gray-400">{coin.symbol.toUpperCase()}</p>
          </div>
        </div>
        <p className="mt-3 text-green-400 text-lg font-bold">
          💵 ${coin.current_price.toLocaleString()}
        </p>
        <p className={`mt-1 ${coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              24h: {coin.price_change_percentage_24h.toFixed(2)}%
            </p>
      </div>
    </Link>
  );
}
