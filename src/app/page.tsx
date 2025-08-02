import { getCryptoList } from '@/lib/api';
import Link from 'next/link';
import CryptoCard from '@/component/CryptoCard';

export default async function Home() {
  const coins = await getCryptoList();

  return (
    <main className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6">🪙 Top Criptomonedas</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coins.map((coin: any) => (
         <CryptoCard coin={coin} key={coin.id}/>
          // <Link href={`/${coin.id}`} key={coin.id} >
          //   <div className="cursor-pointer bg-gray-800 rounded-lg p-4 shadow hover:bg-gray-700 transition">
          //     <div className="flex items-center gap-4">
          //       <img src={coin.image} alt={coin.name} className="w-10 h-10" />
          //       <h2 className="text-xl font-semibold">{coin.name} ({coin.symbol.toUpperCase()})</h2>
          //     </div>
          //     <p className="mt-2">💵 ${coin.current_price.toLocaleString()}</p>
          //     <p className={`mt-1 ${coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          //       24h: {coin.price_change_percentage_24h.toFixed(2)}%
          //       /   </p>
          //   </div>
          // </Link>
        ))}
      </div>
    </main>
  );
}
