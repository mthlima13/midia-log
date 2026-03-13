import React from 'react';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-black tracking-tighter">MIDIALOG</h1>
        <div className="space-x-4">
          <a href="/" className="hover:underline">Dashboard</a>
          <a href="/stats" className="hover:underline">Estatísticas</a>
        </div>
      </div>
    </nav>
  );
}
