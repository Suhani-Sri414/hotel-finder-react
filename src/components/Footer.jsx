function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row justify-between items-center">

          <div>
            <h2 className="text-2xl font-bold text-blue-400">
              HotelFinder
            </h2>

            <p className="text-gray-400 mt-2">
              Discover luxury hotels across India.
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex gap-6 text-gray-300">
            <a href="#" className="hover:text-white">Home</a>
            <a href="#" className="hover:text-white">Hotels</a>
            <a href="#" className="hover:text-white">About</a>
          </div>

        </div>

        <hr className="my-6 border-gray-700" />

        <p className="text-center text-gray-500 text-sm">
          © 2026 HotelFinder. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;