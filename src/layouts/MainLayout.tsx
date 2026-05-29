import { Outlet, Link } from "react-router-dom";

export default function MainLayout() {
  return (
    <main className="min-h-screen bg-black px-6 py-8">
      <nav className="mb-8 flex gap-6">
        <Link
          to="/"
          className="text-white"
        >
          Home
        </Link>

        <Link
          to="/favorites"
          className="text-white"
        >
          Favorites
        </Link>
      </nav>
       <div className="mx-auto max-w-7xl">
        <Outlet />
      </div>

    </main>
  );
}