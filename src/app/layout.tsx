// src/app/layout.tsx

import './globals.css';
import Navbar from '@/component/Navbar';

export const metadata = {
  title: 'CryptoDashboard',
  description: 'Track your favorite cryptocurrencies in real time.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html data-theme="dark" lang="en">
      <body className="dark:bg-gray-900 dark:text-white bg-white text-gray-900">
        <Navbar />
        <main>{children}</main> {/* Esto debe estar en minúscula */}
      </body>
    </html>
  );
}
