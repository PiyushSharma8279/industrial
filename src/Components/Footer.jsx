import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
        <div>
          <h4 className="text-white font-bold mb-2">IndustrialRack</h4>
          <p className="text-sm">Reliable industrial storage systems built to last.</p>
        </div>

        <div>
          <h5 className="font-semibold mb-2">Quick Links</h5>
          <ul className="text-sm space-y-1">
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#products" className="hover:text-white">Products</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold mb-2">Contact</h5>
          <p className="text-sm">Email: abc@gmail.com</p>
          <p className="text-sm">Phone: 000000000</p>
        </div>
      </div>

      <div className="mt-8 text-center text-sm text-gray-500">© 2026 IndustrialRack. All Rights Reserved.</div>
    </footer>
  );
}

