function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        <h1 className="text-3xl font-bold text-blue-600">
           HotelFinder
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li className="hover:text-blue-600 cursor-pointer transition">
            Home
          </li>

          <li className="hover:text-blue-600 cursor-pointer transition">
            Hotels
          </li>

          <li className="hover:text-blue-600 cursor-pointer transition">
            About
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;