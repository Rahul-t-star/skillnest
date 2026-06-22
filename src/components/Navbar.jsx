import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white border-b shadow-sm z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LEFT LOGO SECTION */}
        <div className="flex items-center gap-3">

          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            SN
          </div>

          <div className="leading-tight">
            <h1 className="text-3xl font-bold text-gray-800">
              SkillNest
            </h1>
            <p className="text-sm text-gray-500">
              Build Skills. Find Jobs.
            </p>
          </div>

        </div>

        {/* CENTER MENU */}
        <div className="hidden md:flex items-center gap-9 text-gray-700 font-semibold text-2xl">

          <Link className="hover:text-blue-600 transition" to="/">
            Home
          </Link>

          <Link className="hover:text-blue-600 transition" to="/jobs">
            Jobs
          </Link>

          <Link className="hover:text-blue-600 transition" to="/profile">
            Profile
          </Link>

          <Link
  className="hover:text-blue-600 transition"
  to="/companies"
>
  Companies
</Link>

        </div>

        {/* RIGHT BUTTONS */}
        <div className="flex items-center gap-3">

          <Link to="/login">
            <button className="font-semibold px-5 py-2 border rounded-lg hover:bg-gray-100 transition">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="font-semibold px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Register
            </button>
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;