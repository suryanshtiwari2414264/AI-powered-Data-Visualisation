import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}

        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          DataVision AI
        </Link>

        {/* Navigation */}

        <div className="hidden md:flex gap-8 font-medium text-gray-700">

          <Link to="/">Home</Link>

          <Link to="/">Features</Link>

          <Link to="/">About</Link>

          <Link to="/">Contact</Link>

        </div>

        {/* Buttons */}

        <div className="flex gap-3">

          <Link
            to="/login"
            className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Get Started
          </Link>

        </div>

      </nav>
    </header>
  );
}

export default Navbar;