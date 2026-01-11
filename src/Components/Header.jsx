import React, { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 bg-white shadow">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-orange-600">IndustrialRack</h1>

        <nav className="hidden md:flex gap-8 font-medium">
          <a href="#" className="hover:text-orange-600">About</a>
          <a href="#" className="hover:text-orange-600">Products</a>
          <a href="#" className="hover:text-orange-600">Contact</a>
        </nav>

        <div className="hidden md:block">
          <button className="bg-orange-600 text-white px-5 py-2 rounded hover:bg-orange-700 transition">Get Quote</button>
        </div>

        <button className="md:hidden flex items-center px-3 py-2" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      <div className={`${open ? 'block' : 'hidden'} md:hidden bg-white border-t`}>
        <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
          <a href="#about" className="hover:text-orange-600" onClick={() => setOpen(false)}>About</a>
          <a href="#products" className="hover:text-orange-600" onClick={() => setOpen(false)}>Products</a>
          <a href="#contact" className="hover:text-orange-600" onClick={() => setOpen(false)}>Contact</a>
          <a href="#" className="mt-2 inline-block bg-orange-600 text-white px-4 py-2 rounded text-center">Get Quote</a>
        </nav>
      </div>
    </header>
  );
}

