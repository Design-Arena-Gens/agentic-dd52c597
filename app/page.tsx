export default function Page() {
  const cards = [
    { href: "/orders", title: "Orders", desc: "Create and manage customer orders" },
    { href: "/shipments", title: "Shipments", desc: "Track and optimize multi-modal shipments" },
    { href: "/carriers", title: "Carriers", desc: "Manage carriers, rate cards, performance" },
    { href: "/inventory", title: "Inventory", desc: "SKUs, warehouses, costs and levels" },
  ];
  return (
    <main>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <a key={c.href} href={c.href} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow">
            <h2 className="text-lg font-medium">{c.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{c.desc}</p>
          </a>
        ))}
      </div>
      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-4">
        <h3 className="font-medium">AI Toolkit</h3>
        <ul className="mt-2 list-disc pl-6 text-sm text-slate-700">
          <li>Optimization: assign shipments to carriers by priority and cost</li>
          <li>Compliance: auto-generate and validate required docs per mode</li>
          <li>Tracking: real-time GPS updates via SSE</li>
        </ul>
      </div>
    </main>
  );
}
