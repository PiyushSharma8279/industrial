import React from 'react';

const data = [
  {
    quote: "The industrial racks are extremely strong and well designed. Our warehouse efficiency improved significantly.",
    who: 'Logistics Manager, Acme Corp'
  },
  {
    quote: "Excellent custom solutions and fast delivery. Support team is responsive.",
    who: 'Warehouse Head, Global Goods'
  },
  {
    quote: "High-quality manufacturing and competitive pricing. Highly recommended.",
    who: 'Operations Lead, StoragePro'
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-8 text-center">What Our Clients Say</h3>

        <div className="grid md:grid-cols-3 gap-6">
          {data.map((t, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-lg shadow-lg">
              <p className="italic">"{t.quote}"</p>
              <h4 className="mt-4 font-semibold text-orange-400">— {t.who}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

