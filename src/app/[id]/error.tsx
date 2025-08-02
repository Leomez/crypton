'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error('Error en la página de detalle:', error);
  }, [error]);

  const res = () => {
    
    window.location.reload();
    console.log('Reintentando cargar la criptomoneda...');
    
    }
  return (
    <main className="p-6 max-w-4xl mx-auto bg-[var--color-bg] text-[var(--color-text)]">
      <section className="bg-zinc-900 rounded-2xl p-6 shadow-lg text-center">
        <h1 className="text-3xl font-bold text-red-500 mb-4">¡Ups! Algo salió mal 😥</h1>
        <p className="text-zinc-300 mb-6">{error.message || 'Error inesperado al cargar la criptomoneda.'}</p>
        <button
          onClick={res}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
        >
          Reintentar
        </button>
      </section>
    </main>
  );
}

