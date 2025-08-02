// src/api.ts

export async function getCryptoList() {
  const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false');

  if (!res.ok) {
    throw new Error('Error al obtener criptomonedas');
  }

  return res.json();
}


export async function fetchCoinById(id: string) {
  const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`, {
    next: { revalidate: 60 }, // Revalida cada 60s (opcional)
  });
  

  if (!res.ok) {
    throw new Error('No se pudo cargar la criptomoneda');
  }

  return res.json();
}