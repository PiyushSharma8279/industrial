export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        <img
          src="https://images.unsplash.com/photo-1455165814004-1126a7199f9b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          className="rounded-lg shadow-lg"
          alt="Factory"
        />

        <div>
          <h3 className="text-3xl font-bold mb-4">
            About Our Company
          </h3>
          <p className="text-gray-600 leading-relaxed">
            We are a leading manufacturer of industrial storage racks,
            delivering reliable, customized solutions for warehouses,
            factories, and logistics centers.
          </p>

          <ul className="mt-6 space-y-3 font-medium">
            <li> ISO Certified Manufacturing</li>
            <li>Heavy Load Capacity</li>
            <li> Custom Design Solutions</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
