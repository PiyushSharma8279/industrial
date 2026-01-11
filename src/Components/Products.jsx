import React from 'react';

const productData = [
  {
    name: 'Pallet Racking System',
    img: 'https://images.unsplash.com/photo-1542274368-443d694d79aa?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    name: 'Cantilever Racks',
    img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    name: 'Heavy Duty Racks',
    img: 'https://images.unsplash.com/photo-1513828742140-ccaa28f3eda0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    name: 'Warehouse Shelving',
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=60'
  }
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-8 text-center">Our Products</h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {productData.map((p, idx) => (
            <div key={idx} className="bg-white shadow-lg rounded overflow-hidden hover:shadow-2xl transition">
              <img src={p.img} alt={p.name} className="h-44 w-full object-cover" />
              <div className="p-5">
                <h4 className="font-semibold text-lg mb-2">{p.name}</h4>
                <p className="text-gray-600 text-sm">Durable, efficient, and customized industrial storage solution.</p>
                <div className="mt-4 flex gap-3">
                  <a href="#contact" className="bg-orange-600 text-white px-3 py-2 rounded text-sm">Request Quote</a>
                  <button className="border px-3 py-2 rounded text-sm">View</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

