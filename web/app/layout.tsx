import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Real Estate CRM',
  description: 'Real estate brokerage management system',
  manifest: '/manifest.json'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <div className="max-w-7xl mx-auto p-4">
          <header className="flex items-center justify-between py-4">
            <h1 className="text-xl font-semibold">不動產管理系統</h1>
            <nav className="space-x-4 text-sm">
              <a href="/" className="hover:underline">Dashboard</a>
              <a href="/properties" className="hover:underline">建物</a>
              <a href="/lands" className="hover:underline">土地</a>
              <a href="/clients" className="hover:underline">客戶</a>
              <a href="/login" className="hover:underline">登入</a>
            </nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}