import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <header className="flex items-center justify-between py-4">
        <Link to="/" className="text-2xl font-bold">Foodify</Link>
        <nav className="space-x-4">
          <Link to="/restaurants" className="text-sm hover:underline">Restaurants</Link>
          <Link to="/cart" className="text-sm hover:underline">Cart</Link>
          <Link to="/login" className="text-sm hover:underline">Login</Link>
        </nav>
      </header>
      <section className="mt-8">
        <h1 className="text-3xl font-semibold">Featured Restaurants</h1>
        <p className="text-gray-500">Discover top picks near you.</p>
      </section>
    </div>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-gray-500">Coming soon.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<Placeholder title="Restaurants" />} />
        <Route path="/cart" element={<Placeholder title="Your Cart" />} />
        <Route path="/login" element={<Placeholder title="Login" />} />
      </Routes>
    </BrowserRouter>
  );
}
